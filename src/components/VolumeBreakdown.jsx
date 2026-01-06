import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { PieChart as PieChartIcon } from 'lucide-react';
import { easings } from '../utils/animationUtils';
import './VolumeBreakdown.css';

// Format currency helper
const formatCurrency = (value) => {
    if (value >= 1000000) {
        return `$${(value / 1000000).toFixed(2)}M`;
    }
    return `$${(value / 1000).toFixed(0)}K`;
};

// Custom tooltip - defined OUTSIDE render to comply with React rules
const CustomTooltip = ({ active, payload, totalVolume }) => {
    if (active && payload && payload.length) {
        const item = payload[0];
        const percentage = totalVolume ? ((item.value / totalVolume) * 100).toFixed(2) : '0';
        return (
            <div className="pie-tooltip">
                <div className="pie-tooltip-header" style={{ color: item.payload.color }}>
                    {item.name} Volume
                </div>
                <div className="pie-tooltip-value">{formatCurrency(item.value)}</div>
                <div className="pie-tooltip-pct">{percentage}% of total</div>
            </div>
        );
    }
    return null;
};

function VolumeBreakdown({ summary }) {
    const data = [
        { name: 'Organic', value: summary.organic_volume_usd, color: '#a855f7' },
        { name: 'Farmed', value: summary.farmed_volume_usd, color: '#7c3aed' }
    ];

    const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
        const RADIAN = Math.PI / 180;
        const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
        const x = cx + radius * Math.cos(-midAngle * RADIAN);
        const y = cy + radius * Math.sin(-midAngle * RADIAN);

        // Only show label if percentage is significant
        if (percent < 0.02) return null;

        return (
            <text
                x={x}
                y={y}
                fill="white"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={14}
                fontWeight={600}
            >
                {`${(percent * 100).toFixed(1)}%`}
            </text>
        );
    };

    return (
        <motion.div
            className="volume-breakdown-container"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: easings.easeOutExpo }}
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
                        <PieChartIcon size={20} strokeWidth={2} />
                    </motion.span>
                    Volume Breakdown
                </h3>
                <p className="chart-subtitle">Total analyzed: {formatCurrency(summary.total_volume_usd)}</p>
            </motion.div>

            <motion.div
                className="pie-chart-wrapper"
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: easings.easeOutExpo, delay: 0.2 }}
            >
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={renderCustomLabel}
                            outerRadius={120}
                            innerRadius={60}
                            dataKey="value"
                            stroke="rgba(0,0,0,0.3)"
                            strokeWidth={2}
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip totalVolume={summary.total_volume_usd} />} />
                    </PieChart>
                </ResponsiveContainer>
            </motion.div>

            <motion.div
                className="volume-legend"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
            >
                <motion.div
                    className="legend-item"
                    whileHover={{ scale: 1.02 }}
                >
                    <div className="legend-color organic"></div>
                    <div className="legend-details">
                        <span className="legend-label">Organic</span>
                        <span className="legend-value">{formatCurrency(summary.organic_volume_usd)}</span>
                        <span className="legend-pct">{summary.organic_pct}%</span>
                    </div>
                </motion.div>
                <motion.div
                    className="legend-item"
                    whileHover={{ scale: 1.02 }}
                >
                    <div className="legend-color farmed"></div>
                    <div className="legend-details">
                        <span className="legend-label">Farmed</span>
                        <span className="legend-value">{formatCurrency(summary.farmed_volume_usd)}</span>
                        <span className="legend-pct">{summary.farmed_pct}%</span>
                    </div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
}

export default VolumeBreakdown;
