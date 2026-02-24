import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Landing = () => {
    const navigate = useNavigate();
    const containerRef = useRef(null);

    // Track vertical scroll progress
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    });

    // PARALLAX & 3D TRANSFORMS
    // Section 1: Fade out and scale down as user scrolls away
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
    const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -100]);

    // Section 2: Text enters with 3D rotation
    const text1RotateX = useTransform(scrollYProgress, [0.1, 0.3], [90, 0]);
    const text1Opacity = useTransform(scrollYProgress, [0.1, 0.3, 0.5], [0, 1, 0]);
    const text1Y = useTransform(scrollYProgress, [0.1, 0.3, 0.5], [100, 0, -100]);

    // Section 3: More brand text
    const text2RotateX = useTransform(scrollYProgress, [0.4, 0.6], [-90, 0]);
    const text2Opacity = useTransform(scrollYProgress, [0.4, 0.6, 0.8], [0, 1, 0]);
    const text2Scale = useTransform(scrollYProgress, [0.4, 0.6], [0.5, 1]);

    // Final Section: Enter Button
    const enterOpacity = useTransform(scrollYProgress, [0.7, 0.9], [0, 1]);
    const enterY = useTransform(scrollYProgress, [0.7, 0.9], [100, 0]);

    // Background Animated Typography Hooks
    const bg1X = useTransform(scrollYProgress, [0, 1], ['-20%', '10%']);
    const bg2X = useTransform(scrollYProgress, [0, 1], ['10%', '-30%']);
    const bgOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.03, 0.08, 0.08, 0.02]);

    return (
        <div ref={containerRef} style={{ height: '400vh', background: 'var(--bg-color)', position: 'relative' }}>

            {/* STICKY RENDER LAYER */}
            <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

                {/* DYNAMIC BACKGROUND LAYER */}
                <motion.div style={{ position: 'absolute', top: '15%', left: 0, width: '300%', x: bg1X, opacity: bgOpacity, zIndex: 0, pointerEvents: 'none' }}>
                    <h1 style={{ fontSize: '20vw', whiteSpace: 'nowrap', color: 'var(--text-primary)', margin: 0, fontWeight: 900, lineHeight: 0.8 }}>
                        TEEN TRASHERS TEEN TRASHERS
                    </h1>
                </motion.div>
                <motion.div style={{ position: 'absolute', top: '55%', right: 0, width: '300%', x: bg2X, opacity: bgOpacity, zIndex: 0, pointerEvents: 'none' }}>
                    <h1 style={{ fontSize: '20vw', whiteSpace: 'nowrap', color: 'transparent', WebkitTextStroke: '3px var(--text-primary)', margin: 0, fontWeight: 900, lineHeight: 0.8 }}>
                        URBAN CULTURE URBAN CULTURE
                    </h1>
                </motion.div>

                {/* HERO LAYER */}
                <motion.div
                    style={{
                        opacity: heroOpacity,
                        scale: heroScale,
                        y: heroY,
                        position: 'absolute',
                        textAlign: 'center',
                        width: '100%',
                        padding: '0 5%'
                    }}
                >
                    <h1 className="text-heading" style={{ fontSize: 'clamp(4rem, 12vw, 10rem)', lineHeight: 0.9, letterSpacing: '-4px', margin: 0 }}>
                        TEEN TRASHERS.
                    </h1>
                    <p style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginTop: '1rem', fontWeight: 300 }}>
                        Scroll to explore the vision.
                    </p>
                </motion.div>

                {/* STORY LAYER 1 */}
                <motion.div
                    style={{
                        opacity: text1Opacity,
                        rotateX: text1RotateX,
                        y: text1Y,
                        position: 'absolute',
                        textAlign: 'center',
                        width: '100%',
                        padding: '0 5%',
                        perspective: '1000px'
                    }}
                >
                    <h2 className="text-heading" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', margin: 0 }}>
                        STREETWEAR,<br />REDEFINED.
                    </h2>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '1rem auto' }}>
                        We don't follow trends. We deconstruct them. Every piece is a canvas for urban rebellion to be bold and beautiful.
                    </p>
                </motion.div>

                {/* STORY LAYER 2 */}
                <motion.div
                    style={{
                        opacity: text2Opacity,
                        rotateX: text2RotateX,
                        scale: text2Scale,
                        position: 'absolute',
                        textAlign: 'center',
                        width: '100%',
                        padding: '0 5%',
                        perspective: '1000px'
                    }}
                >
                    <h2 className="text-heading text-gradient" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', margin: 0 }}>
                        NO COMPROMISE.
                    </h2>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '1rem auto' }}>
                        Heavyweight fabrics. Unapologetic fits. Built to outlast the hype.
                    </p>
                </motion.div>

                {/* ENTER SECION */}
                <motion.div
                    style={{
                        opacity: enterOpacity,
                        y: enterY,
                        position: 'absolute',
                        textAlign: 'center',
                        width: '100%',
                        padding: '0 5%'
                    }}
                >
                    <h2 className="text-heading" style={{ fontSize: '3rem', marginBottom: '2rem' }}>
                        COLLECTION 001 IS LIVE.
                    </h2>
                    <button
                        className="btn-primary"
                        onClick={() => {
                            window.scrollTo(0, 0);
                            navigate('/shop');
                        }}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', padding: '14px 32px', fontSize: '1rem' }}
                    >
                        ENTER THE SHOP <ArrowRight size={18} />
                    </button>
                </motion.div>

            </div>
        </div>
    );
};

export default Landing;
