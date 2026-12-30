import {Download,Github,Linkedin,Mail,Phone} from 'lucide-react'
import Nav from './components/Nav'
import Projects from './components/Projects'
import {links,skills} from './data'
import photo from './assets/vamshi.jpg'
import resume from './assets/resume.pdf'
const Social=()=><>{[[Github,'GitHub',links.github],[Linkedin,'LinkedIn',links.linkedin]].map(([I,n,h])=><a key={n} className="btn" href={h} target="_blank" rel="noreferrer" aria-label={n}><I size={20}/></a>)}</>
const Block=({id,title,children})=><section id={id} className="sec grid md:grid-cols-[18rem_1fr] gap-8"><h2>{title}</h2><div>{children}</div></section>
export default function App(){return <div id="top"><Nav/><main>
<section className="max-w-[68rem] mx-auto px-5 py-14 grid md:grid-cols-[1.4fr_1fr] gap-10 items-center">
<div><h1 className="text-[clamp(3.5rem,11vw,8rem)] font-extrabold">Vamshi Jakkali</h1>
<p className="text-2xl mt-4 text-tag">Java Full Stack Developer</p>
<p className="mt-3 max-w-lg text-moss">I build web applications with Spring Boot, React and MySQL. I graduated in Information Technology in 2026 and I'm looking for an entry-level software engineering role.</p>
<div className="flex flex-wrap gap-3 mt-7"><a className="btn bg-tag text-ink border-tag" href="#projects">View projects</a><a className="btn" href={resume} download="Vamshi_Jakkali_Resume.pdf"><Download size={18}/>Download resume</a><Social/></div></div>
<img src={photo} alt="Vamshi Jakkali at his desk with a laptop" className="w-full max-w-sm mx-auto border-[10px] border-bone rotate-2"/></section>
<Block id="about" title="About me"><p className="text-xl">I'm a developer from Hyderabad interested in software development, Java full stack, AI, machine learning and generative AI.</p>
<p className="mt-4 text-moss">I learn by building complete applications: model the data, design the API, then connect the interface. I practise data structures and algorithms in Java, and use Git to keep my work organised.</p></Block>
<Block id="skills" title="Technical skills"><dl>{Object.entries(skills).map(([k,v])=><div key={k} className="py-4 border-b border-bone/15 grid sm:grid-cols-[12rem_1fr] gap-2"><dt className="font-semibold text-tag">{k}</dt><dd>{v.join(', ')}</dd></div>)}</dl></Block>
<Projects/>
<Block id="experience" title="Experience"><h3 className="text-2xl font-bold">Full-Stack Java and Web Development Training</h3><p className="text-tag">6-month intensive professional training</p>
<ul className="list-disc pl-5 mt-3"><li>Hands-on training in Java, Spring Boot, React.js, REST APIs, microservices and SQL databases.</li><li>Built end-to-end applications connecting React frontends to Spring Boot REST services.</li><li>Practised clean code, data modelling, system design and Git.</li></ul></Block>
<Block id="certifications" title="Certifications"><ul className="space-y-4 text-lg"><li><strong>NPTEL Elite: Data Structures and Algorithms using Java</strong> (2025)</li><li><strong>Hack With Hyderabad Hackathon</strong>, certificate of participation</li></ul></Block>
<Block id="education" title="Education"><h3 className="text-2xl font-bold">B.Tech in Information Technology</h3><p>Nalla Narasimha Reddy Education Society's Group of Institutions, Hyderabad</p><p className="text-tag">2022 to 2026. CGPA 8.52/10</p></Block>
<Block id="contact" title="Get in touch"><p className="mb-5">I'm open to entry-level software roles. Based in Hyderabad, Telangana, India.</p>
<div className="flex flex-wrap gap-3"><a className="btn bg-tag text-ink border-tag" href={'mailto:'+links.email}><Mail size={18}/>Email me</a><a className="btn" href={'tel:'+links.phone}><Phone size={18}/>Call me</a><Social/></div><p className="mt-4 text-moss break-all">{links.email}<br/>+91 93902 49534</p></Block>
</main></div>}
