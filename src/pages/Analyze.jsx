
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Analyze = () => {
  const [project, setProject] = useState('');
  const [type, setType] = useState('Web');
  const [environment, setEnvironment] = useState('Web');
  const [archi, setArchi] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [mode, setMode] = useState('text'); // 'text' ou 'file'

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    // Simule l'appel API et le rapport
    setTimeout(() => {
      setResult({
        project,
        score: 78,
        menaces: [
          {
            nom: 'Injection SQL',
            gravite: 'Critique',
            description: 'Base de données vulnérable.',
            explication: {
              cause: "Entrées utilisateur non filtrées dans les requêtes SQL.",
              preuve: "Requête SQL construite dynamiquement avec concaténation de variables.",
              recommandation: "Utiliser des requêtes préparées et valider les entrées."
            }
          },
          {
            nom: 'Exposition d’API',
            gravite: 'Moyenne',
            description: 'Endpoints non sécurisés.',
            explication: {
              cause: "Absence d'authentification sur certains endpoints.",
              preuve: "Endpoints accessibles sans token ou contrôle d'accès.",
              recommandation: "Mettre en place une authentification et des contrôles d'accès stricts."
            }
          },
        ],
        rapport: 'mock.pdf',
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div style={{ maxWidth: 600, margin: '3rem auto', background: 'var(--card)', borderRadius: 18, boxShadow: '0 2px 16px #0002', padding: '2.5rem 2rem', color: 'var(--text)' }}>
      <motion.h2 initial={{opacity:0, y:-20}} animate={{opacity:1, y:0}} transition={{duration:0.5}} style={{ fontWeight: 700, fontSize: '1.5rem', marginBottom: 24 }}>Nouvelle analyse</motion.h2>
      <AnimatePresence>
      {!result ? (
        <motion.form onSubmit={handleSubmit} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
          <div style={{ marginBottom: 18 }}>
            <label style={{ fontWeight: 500, marginBottom: 6, display: 'block' }}>Nom du projet</label>
            <input type="text" value={project} onChange={e => setProject(e.target.value)} placeholder="Nom du projet" style={{ marginBottom: 0 }} />
          </div>
          <div style={{ marginBottom: 18, display:'flex', gap:16 }}>
            <div style={{flex:1}}>
              <label style={{ fontWeight: 500, marginBottom: 6, display: 'block' }}>Type d'application</label>
              <select value={type} onChange={e => setType(e.target.value)} style={{ marginBottom: 0, width:'100%' }}>
                <option>Web</option>
                <option>API</option>
                <option>Mobile</option>
                <option>Autre</option>
              </select>
            </div>
            <div style={{flex:1}}>
              <label style={{ fontWeight: 500, marginBottom: 6, display: 'block' }}>Environnement</label>
              <select value={environment} onChange={e => setEnvironment(e.target.value)} style={{ marginBottom: 0, width:'100%' }}>
                <option>Web</option>
                <option>IoT</option>
                <option>Réseau</option>
                <option>Cloud</option>
                <option>Industriel</option>
                <option>Autre</option>
              </select>
            </div>
          </div>
          <div style={{ marginBottom: 18, display:'flex', gap:16 }}>
            <button type="button" onClick={()=>setMode('text')} style={{flex:1, background: mode==='text'?'var(--accent)':'var(--surface)', color:mode==='text'?'#222':'var(--text)', border:'none', borderRadius:8, padding:'8px 0', fontWeight:600, cursor:'pointer', transition:'background 0.2s'}}>Décrire l'architecture</button>
            <button type="button" onClick={()=>setMode('file')} style={{flex:1, background: mode==='file'?'var(--accent)':'var(--surface)', color:mode==='file'?'#222':'var(--text)', border:'none', borderRadius:8, padding:'8px 0', fontWeight:600, cursor:'pointer', transition:'background 0.2s'}}>Importer un fichier</button>
          </div>
          <AnimatePresence mode="wait">
            {mode==='text' && (
              <motion.div key="text" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} transition={{duration:0.3}} style={{ marginBottom: 18 }}>
                <label style={{ fontWeight: 500, marginBottom: 6, display: 'block' }}>Description de l'architecture :</label>
                <textarea value={archi} onChange={e => setArchi(e.target.value)} rows={4} placeholder="Décrivez l'architecture..." style={{ marginBottom: 0 }} />
              </motion.div>
            )}
            {mode==='file' && (
              <motion.div key="file" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} transition={{duration:0.3}} style={{ marginBottom: 18 }}>
                <label style={{ fontWeight: 500, marginBottom: 6, display: 'block' }}>Importer un fichier de description (PDF, JSON, YAML)</label>
                <input type="file" accept=".pdf,.json,.yaml,.yml" style={{ marginTop: 8 }} onChange={e => setFile(e.target.files[0])} />
              </motion.div>
            )}
          </AnimatePresence>
          <div style={{ display: 'flex', gap: 16, marginTop: 32 }}>
            <button type="submit" className="btn-primary" style={{ flex: 2 }} disabled={loading}>{loading ? 'Analyse en cours...' : 'Analyser avec l\'IA'}</button>
          </div>
          {error && <div className="error-message">{error}</div>}
        </motion.form>
      ) : (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
          <h3 style={{ fontWeight: 700, fontSize: 20, marginBottom: 18 }}>Rapport généré</h3>
          <div style={{ marginBottom: 18 }}>
            <b>Projet :</b> {result.project}<br />
            <b>Score :</b> {result.score}/100
          </div>
          <div style={{ marginBottom: 18 }}>
            <b>Menaces détectées :</b>
            <ul style={{paddingLeft:18}}>
              {result.menaces.map((m, i) => (
                <li key={i} style={{marginBottom:12}}>
                  <div><b>{m.nom}</b> ({m.gravite}) : {m.description}</div>
                  {m.explication && (
                    <div style={{marginLeft:8, marginTop:4, fontSize:14, color:'var(--text-secondary)', background:'var(--surface)', borderRadius:6, padding:'8px 12px'}}>
                      <div><b>Cause :</b> {m.explication.cause}</div>
                      <div><b>Preuve :</b> {m.explication.preuve}</div>
                      <div><b>Recommandation :</b> {m.explication.recommandation}</div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 32 }}>
            <button className="btn-secondary">Télécharger le rapport PDF</button>
            <button className="btn-primary" onClick={() => setResult(null)}>Nouvelle analyse</button>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
};

export default Analyze;
