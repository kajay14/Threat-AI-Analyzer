import React from 'react';
import { Link } from 'react-router-dom';


const tabs = [
  { key: 'analyze', label: 'Analyse' },
  { key: 'results', label: 'Résultats' },
  { key: 'history', label: 'Historique' },
  { key: 'report', label: 'Rapports' },
];

const Sidebar = ({ selectedTab, onSelectTab }) => (
  <aside className="sidebar-dashboard bg-white/90 shadow-lg rounded-xl p-6 mt-4 ml-8 h-[calc(100vh-5rem)] min-w-[210px] flex flex-col gap-2 sticky top-20">
    <ul className="flex flex-col gap-2">
      <li><Link to="/dashboard" className="sidebar-link">Tableau de bord</Link></li>
      {tabs.map(tab => (
        <li key={tab.key}>
          <button
            className="sidebar-link"
            style={{
              background: selectedTab === tab.key ? 'var(--accent)' : 'transparent',
              color: selectedTab === tab.key ? 'var(--primary)' : 'var(--primary-light)',
              fontWeight: selectedTab === tab.key ? 700 : 500,
              border: 'none',
              borderRadius: 8,
              width: '100%',
              textAlign: 'left',
              padding: '0.7em 1.2em',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onClick={() => onSelectTab(tab.key)}
          >
            {tab.label}
          </button>
        </li>
      ))}
    </ul>
  </aside>
);

export default Sidebar;
