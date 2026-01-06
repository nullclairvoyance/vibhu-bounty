import { motion, animate } from 'framer-motion';
import { useEffect, useState } from 'react';
import {
  DollarSign,
  CheckCircle,
  Tractor,
  AlertOctagon,
  Activity,
  Users
} from 'lucide-react';
import { easings } from '../utils/animationUtils';
import './MetricCard.css';

// Animated counter component
function AnimatedNumber({ value, format }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 2,
      ease: easings.easeOutExpo,
      onUpdate: (v) => setDisplayValue(v)
    });
    return () => controls.stop();
  }, [value]);

  return <span>{format(displayValue)}</span>;
}

// Icon mapping - using descriptive keys for purple theme
const iconMap = {
  'total': DollarSign,
  'organic': CheckCircle,
  'farmed': Tractor,
  'concentration': Users,
  'activity': Activity,
  'alert': AlertOctagon,
  'default': DollarSign,
};

function MetricCard({ title, value, subtitle, trend, icon, color = 'default' }) {
  const IconComponent = iconMap[icon] || DollarSign;

  const formatValue = (val) => {
    if (typeof val === 'number') {
      if (val >= 1000000) {
        return `$${(val / 1000000).toFixed(2)}M`;
      } else if (val >= 1000) {
        return `$${(val / 1000).toFixed(1)}K`;
      } else if (val < 1 && val > 0) {
        return `${val.toFixed(2)}%`;
      }
      return val.toLocaleString();
    }
    return val;
  };

  const isAnimatable = typeof value === 'number' && value > 0;

  return (
    <motion.div
      className={`metric-card glow-pulse-border animated-border ${color}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: easings.easeOutExpo }}
      whileHover={{
        y: -4,
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3), 0 0 60px rgba(139, 92, 246, 0.2)"
      }}
    >
      <div className="metric-header">
        <motion.span
          className="metric-icon-wrapper"
          initial={{ scale: 0, rotate: -180 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <IconComponent size={20} strokeWidth={2} />
        </motion.span>
        <span className="metric-title">{title}</span>
      </div>
      <div className="metric-value">
        {isAnimatable ? (
          <AnimatedNumber value={value} format={formatValue} />
        ) : (
          formatValue(value)
        )}
      </div>
      {subtitle && <div className="metric-subtitle">{subtitle}</div>}
      {trend && (
        <motion.div
          className={`metric-trend ${trend > 0 ? 'positive' : 'negative'}`}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
        </motion.div>
      )}
    </motion.div>
  );
}

export default MetricCard;
