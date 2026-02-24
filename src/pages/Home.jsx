import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

import { PRODUCTS } from '../data/products';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { y: 50, opacity: 0, scale: 0.9, filter: 'blur(10px)' },
    visible: {
        y: 0,
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
};

const Home = () => {
    const { addToCart } = useCart();

    return (
        <div style={{ paddingTop: 'var(--nav-height)', overflowX: 'hidden' }}>
            {/* Hero Section */}
            <section style={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                padding: '2rem 1rem'
            }}>
                <div className="container" style={{ textAlign: 'center', zIndex: 1, maxWidth: '100%' }}>
                    <motion.h1
                        initial={{ opacity: 0, y: 100, filter: 'blur(20px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-heading text-gradient"
                        style={{
                            fontSize: 'clamp(2.5rem, 8vw, 8rem)',
                            lineHeight: 1,
                            marginBottom: '1rem',
                            letterSpacing: '-2px'
                        }}
                    >
                        DISRUPT<br />THE NORM
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, filter: 'blur(0px)' }}
                        transition={{ duration: 1, delay: 0.4 }}
                        style={{
                            fontSize: '1rem',
                            color: 'var(--text-secondary)',
                            maxWidth: '600px',
                            margin: '0 auto 2rem auto'
                        }}
                    >
                        Exclusive streetwear for the bold. Step into the future with Teen Trashers' newest collection.
                    </motion.p>

                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="btn-primary"
                        onClick={() => {
                            document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
                        }}
                    >
                        EXPLORE COLLECTION
                    </motion.button>
                </div>
            </section>

            {/* Catalog Section */}
            <section id="catalog" className="container" style={{ padding: '3rem 1rem 5rem 1rem', maxWidth: '100%' }}>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-heading" style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>
                        LATEST <span className="text-gradient">DROPS</span>
                    </h2>
                </motion.div>

                <motion.div
                    className="grid-catalog"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                >
                    {PRODUCTS.map((product) => (
                        <motion.div
                            key={product.id}
                            variants={itemVariants}
                            whileHover={{
                                y: -10,
                                boxShadow: '0 20px 40px rgba(0, 243, 255, 0.15)',
                                borderColor: 'var(--accent-cyan)'
                            }}
                            className="glass-panel"
                            style={{
                                padding: '1rem',
                                borderRadius: '16px',
                                transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                                display: 'flex',
                                flexDirection: 'column',
                                maxWidth: '100%'
                            }}
                        >
                            <div style={{
                                width: '100%',
                                aspectRatio: '3/4',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                marginBottom: '1rem',
                                background: 'rgba(0,0,0,0.02)'
                            }}>
                                <motion.img
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.6, ease: 'easeOut' }}
                                    src={product.image}
                                    alt={product.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    onClick={() => window.location.href = `/product/${product.id}`}
                                />
                            </div>

                            <div className="flex-between" style={{ marginTop: 'auto', flexWrap: 'wrap', gap: '0.5rem' }}>
                                <div onClick={() => window.location.href = `/product/${product.id}`} style={{ cursor: 'pointer', flex: '1 1 auto' }}>
                                    <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{product.name}</h3>
                                    <p className="text-gradient" style={{ fontSize: '1rem', fontWeight: 'bold' }}>${product.price.toFixed(2)}</p>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 0, 127, 0.2)' }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => addToCart(product)}
                                    className="glass-panel flex-center"
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        color: 'white',
                                        border: '1px solid var(--glass-border)',
                                        flexShrink: 0
                                    }}
                                >
                                    <ShoppingCart size={18} />
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </section>
        </div>
    );
};

export default Home;
