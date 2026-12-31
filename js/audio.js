/* =============================================================
   3. VOICE
============================================================= */
const LANGTAG={es:'es-ES',en:'en-US',de:'de-DE',nb:'nb-NO'};
const IS_ANDROID=/Android/i.test(navigator.userAgent);
let voices=[],speechReady=false,keepAlive=null,lang='de';
try{const saved=localStorage.getItem('sl_current_lang');if(ALL_LANGS.includes(saved))lang=saved;}catch(e){}
let localVoiceNames={},localVoice=null;
const PACK_VOICE_NAMES={de:'Thorsten',en:'LJ Speech',nb:'Talesyntese'};
const voicePack=typeof RECORDED_VOICES!=='undefined'&&/^https?:$/.test(location.protocol)?RECORDED_VOICES:{};
const voiceName=L=>localVoiceNames[L]||(voicePack[L]&&PACK_VOICE_NAMES[L]);
let recordedVoice=null;
let voiceCue=0;
if(location.protocol==='http:'&&['127.0.0.1','localhost'].includes(location.hostname)){
  fetch('./_voice/status',{cache:'no-store'}).then(response=>response.ok?response.json():{})
    .then(names=>{localVoiceNames=names;markGear();if(activeTab==='parent')renderVoices();}).catch(()=>{});
}
function voiceBusy(){
  if(localVoice||townVoice||recordedVoice)return true;
  try{return speechSynthesis.speaking||speechSynthesis.pending;}catch(e){return false;}
}
/* Run fn once the voice has finished talking: at least minMs from now, at most maxMs (some browsers never
   report the end). Quiet must hold for two checks in a row, so the short pause between two chained lines
   (sayBridge, sayWordBridge) does not count as the end. Returns a handle: h.cancel() stops it. */
function afterVoice(fn,minMs=0,maxMs=14000){
  const t0=Date.now();let id=0,off=false,quiet=0;
  const tick=()=>{if(off)return;quiet=voiceBusy()?0:quiet+1;
    if(quiet>=2||Date.now()-t0>=maxMs){off=true;fn();}else id=setTimeout(tick,200);};
  id=setTimeout(tick,Math.max(minMs,450));
  return {cancel(){off=true;clearTimeout(id);}};
}
function stopVoice(){
  if(localVoice){
    const current=localVoice;localVoice=null;current.request.abort();
    if(current.source){current.source.onended=null;try{current.source.stop();}catch(e){}}
    if(current.player){
      current.player.onended=null;current.player.onerror=null;current.player.pause();
      current.player.removeAttribute('src');current.player.load();
    }
  }
  if(recordedVoice){
    const current=recordedVoice;recordedVoice=null;
    clearTimeout(current.timeout);
    current.request?.abort();
    if(current.source){current.source.onended=null;try{current.source.stop();}catch(e){}}
    if(current.player){
      current.player.onended=null;current.player.onerror=null;current.player.pause();
      current.player.removeAttribute('src');current.player.load();
    }
  }
  stopTownVoice();
  try{speechSynthesis.cancel();}catch(e){}
}
function speakLocal(text,rate,L,done,fallback){
  const context=ac();
  stopVoice();
  const request=new AbortController(),current={request,source:null,player:null};
  localVoice=current;
  const speed=Math.max(0.35,Math.min(1.3,rate||0.72));
  const started=()=>{speechReady=true;hideWarn();if(done)done('start');};
  const ended=()=>{if(localVoice===current){stopVoice();if(done)done('local-end');}};
  const failed=()=>{
    if(localVoice!==current)return;
    stopVoice();fallback();
  };
  async function playMedia(){
    const query=new URLSearchParams({language:L,text,speed});
    current.player=new Audio('./_voice/play?'+query);
    current.player.onended=ended;current.player.onerror=failed;
    await current.player.play();
    if(localVoice===current)started();
  }
  if(!context){playMedia().catch(failed);return;}
  async function play(bytes){
    if(localVoice!==current)return;
    let buffer;
    try{buffer=await context.decodeAudioData(bytes);}catch(e){}
    if(localVoice!==current)return;
    if(buffer){
      const source=context.createBufferSource();
      current.source=source;
      source.buffer=buffer;source.connect(context.destination);
      source.onended=ended;source.start();started();return;
    }
    await playMedia();
  }
  fetch('./_voice/say',{
    method:'POST',headers:{'Content-Type':'application/json'},signal:request.signal,
    body:JSON.stringify({language:L,text,speed})
  }).then(response=>{
    if(!response.ok)throw new Error('Voice unavailable');
    return response.arrayBuffer();
  }).then(play).catch(failed);
}
/* Lines that differ only in capitals, quotes or a closing "!" / "." share one clip.
   A question mark stays, because a question is spoken differently. */
