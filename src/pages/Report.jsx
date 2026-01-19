
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const mockReports = [
  {
    id: 1,
    title: 'Résumé quotidien des menaces',
    date: '2026-01-18',
    type: 'Quotidien',
    status: 'Succès',
  },
  {
    id: 2,
    title: 'Aperçu de sécurité hebdomadaire',
    date: '2026-01-15',
    type: 'Hebdomadaire',
    status: 'Succès',
  },
  {
    id: 3,
    title: 'Évaluation des vulnérabilités mensuelles',
    date: '2026-01-01',
    type: 'Mensuel',
    status: 'Alerte',
  },
];

const statusColor = {
  'Succès': 'var(--accent)',
  'Alerte': 'var(--danger)',
};

const Report = () => {
  const [reports, setReports] = useState(mockReports);
  const [generating, setGenerating] = useState(false);
  const [message, setMessage] = useState('');

  const handleGenerate = (type) => {
    setGenerating(true);
    setMessage('');
    setTimeout(() => {
      setReports([
        {
          id: Date.now(),
          title: `Nouveau rapport ${type.toLowerCase()}`,
          date: new Date().toISOString().slice(0, 10),
          type,
          status: 'Succès',
        },
        ...reports,
      ]);
      setGenerating(false);
      setMessage(`Rapport ${type.toLowerCase()} généré !`);
    }, 1200);
  };

  return (
    <div className="report" style={{maxWidth:900, margin:'0 auto'}}>
      <motion.h1 initial={{opacity:0, y:-20}} animate={{opacity:1, y:0}} transition={{duration:0.5}}>
        Rapports de menaces
      </motion.h1>
      <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}}>
        Générez des rapports complets sur les menaces détectées et l'état de sécurité du système.
      </motion.p>
      <div style={{ marginTop: '2rem', display:'flex', gap:16 }}>
        <motion.button
          whileHover={{scale:1.07, background:'var(--primary-light)'}}
          whileTap={{scale:0.97}}
          style={{ padding:'10px 22px', borderRadius:8, border:'none', background:'var(--accent)', color:'#222', fontWeight:600, fontSize:16, cursor:'pointer', transition:'background 0.2s' }}
          disabled={generating}
          onClick={() => handleGenerate('Quotidien')}
        >
          Générer le rapport quotidien
        </motion.button>
        <motion.button
          whileHover={{scale:1.07, background:'var(--primary-light)'}}
          whileTap={{scale:0.97}}
          style={{ padding:'10px 22px', borderRadius:8, border:'none', background:'var(--accent)', color:'#222', fontWeight:600, fontSize:16, cursor:'pointer', transition:'background 0.2s' }}
          disabled={generating}
          onClick={() => handleGenerate('Hebdomadaire')}
        >
          Générer le rapport hebdomadaire
        </motion.button>
      </div>
      {message && <motion.div initial={{opacity:0}} animate={{opacity:1}} style={{color:'var(--accent)', marginTop:12}}>{message}</motion.div>}
      <div style={{ marginTop: '2rem' }}>
        <motion.h3 initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.4}}>Rapports récents</motion.h3>
        <AnimatePresence>
          <motion.ul
            initial={{opacity:0, y:20}}
            animate={{opacity:1, y:0}}
            exit={{opacity:0, y:20}}
            transition={{duration:0.4}}
            style={{listStyle:'none', padding:0}}
          >
            {reports.map(r => (
              <motion.li
                key={r.id}
                initial={{opacity:0, x:-30}}
                animate={{opacity:1, x:0}}
                exit={{opacity:0, x:30}}
                transition={{duration:0.3}}
                style={{background:'var(--card)', marginBottom:12, borderRadius:8, padding:'14px 20px', boxShadow:'0 1px 6px #0001', display:'flex', alignItems:'center', justifyContent:'space-between'}}
                whileHover={{scale:1.02, background:'var(--primary-light)'}}
              >
                <div>
                  <div style={{fontWeight:600, fontSize:17}}>{r.title}</div>
                  <div style={{fontSize:14, color:'var(--text-secondary)'}}>{r.date} &nbsp;|&nbsp; {r.type}</div>
                </div>
                <span style={{color: statusColor[r.status] || 'var(--text-secondary)', fontWeight:600}}>{r.status}</span>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Report;
