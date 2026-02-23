import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            borderTop: '1px solid var(--glass-border)',
            padding: '3rem 5%',
            marginTop: '5rem',
            background: 'var(--glass-bg)'
        }}>
            <div className="container flex-between" style={{ flexWrap: 'wrap', gap: '2rem' }}>
                <div>
                    <h2 className="text-heading text-gradient" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                        TEEN TRASHERS
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '300px' }}>
                        Premium, dynamic, and edgy streetwear for the bold.
                    </p>
                </div>
                <div style={{ color: 'var(--text-secondary)' }}>
                    <p>&copy; {new Date().getFullYear()} Teen Trashers. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
