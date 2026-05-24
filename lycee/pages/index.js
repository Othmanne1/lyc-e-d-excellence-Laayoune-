import Head from 'next/head'
import Header from '../components/Header'
import Hero from '../components/Hero'
import About from '../components/About'
import Campus from '../components/Campus'
import Programs from '../components/Programs'
import Gallery from '../components/Gallery'
import Admission from '../components/Admission'
import StudentLife from '../components/StudentLife'
import Stats from '../components/Stats'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import { useEffect } from 'react'

export default function Home(){
  useEffect(()=>{
    // simple scroll progress
    const prog = document.getElementById('progress')
    const onScroll = ()=>{
      const h = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const p = (window.scrollY / h) * 100
      if(prog) prog.style.width = p + '%'
    }
    window.addEventListener('scroll', onScroll)
    return ()=> window.removeEventListener('scroll', onScroll)
  },[])

  return (
    <>
      <Head>
        <meta name="description" content="Lycée Mohammed VI d'Excellence – Laâyoune" />
      </Head>
      <div id="progress" className="scroll-progress w-0 bg-gradient-to-r from-gold via-desert-rose to-gold" />
      <div id="particles" />
      <Header />
      <main className="relative z-10">
        <Hero />
        <About />
        <Campus />
        <Programs />
        <Gallery />
        <Admission />
        <StudentLife />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