const clipKey=text=>text.toLowerCase().replace(/[.!…,;:–—„“”«»"]/g,' ').replace(/\s+/g,' ').trim();
const clipIndexes={};
function clipIndex(L){
  if(clipIndexes[L])return clipIndexes[L];
  const index=new Map(),bank=voicePack[L]||{};
  const put=(line,src)=>{const k=clipKey(line);if(k&&!index.has(k))index.set(k,src);};
  for(const line in bank)put(line,'voice-pack/'+bank[line]);
  if(L==='de'&&typeof CITY_DE_CLIPS!=='undefined')for(const line in CITY_DE_CLIPS)put(line,'town-audio/'+CITY_DE_CLIPS[line]+'.mp3');
  return clipIndexes[L]=index;
}
/* "Der kleine rote Dino" + "springt": the fewest recorded pieces that make up the line,
   at most five. Single words count only when they are real words, not stray letters. */
function clipPieces(text,L){
  const index=clipIndex(L),words=clipKey(text).split(' '),best=[[]];
  for(let end=1;end<=words.length;end++){
    for(let start=0;start<end;start++){
      if(!best[start]||best[start].length>=5)continue;
      const part=words.slice(start,end).join(' '),src=index.get(part)||(end===words.length&&start?index.get(part.replace(/[?¿]+$/,'')):undefined);   // "… and the scarf?"
      if(!src||(end-start===1&&words.length>1&&part.length<2))continue;
      if(!best[end]||best[start].length+1<best[end].length)best[end]=[...best[start],src];
    }
  }
  return best[words.length]||[];
}
const clipMemo=new Map();
function recordedClips(text,L){
  if(typeof text!=='string'||!voicePack[L])return [];
  const key=L+'\0'+text;
  if(!clipMemo.has(key)){
    if(clipMemo.size>400)clipMemo.clear();
    clipMemo.set(key,findClips(text,L));
  }
  return [...clipMemo.get(key)];
}
function findClips(text,L){
  const bank=voicePack[L];
  const exact=line=>{
    const clip=Object.prototype.hasOwnProperty.call(bank,line)&&bank[line];
    if(clip)return 'voice-pack/'+clip;
    const town=L==='de'&&typeof CITY_DE_CLIPS!=='undefined'&&Object.prototype.hasOwnProperty.call(CITY_DE_CLIPS,line)&&CITY_DE_CLIPS[line];
    return town?'town-audio/'+town+'.mp3':null;
  };
  const flipCase=s=>s?(s[0]===s[0].toUpperCase()?s[0].toLowerCase():s[0].toUpperCase())+s.slice(1):'';
  const lookup=line=>{
    const clean=line.trim();
    if(!clean)return null;
    const direct=exact(clean);
    if(direct)return [direct];
    const bare=clean.replace(/[.!…]+$/,'').trim();
    for(const cand of [bare,flipCase(clean),flipCase(bare)]){
      if(!cand||cand===clean)continue;
      const hit=exact(cand);
      if(hit)return [hit];
    }
    const loose=clipIndex(L).get(clipKey(clean));
    if(loose)return [loose];
    if(typeof NUMWORD!=='undefined'&&NUMWORD[L]){
      const di=NUMWORD[L].indexOf(bare.toLowerCase());
      if(di>=0){const dh=exact(String(di));if(dh)return [dh];}
    }
    const words=clean.split(/\s+/);
    if(words.length>=3){
      const head=exact(words.slice(0,2).join(' '));
      const tail=head&&lookup(words.slice(2).join(' '));
      if(head&&tail)return [head,...tail];
    }
    return null;
  };
  const line=text.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]+[.!]?/gu,'').trim().replace(/\s+/g,' '),hit=lookup(line);   // a picture has no sound
  if(hit)return hit;
  // Feedback sometimes joins independently recorded sentences (or a praise + multi-sentence clip).
  const sentences=(line.match(/[^.!?…]+(?:[.!?…]+|$)/g)||[]).map(s=>s.trim()).filter(Boolean);
  if(sentences.length<2)return clipPieces(line,L);
  const clips=[];
  for(let i=0;i<sentences.length;){
    let matched=null,next=i+1;
    for(let j=sentences.length;j>i+1;j--){
      const joined=sentences.slice(i,j).join(' ');
      const direct=exact(joined)||(j===i+2&&exact(sentences[i].replace(/!+$/,'.')+' '+sentences[i+1]));
      if(direct){matched=[direct];next=j;break;}
    }
    if(!matched)matched=lookup(sentences[i]);
    if(!matched)matched=clipPieces(sentences[i],L);
    if(!matched.length)return clipPieces(line,L);
    clips.push(...matched);
    i=next;
  }
  return clips;
}
/* Recordings fetched before they are needed: the next question and the answers of the current one are loaded while
   he is still looking at the pictures. Once stored on the device (sw.js) they start without a pause. */
