import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import heroBg from '../assets/images/hero.PNG'     
import deviceImg from '../assets/images/hero.PNG'
gsap.registerPlugin(ScrollTrigger)


export default function PinnedHero() {
    const rootRef = useRef(null)

    useEffect(() => {
        const root = rootRef.current
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (!root || prefersReduced) { return }

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: root,
                start: 'top top',
                end: '+=180%',
                scrub: 1,
                pin: true
            }
        })

        // Keep headline visible on load
        tl.fromTo(root.querySelector('.headline'), { opacity: 1, y: 0 }, { opacity: 1, y: 0, duration: 0.8 })
            .fromTo(root.querySelector('.device'), { scale: 0.85, opacity: 0 }, { scale: 1.0, opacity: 1.0, duration: 1.2 }, '<')
            .fromTo(root.querySelector('.caption'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 })

        return () => ScrollTrigger.getAll().forEach(t => t.kill())
    }, [])

    return (
        <section className="section hero" ref={rootRef}>
            <div className="hero-bg" style={{ backgroundImage: `url(${heroBg})` }} />
            <div className="container">
                <div className="card" style={{ padding: 32 }}>
                    <h1 className="headline">One Year With You 💙</h1>
                    <img className="device photo" src={deviceImg} alt="Us" />
                    <p className="caption muted" style={{ marginTop: 12 }}>
                        365 days of tiny adventures.
                    </p>
                </div>
            </div>
        </section>
    )
}
