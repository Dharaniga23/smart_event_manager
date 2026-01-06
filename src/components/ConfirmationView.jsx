import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { Download, CheckCircle2, Ticket, MapPin, Calendar, User } from 'lucide-react';
import confetti from 'canvas-confetti';
import * as htmlToImage from 'html-to-image';

const ConfirmationView = ({ userData, onReset }) => {
    const passRef = useRef(null);

    useEffect(() => {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#6366f1', '#ec4899', '#8b5cf6']
        });
    }, []);

    const generatePassBlob = async () => {
        if (passRef.current === null) return null;
        return await htmlToImage.toBlob(passRef.current, {
            cacheBust: true,
            pixelRatio: 2,
            backgroundColor: '#0f172a',
            style: {
                borderRadius: '0',
            }
        });
    };

    const handleDownload = async () => {
        try {
            const blob = await generatePassBlob();
            if (!blob) throw new Error('Failed to generate image');

            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${userData.fullName.replace(/\s+/g, '_')}_Event_Pass.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            // Give the browser time to start the download before revoking
            setTimeout(() => window.URL.revokeObjectURL(url), 100);
        } catch (err) {
            console.error('Error downloading pass:', err);
            alert('Could not download pass. Please try again.');
        }
    };

    const handleView = async () => {
        try {
            const blob = await generatePassBlob();
            if (!blob) throw new Error('Failed to generate image');

            const url = window.URL.createObjectURL(blob);
            // Open in a new tab
            window.open(url, '_blank');

            // Revoke after a delay as the new tab needs the URL
            setTimeout(() => window.URL.revokeObjectURL(url), 5000);
        } catch (err) {
            console.error('Error viewing pass:', err);
            alert('Could not open pass view. Please check your popup blocker.');
        }
    };

    const qrData = JSON.stringify({
        name: userData.fullName,
        email: userData.email,
        event: userData.event,
        id: Math.random().toString(36).substr(2, 9).toUpperCase()
    });

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card confirmation-container"
            style={{ padding: '2.5rem', width: '100%', maxWidth: '900px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', justifyContent: 'center' }}>
                <CheckCircle2 color="var(--success)" size={32} />
                <div>
                    <h2 style={{ fontSize: '1.8rem' }}>Registration Successful!</h2>
                    <p style={{ color: 'var(--text-muted)' }}>You're all set for the event.</p>
                </div>
            </div>

            {/* The Pass Area to be downloaded */}
            <div ref={passRef} style={{
                width: '100%',
                maxWidth: '500px',
                padding: '2rem',
                borderRadius: '24px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--glass-border)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Ticket Background Design */}
                <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', background: 'var(--primary)', filter: 'blur(50px)', opacity: 0.2, borderRadius: '50%' }}></div>
                <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '150px', height: '150px', background: 'var(--secondary)', filter: 'blur(50px)', opacity: 0.2, borderRadius: '50%' }}></div>

                <div style={{ borderBottom: '2px dashed var(--glass-border)', paddingBottom: '1.5rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--primary)', fontWeight: '700' }}>Official Event Pass</span>
                        <h3 style={{ fontSize: '1.6rem', marginTop: '0.25rem', color: 'white' }}>{userData.event}</h3>
                    </div>
                    <Ticket color="var(--primary)" size={32} style={{ opacity: 0.8 }} />
                </div>

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <div style={{ background: 'white', padding: '0.75rem', borderRadius: '12px', flexShrink: 0 }}>
                        <QRCodeSVG value={qrData} size={130} level="H" />
                    </div>

                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <User size={14} color="var(--text-muted)" />
                            <p style={{ fontWeight: '600', fontSize: '1rem' }}>{userData.fullName}</p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Calendar size={14} color="var(--text-muted)" />
                            <p style={{ fontSize: '0.85rem' }}>Jan 15, 2026</p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <MapPin size={14} color="var(--text-muted)" />
                            <p style={{ fontSize: '0.85rem' }}>Convention Center, NY</p>
                        </div>
                    </div>
                </div>

                <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Verify this code at the venue</p>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', width: '100%', maxWidth: '500px', flexWrap: 'wrap' }}>
                <button onClick={handleDownload} className="btn btn-primary" style={{ flex: '1 1 200px' }}>
                    <Download size={18} /> Download Pass
                </button>
                <button onClick={handleView} className="btn" style={{ flex: '1 1 200px', border: '1px solid var(--primary)', background: 'transparent' }}>
                    View Pass
                </button>
                <button onClick={onReset} className="btn" style={{ flex: '1 1 100%', border: '1px solid var(--glass-border)', background: 'transparent' }}>
                    Back to Registration
                </button>
            </div>
        </motion.div>
    );
};

export default ConfirmationView;
