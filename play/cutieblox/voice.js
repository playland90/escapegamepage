/* 큐티블록스 음성 채팅의 마이크 담당.
   앱스 스크립트 안에서는 마이크가 막혀 있어서, 이 페이지가 마이크와 친구 사이의 연결만 대신 맡는다.
   게임이 보낸 부탁만 듣고, 목소리는 저장하지 않는다. */
(function () {
'use strict';
function CutieVoice(emit) {
  var P = new Map(), stream = null, ctx = null, me = null, mic = false, run = false, tm = 0, buf = new Uint8Array(256), seen = 0;
  var ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
  var track = function () { return stream ? stream.getAudioTracks()[0] || null : null; };
  function meter(st) { try { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state !== 'running') ctx.resume().catch(function () {}); var s = ctx.createMediaStreamSource(st), a = ctx.createAnalyser(); a.fftSize = 512; s.connect(a); return a; } catch (e) { return null; } }
  function level(a) { if (!a) return 0; a.getByteTimeDomainData(buf); var m = 0; for (var i = 0; i < buf.length; i++) { var v = Math.abs(buf[i] - 128); if (v > m) m = v; } return Math.min(1, m / 60); }
  async function ask() {
    if (track() && track().readyState === 'live') return ''; if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return 'none';
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: false }); } catch (e) { var p = document.permissionsPolicy || document.featurePolicy, shut = false; try { shut = !!(p && p.allowsFeature && !p.allowsFeature('microphone')); } catch (x) {} return shut ? 'policy' : e.name === 'NotFoundError' || e.name === 'DevicesNotFoundError' ? 'nodev' : e.name === 'NotReadableError' ? 'busy' : 'deny'; }
    var t = track(); t.enabled = mic; t.onended = function () { stream = null; me = null; mic = false; emit({ k: 'mic', on: false, lost: true }); }; me = meter(stream); P.forEach(function (e) { if (e.tr) e.tr.sender.replaceTrack(t).catch(function () {}); }); return '';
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
  async function offer(id, sid) { var e = make(id, sid); try { e.tr = e.pc.addTransceiver('audio', { direction: 'sendrecv' }); await e.tr.sender.replaceTrack(track()); await e.pc.setLocalDescription(await e.pc.createOffer()); await ready(e.pc); slim(e); if (P.get(id) === e) emit({ k: 'sig', id: id, sid: sid, t: 'o', sdp: e.pc.localDescription.sdp }); } catch (x) { emit({ k: 'state', id: id, sid: sid, st: 'failed' }); } }
  async function got(m) {
    if (m.t === 'o') { var e = make(m.id, m.sid); try { await e.pc.setRemoteDescription({ type: 'offer', sdp: m.sdp }); e.tr = e.pc.getTransceivers()[0]; e.tr.direction = 'sendrecv'; await e.tr.sender.replaceTrack(track()); await e.pc.setLocalDescription(await e.pc.createAnswer()); await ready(e.pc); slim(e); if (P.get(m.id) === e) emit({ k: 'sig', id: m.id, sid: m.sid, t: 'a', sdp: e.pc.localDescription.sdp }); } catch (x) { emit({ k: 'state', id: m.id, sid: m.sid, st: 'failed' }); } }
    else { var q = P.get(m.id); if (q && q.sid === m.sid && q.pc.signalingState === 'have-local-offer') q.pc.setRemoteDescription({ type: 'answer', sdp: m.sdp }).catch(function () { emit({ k: 'state', id: m.id, sid: m.sid, st: 'failed' }); }); }
  }
  function stop() { run = false; mic = false; clearInterval(tm); Array.from(P.keys()).forEach(shut); if (stream) stream.getTracks().forEach(function (t) { t.onended = null; t.stop(); }); stream = me = null; if (ctx) { ctx.close().catch(function () {}); ctx = null; } }
  function tick() { if (Date.now() - seen > 75000) { stop(); return; } var o = {}; P.forEach(function (e, id) { o[id] = e.mute ? 0 : level(e.an); }); emit({ k: 'lv', me: mic ? level(me) : 0, l: o }); }
  return async function (m) {
    seen = Date.now(); if (m.k === 'start') { stop(); run = true; var why = await ask(); if (!run) { stop(); return; } tm = setInterval(tick, 130); emit({ k: 'on', why: why }); }
    else if (m.k === 'stop') stop(); else if (!run) return; else if (m.k === 'mic') { var w = ''; if (m.on) { w = await ask(); if (!run) { stop(); return; } } mic = !!m.on && !w; if (track()) track().enabled = mic; emit({ k: 'mic', on: mic, why: w }); }
    else if (m.k === 'offer') offer(m.id, m.sid); else if (m.k === 'sig') got(m); else if (m.k === 'shut') shut(m.id); else if (m.k === 'mute') { var e = P.get(m.id); if (e) { e.mute = !!m.on; if (e.au) e.au.muted = e.mute; } }
    else if (m.k === 'play') { if (ctx && ctx.state !== 'running') ctx.resume().catch(function () {}); P.forEach(function (q) { if (q.au && q.au.paused) q.au.play().catch(function () {}); }); }
  };
}

  var frame = document.getElementById('game'), to = null, org = '', eng = null;
  /* 이 페이지 안에 열린 게임이 보낸 것인지 확인한다 */
  function inside(w) { try { for (var i = 0; w && i < 5; i++) { if (w === frame.contentWindow) return true; if (w === w.parent) return false; w = w.parent; } } catch (e) {} return false; }
  window.addEventListener('message', function (e) {
    var m = e.data; if (!m || m.cutie !== 'voice' || !/^https:\/\/[a-z0-9-]+\.googleusercontent\.com$/.test(e.origin) || !inside(e.source)) return;
    if (m.k === 'hello') { if (eng && to !== e.source) eng({ k: 'stop' }); to = e.source; org = e.origin; to.postMessage({ cutie: 'voice', k: 'hi' }, org); return; }
    if (e.source !== to) return;
    if (!eng) eng = CutieVoice(function (o) { o.cutie = 'voice'; try { to.postMessage(o, org); } catch (x) {} });
    eng(m);
  });
})();
