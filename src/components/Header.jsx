import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, LogOut, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const { cartCount, setIsCartOpen } = useCart();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

    const handleLogout = () => {
        localStorage.removeItem('isAuthenticated');
        navigate('/');
        setMobileMenuOpen(false);
    };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location]);

    const navLinks = (
        <>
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
        </>
    );

    return (
        <>
            <motion.header
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                style={{
                    position: 'fixed',
                    top: scrolled ? '5px' : '10px',
                    left: 0,
                    right: 0,
                    margin: '0 auto',
                    width: '95%',
                    maxWidth: '1200px',
                    zIndex: 50,
                    transition: 'all 0.3s ease',
                }}
                className={`flex-between glass-panel ${scrolled ? 'scrolled-header' : ''}`}
            >
                <div style={{ padding: '0.8rem 1.5rem', width: '100%' }} className="flex-between">
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span className="text-heading text-gradient" style={{ fontSize: '1.4rem', fontWeight: 700, letterSpacing: '2px' }}>
                            TEEN TRASHERS
                        </span>
                    </Link>

                    <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
                        {navLinks}
                    </nav>

                    <button 
                        className="mobile-menu-btn"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </motion.header>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="mobile-menu glass-panel"
                        style={{
                            position: 'fixed',
                            top: '70px',
                            left: '5%',
                            right: '5%',
                            width: 'auto',
                            zIndex: 49,
                            padding: '1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem'
                        }}
                    >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
                            {navLinks}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
                @media (max-width: 768px) {
                    .desktop-nav {
                        display: none !important;
                    }
                    .mobile-menu-btn {
                        display: block !important;
                    }
                    .mobile-menu > div {
                        align-items: center !important;
                    }
                    .mobile-menu a, .mobile-menu button {
                        font-size: 1.1rem;
                        padding: 0.5rem 0;
                        width: 100%;
                        text-align: center;
                        justify-content: center;
                    }
                }
            `}</style>
        </>
    );
};

export default Header;
