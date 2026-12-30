import {useState} from 'react'
import {Menu,X} from 'lucide-react'
const items=['About','Skills','Projects','Experience','Certifications','Education','Contact']
export default function Nav(){
const [open,set]=useState(false)
return <header className="sticky top-0 z-10 bg-ink/95 border-b border-bone/15">
<nav aria-label="Main" className="max-w-[68rem] mx-auto px-5 py-3 flex flex-wrap justify-between items-center">
<a href="#top" className="font-display font-bold text-xl">Vamshi Jakkali</a>
<button className="lg:hidden p-2" aria-expanded={open} aria-label="Menu" onClick={()=>set(!open)}>{open?<X/>:<Menu/>}</button>
<ul className={`${open?'flex':'hidden'} lg:flex w-full lg:w-auto flex-col lg:flex-row gap-1 lg:gap-6 text-moss`}>
{items.map(i=><li key={i}><a className="block py-1 hover:text-tag" href={'#'+i.toLowerCase()} onClick={()=>set(false)}>{i}</a></li>)}
</ul></nav></header>}