const WARMED=new Set();
function warmClips(clips){
  if(navigator.connection&&navigator.connection.saveData)return;
  for(const u of clips)if(!WARMED.has(u)){WARMED.add(u);fetch(u,{priority:'low'}).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).catch(()=>WARMED.delete(u));}
}
function warmVoice(lines,L){for(const t of lines)if(t)warmClips(recordedClips(t,L||lang));}
/* The next question of a game, chosen one round early so that its recording is ready. It is only used if it still
   fits (ok), so a missed word that is due, another language or another category always go first. */
const AHEAD={};
function aheadTake(game,ok){const a=AHEAD[game];delete AHEAD[game];return a&&a.l===lang&&ok(a.it)?a.it:null;}
function aheadSet(game,it,line){if(!it)return;AHEAD[game]={it,l:lang};warmVoice([line]);}
function speakRecorded(clips,rate,done,fallback){
  warmClips(clips.slice(1));
  const context=ac();
  stopVoice();
  const state={timeout:null,source:null,player:null,request:null};
  recordedVoice=state;
  const speed=Math.max(0.5,Math.min(1.6,(rate||0.72)/0.8));
  const failed=()=>{
    if(recordedVoice!==state)return;
    stopVoice();fallback();
  };
  const next=async index=>{
    if(recordedVoice!==state)return;
    if(index>=clips.length){stopVoice();if(done)done('local-end');return;}
    state.source=null;
    state.timeout=setTimeout(failed,2500);
    let buffer;
    if(context&&context.state==='running'){
      state.request=new AbortController();
      try{
        const response=await fetch(clips[index],{signal:state.request.signal});
        if(response.ok)buffer=await context.decodeAudioData(await response.arrayBuffer());
      }catch(e){}
    }
    if(recordedVoice!==state)return;
    const onend=()=>next(index+1).catch(failed);
    if(buffer){
      const source=context.createBufferSource();
      state.source=source;
      source.buffer=buffer;source.playbackRate.value=speed;source.connect(context.destination);
      source.onended=onend;source.start();
    }else{
      const player=state.player||new Audio();
      state.player=player;player.src=clips[index];
      player.playbackRate=speed;player.onended=onend;player.onerror=failed;
      await player.play();
    }
    if(recordedVoice!==state)return;
    clearTimeout(state.timeout);
    speechReady=true;hideWarn();if(index===0&&done)done('start');
  };
  next(0).catch(failed);
}
function loadVoices(){try{voices=speechSynthesis.getVoices()||[];}catch(e){}}
if('speechSynthesis' in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices;}
/* Voice quality is whatever the device has installed. Prefer, in order:
   the voice chosen in the parent panel; Apple "Premium"/"Enhanced" and
   Siri voices; Google/Microsoft neural or online voices. Never Apple's
   novelty voices (Albert, Bubbles, Zarvox…) or the eSpeak/Pico robots. */
