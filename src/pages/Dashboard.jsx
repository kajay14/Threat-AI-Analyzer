import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardNavbar from '../components/DashboardNavbar';
import Sidebar from '../components/Sidebar';
import Analyze from './Analyze';
import History from './History';
import Report from './Report';
import { motion, AnimatePresence } from 'framer-motion';

const mockResults = {
  total: 12,
  niveau: 'ÉLEVÉ',
  critiques: 4,
  moyennes: 5,
  faibles: 3,
  principales: [
    { type: 'A', label: 'Injection SQL', desc: 'Composant affecté: Base de données', niveau: 'Critique' },
    { type: 'B', label: 'Mauvaise gestion des accès', desc: 'URI et tokens obsolètes', niveau: 'Élevé' },
    { type: 'C', label: 'Exposition d’API', desc: 'Moyenne', niveau: 'Moyenne' },
  ],
};

const mockHistory = [
  { date: '2026-01-19', projet: 'App Web', score: 78, rapport: 'rapport-app-web.pdf' },
  { date: '2026-01-18', projet: 'API REST', score: 65, rapport: 'rapport-api-rest.pdf' },
];

const palette = {
  dark: '#0A1B33',
  blue: '#1261C9',
  cyan: '#19F0E3',
  red: '#F23C3D',
  gray: '#5A5F68',
};

const badgeStyle = (niveau) => {
  if (niveau === 'Critique') return { background: palette.red, color: '#fff' };
  if (niveau === 'Élevé') return { background: palette.blue, color: '#fff' };
  if (niveau === 'Moyenne') return { background: palette.cyan, color: palette.dark };
  return { background: palette.gray, color: '#fff' };
};

const TABS = [
  { key: 'analyze', label: 'Analyse' },
  { key: 'results', label: 'Résultats' },
  { key: 'history', label: 'Historique' },
  { key: 'report', label: 'Rapports' },
];

const Dashboard = () => {
  const [tab, setTab] = useState('results');

  return (
    <div className="dashboard-bg min-h-screen" style={{ background: `linear-gradient(135deg, ${palette.dark} 0%, ${palette.blue} 100%)` }}>
      <DashboardNavbar />
      <div className="flex pt-20">
        <Sidebar selectedTab={tab} onSelectTab={setTab} />
        <main className="flex-1 px-8 py-8" style={{maxWidth: 1000, margin: '0 auto', color: palette.gray}}>
          <AnimatePresence mode="wait">
            {tab === 'analyze' && (
              <motion.div key="analyze" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
                <Analyze />
              </motion.div>
            )}
            {tab === 'results' && (
              <motion.div key="results" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="card text-center" style={{ background: palette.dark, color: palette.red }}>
                    <div className="text-3xl font-bold" style={{ color: palette.red }}>{mockResults.total}</div>
                    <div className="font-semibold my-2" style={{ color: palette.gray }}>Menaces détectées</div>
                    <div className="font-bold" style={{ color: palette.red }}>Critique</div>
                  </div>
                  <div className="card text-center" style={{ background: palette.dark, color: palette.blue }}>
                    <div className="font-semibold" style={{ color: palette.blue }}>Niveau global</div>
                    <div className="font-bold text-xl" style={{ color: palette.blue }}>{mockResults.niveau}</div>
                  </div>
                  <div className="card text-center" style={{ background: palette.dark, color: palette.cyan }}>
                    <div className="font-semibold" style={{ color: palette.cyan }}>ÉLEVÉ</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 24, marginBottom: 32 }}>
                  <div className="card" style={{ flex: 1, background: palette.dark }}>
                    <div style={{ fontWeight: 700, color: palette.red, fontSize: 20 }}>{mockResults.critiques}</div>
                    <div style={{ color: palette.gray }}>Menaces critiques</div>
                  </div>
                  <div className="card" style={{ flex: 1, background: palette.dark }}>
                    <div style={{ fontWeight: 700, color: palette.cyan, fontSize: 20 }}>{mockResults.moyennes}</div>
                    <div style={{ color: palette.gray }}>Menaces moyennes</div>
                  </div>
                  <div className="card" style={{ flex: 1, background: palette.dark }}>
                    <div style={{ fontWeight: 700, color: palette.gray, fontSize: 20 }}>{mockResults.faibles}</div>
                    <div style={{ color: palette.gray }}>Menaces faibles</div>
                  </div>
                </div>
                <div className="card" style={{ marginBottom: 32, background: palette.dark }}>
                  <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 18, color: palette.blue }}>Principales menaces détectées</h3>
                  {mockResults.principales.map((m, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
                      <span style={{ ...badgeStyle(m.niveau), borderRadius: 8, fontWeight: 700, padding: '0.3em 1.2em', marginRight: 18 }}>{m.type}</span>
                      <span style={{ fontWeight: 600, minWidth: 180, color: palette.gray }}>{m.label}</span>
                      <span style={{ color: palette.cyan, flex: 1, marginLeft: 16 }}>{m.desc}</span>
                      <span style={{ ...badgeStyle(m.niveau), borderRadius: 8, fontWeight: 700, padding: '0.3em 1.2em', marginLeft: 18 }}>{m.niveau}</span>
                    </div>
                  ))}
                  <div style={{ textAlign: 'right', marginTop: 18 }}>
                    <button className="btn-secondary" style={{ background: palette.blue, color: '#fff' }}>Voir le rapport détaillé</button>
                  </div>
                </div>
              </motion.div>
            )}
            {tab === 'history' && (
              <motion.div key="history" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
                <History />
              </motion.div>
            )}
            {tab === 'report' && (
              <motion.div key="report" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
                <Report />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
