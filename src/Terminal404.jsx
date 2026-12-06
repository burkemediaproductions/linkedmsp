import React, {useEffect,useRef,useState} from 'react';
import data from './migrated-data.json';
import factoids from './console-factoids.json';
import './terminal404.css';

const helpText = `Available Commands:\n  help          Show this menu\n  list          View all services\n  contact       Contact Linked MSP\n  threat        Report an active threat\n  start         Begin service setup\n  factoid       Send a factoid\n  clear         Clear commands`;
const initialLines = [
  '> 404 ERROR - Page Not Found',
  "> The page you were looking for doesn't exist..."
];

export default function Terminal404(){
  const [history,setHistory] = useState([]);
  const [typed,setTyped] = useState('');
  const [ready,setReady] = useState(false);
  const [command,setCommand] = useState('');
  const [redirect,setRedirect] = useState('');
  const scrollArea = useRef(null);
  const inputRef = useRef(null);
  const redirectTimer = useRef(null);
  const sequence = useRef(0);
  const typingTimeout = useRef(null);

  useEffect(()=>{
    let cancelled=false;
    let line=0;
    let idx=0;
    const tick=()=>{
      if(cancelled)return;
      if(line>=initialLines.length){
        setHistory(old=>[...old,{type:'help',id:'help'}]);
        setTyped('');
        setReady(true);
        return;
      }
      idx++;
      setTyped(initialLines[line].slice(0,idx));
      if(idx>=initialLines[line].length){
        const text=initialLines[line];
        typingTimeout.current=setTimeout(()=>{
          if(cancelled)return;
          setHistory(old=>[...old,{type:'text',text,id:`intro-${line}`}]);
          line++;
          idx=0;
          setTyped('');
          typingTimeout.current=setTimeout(tick,220);
        },330);
      }else typingTimeout.current=setTimeout(tick,30);
    };
    typingTimeout.current=setTimeout(tick,280);
    return()=>{cancelled=true;clearTimeout(typingTimeout.current);clearTimeout(redirectTimer.current)};
  },[]);
  useEffect(()=>{if(ready)inputRef.current?.focus()},[ready]);
  useEffect(()=>{if(scrollArea.current)scrollArea.current.scrollTop=scrollArea.current.scrollHeight},[history,typed]);

  const append=(type,content)=>setHistory(old=>[...old,{type,...content,id:`entry-${++sequence.current}`}]);
  const run=(event)=>{
    event.preventDefault();
    const raw=command.trim();
    if(!raw)return;
    const cmd=raw.toLowerCase();
    setCommand('');
    if(cmd==='clear'){
      setHistory([]);
      setRedirect('');
      inputRef.current?.focus();
      return;
    }
    append('text',{text:`> ${raw}`});
    switch(cmd){
      case 'help': append('help',{});break;
      case 'list': append('services',{});break;
      case 'contact': append('contact',{});break;
      case 'factoid': {
        const fact=factoids[Math.floor(Math.random()*factoids.length)];
        append('factoid',{fact});break;
      }
      case 'threat':
      case 'start': {
        const target=cmd==='threat'?'/active-threat/?reason=urgent':'/get-started/';
        append('text',{text:cmd==='threat'?'🚨 Redirecting to Active Threat Response Page...':'🚀 Starting the onboarding flow... Redirecting to /get-started'});
        setRedirect(target);
        clearTimeout(redirectTimer.current);
        redirectTimer.current=setTimeout(()=>{window.location.assign(target)},1500);
        break;
      }
      default: append('text',{text:`Command not recognized: ${raw}. Type help for available commands.`});
    }
    inputRef.current?.focus();
  };
  const renderEntry=(entry)=>{
    switch(entry.type){
      case 'help': return <pre>{helpText}</pre>;
      case 'contact': return <div className="terminal-contact"><a href="tel:+18335465336">📞 (833) 546-5336</a><a href="mailto:info@linkedmsp.com">📧 info@linkedmsp.com</a><a href="/contact/">Open the contact page</a></div>;
      case 'services': return <div className="terminal-services">{data.groups.map(g=><div key={g.slug} className="terminal-service-group"><a href={`/services/${g.slug}/`}>{g.title}</a>{data.services.filter(s=>s.group===g.slug||s.group===g.title||s.group===String(g.id)).map(s=><a key={s.slug} href={`/services/${g.slug}/#${s.slug}`}>- {s.title}</a>)}</div>)}{data.services.some(s=>!s.group)&&<div className="terminal-service-group"><strong>Additional Services</strong>{data.services.filter(s=>!s.group).map(s=><a key={s.slug} href={`/service/${s.slug}/`}>- {s.title}</a>)}</div>}<a href="/services/">View all services</a></div>;
      case 'factoid': return <div className="terminal-factoid">🎉 Here's a factoid:<br/>“{entry.fact?.description||'No factoid available.'}” 🔐<br/>Source: {entry.fact?.source||'Linked MSP'}</div>;
      default: return <span>{entry.text}</span>;
    }
  };

  return <main className="terminal-wrapper" aria-label="Linked MSP interactive 404 console">
    <section className="terminal-shell" aria-label="Linked MSP Console">
      <div className="terminal-bar">
        <div className="dots" aria-hidden="true"><span className="dot red"/><span className="dot yellow"/><span className="dot green"/></div>
        <span className="terminal-title">Linked MSP Console</span>
      </div>
      <div className="terminal-body" ref={scrollArea} onClick={()=>inputRef.current?.focus()}>
        <div role="log" aria-live="off" aria-relevant="additions">
          {history.map(entry=><div className="terminal-line" key={entry.id}>{renderEntry(entry)}</div>)}
          {!ready&&<div className="terminal-line">{typed}<span className="terminal-cursor" aria-hidden="true">█</span></div>}
        </div>
        {ready&&<form className="terminal-line terminal-input-line" onSubmit={run} autoComplete="off">
          <label className="terminal-prompt" htmlFor="terminal-command">&gt;</label>
          <input id="terminal-command" ref={inputRef} spellCheck="false" autoComplete="off" value={command} onChange={e=>setCommand(e.target.value)} aria-label="Enter console command" />
          <span className="terminal-cursor" aria-hidden="true">█</span>
        </form>}
        {redirect&&<span className="terminal-sr-only" role="status">Opening {redirect}</span>}
      </div>
    </section>
  </main>;
}