const NOVELTY=/\b(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|junior|ralph|fred|kathy|deranged|hysterical|pipe organ|grandpa|grandma|rocko|shelley|reed|sandy|eddy|flo)\b/;
function voiceScore(v,L){
  const n=((v.name||'')+' '+(v.voiceURI||'')).toLowerCase(),l=(v.lang||'').replace('_','-').toLowerCase();let s=0;
  if(/premium/.test(n))s+=14; if(/enhanced|erweitert|mejorad/.test(n))s+=10; if(/siri/.test(n))s+=9;
  if(/neural|natural|wavenet|online/.test(n))s+=8; if(/google/.test(n))s+=5; if(!v.localService)s+=4;
  if(l===LANGTAG[L||lang].toLowerCase())s+=3; if(/compact|espeak|pico/.test(n))s-=10; if(NOVELTY.test(n))s-=30;
  return s;
}
function voiceLang(v){return (v.lang||'').replace('_','-').toLowerCase();}
/* Norwegian: a nb-NO voice first, then a generic no voice, then Nynorsk. */
function langVoices(L){L=L||lang;
  if(!voices.length) loadVoices();
  const pref=L==='nb'?['nb','no','nn']:[L];
  let hit=[];
  for(const p of pref){
    hit=voices.filter(v=>v.lang&&(voiceLang(v)===p||voiceLang(v).startsWith(p+'-')));
    if(hit.length)break;
  }
  return hit.sort((a,b)=>voiceScore(b,L)-voiceScore(a,L));
}
function pickVoice(L){L=L||lang;
  const list=langVoices(L);let want='';try{want=localStorage.getItem('sl_voice_'+L)||'';}catch(e){}
  return (want&&list.find(v=>v.voiceURI===want))||list[0]||null;
}
function utter(text,isRetry,rate,L,done){
  L=L||lang;
  if(typeof text!=='string'||!text.trim()){if(done)done('error');return;}
  const native=()=>utterNative(text,isRetry,rate,L,done);
  const packaged=()=>{
    const clips=recordedClips(text,L);
    if(clips.length)speakRecorded(clips,rate,done,native);
    else if(L==='de'&&activeTab==='city'&&townClips(text).length){
      speakTownGerman(text,()=>{if(done)done('local-end');});
    }else native();
  };
  if(localVoiceNames[L])speakLocal(text,rate,L,done,packaged);
  else packaged();
}
function utterNative(text,isRetry,rate,L,done){
  const v=pickVoice(L);
  if(!v||!('speechSynthesis' in window)){
    showWarn();if(done)done('error');return;
  }
  const synth=speechSynthesis;
  const tab=activeTab,language=lang,generation=bridgeGen;
  const u=new SpeechSynthesisUtterance(text);
  u.lang=(v&&v.lang)||LANGTAG[L||lang]||'nb-NO'; u.rate=rate||0.72; u.pitch=1.0; u.volume=1;
  if(v) u.voice=v;
  u.onstart=()=>{speechReady=true;hideWarn();clearInterval(keepAlive);
    keepAlive=setInterval(()=>{try{synth.resume();}catch(e){}},4000);
    if(typeof done==='function')done('start');};
  u.onend=()=>{clearInterval(keepAlive); if(typeof done==='function')done('end');};
  u.onerror=e=>{clearInterval(keepAlive);
    if(e&&(e.error==='interrupted'||e.error==='canceled')){if(typeof done==='function')done('interrupted');return;}
    showWarn(); if(typeof done==='function')done('error');};
  try{synth.resume();synth.speak(u);}catch(e){showWarn();if(typeof done==='function')done('error');return;}
  if(!isRetry) setTimeout(()=>{
    if(activeTab===tab&&lang===language&&bridgeGen===generation&&!synth.speaking&&!synth.pending){loadVoices();
      const u2=new SpeechSynthesisUtterance(text);
      u2.lang=u.lang;u2.rate=u.rate;u2.pitch=u.pitch;u2.volume=u.volume;
      if(u.voice)u2.voice=u.voice;
      u2.onstart=u.onstart;u2.onend=u.onend;u2.onerror=u.onerror;
      try{synth.resume();synth.speak(u2);}catch(e){}}
  },450);
}
let rewardOpen=false;                 // while the prize pop-up is up, nothing else talks over it
let appStarted=false;                 // nothing is spoken before the "tap to start" (no letters chattering behind the start screen)
let townVoice=null;
function stopTownVoice(){
  if(!townVoice)return;
  townVoice.onended=null;townVoice.onerror=null;townVoice.pause();
  townVoice=null;
}
function townClips(text){
  if(typeof CITY_DE_CLIPS==='undefined'||typeof text!=='string')return [];
  const words=text.trim().split(/\s+/),clips=[];
  for(let start=0;start<words.length;){
    let end=words.length,id;
    for(;end>start;end--){
      const line=words.slice(start,end).join(' ');
      if(Object.prototype.hasOwnProperty.call(CITY_DE_CLIPS,line)){id=CITY_DE_CLIPS[line];break;}
    }
    if(!id)return [];
    clips.push(id);start=end;
  }
  return clips;
}
function speakTownGerman(text,done){
  stopTownVoice();
  try{window.speechSynthesis?.cancel();}catch(e){}
  const clips=townClips(text);
  // The system is a fallback only if it can actually speak German.
  const fallback=()=>{
    if(activeTab==='city'&&pickVoice('de')&&'speechSynthesis' in window){
      utterNative(text,true,0.8,'de',event=>{if(event==='end'&&done)done();});
    }
  };
  if(!clips.length){fallback();return;}
  const player=new Audio();
  townVoice=player;
  const failed=()=>{
    if(townVoice!==player)return;
    stopTownVoice();fallback();
  };
  function next(){
    if(townVoice!==player)return;
    const id=clips.shift();
    if(!id){stopTownVoice();if(done)done();return;}
    player.src='town-audio/'+id+'.mp3';
    player.play().catch(failed);
  }
  player.onended=next;
  player.onerror=failed;
  next();
}
function sayAt(text,rate,force){
  bridgeStop();
  if(!appStarted) return;
  if(rewardOpen&&!force) return;
  voiceCue++;
  try{
    const busy=voiceBusy();
    if(busy)stopVoice();
    const usesRecording=typeof text==='string'&&recordedClips(text,lang).length;
    if(!localVoiceNames[lang]&&!usesRecording&&(busy||IS_ANDROID)){
      const tab=activeTab,language=lang,generation=bridgeGen;
      setTimeout(()=>{if(activeTab===tab&&lang===language&&bridgeGen===generation)utter(text,false,rate,language);},130);
    }else utter(text,false,rate,lang);
  }catch(e){showWarn();}
}
function say(text){ sayAt(text,0.72); }
/* Word bridge: the same word in each ticked language, current language first,
   each with its own voice. Lessons stay monolingual; this is only for
   collecting and celebrating. sl_bridge is separate from sl_langs. */
