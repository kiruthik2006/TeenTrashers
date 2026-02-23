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
        <div style={{ paddingTop: 'calc(var(--nav-height) + 2rem)', minHeight: '100vh' }}>
            <div className="container" style={{ paddingBottom: '5rem' }}>

                <button
                    onClick={() => navigate('/shop')}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2rem', color: 'var(--text-secondary)' }}
                >
                    <ArrowLeft size={20} />
                    <span style={{ fontWeight: 600 }}>BACK TO SHOP</span>
                </button>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem' }}>

                    {/* Image Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -50, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 0.6 }}
                        className="glass-panel"
                        style={{ padding: '1rem', borderRadius: '16px' }}
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            style={{ width: '100%', height: 'auto', borderRadius: '8px', objectFit: 'cover', aspectRatio: '3/4' }}
                        />
                    </motion.div>

                    {/* Details Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        style={{ display: 'flex', flexDirection: 'column' }}
                    >
                        <h1 className="text-heading" style={{ fontSize: '3.5rem', lineHeight: 1, marginBottom: '0.5rem' }}>
                            {product.name}
                        </h1>
                        <p className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '2rem' }}>
                            ${product.price.toFixed(2)}
                        </p>

                        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2rem' }}>
                            {product.description}
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '3rem' }}>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <span style={{ fontWeight: 600, width: '100px' }}>Fit:</span>
                                <span style={{ color: 'var(--text-secondary)' }}>{product.fit}</span>
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <span style={{ fontWeight: 600, width: '100px' }}>Material:</span>
                                <span style={{ color: 'var(--text-secondary)' }}>{product.material}</span>
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <span style={{ fontWeight: 600, width: '100px' }}>Care:</span>
                                <span style={{ color: 'var(--text-secondary)' }}>{product.care}</span>
                            </div>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <div className="flex-between" style={{ marginBottom: '1rem' }}>
                                <span style={{ fontWeight: 600 }}>SELECT SIZE</span>
                                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textDecoration: 'underline', cursor: 'pointer' }}>Size Guide</span>
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                {SIZES.map(size => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        style={{
                                            width: '50px',
                                            height: '50px',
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
                            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', padding: '16px', fontSize: '1.1rem' }}
                        >
                            <ShoppingBag size={20} />
                            ADD TO CART - ${product.price.toFixed(2)}
                        </button>

                        <div style={{ display: 'flex', gap: '2rem', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                                <Truck size={24} />
                                <span style={{ fontSize: '0.9rem' }}>Fast Global <br />Shipping</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                                <ShieldCheck size={24} />
                                <span style={{ fontSize: '0.9rem' }}>Secure <br />Checkout</span>
                            </div>
                        </div>

                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
