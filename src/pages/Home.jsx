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
        <div style={{ paddingTop: 'var(--nav-height)' }}>
            {/* Hero Section */}
            <section style={{
                height: '90vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div className="container" style={{ textAlign: 'center', zIndex: 1 }}>
                    <motion.h1
                        initial={{ opacity: 0, y: 100, filter: 'blur(20px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-heading text-gradient"
                        style={{
                            fontSize: 'clamp(4rem, 10vw, 8rem)',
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
                            fontSize: '1.2rem',
                            color: 'var(--text-secondary)',
                            maxWidth: '600px',
                            margin: '0 auto 3rem auto'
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
            <section id="catalog" className="container" style={{ padding: '5rem 5% 10rem 5%' }}>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-heading" style={{ fontSize: '3rem', marginBottom: '3rem' }}>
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
                                padding: '1.5rem',
                                borderRadius: '16px',
                                transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                                display: 'flex',
                                flexDirection: 'column'
                            }}
                        >
                            <div style={{
                                width: '100%',
                                aspectRatio: '3/4',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                marginBottom: '1.5rem',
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

                            <div className="flex-between" style={{ marginTop: 'auto' }}>
                                <div onClick={() => window.location.href = `/product/${product.id}`} style={{ cursor: 'pointer' }}>
                                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{product.name}</h3>
                                    <p className="text-gradient" style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>${product.price.toFixed(2)}</p>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 0, 127, 0.2)' }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => addToCart(product)}
                                    className="glass-panel flex-center"
                                    style={{
                                        width: '45px',
                                        height: '45px',
                                        borderRadius: '50%',
                                        color: 'white',
                                        border: '1px solid var(--glass-border)'
                                    }}
                                >
                                    <ShoppingCart size={20} />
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
