import { motion } from 'framer-motion';
import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Area,
    AreaChart,
    ReferenceLine
} from 'recharts';
import { TrendingUp, Lightbulb } from 'lucide-react';
import { easings } from '../utils/animationUtils';
import './OrganicTimeSeries.css';

// Format date helper
const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

// Custom tooltip component - defined OUTSIDE render to comply with React rules
const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        const item = payload[0].payload;
        return (
            <div className="custom-tooltip">
                <p className="tooltip-date">{formatDate(label)}</p>
                <div className="tooltip-row organic">
                    <span className="tooltip-label">Organic Volume:</span>
                    <span className="tooltip-value">{item.organic_pct.toFixed(2)}%</span>
                </div>
                <div className="tooltip-row farmed">
                    <span className="tooltip-label">Farmed Volume:</span>
                    <span className="tooltip-value">{(100 - item.organic_pct).toFixed(2)}%</span>
                </div>
                <div className="tooltip-row volume">
                    <span className="tooltip-label">Total Volume:</span>
                    <span className="tooltip-value">${(item.volume_usd / 1000).toFixed(0)}K</span>
                </div>
            </div>
        );
    }
    return null;
};

function OrganicTimeSeries({ data }) {
    return (
        <motion.div
            className="timeseries-container"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: easings.easeOutExpo }}
        >
            <motion.div
                className="chart-header"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
            >
                <h3 className="chart-title">
                    <motion.span
                        className="chart-icon-wrapper"
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200 }}
                    >
                        <TrendingUp size={20} strokeWidth={2} />
                    </motion.span>
                    Organic Volume % Over Time
                </h3>
            </motion.div>

            <motion.div
                className="chart-wrapper"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: easings.easeOutExpo, delay: 0.3 }}
            >
                <ResponsiveContainer width="100%" height={400}>
                    <AreaChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                        <defs>
                            <linearGradient id="organicGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        <XAxis
                            dataKey="date"
                            tickFormatter={formatDate}
                            stroke="rgba(255,255,255,0.4)"
                            tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
                            axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                        />
                        <YAxis
                            domain={[0, 100]}
                            tickFormatter={(val) => `${val}%`}
                            stroke="rgba(255,255,255,0.4)"
                            tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
                            axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <ReferenceLine
                            y={1}
                            stroke="#8b5cf6"
                            strokeDasharray="5 5"
                            label={{
                                value: 'Current avg: ~0.2%',
                                fill: '#8b5cf6',
                                fontSize: 11,
                                position: 'right'
                            }}
                        />
                        <Area
                            type="monotone"
                            dataKey="organic_pct"
                            stroke="#a855f7"
                            strokeWidth={3}
                            fill="url(#organicGradient)"
                            dot={{ fill: '#a855f7', strokeWidth: 2, r: 4 }}
                            activeDot={{ r: 6, fill: '#a855f7', stroke: '#fff', strokeWidth: 2 }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </motion.div>

            <motion.div
                className="chart-insight"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
            >
                <div className="insight-icon-wrapper">
                    <Lightbulb size={24} strokeWidth={2} />
                </div>
                <div className="insight-text">
                    <strong>Key Insight:</strong> Organic volume dropped from 100% to ~0.2% within the first week
                    as volume farming operations scaled up. This coincides with AERO incentive activation.
                </div>
            </motion.div>
        </motion.div>
    );
}

export default OrganicTimeSeries;
