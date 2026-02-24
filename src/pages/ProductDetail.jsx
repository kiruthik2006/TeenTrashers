import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);
    const [selectedSize, setSelectedSize] = useState('L');

    const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

    useEffect(() => {
        // Find product by id (convert string param to number)
        const found = PRODUCTS.find(p => p.id === parseInt(id));
        if (found) {
            setProduct(found);
        } else {
            navigate('/shop');
        }
    }, [id, navigate]);

    if (!product) return null;

    return (
        <div style={{ paddingTop: 'calc(var(--nav-height) + 1rem)', minHeight: '100vh' }}>
            <div className="container" style={{ paddingBottom: '3rem' }}>

                <button
                    onClick={() => navigate('/shop')}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}
                >
                    <ArrowLeft size={20} />
                    <span style={{ fontWeight: 600 }}>BACK TO SHOP</span>
                </button>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>

                    {/* Image Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -50, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 0.6 }}
                        className="glass-panel"
                        style={{ padding: '0.5rem', borderRadius: '16px', overflow: 'hidden' }}
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            style={{ width: '100%', height: 'auto', borderRadius: '8px', objectFit: 'cover', aspectRatio: '3/4', maxWidth: '100%' }}
                        />
                    </motion.div>

                    {/* Details Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        style={{ display: 'flex', flexDirection: 'column', maxWidth: '100%' }}
                    >
                        <h1 className="text-heading" style={{ fontSize: '1.75rem', lineHeight: 1, marginBottom: '0.5rem', wordBreak: 'break-word' }}>
                            {product.name}
                        </h1>
                        <p className="text-gradient" style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                            ${product.price.toFixed(2)}
                        </p>

                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1rem' }}>
                            {product.description}
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                <span style={{ fontWeight: 600, minWidth: '70px' }}>Fit:</span>
                                <span style={{ color: 'var(--text-secondary)' }}>{product.fit}</span>
                            </div>
                            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                <span style={{ fontWeight: 600, minWidth: '70px' }}>Material:</span>
                                <span style={{ color: 'var(--text-secondary)' }}>{product.material}</span>
                            </div>
                            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                <span style={{ fontWeight: 600, minWidth: '70px' }}>Care:</span>
                                <span style={{ color: 'var(--text-secondary)' }}>{product.care}</span>
                            </div>
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <div className="flex-between" style={{ marginBottom: '0.75rem' }}>
                                <span style={{ fontWeight: 600 }}>SELECT SIZE</span>
                                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textDecoration: 'underline', cursor: 'pointer' }}>Size Guide</span>
                            </div>
                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                {SIZES.map(size => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        style={{
                                            minWidth: '45px',
                                            height: '45px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            border: `1px solid ${selectedSize === size ? 'var(--text-primary)' : 'var(--glass-border)'}`,
                                            background: selectedSize === size ? 'var(--text-primary)' : 'transparent',
                                            color: selectedSize === size ? 'var(--bg-color)' : 'var(--text-primary)',
                                            borderRadius: '8px',
                                            fontWeight: 'bold',
                                            transition: 'var(--transition-fast)'
                                        }}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            className="btn-primary"
                            onClick={() => addToCart({ ...product, size: selectedSize, id: `${product.id}-${selectedSize}` })}
                            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', padding: '14px', fontSize: '1rem' }}
                        >
                            <ShoppingBag size={20} />
                            ADD TO CART - ${product.price.toFixed(2)}
                        </button>

                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--glass-border)', flexWrap: 'wrap' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                                <Truck size={18} />
                                <span style={{ fontSize: '0.75rem' }}>Fast Global Shipping</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                                <ShieldCheck size={18} />
                                <span style={{ fontSize: '0.75rem' }}>Secure Checkout</span>
                            </div>
                        </div>

                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
