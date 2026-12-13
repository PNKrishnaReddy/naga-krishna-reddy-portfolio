import React,{useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import GitHubCalendar from 'react-github-calendar';
import {VscVscode} from "react-icons/vsc";
import {FaGithub,FaLinkedin,FaJava,FaReact,FaHtml5,FaCss3Alt,FaGitAlt,FaPython} from 'react-icons/fa';
import * as SimpleIcons from "react-icons/si";
import {FaLink,FaCubes,FaSmile,FaRunning} from "react-icons/fa";
import {SiJavascript,SiMongodb,SiMysql,SiGooglecolab,SiJupyter,SiTensorflow,SiScikitlearn,SiNumpy,SiPandas,SiOpencv} from 'react-icons/si';
import {profile as p,education,projects} from './data';
import './style.css';
const SiMediapipe=SimpleIcons.SiMediapipe||FaRunning, SiLangchain=SimpleIcons.SiLangchain||FaLink, SiGradio=SimpleIcons.SiGradio||FaCubes, SiHuggingface=SimpleIcons.SiHuggingface||FaSmile;
const nav=[['Home','home'],['About Me','about'],['Skills','skills'],['Projects','projects'],['Contact','contact'],['Resume','resume']];
const skills=[['Java',FaJava],['Python',FaPython],['JavaScript',SiJavascript],['HTML5',FaHtml5],['CSS3',FaCss3Alt],['React',FaReact],['MongoDB',SiMongodb],['MySQL',SiMysql]];
const aiSkills=[['TensorFlow',SiTensorflow],['Scikit-learn',SiScikitlearn],['NumPy',SiNumpy],['Pandas',SiPandas],['OpenCV',SiOpencv],['MediaPipe',SiMediapipe]];
const genAI=[['LangChain',SiLangchain],['Gradio',SiGradio],['Hugging Face',SiHuggingface]];
const concepts=['Large Language Models (LLMs)','Retrieval-Augmented Generation (RAG)','Machine Learning','Deep Learning','Ensemble Learning'];
const tools=[['Git',FaGitAlt],['GitHub',FaGithub],['VS Code',VscVscode],['Google Colab',SiGooglecolab],['Jupyter',SiJupyter]];
function SkillGrid({items,variant}){return <div className={"skillgrid "+variant}>{items.map(([name,Icon])=><div className="skill" key={name}><Icon aria-hidden="true"/><span>{name}</span></div>)}</div>}
function External({url,children,className='button secondary'}){return url?<a className={className} href={url} target="_blank" rel="noopener noreferrer">{children}</a>:<button className={className} disabled title="Link not yet added">{children} · Pending</button>}
function Section({id,title,children}){return <section id={id} className="section"><div className="eyebrow">PORTFOLIO / {id.toUpperCase()}</div><h2>{title}</h2>{children}</section>}
function App(){const [menu,setMenu]=useState(false),[more,setMore]=useState(false),[stats,setStats]=useState(null),[error,setError]=useState(false),[photoError,setPhotoError]=useState(false),[notice,setNotice]=useState('');
useEffect(()=>{let active=true;async function load(){try{const base='https://api.github.com/users/'+p.username;const r=await fetch(base);if(!r.ok)throw Error();const u=await r.json();let repos=[];for(let page=1;page<=Math.ceil(u.public_repos/100);page++){const res=await fetch(base+'/repos?per_page=100&page='+page);if(!res.ok)throw Error();repos.push(...await res.json())}if(active)setStats({repos:u.public_repos,stars:repos.reduce((s,r)=>s+r.stargazers_count,0),followers:u.followers})}catch{if(active)setError(true)}}load();return()=>{active=false}},[]);
function contact(e){e.preventDefault();const f=new FormData(e.currentTarget);const body=`Name: ${f.get('name')}\nEmail: ${f.get('email')}\n\n${f.get('message')}`;window.location.href=`mailto:${p.email}?subject=${encodeURIComponent('Portfolio enquiry')}&body=${encodeURIComponent(body)}`;setNotice('Your email application should open. Send the draft there to complete your message.')}
return <><header><nav><a className="brand" href="#home">NagaKrishnaReddy<span>.dev</span></a><button className="menu" aria-expanded={menu} aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>☰</button><div className={'navlinks '+(menu?'open':'')}>{nav.map(([label,id])=><a className={id==='resume'?'nav-resume':undefined} key={id} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}</div></nav></header><main>
<section id="home" className="hero"><div><div className="eyebrow">HELLO, I AM</div><h1>{p.name}, <span>MERN Stack Developer</span></h1><p>Computer Science and Engineering graduate with project experience in AI/ML and full-stack development. Building responsive web applications and practical machine learning solutions. Open to developer opportunities.</p><div className="actions" id="resume"><External url={p.resumeDrive||'/resume.pdf'} className="button primary">View Resume</External><a className="button secondary" href="/resume.pdf" download="NagaKrishnaReddy_Padala_Resume.pdf">Download Resume</a></div></div><div className="portrait-ring">{p.photo&&!photoError?<img className="portrait" src={p.photo} alt={p.name} onError={()=>setPhotoError(true)}/>:<div className="portrait placeholder"><span>KR</span><small>Photo unavailable</small></div>}</div></section>
<Section id="about" title="About me"><p className="intro">Based in {p.city}. Currently learning Python Full-Stack Development at NxtWave, with project experience in artificial intelligence, machine learning and full-stack development. Interested in building intelligent, practical software solutions.</p><h3>Education</h3><div className="timeline">{education.map(([date,title,school,grade])=><article key={date}><span className="date">{date}</span><h3>{title}</h3><p>{school} · {grade}</p></article>)}</div></Section>
<Section id="skills" title="Skills & tools"><h3>Tech Skills</h3><SkillGrid items={skills} variant="tech-grid"/><h3 className="ai-heading">AI, Machine Learning &amp; Generative AI</h3><div className="ai-layout"><div><h4>ML &amp; Deep Learning Libraries</h4><SkillGrid items={aiSkills} variant="ml-grid"/></div><div><h4>Generative AI Frameworks &amp; Tools</h4><SkillGrid items={genAI} variant="gen-grid"/></div></div><h4 className="concept-heading">AI &amp; ML Concepts</h4><div className="concepts">{concepts.map(name=><span key={name}>{name}</span>)}</div><h3>Developer Tools</h3><SkillGrid items={tools} variant="tools-grid"/></Section>
<Section id="projects" title="Selected projects"><div className="projects">{projects.slice(0,more?projects.length:3).map(project=><article className="project" key={project.title}><img src={project.image} alt="Illustrative project cover"/><div className="projectbody"><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.stack.map(t=><span key={t}>{t}</span>)}</div>{(project.github || project.demo) && (
    <div className="actions">
        {project.github && (
            <External url={project.github}>
                GitHub
            </External>
        )}

        {project.demo && (
            <External url={project.demo}>
                Demo / Video
            </External>
        )}
    </div>
)}</div></article>)}</div><button className="button secondary more" onClick={()=>setMore(!more)}>{more?'View less':'View more projects'}</button><h3>GitHub activity</h3><div className="stats">{stats?Object.entries(stats).map(([key,value])=><div key={key}><strong>{value}</strong><span>{key==='repos'?'Public repositories':key==='stars'?'Repository stars':'Followers'}</span></div>):<p>{error?'GitHub statistics unavailable. Try again later.':'Loading GitHub statistics…'}</p>}</div><div className="calendar"><GitHubCalendar username={p.username} colorScheme="light" blockSize={11} fontSize={12}/></div><External url={p.github}>View GitHub profile</External></Section>
<Section id="contact" title="Contact"><p className="contact-intro">Open to Full-Stack Developer roles, AI/ML opportunities and internships. Reach out any time.</p><div className="contactgrid"><div className="contactcards">{[['LinkedIn',p.linkedin,p.linkedin.replace('https://www.','')],['GitHub',p.github,p.github.replace('https://','')],['Email','mailto:'+p.email,p.email],['Phone','tel:'+p.phone.replace(/\s/g,''),p.phone]].map(([label,url,value])=><a className="contactcard" key={label} href={url} target={url.startsWith('https:')?'_blank':undefined} rel="noopener noreferrer"><span>{label}</span><strong>{value}</strong></a>)}</div><form className="contactform" onSubmit={contact}><h3>Send a message</h3><label>Name<input name="name" required autoComplete="name"/></label><label>Email<input name="email" type="email" required autoComplete="email"/></label><label>Message<textarea name="message" required rows="5"/></label><button className="button primary" type="submit">Send Message</button><p className="note" role="status">{notice||'Opens your email application to send the message.'}</p></form></div></Section></main><footer>© {new Date().getFullYear()} {p.name}</footer></>}
createRoot(document.getElementById('root')).render(<App/>);
