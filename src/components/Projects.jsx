import {useRef,useState} from 'react'
import {motion} from 'framer-motion'
import {Github} from 'lucide-react'
import {projects} from '../data'
export default function Projects(){
const ref=useRef(null)
const [p,set]=useState(projects[0])
const show=x=>{set(x);ref.current.showModal()}
return <section id="projects" className="sec"><h2 className="mb-8">What I've built</h2>
<div className="space-y-8">{projects.map(x=><article key={x.id} className={`${x.style} grid md:grid-cols-[1fr_15rem]`}>
<div className={`p-7 ${x.style==='tag'?'pl-12':''}`}><h3 className="text-5xl font-extrabold mb-3">{x.name}</h3><p className="max-w-xl text-lg">{x.blurb}</p>
<ul className="flex flex-wrap gap-2 mt-5">{x.tech.map(t=><li key={t} className="border border-current rounded-full px-3 text-sm">{t}</li>)}</ul></div>
<div className={`p-7 flex flex-col justify-center gap-3 ${x.style==='ticket'?'stub':''}`}>
<button className="btn justify-center" onClick={()=>show(x)}>View details</button>
<a className="btn justify-center" href={x.repo} target="_blank" rel="noreferrer"><Github size={18}/>View code</a></div></article>)}</div>
<dialog ref={ref} aria-labelledby="dt" onClick={e=>e.target===ref.current&&ref.current.close()}>
<motion.div key={p.id} initial={{y:12,opacity:0}} animate={{y:0,opacity:1}} className="p-7">
<h3 id="dt" className="text-4xl font-bold">{p.name}</h3><p className="my-3">{p.blurb}</p>
<ul className="list-disc pl-5 mb-4">{p.features.map(f=><li key={f}>{f}</li>)}</ul>
<p className="mb-5"><strong>Built with:</strong> {p.tech.join(', ')}</p>
<div className="flex gap-3 flex-wrap"><a className="btn" href={p.repo} target="_blank" rel="noreferrer">View code</a><button className="btn" onClick={()=>ref.current.close()}>Close</button></div>
</motion.div></dialog></section>}
