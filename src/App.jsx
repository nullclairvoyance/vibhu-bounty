import { motion } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import {
  BarChart3,
  AlertTriangle,
  Link as LinkIcon,
  Calendar,
  Wallet,
  FlaskConical,
  CheckCircle,
  Users,
  Bot,
  Sparkles,
  TrendingDown,
  ExternalLink
} from 'lucide-react';
import HeroStat from './components/HeroStat';
import MetricCard from './components/MetricCard';
import OrganicTimeSeries from './components/OrganicTimeSeries';
import VolumeBreakdown from './components/VolumeBreakdown';
import TopFarmers from './components/TopFarmers';
import analysisData from './data/analysis.json';
import { easings } from './utils/animationUtils';
import './App.css';

function App() {
  const { summary, daily_organic_pct, top_farmers, methodology, inflection_point, classification_formula, grok_insight } = analysisData;

  return (
    <div className="app">
      {/* Header */}
      <motion.header
        className="app-header"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="header-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: easings.easeOutExpo }}
        >

          <motion.h1
            className="header-title text-shimmer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            $SOL Trading Analysis Report
          </motion.h1>
          <motion.p
            className="header-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Analyzed {summary.total_transactions.toLocaleString()} transactions across {summary.unique_wallets.toLocaleString()} wallets on Base
          </motion.p>
          <motion.div
            className="header-meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <span className="meta-item">
              <LinkIcon size={14} className="meta-icon" />
              Token: <a href={`https://basescan.org/token/${methodology.token_address}`} target="_blank" rel="noopener noreferrer">
                {methodology.token_address.slice(0, 10)}...
              </a>
            </span>
            <span className="meta-divider">•</span>
            <span className="meta-item">
              <Calendar size={14} className="meta-icon" />
              {summary.analysis_period.start} to {summary.analysis_period.end}
            </span>
          </motion.div>
        </motion.div>
      </motion.header>

      <main className="app-main">
        {/* HERO: The Giant "86%" Reveal */}
        <HeroStat
          percentage={summary.farmed_pct}
          label="of all trading volume is WASH TRADING"
          sublabel={`$${(summary.farmed_volume_usd / 1000000).toFixed(1)}M manufactured by ${summary.farmer_wallet_count} bot wallets`}
        />

        {/* Executive Summary */}
        <motion.section
          className="executive-summary"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: easings.easeOutExpo }}
        >
          <h2 className="section-title">
            <BarChart3 size={24} className="section-icon" />
            Executive Summary
          </h2>
          <motion.div
            className="summary-alert danger"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="alert-icon-wrapper">
              <AlertTriangle size={28} strokeWidth={2} />
            </div>
            <div className="alert-content">
              <strong>{summary.farmed_pct}% of all trading volume is wash trading</strong>
              <p>
                {summary.farmer_wallet_count} farmer wallets generated ${(summary.farmed_volume_usd / 1000000).toFixed(1)}M in volume
                while maintaining near-zero net positions, extracting an estimated <strong>${summary.aero_extracted_by_farmers_usd.toLocaleString()}</strong> in AERO rewards.
                The top 3 wallets alone account for {summary.top_3_wallet_share}% of total volume.
              </p>
            </div>
          </motion.div>
        </motion.section>

        {/* Key Metrics - 4 Cards */}
        <motion.section
          className="metrics-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } }
          }}
        >
          <div className="metrics-grid">
            <MetricCard
              icon="total"
              title="Total Volume"
              value={summary.total_volume_usd}
              subtitle={`${summary.total_transactions.toLocaleString()} transactions`}
            />
            <MetricCard
              icon="organic"
              title="Organic Volume"
              value={summary.organic_volume_usd}
              subtitle={`${summary.organic_pct}% of total`}
              color="success"
            />
            <MetricCard
              icon="farmed"
              title="Farmed Volume"
              value={summary.farmed_volume_usd}
              subtitle={`${summary.farmed_pct}% of total`}
              color="danger"
            />
            <MetricCard
              icon="concentration"
              title="Top 3 Wallet Share"
              value={`${summary.top_3_wallet_share}%`}
              subtitle="Concentration in 3 addresses"
              color="warning"
            />
          </div>
        </motion.section>

        {/* The Inflection Point - December 17 Incident */}
        <motion.section
          className="inflection-section"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="inflection-card">
            <div className="inflection-header">
              <span className="inflection-icon-wrapper">
                <TrendingDown size={24} strokeWidth={2} />
              </span>
              <div className="inflection-title-group">
                <h3 className="inflection-title">The December 17th Incident</h3>
                <p className="inflection-subtitle">When wash trading bots activated</p>
              </div>
            </div>
            <div className="inflection-stats">
              <div className="inflection-stat before">
                <span className="stat-label">Before Dec 17</span>
                <span className="stat-value success">{inflection_point.organic_before_pct}%</span>
                <span className="stat-desc">Organic</span>
              </div>
              <div className="inflection-arrow">→</div>
              <div className="inflection-stat after">
                <span className="stat-label">After Dec 17</span>
                <span className="stat-value danger">{inflection_point.organic_after_pct}%</span>
                <span className="stat-desc">Organic</span>
              </div>
            </div>
            <p className="inflection-description">
              {inflection_point.description}
            </p>
          </div>
        </motion.section>

        {/* Wallet Breakdown - Farmers vs Organic */}
        <motion.section
          className="wallet-breakdown-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } }
          }}
        >
          <h2 className="section-title">
            <Users size={24} className="section-icon" />
            Wallet Breakdown
          </h2>
          <div className="metrics-grid">
            <MetricCard
              icon="organic"
              title="Organic Traders"
              value={summary.organic_wallet_count}
              subtitle={`Avg ${Math.round(summary.organic_avg_trades_per_wallet)} trades/wallet`}
              color="success"
            />
            <MetricCard
              icon="farmed"
              title="Farmer Wallets"
              value={summary.farmer_wallet_count}
              subtitle={`Avg ${Math.round(summary.farmer_avg_trades_per_wallet)} trades/wallet`}
              color="danger"
            />
            <MetricCard
              icon="activity"
              title="AERO Extracted"
              value={summary.aero_extracted_by_farmers_usd}
              subtitle="Est. rewards to farmers"
              color="warning"
            />
            <MetricCard
              icon="concentration"
              title="Farmer Trade Frequency"
              value={`${Math.round(summary.farmer_avg_trades_per_wallet).toLocaleString()}`}
              subtitle="Avg trades per farmer (bot signature)"
              color="danger"
            />
          </div>
        </motion.section>

        {/* The Key Chart */}
        <section className="timeseries-section">
          <OrganicTimeSeries data={daily_organic_pct} />
        </section>

        {/* Two Column Layout */}
        <section className="two-column-section">
          <div className="column">
            <VolumeBreakdown summary={summary} />
          </div>
          <motion.div
            className="column"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="methodology-card">
              <h3 className="chart-title">
                <span className="chart-icon-wrapper methodology">
                  <FlaskConical size={20} strokeWidth={2} />
                </span>
                Methodology
              </h3>
              <div className="formula-box">
                <code>{classification_formula.formula}</code>
                <p className="formula-explanation">{classification_formula.interpretation}</p>
              </div>
              <ul className="methodology-list">
                {methodology.classification_rules.map((rule, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                  >
                    <CheckCircle size={16} className="check-icon" />
                    {rule}
                  </motion.li>
                ))}
              </ul>
              <div className="data-source">
                <strong>Data Source:</strong> <a href={methodology.dune_queries.wallet_summary} target="_blank" rel="noopener noreferrer">
                  Dune Analytics <ExternalLink size={12} style={{ marginLeft: '4px' }} />
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Top Farmers Table */}
        <section className="farmers-section">
          <TopFarmers farmers={top_farmers} />
        </section>

        {/* AI Insight */}
        {grok_insight && grok_insight.insight && (
          <motion.section
            className="insight-section"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="insight-card">
              <div className="insight-header">
                <span className="insight-icon-wrapper">
                  <Sparkles size={20} />
                </span>
                <span className="insight-label">AI Analysis (Grok 4.1)</span>
                <span className={`severity-badge ${grok_insight.severity}`}>
                  {grok_insight.severity}
                </span>
              </div>
              <p className="insight-text">{grok_insight.insight}</p>
            </div>
          </motion.section>
        )}

        {/* Conclusion */}
        <motion.section
          className="conclusion-section"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="conclusion-card">
            <h2 className="conclusion-title">
              <CheckCircle size={24} className="section-icon" style={{ color: '#a78bfa' }} />
              Conclusion
            </h2>
            <div className="conclusion-content">
              <p>
                This analysis confirms that <strong>{summary.farmed_pct}% of trading volume</strong> ($
                {(summary.farmed_volume_usd / 1000000).toFixed(1)}M) on the SOL token
                is generated by {summary.farmer_wallet_count} wash trading wallets.
              </p>
              <p>
                The data shows a clear inflection point on <strong>December 17th, 2025</strong>,
                when organic trading collapsed from {inflection_point.organic_before_pct}% to {inflection_point.organic_after_pct}%
                as automated farming bots activated. These wallets average <strong>{Math.round(summary.farmer_avg_trades_per_wallet).toLocaleString()} trades</strong> each —
                a clear signature of automated bot activity.
              </p>
              <p>
                <strong>Estimated AERO extraction:</strong> ${summary.aero_extracted_by_farmers_usd.toLocaleString()}
                captured by farmer wallets vs ${summary.aero_extracted_by_organic_usd.toLocaleString()} by organic traders.
              </p>
            </div>
          </div>
        </motion.section>
      </main>

      <motion.footer
        className="app-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="footer-content">
          <p>Analysis Report Compiled by <a href="https://x.com/shal0m" target="_blank" rel="noopener noreferrer" style={{ color: '#a78bfa', fontWeight: 600 }}>nullclairvoyance</a></p>
          <p className="footer-links">
            <a href={methodology.dune_queries.wallet_summary} target="_blank" rel="noopener noreferrer">
              Verify: Wallet Data
            </a>
            <span className="footer-divider">•</span>
            <a href={methodology.dune_queries.daily_breakdown} target="_blank" rel="noopener noreferrer">
              Verify: Daily Data
            </a>
            <span className="footer-divider">•</span>
            <a href={`https://basescan.org/token/${methodology.token_address}`} target="_blank" rel="noopener noreferrer">
              Basescan
            </a>
          </p>
        </div>
      </motion.footer>
      <Analytics />
    </div>
  );
}

export default App;
