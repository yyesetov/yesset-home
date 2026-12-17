'use client'
import {useEffect,useRef} from 'react'

/* The sign stays in its original proportions. The luminance filter separates
   the lettering from the illuminated wall, using the same photo on both surfaces. */
export function Brand({light=false}:{light?:boolean}){
 const id=light?'ivory-ink':'carbon-ink'
 const c=light?'0.995 0.975 0.930':'0.090 0.086 0.080'
 return <svg className="wordmark" role="img" aria-label="YESSET home" viewBox="257 500 740 298" xmlns="http://www.w3.org/2000/svg">
  <defs><filter id={id} colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
   <feColorMatrix values={c.split(' ').map(x=>'0 0 0 0 '+x).join(' ')+' -0.84 -2.82 -0.34 0 1.76'}/>
  </filter></defs>
  <image href="/yesset-home.webp" width="1254" height="1254" filter={'url(#'+id+')'}/>
 </svg>
}

export function NavigationLens({page}:{page:string}){
 const ref=useRef<HTMLSpanElement>(null)
 useEffect(()=>{
  const lens=ref.current!,nav=lens.parentElement!
  const place=()=>{
   const current=nav.querySelector('button.active') as HTMLElement
   if(!current)return
   lens.style.transform='translate3d(0,'+current.offsetTop+'px,0)'
   lens.style.height=current.offsetHeight+'px'
   lens.style.opacity='1'
  }
  place()
  const resize=new ResizeObserver(place);resize.observe(nav)
  return()=>resize.disconnect()
 },[page])
 return <span className="navLens" ref={ref} aria-hidden/>
}

export function GlassLight(){
 useEffect(()=>{
  const media=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
  let previous:HTMLElement|null=null,frame=0
  function clear(){
   cancelAnimationFrame(frame)
   previous?.removeAttribute('data-light')
   previous=null
  }
  function move(e:PointerEvent){
   if(!media.matches||e.pointerType==='touch')return
   const surface=(e.target as Element).closest<HTMLElement>('.card,.set,.primary,nav,.result,.switch,.bell')
   if(previous!==surface)clear()
   if(!surface)return
   previous=surface
   cancelAnimationFrame(frame)
   frame=requestAnimationFrame(()=>{
    const box=surface.getBoundingClientRect()
    const x=(e.clientX-box.left)/box.width,y=(e.clientY-box.top)/box.height
    surface.style.setProperty('--lx',(100*x).toFixed(1)+'%')
    surface.style.setProperty('--ly',(100*y).toFixed(1)+'%')
    surface.setAttribute('data-light','')
   })
  }
  document.addEventListener('pointermove',move,{passive:true})
  document.documentElement.addEventListener('pointerleave',clear)
  window.addEventListener('blur',clear)
  return()=>{clear();document.removeEventListener('pointermove',move);document.documentElement.removeEventListener('pointerleave',clear);window.removeEventListener('blur',clear)}
 },[])
 return <div aria-hidden className="ambience"><div/></div>
}
