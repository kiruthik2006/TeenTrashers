import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const { cartItems, cartTotal, setIsCartOpen } = useCart();
    const navigate = useNavigate();

    return (
        <div style={{
            minHeight: '100vh',
            padding: 'calc(var(--nav-height) + 2rem) 1rem 3rem 1rem',
            display: 'flex',
            justifyContent: 'center'
        }}>
            <div className="container" style={{ maxWidth: '1000px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>

                {/* Checkout Form */}
                <motion.div
                    initial={{ opacity: 0, x: -50, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-heading" style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>SHIPPING <span className="text-gradient">INFO</span></h2>

                    <form className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <input type="text" placeholder="First Name" style={{ ...inputStyle, flex: '1 1 140px' }} />
                            <input type="text" placeholder="Last Name" style={{ ...inputStyle, flex: '1 1 140px' }} />
                        </div>
                        <input type="text" placeholder="Address" style={inputStyle} />
                        <input type="text" placeholder="City" style={inputStyle} />
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <input type="text" placeholder="Country" style={{ ...inputStyle, flex: '1 1 140px' }} />
                            <input type="text" placeholder="Postal Code" style={{ ...inputStyle, flex: '1 1 140px' }} />
                        </div>

                        <h3 className="text-heading" style={{ marginTop: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>PAYMENT</h3>
                        <input type="text" placeholder="Card Number" style={inputStyle} />
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <input type="text" placeholder="MM/YY" style={{ ...inputStyle, flex: '1 1 140px' }} />
                            <input type="text" placeholder="CVC" style={{ ...inputStyle, flex: '1 1 140px' }} />
                        </div>

                        <button type="button" className="btn-primary" style={{ marginTop: '1rem' }} onClick={() => {
                            alert("Payment Successful! Welcome to the crew.");
                            navigate('/');
                        }}>
                            PAY ${cartTotal.toFixed(2)}
                        </button>
                    </form>
                </motion.div>

                {/* Order Summary */}
                <motion.div
                    initial={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <h2 className="text-heading" style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>ORDER <span className="text-gradient">SUMMARY</span></h2>

                    <div className="glass-panel" style={{ padding: '1.5rem' }}>
                        {cartItems.length === 0 ? (
                            <p style={{ color: 'var(--text-secondary)' }}>Your cart is empty.</p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {cartItems.map(item => (
                                    <div key={item.id} className="flex-between" style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)', flexWrap: 'wrap', gap: '0.5rem' }}>
                                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                            <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover' }} />
                                            <div>
                                                <h4 style={{ margin: 0 }}>{item.name}</h4>
                                                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Qty: {item.quantity}</p>
                                            </div>
                                        </div>
                                        <p style={{ fontWeight: 'bold' }}>${(item.price * item.quantity).toFixed(2)}</p>
                                    </div>
                                ))}

                                <div className="flex-between" style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
                                    <span>Subtotal</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex-between" style={{ color: 'var(--text-secondary)' }}>
                                    <span>Shipping</span>
                                    <span>Free</span>
                                </div>
                                <div className="flex-between" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)', fontSize: '1.2rem', fontWeight: 'bold' }}>
                                    <span>TOTAL</span>
                                    <span className="text-gradient">${cartTotal.toFixed(2)}</span>
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

const inputStyle = {
    width: '100%',
    background: 'rgba(0,0,0,0.03)',
    border: '1px solid var(--glass-border)',
    padding: '12px 16px',
    borderRadius: '8px',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-body)',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.3s'
};

export default Checkout;
