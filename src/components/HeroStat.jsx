import { motion, animate } from 'framer-motion';
import { useEffect, useState } from 'react';
import { TrendingDown } from 'lucide-react';
import './HeroStat.css';

function HeroStat({ percentage, label, sublabel }) {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        // Animate from 0 to the target percentage
        const controls = animate(0, percentage, {
            duration: 2.5,
            ease: [0.16, 1, 0.3, 1], // easeOutExpo
            onUpdate: (v) => setDisplayValue(v)
        });
        return () => controls.stop();
    }, [percentage]);

    return (
        <motion.div
            className="hero-stat"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
            <div className="hero-stat-inner">

                {/* Giant percentage */}
                <div className="hero-number-container">
                    <motion.span
                        className="hero-number"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        {displayValue.toFixed(1)}
                    </motion.span>
                    <motion.span
                        className="hero-percent"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                    >
                        %
                    </motion.span>
                </div>

                {/* Label */}
                <motion.p
                    className="hero-label"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 0.6 }}
                >
                    of all trading volume is <span className="text-shimmer" style={{ fontWeight: 700 }}>WASH TRADING</span>
                </motion.p>

                {/* Sublabel */}
                <motion.p
                    className="hero-sublabel"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 0.6 }}
                >
                    <TrendingDown size={16} style={{ marginRight: '6px' }} />
                    {sublabel}
                </motion.p>

                {/* Decorative elements */}
                <div className="hero-glow"></div>
                <div className="hero-grid"></div>
            </div>
        </motion.div>
    );
}

export default HeroStat;
