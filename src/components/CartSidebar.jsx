import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CartSidebar = () => {
    const { isCartOpen, setIsCartOpen, cartItems, cartTotal, updateQuantity, removeFromCart } = useCart();
    const navigate = useNavigate();

    const handleCheckout = () => {
        setIsCartOpen(false);
        navigate('/checkout');
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            background: 'rgba(0, 0, 0, 0.7)',
                            backdropFilter: 'blur(5px)',
                            zIndex: 100
                        }}
                    />
                    <motion.div
                        initial={{ x: '100%', opacity: 0.5, filter: 'blur(10px)' }}
                        animate={{ x: 0, opacity: 1, filter: 'blur(0px)' }}
                        exit={{ x: '100%', opacity: 0.5, filter: 'blur(10px)' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            right: 0,
                            width: '100%',
                            maxWidth: '450px',
                            height: '100vh',
                            background: 'var(--bg-color)',
                            borderLeft: '1px solid var(--glass-border)',
                            zIndex: 101,
                            display: 'flex',
                            flexDirection: 'column',
                            boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.5)'
                        }}
                    >
                        <div className="flex-between" style={{ padding: '2rem', borderBottom: '1px solid var(--glass-border)' }}>
                            <h2 className="text-heading" style={{ margin: 0 }}>Your Cart</h2>
                            <button onClick={() => setIsCartOpen(false)} style={{ color: 'var(--text-secondary)' }}>
                                <X size={28} />
                            </button>
                        </div>

                        <div style={{ flex: 1, overflowY: 'auto', padding: '2rem' }}>
                            {cartItems.length === 0 ? (
                                <div className="flex-center" style={{ height: '100%', flexDirection: 'column', gap: '1rem', color: 'var(--text-secondary)' }}>
                                    <Trash2 size={48} opacity={0.2} />
                                    <p>Your cart is empty.</p>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                    <AnimatePresence>
                                        {cartItems.map(item => (
                                            <motion.div
                                                key={item.id}
                                                layout
                                                initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
                                                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                                exit={{ opacity: 0, x: -50, filter: 'blur(5px)' }}
                                                className="glass-panel flex-between"
                                                style={{ padding: '1rem', borderRadius: '12px' }}
                                            >
                                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                                    <div style={{ width: '60px', height: '60px', borderRadius: '8px', background: 'var(--glass-bg)', overflow: 'hidden' }}>
                                                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                    </div>
                                                    <div>
                                                        <h4 style={{ margin: '0 0 5px 0', fontSize: '1rem' }}>{item.name}</h4>
                                                        <p style={{ margin: 0, color: 'var(--accent-cyan)', fontWeight: 'bold' }}>${item.price.toFixed(2)}</p>
                                                    </div>
                                                </div>

                                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
                                                    <button onClick={() => removeFromCart(item.id)} style={{ color: 'var(--accent-pink)' }}>
                                                        <Trash2 size={16} />
                                                    </button>
                                                    <div className="flex-center glass-panel" style={{ padding: '4px 8px', gap: '10px', borderRadius: '20px' }}>
                                                        <button onClick={() => updateQuantity(item.id, -1)}><Minus size={14} /></button>
                                                        <span style={{ fontSize: '0.9rem', fontWeight: 'bold', width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                                        <button onClick={() => updateQuantity(item.id, 1)}><Plus size={14} /></button>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            )}
                        </div>

                        {cartItems.length > 0 && (
                            <div style={{ padding: '2rem', borderTop: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.5)' }}>
                                <div className="flex-between" style={{ marginBottom: '1.5rem', fontSize: '1.2rem', fontWeight: 'bold' }}>
                                    <span>Total</span>
                                    <span className="text-gradient">${cartTotal.toFixed(2)}</span>
                                </div>
                                <button onClick={handleCheckout} className="btn-primary" style={{ width: '100%', padding: '16px' }}>
                                    Proceed to Checkout
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartSidebar;