var BRIDGE=['de','en','es'];
/* the flags offered next to a word: the bridge languages (set by a parent), minus the one being spoken */
function flagLangs(){return ALL_LANGS.filter(c=>c!==lang&&(BRIDGE||[]).includes(c));}
let bridgeGen=0,bridgeTimer=0,chainWatch=0;
function bridgeStop(){bridgeGen++;clearTimeout(bridgeTimer);clearTimeout(chainWatch);const el=document.getElementById('bridgeTag');if(el)el.classList.remove('on');}
/* How long a line may take. Generous on purpose: a new language voice on
   iPhone can spend a second just starting, and a too-short timer was cutting
   the second and third names off. The cap only moves the chain on if the
   phone never says the line ended; it does not call cancel(). */
function chainBudget(text){return Math.min(16000,2400+String(text||'').length*120);}
/* Speak one line and call done after it has really finished, plus a short
   pause. Does not cancel whatever is already speaking. An onend that arrives
   before the voice could have said the words (an iOS quirk) is ignored. */
function speakChained(text,L,rate,done,gen){
  gen=gen||bridgeGen;
  let settled=false,didStart=false,startedAt=0,extra=0;
  const finish=()=>{
    if(settled||gen!==bridgeGen)return;
    settled=true;clearTimeout(chainWatch);
    bridgeTimer=setTimeout(()=>{if(gen===bridgeGen&&done)done();},320);
  };
  const arm=ms=>{
    clearTimeout(chainWatch);
    chainWatch=setTimeout(()=>{
      if(settled||gen!==bridgeGen)return;
      const speaking=voiceBusy();
      if(speaking&&extra<4){extra++;arm(1500);return;} // still talking: wait, never cancel
      finish();
    },ms);
  };
  utter(text,true,rate,L,why=>{
    if(gen!==bridgeGen||settled)return;
    if(why==='start'){didStart=true;startedAt=performance.now();return;}
    if(why==='interrupted')return;
    if(why==='local-end'){finish();return;}
    if(why==='end'){
      const elapsed=didStart?performance.now()-startedAt:0;
      if(!didStart||elapsed<240)return; // too early to be the real end
      finish();
    }else finish(); // the engine could not speak it
  });
  arm(chainBudget(text));
}
/* A new line the child just asked for. If something is already talking,
   stop that, then wait a moment: on iPhone, speak() straight after cancel()
   is itself cut off. */
