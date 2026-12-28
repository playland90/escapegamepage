/* 큐티블록스 음성 채팅의 마이크 담당.
   앱스 스크립트 안에서는 마이크가 막혀 있어서, 이 페이지가 마이크와 친구 사이의 연결만 대신 맡는다.
   게임이 보낸 부탁만 듣고, 목소리는 저장하지 않는다. */
(function () {
'use strict';
function CutieVoice(emit) {
  var P = new Map(), stream = null, ctx = null, me = null, mic = false, run = false, tm = 0, buf = new Uint8Array(256), seen = 0, G = null;
  var ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
  var track = function () { return stream ? stream.getAudioTracks()[0] || null : null; };
  /* 친구에게 보낼 소리: 게임 소리를 걸러 낸 것. 거르개를 못 쓰는 기기에서는 마이크 그대로 */
  var send = function () { return G && ctx && ctx.state === 'running' ? G.track : track(); };
  function wire() { var t = send(); P.forEach(function (e) { if (e.tr && e.tr.sender.track !== t) e.tr.sender.replaceTrack(t).catch(function () {}); }); }
  function rms(a, d) { a.getFloatTimeDomainData(d); var s = 0; for (var i = 0; i < d.length; i++) s += d[i] * d[i]; return Math.sqrt(s / d.length); }
  /* 목소리 문: 내 기기에서 난 게임 소리가 마이크로 되돌아온 것이면 닫고, 그보다 큰 내 목소리일 때만 연다.
     게임 소리가 날 때 마이크에 얼마나 되돌아오는지(c)는 기기마다 달라서 놀면서 저절로 배운다 */
  function gate(st) {
    if (G) { clearInterval(G.tm); try { G.src.disconnect(); } catch (x) {} G = null; } if (!ctx || !ctx.createMediaStreamDestination) return;
    try {
      var s = ctx.createMediaStreamSource(st), hp = ctx.createBiquadFilter(), an = ctx.createAnalyser(), dl = ctx.createDelay(0.5), g = ctx.createGain(), up = ctx.createGain(), cp = ctx.createDynamicsCompressor(), out = ctx.createMediaStreamDestination(); hp.type = 'highpass'; hp.frequency.value = 130; an.fftSize = 1024; dl.delayTime.value = 0.09; g.gain.value = 0; up.gain.value = 1.2; cp.threshold.value = -16; cp.ratio.value = 8; s.connect(hp); hp.connect(an); hp.connect(dl); dl.connect(g); g.connect(up); up.connect(cp); cp.connect(out);
      var o = G = { src: s, track: out.stream.getAudioTracks()[0], open: false, lv: 0, H: [], c: 0.5, C: [], nf: 0.004, till: 0, on: null, m: [], d: new Float32Array(1024), tm: 0 };
      o.tm = setInterval(function () {
        if (G !== o) { clearInterval(o.tm); return; } var now = Date.now(); if (!mic) { if (o.open) { o.open = false; g.gain.setTargetAtTime(0, ctx.currentTime, 0.02); } o.lv = 0; o.on = null; return; }
        var m = rms(an, o.d), rem = 0; P.forEach(function (e) { if (e.an && !e.mute) { var v = rms(e.an, e.fd || (e.fd = new Float32Array(e.an.fftSize))); if (v > rem) rem = v; } }); if (rem > 0.004) o.H.push([now, rem]); while (o.H.length && now - o.H[0][0] > 480) o.H.shift(); o.m.push(m); if (o.m.length > 5) o.m.shift(); if (m < o.nf) o.nf += (m - o.nf) * 0.3; else o.nf = Math.min(0.02, Math.max(0.0008, o.nf * 1.002));
        var ref = 0; o.H.forEach(function (h) { if (h[1] > ref) ref = h[1]; }); var talk = Math.min(0.03, Math.max(o.nf * 3, 0.005));
        /* 조용하다가 게임 소리가 막 났을 때 마이크가 얼마나 커지는지 재어 둔다 */
        if (o.on) { o.on.p = Math.max(o.on.p, m); o.on.g = Math.max(o.on.g, ref); if (now - o.on.t > 380) { o.C.push(o.on.p / o.on.g); if (o.C.length > 9) o.C.shift(); var S = o.C.slice().sort(function (a, b) { return a - b; }); o.c = Math.min(1.5, Math.max(0.03, S[Math.floor(S.length / 2)] * 1.15)); o.on = null; } }
        else if (o.kick) { if (!o.open && Math.max.apply(null, o.m) < talk) o.on = { t: now, p: 0, g: 0 }; } o.kick = false;
        if (m > talk && m > o.c * ref * 1.7) o.till = now + 300; var w = now < o.till; if (w !== o.open) { o.open = w; g.gain.setTargetAtTime(w ? 1 : 0, ctx.currentTime, w ? 0.008 : 0.05); } o.lv = w ? Math.min(1, m * 5) : 0;
      }, 25);
    } catch (e) { G = null; }
  }
  /* 게임이 지금 얼마나 큰 소리를 내고 있는지 */
  function heard(v) { if (!G || !(v >= 0)) return; var now = Date.now(), b = 0; G.H.forEach(function (h) { if (now - h[0] < 300 && h[1] > b) b = h[1]; }); G.H.push([now, Math.min(1, v)]); if (v > 0.015 && v > b * 2.5) G.kick = true; }
  function meter(st) { try { if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); ctx.onstatechange = wire; } if (ctx.state !== 'running') ctx.resume().catch(function () {}); var s = ctx.createMediaStreamSource(st), a = ctx.createAnalyser(); a.fftSize = 512; s.connect(a); return a; } catch (e) { return null; } }
  function level(a) { if (!a) return 0; a.getByteTimeDomainData(buf); var m = 0; for (var i = 0; i < buf.length; i++) { var v = Math.abs(buf[i] - 128); if (v > m) m = v; } return Math.min(1, m / 60); }
  async function ask() {
    if (track() && track().readyState === 'live') return ''; if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return 'none';
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: { ideal: 'all' }, noiseSuppression: true, autoGainControl: true }, video: false }); } catch (e) { var p = document.permissionsPolicy || document.featurePolicy, shut = false; try { shut = !!(p && p.allowsFeature && !p.allowsFeature('microphone')); } catch (x) {} return shut ? 'policy' : e.name === 'NotFoundError' || e.name === 'DevicesNotFoundError' ? 'nodev' : e.name === 'NotReadableError' ? 'busy' : 'deny'; }
    var t = track(); t.enabled = mic; t.onended = function () { stream = null; me = null; mic = false; emit({ k: 'mic', on: false, lost: true }); }; me = meter(stream); gate(stream); wire(); return '';
  }
  function shut(id) { var e = P.get(id); if (!e) return; P.delete(id); try { e.pc.onconnectionstatechange = e.pc.ontrack = null; e.pc.close(); } catch (x) {} if (e.au) { e.au.pause(); e.au.srcObject = null; } }
  function make(id, sid) {
    var old = P.get(id), e = { id: id, sid: sid, mute: old ? old.mute : false, an: null, au: null, tr: null }; shut(id); var pc = e.pc = new RTCPeerConnection({ iceServers: ICE, bundlePolicy: 'max-bundle' }); P.set(id, e);
    pc.ontrack = function (v) { var st = v.streams[0] || new MediaStream([v.track]), a = e.au = new Audio(); a.autoplay = true; a.setAttribute('playsinline', ''); a.srcObject = st; a.muted = e.mute; a.play().catch(function () { emit({ k: 'tap' }); }); e.an = meter(st); };
    pc.onconnectionstatechange = function () { if (P.get(id) === e) emit({ k: 'state', id: id, sid: sid, st: pc.connectionState }); }; return e;
  }
  /* 길 찾기가 끝날 때까지(길어도 2.5초) 기다렸다가 한 번에 보낸다 */
  function ready(pc) { return new Promise(function (r) { if (pc.iceGatheringState === 'complete') { r(); return; } var t = setTimeout(r, 2500); pc.addEventListener('icegatheringstatechange', function () { if (pc.iceGatheringState === 'complete') { clearTimeout(t); r(); } }); }); }
  function slim(e) { try { var p = e.tr.sender.getParameters(); if (p.encodings && p.encodings[0]) { p.encodings[0].maxBitrate = 32000; e.tr.sender.setParameters(p).catch(function () {}); } } catch (x) {} }
  async function offer(id, sid) { var e = make(id, sid); try { e.tr = e.pc.addTransceiver('audio', { direction: 'sendrecv' }); await e.tr.sender.replaceTrack(send()); await e.pc.setLocalDescription(await e.pc.createOffer()); await ready(e.pc); slim(e); if (P.get(id) === e) emit({ k: 'sig', id: id, sid: sid, t: 'o', sdp: e.pc.localDescription.sdp }); } catch (x) { emit({ k: 'state', id: id, sid: sid, st: 'failed' }); } }
  async function got(m) {
    if (m.t === 'o') { var e = make(m.id, m.sid); try { await e.pc.setRemoteDescription({ type: 'offer', sdp: m.sdp }); e.tr = e.pc.getTransceivers()[0]; e.tr.direction = 'sendrecv'; await e.tr.sender.replaceTrack(send()); await e.pc.setLocalDescription(await e.pc.createAnswer()); await ready(e.pc); slim(e); if (P.get(m.id) === e) emit({ k: 'sig', id: m.id, sid: m.sid, t: 'a', sdp: e.pc.localDescription.sdp }); } catch (x) { emit({ k: 'state', id: m.id, sid: m.sid, st: 'failed' }); } }
    else { var q = P.get(m.id); if (q && q.sid === m.sid && q.pc.signalingState === 'have-local-offer') q.pc.setRemoteDescription({ type: 'answer', sdp: m.sdp }).catch(function () { emit({ k: 'state', id: m.id, sid: m.sid, st: 'failed' }); }); }
  }
  function stop() { run = false; mic = false; clearInterval(tm); Array.from(P.keys()).forEach(shut); if (stream) stream.getTracks().forEach(function (t) { t.onended = null; t.stop(); }); stream = me = null; if (G) { clearInterval(G.tm); G = null; } if (ctx) { ctx.onstatechange = null; ctx.close().catch(function () {}); ctx = null; } }
  function tick() { if (Date.now() - seen > 75000) { stop(); return; } var o = {}; P.forEach(function (e, id) { o[id] = e.mute ? 0 : level(e.an); }); emit({ k: 'lv', me: mic ? (G && ctx && ctx.state === 'running' ? G.lv : level(me)) : 0, l: o }); }
  return async function (m) {
    seen = Date.now(); if (m.k === 'start') { stop(); run = true; /* ear: 듣기만 하는 연결은 마이크를 묻지 않는다 */ var why = m.ear ? '' : await ask(); if (!run) { stop(); return; } tm = setInterval(tick, 130); emit({ k: 'on', why: why }); }
    else if (m.k === 'stop') stop(); else if (!run) return; else if (m.k === 'out') heard(m.v); else if (m.k === 'mic') { var w = ''; if (m.on) { w = await ask(); if (!run) { stop(); return; } } mic = !!m.on && !w; if (track()) track().enabled = mic; emit({ k: 'mic', on: mic, why: w }); }
    else if (m.k === 'offer') offer(m.id, m.sid); else if (m.k === 'sig') got(m); else if (m.k === 'shut') shut(m.id); else if (m.k === 'mute') { var e = P.get(m.id); if (e) { e.mute = !!m.on; if (e.au) e.au.muted = e.mute; } }
    else if (m.k === 'play') { if (ctx && ctx.state !== 'running') ctx.resume().catch(function () {}); P.forEach(function (q) { if (q.au && q.au.paused) q.au.play().catch(function () {}); }); }
  };
}

  var frame = document.getElementById('game'), to = null, org = '', eng = null;
  /* 이 페이지 안에 열린 게임이 보낸 것인지 확인한다 */
  function inside(w) { try { for (var i = 0; w && i < 5; i++) { if (w === frame.contentWindow) return true; if (w === w.parent) return false; w = w.parent; } } catch (e) {} return false; }
  window.addEventListener('message', function (e) {
    var m = e.data; if (!m || m.cutie !== 'voice' || !/^https:\/\/[a-z0-9-]+\.googleusercontent\.com$/.test(e.origin) || !inside(e.source)) return;
    if (m.k === 'hello') { if (eng && to !== e.source) eng({ k: 'stop' }); to = e.source; org = e.origin; to.postMessage({ cutie: 'voice', k: 'hi', v: 2 }, org); return; }
    if (e.source !== to) return;
    if (!eng) eng = CutieVoice(function (o) { o.cutie = 'voice'; try { to.postMessage(o, org); } catch (x) {} });
    eng(m);
  });
})();
