import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

export default function RevealSection({ title, text, image, flipped = false }) {
    const rootRef = useRef(null)

    useEffect(() => {
        const root = rootRef.current
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (!root || prefersReduced) {
            return
        }

        const textBox = root.querySelector('.text')
        const photo = root.querySelector('.photoWrap')

        gsap.fromTo(textBox,
            { opacity: 0, x: flipped ? 60 : -60 },
            {
                opacity: 1, x: 0, duration: 0.8,
                scrollTrigger: { trigger: root, start: 'top 75%', toggleActions: 'play none none reverse' }
            })

        gsap.fromTo(photo,
            { opacity: 0, y: 30, scale: 0.96 },
            {
                opacity: 1, y: 0, scale: 1, duration: 0.8, delay: 0.05,
                scrollTrigger: { trigger: root, start: 'top 80%', toggleActions: 'play none none reverse' }
            })

        return () => ScrollTrigger.getAll().forEach(t => t.kill())
    }, [flipped])

    return (
        <section className="section">
            <div className="container two-col" ref={rootRef} style={{ direction: flipped ? 'rtl' : 'ltr' }}>
                <div className="text card" style={{ direction: 'ltr' }}>
                    <h2>{title}</h2>
                    <p className="muted" style={{ marginTop: 10 }}>{text}</p>
                </div>
                <div className="photoWrap" style={{ direction: 'ltr' }}>
                    <img className="photo" src={`/src/assets/${image}`} alt={title} />
                </div>
            </div>
        </section>
    )
}
