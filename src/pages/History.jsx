
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Exemple de données mockées (à remplacer par un appel API réel)
const mockHistory = [
  {
    id: 1,
    file: 'rapport_app1.pdf',
    date: '2026-01-18',
    threats: 3,
    score: 72,
    status: 'Succès',
  },
  {
    id: 2,
    file: 'analyse_finance.json',
    date: '2026-01-15',
    threats: 1,
    score: 90,
    status: 'Succès',
  },
  {
    id: 3,
    file: 'audit_infra.pdf',
    date: '2026-01-10',
    threats: 5,
    score: 55,
    status: 'Alerte',
  },
];

const statusColor = {
  'Succès': 'var(--accent)',
  'Alerte': 'var(--danger)',
};

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Remplacer par un fetch API réel
    setTimeout(() => {
      setHistory(mockHistory);
      setLoading(false);
    }, 600);
  }, []);

  return (
    <div className="history-page" style={{maxWidth: 900, margin: '0 auto'}}>
      <motion.h1 initial={{opacity:0, y:-20}} animate={{opacity:1, y:0}} transition={{duration:0.5}}>
        Historique des analyses
      </motion.h1>
      <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}}>
        Consultez l'historique des fichiers analysés et des menaces détectées.
      </motion.p>
      <div style={{marginTop:32}}>
        {loading ? (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} style={{color:'var(--text-secondary)'}}>Chargement...</motion.div>
        ) : (
          <AnimatePresence>
            <motion.table
              initial={{opacity:0, y:20}}
              animate={{opacity:1, y:0}}
              exit={{opacity:0, y:20}}
              transition={{duration:0.4}}
              style={{width:'100%', background:'var(--card)', borderRadius:12, overflow:'hidden', boxShadow:'0 2px 12px #0002'}}
            >
              <thead style={{background:'var(--surface)'}}>
                <tr>
                  <th style={{padding:12, textAlign:'left'}}>Fichier</th>
                  <th>Date</th>
                  <th>Menaces</th>
                  <th>Score</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {history.map(item => (
                  <motion.tr
                    key={item.id}
                    initial={{opacity:0, x:-30}}
                    animate={{opacity:1, x:0}}
                    exit={{opacity:0, x:30}}
                    transition={{duration:0.3}}
                    whileHover={{scale:1.02, background:'var(--primary-light)'}}
                  >
                    <td style={{padding:12}}>{item.file}</td>
                    <td>{item.date}</td>
                    <td>{item.threats}</td>
                    <td>
                      <motion.div initial={{scale:0.8}} animate={{scale:1}} style={{fontWeight:600, color:'var(--accent)'}}>
                        {item.score}
                      </motion.div>
                    </td>
                    <td>
                      <span style={{color: statusColor[item.status] || 'var(--text-secondary)', fontWeight:600}}>
                        {item.status}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </motion.table>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

export default History;