function speakFresh(text,L,rate,done){
  if(!appStarted)return;
  voiceCue++;
  const busy=voiceBusy();
  bridgeStop();
  if(busy)stopVoice();
  if(localVoiceNames[L]||(typeof text==='string'&&recordedClips(text,L).length)){
    speakChained(text,L,rate,done,bridgeGen);return;
  }
  const gen=bridgeGen;
  bridgeTimer=setTimeout(()=>{
    if(gen!==bridgeGen)return;
    speakChained(text,L,rate,done||function(){},gen);
  },busy?200:0);
}
function bridgeOrder(prefer){
  prefer=prefer||lang;
  const list=['es','en','de','nb'].filter(c=>(BRIDGE||[]).includes(c));
  const rest=list.filter(c=>c!==prefer);
  if(list.includes(prefer))return [prefer,...rest];
  return list.length?list:[prefer];
}
function sayWordBridge(words,opt){
  opt=opt||{};
  if(!appStarted)return;
  if(rewardOpen&&!opt.force)return;
  const prefer=opt.prefer||lang;
  const tidy=s=>(s||'').replace(/^[¡¿\s]+/,'').replace(/[!?¡¿.\s]+$/,'').trim();
  const seq=[];
  bridgeOrder(prefer).forEach(L=>{
    const name=tidy(words&&words[L]);
    if(!name&&!(opt.lead&&L===prefer))return;
    seq.push({L,speak:(opt.lead&&L===prefer)?opt.lead:name,label:name||opt.lead});
  });
  if(opt.lead&&!seq.some(s=>s.L===prefer))seq.unshift({L:prefer,speak:opt.lead,label:tidy(words&&words[prefer])||opt.lead});
  if(!seq.length)return;
  voiceCue++;
  const busy=voiceBusy();
  bridgeStop();
  const gen=bridgeGen;
  /* Only the line he just left is cancelled, and not in the same breath as
     the next speak(): iPhone applies cancel() late and chops the new voice. */
  if(busy)stopVoice();
  const tag=document.getElementById('bridgeTag');
  const step=i=>{
    if(gen!==bridgeGen)return;
    if(i>=seq.length){if(tag)tag.classList.remove('on');if(opt.then)opt.then();return;}
    const s=seq[i];
    if(tag){tag.innerHTML=languageFlag(s.L);tag.append(' '+s.label);tag.classList.add('on');}
    speakChained(s.speak,s.L,0.72,()=>step(i+1),gen);
  };
  bridgeTimer=setTimeout(()=>{if(gen===bridgeGen)step(0);},busy?200:0);
}
/* "Hund… perro": the word in the current language, then the Spanish word read by a Spanish voice */
function sayBridge(own,es,rate){
  if(!appStarted||rewardOpen)return;
  speakFresh(own,lang,rate||0.72,()=>{if(!rewardOpen)speakChained(es,'es',rate||0.72);});
}
function showWarn(msg){
  const w=document.getElementById('voiceWarn');
  w.textContent=msg||{
    es:'🔇 Sin voz. Ajustes → Idiomas → Síntesis de voz → instala la voz. Sube el volumen multimedia.',
    en:'🔇 No voice. Settings → Languages → Text-to-speech → install voice data. Raise the media volume.',
    de:'🔇 Keine Stimme. Einstellungen → Sprachen → Sprachausgabe → Sprachdaten installieren. Medienlautstärke erhöhen.',
    nb:'🔇 Ingen stemme. Installer en norsk stemme i enhetens innstillinger, og sjekk lydstyrken.'}[lang];
  w.style.display='block';
}
function hideWarn(){document.getElementById('voiceWarn').style.display='none';}

