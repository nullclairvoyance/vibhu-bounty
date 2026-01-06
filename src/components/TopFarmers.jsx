import { motion } from 'framer-motion';
import { Trophy, Bot, Leaf, AlertTriangle, ExternalLink, Medal } from 'lucide-react';
import { easings } from '../utils/animationUtils';
import './TopFarmers.css';

function TopFarmers({ farmers }) {
    const truncateAddress = (addr) => {
        if (addr.length <= 13) return addr;
        return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
    };

    const formatCurrency = (value) => {
        if (value >= 1000000) {
            return `$${(value / 1000000).toFixed(2)}M`;
        }
        return `$${(value / 1000).toFixed(0)}K`;
    };

    const getClassBadge = (classification) => {
        if (classification === 'farmer') {
            return (
                <span className="badge farmer">
                    <Bot size={12} /> Farmer
                </span>
            );
        }
        return (
            <span className="badge organic">
                <Leaf size={12} /> Organic
            </span>
        );
    };

    const getRankIcon = (index) => {
        if (index === 0) return <Medal size={20} className="rank-medal gold" />;
        if (index === 1) return <Medal size={18} className="rank-medal silver" />;
        if (index === 2) return <Medal size={16} className="rank-medal bronze" />;
        return <span className="rank-number">#{index + 1}</span>;
    };

    return (
        <motion.div
            className="top-farmers-container"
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
                        className="chart-icon-wrapper trophy"
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200 }}
                    >
                        <Trophy size={20} strokeWidth={2} />
                    </motion.span>
                    Top Volume Contributors
                </h3>
                <p className="chart-subtitle">Ranked by total trading volume</p>
            </motion.div>

            <div className="table-wrapper">
                <table className="farmers-table">
                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>Wallet</th>
                            <th>Volume</th>
                            <th>Share</th>
                            <th>Net Ratio</th>
                            <th>Transactions</th>
                            <th>Classification</th>
                        </tr>
                    </thead>
                    <motion.tbody
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.08,
                                    delayChildren: 0.2
                                }
                            }
                        }}
                    >
                        {farmers.map((farmer, index) => (
                            <motion.tr
                                key={farmer.address}
                                className={farmer.classification === 'farmer' ? 'farmer-row' : 'organic-row'}
                                variants={{
                                    hidden: { opacity: 0, x: -30 },
                                    visible: { opacity: 1, x: 0 }
                                }}
                                transition={{ duration: 0.4, ease: easings.easeOutQuart }}
                                whileHover={{
                                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                    transition: { duration: 0.15 }
                                }}
                            >
                                <td className="rank">{getRankIcon(index)}</td>
                                <td className="address">
                                    <a
                                        href={`https://basescan.org/address/${farmer.full_address}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        title={farmer.full_address}
                                    >
                                        {truncateAddress(farmer.address)}
                                        <ExternalLink size={12} className="external-icon" />
                                    </a>
                                </td>
                                <td className="volume">{formatCurrency(farmer.volume_usd)}</td>
                                <td className="share">{farmer.share_pct.toFixed(1)}%</td>
                                <td className={`net-position ${farmer.net_position_ratio < 0.1 ? 'suspicious' : ''}`}>
                                    {(farmer.net_position_ratio * 100).toFixed(1)}%
                                </td>
                                <td className="tx-count">{farmer.tx_count.toLocaleString()}</td>
                                <td className="classification">{getClassBadge(farmer.classification)}</td>
                            </motion.tr>
                        ))}
                    </motion.tbody>
                </table>
            </div>

            <motion.div
                className="table-insight"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
            >
                <div className="insight-icon-wrapper warning">
                    <AlertTriangle size={24} strokeWidth={2} />
                </div>
                <div className="insight-text">
                    <strong>Key Finding:</strong> Top wallets have net position ratios below 10%,
                    meaning they buy and sell nearly equal amounts — the signature of wash trading.
                    Average farmer trades 1,000+ times, vs 39 for organic traders.
                </div>
            </motion.div>
        </motion.div>
    );
}

export default TopFarmers;
