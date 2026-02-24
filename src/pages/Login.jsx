import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [isHovered, setIsHovered] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--nav-height) 1rem 3rem 1rem',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <motion.div
                initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel"
                style={{
                    width: '100%',
                    maxWidth: '450px',
                    padding: '2rem 1.5rem',
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h2 className="text-heading text-gradient" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                        {isLogin ? 'ENTER THE VOID' : 'JOIN THE CREW'}
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        {isLogin ? 'Log in to access exclusive drops.' : 'Sign up for early access to our collections.'}
                    </p>
                </div>

                <form onSubmit={(e) => {
                    e.preventDefault();
                    setIsSubmitting(true);
                    localStorage.setItem('isAuthenticated', 'true');
                    setTimeout(() => {
                        window.scrollTo(0, 0);
                        navigate('/shop');
                    }, 1000); // simulate 1 second auth delay
                }} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    {!isLogin && (
                        <div style={{ position: 'relative' }}>
                            <User size={20} style={{ position: 'absolute', top: '50%', left: '16px', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                            <input
                                type="text"
                                placeholder="FULL NAME"
                                style={{
                                    width: '100%',
                                    background: 'rgba(0,0,0,0.03)',
                                    border: '1px solid var(--glass-border)',
                                    padding: '16px 16px 16px 48px',
                                    borderRadius: '8px',
                                    color: 'var(--text-primary)',
                                    fontFamily: 'var(--font-body)',
                                    fontSize: '1rem',
                                    outline: 'none',
                                    transition: 'border-color 0.3s'
                                }}
                                onFocus={(e) => e.target.style.borderColor = 'var(--accent-cyan)'}
                                onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
                                required
                            />
                        </div>
                    )}

                    <div style={{ position: 'relative' }}>
                        <Mail size={20} style={{ position: 'absolute', top: '50%', left: '16px', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                        <input
                            type="email"
                            placeholder="EMAIL ADDRESS"
                            style={{
                                width: '100%',
                                background: 'rgba(0,0,0,0.03)',
                                border: '1px solid var(--glass-border)',
                                padding: '16px 16px 16px 48px',
                                borderRadius: '8px',
                                color: 'var(--text-primary)',
                                fontFamily: 'var(--font-body)',
                                fontSize: '1rem',
                                outline: 'none',
                                transition: 'border-color 0.3s'
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--accent-cyan)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
                        />
                    </div>

                    <div style={{ position: 'relative' }}>
                        <Lock size={20} style={{ position: 'absolute', top: '50%', left: '16px', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                        <input
                            type="password"
                            placeholder="PASSWORD"
                            style={{
                                width: '100%',
                                background: 'rgba(0,0,0,0.03)',
                                border: '1px solid var(--glass-border)',
                                padding: '16px 16px 16px 48px',
                                borderRadius: '8px',
                                color: 'var(--text-primary)',
                                fontFamily: 'var(--font-body)',
                                fontSize: '1rem',
                                outline: 'none',
                                transition: 'border-color 0.3s'
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--accent-purple)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
                        />
                    </div>

                    {isLogin && (
                        <motion.div
                            style={{ display: 'flex', justifyContent: 'flex-end' }}
                            whileHover={{ x: 5 }}
                        >
                            <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', borderBottom: '1px solid transparent', transition: '0.3s' }}
                                onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
                                onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                            >
                                Forgot Password?
                            </a>
                        </motion.div>
                    )}

                    <motion.button
                        className="btn-primary"
                        disabled={isSubmitting}
                        style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginTop: '1rem', opacity: isSubmitting ? 0.7 : 1 }}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                        whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                    >
                        {isSubmitting ? (
                            <motion.span
                                animate={{ opacity: [0.5, 1, 0.5] }}
                                transition={{ repeat: Infinity, duration: 1 }}
                            >
                                {isLogin ? 'CONNECTING...' : 'REGISTERING...'}
                            </motion.span>
                        ) : (
                            <>
                                <span>{isLogin ? 'ACCESS PORTAL' : 'CREATE ACCOUNT'}</span>
                                <motion.div
                                    animate={{ x: isHovered ? 5 : 0 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                >
                                    <ArrowRight size={20} />
                                </motion.div>
                            </>
                        )}
                    </motion.button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    {isLogin ? "New to the crew? " : "Already have an account? "}
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        style={{ color: 'var(--accent-cyan)', fontWeight: 'bold', textDecoration: 'underline' }}
                    >
                        {isLogin ? "Create an Account" : "Log In"}
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