/* =============================================================
   4. SOUND FX
============================================================= */
let AC=null;
function ac(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();
  if(AC.state==='suspended'){const p=AC.resume();if(p&&p.catch)p.catch(function(){});}}catch(e){} return AC;}
function beep(f,when,dur=0.14,type='triangle',vol=0.22){
  const a=ac(); if(!a)return;
  const o=a.createOscillator(),g=a.createGain();
  o.type=type;o.frequency.value=f;o.connect(g);g.connect(a.destination);
  const t=a.currentTime+when;
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.start(t);o.stop(t+dur+0.02);
}
function noise(dur=0.25,vol=0.16){
  const a=ac(); if(!a)return;
  const n=Math.floor(a.sampleRate*dur),buf=a.createBuffer(1,n,a.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.5);
  const s=a.createBufferSource();s.buffer=buf;
  const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=1400;
  const g=a.createGain();g.gain.value=vol;
  s.connect(f);f.connect(g);g.connect(a.destination);s.start();
}
const blip=()=>beep(900+Math.random()*220,0,0.05,'square',0.07);
const strokeDone=()=>{beep(520,0,0.1,'square',0.16);beep(780,0.08,0.16,'square',0.16);noise(0.15,0.08);};
const bigWin=()=>{[392,523,659,784,1047].forEach((f,i)=>beep(f,i*0.09,0.3,'square',0.2));noise(0.5,0.22);};
const nope=()=>{beep(150,0,0.14,'sawtooth',0.10);if(typeof mascot==='function')mascot('hmm',1400);};
