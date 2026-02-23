import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

const Header = () => {
    const { cartCount, setIsCartOpen } = useCart();
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

    const handleLogout = () => {
        localStorage.removeItem('isAuthenticated');
        navigate('/');
    };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
                position: 'fixed',
                top: scrolled ? '10px' : '20px',
                left: 0,
                right: 0,
                margin: '0 auto',
                width: '90%',
                maxWidth: '1200px',
                zIndex: 50,
                transition: 'all 0.3s ease',
            }}
            className={`flex-between glass-panel ${scrolled ? 'scrolled-header' : ''}`}
        >
            <div style={{ padding: '0.8rem 2rem', width: '100%' }} className="flex-between">
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span className="text-heading text-gradient" style={{ fontSize: '1.8rem', fontWeight: 700, letterSpacing: '2px' }}>
                        TEEN TRASHERS
                    </span>
                </Link>

                <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link
                        to="/"
                        style={{
                            fontWeight: 600,
                            color: location.pathname === '/' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                            transition: 'color 0.2s'
                        }}
                    >
                        CATALOG
                    </Link>

                    {isAuthenticated ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <div className="flex-center" style={{ gap: '8px', color: 'var(--text-primary)' }}>
                                <div style={{
                                    width: '32px', height: '32px', borderRadius: '50%',
                                    background: 'var(--accent-purple)', display: 'flex',
                                    alignItems: 'center', justifyContent: 'center', color: 'white'
                                }}>
                                    <User size={18} />
                                </div>
                            </div>
                            <button onClick={handleLogout} className="flex-center" style={{ gap: '5px', color: 'var(--text-secondary)', transition: 'color 0.2s', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-heading)', fontSize: '0.9rem' }}>
                                <LogOut size={16} />
                                <span style={{ fontWeight: 600 }}>LOGOUT</span>
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="flex-center" style={{ gap: '8px', color: 'var(--text-secondary)', transition: 'color 0.2s' }}>
                            <User size={20} />
                            <span style={{ fontWeight: 600 }}>LOGIN</span>
                        </Link>
                    )}

                    <button
                        onClick={() => setIsCartOpen(true)}
                        style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
                        className="text-glow"
                    >
                        <ShoppingBag size={24} color="var(--accent-purple)" />
                        {cartCount > 0 && (
                            <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                style={{
                                    position: 'absolute',
                                    top: '-8px',
                                    right: '-10px',
                                    background: 'var(--accent-pink)',
                                    color: 'white',
                                    fontSize: '0.75rem',
                                    fontWeight: 'bold',
                                    height: '20px',
                                    width: '20px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: '0 0 10px rgba(255, 0, 127, 0.5)'
                                }}
                            >
                                {cartCount}
                            </motion.span>
                        )}
                    </button>
                </nav>
            </div>
        </motion.header>
    );
};

export default Header;
