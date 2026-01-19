
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import HomeNavbar from '../components/HomeNavbar';
import { FaRobot, FaShieldAlt, FaChartLine, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import { motion } from 'framer-motion';
import logo from '../assets/logo.png';

const features = [
  {
    icon: <FaShieldAlt size={32} className="text-blue-500" />, title: 'Détection IA',
    desc: 'Analyse automatique et intelligente des menaces applicatives grâce à l’IA.'
  },
  {
    icon: <FaChartLine size={32} className="text-green-500" />, title: 'Tableaux de bord',
    desc: 'Visualisation claire des risques, tendances et recommandations.'
  },
  {
    icon: <FaRobot size={32} className="text-purple-500" />, title: 'Explications détaillées',
    desc: 'Chaque menace détectée est expliquée pour une meilleure compréhension.'
  },
];

const Home = () => {
  const { isAuthenticated } = useAuth();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
      <HomeNavbar />
      <section id="accueil" className="pt-32">
        <motion.div initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="flex flex-col items-center">
          <motion.img src={logo} alt="Threat AI Logo" className="w-44 mb-8 drop-shadow-lg" initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ duration: 0.7 }}/>
          <motion.h1 className="text-4xl md:text-5xl font-bold text-center mb-4" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}>
            Détection intelligente<br />des menaces applicatives
          </motion.h1>
          <motion.p className="text-lg md:text-xl text-center max-w-2xl mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.7 }}>
            Protégez vos applications avec l’IA : analyse, visualisation et explications claires pour chaque risque détecté.
          </motion.p>
          <div className="flex flex-col items-center mt-8">
            <Link to="/login">
              <motion.button whileHover={{ scale: 1.08 }} className="btn-primary flex items-center gap-2 text-xl px-12 py-4 rounded-2xl shadow-lg animate-navbar-btn">
                Analyser <FaArrowRight />
              </motion.button>
            </Link>
            {!isAuthenticated && (
              <div className="mt-4 text-center text-blue-200 text-base">
                Pas encore de compte ? <Link to="/register" className="underline hover:text-white">Inscrivez-vous</Link>
              </div>
            )}
          </div>
        </motion.div>
      </section>

    {/* Section fonctionnalités */}
    <motion.section id="fonctionnalites" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="max-w-5xl mx-auto mt-24 grid md:grid-cols-3 gap-8 px-4">
      {features.map((f, i) => (
        <motion.div key={i} className="bg-white/10 rounded-2xl p-8 flex flex-col items-center shadow-lg hover:scale-105 transition-transform duration-300" whileHover={{ scale: 1.07 }}>
          {f.icon}
          <h3 className="font-bold text-xl mt-4 mb-2">{f.title}</h3>
          <p className="text-center text-base text-blue-100">{f.desc}</p>
        </motion.div>
      ))}
    </motion.section>

    {/* Section explication dynamique */}
    <motion.section id="apropos" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="max-w-4xl mx-auto mt-24 px-4">
      <div className="bg-white/10 rounded-2xl p-8 shadow-lg flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-4">Pourquoi Threat Analyzer ?</h2>
          <ul className="list-disc ml-6 space-y-2 text-blue-100">
            <li>Automatisez la détection des menaces et gagnez du temps.</li>
            <li>Comprenez chaque risque grâce à des explications claires.</li>
            <li>Visualisez l’état de sécurité de vos applications en un coup d’œil.</li>
            <li>Solution simple, rapide et accessible à tous.</li>
          </ul>
        </div>
        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ duration: 0.7 }} className="flex-1 flex justify-center">
          <FaShieldAlt size={90} className="text-blue-400 drop-shadow-xl animate-pulse" />
        </motion.div>
      </div>
    </motion.section>

    {/* Section contact */}
    <motion.section id="contact" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="max-w-2xl mx-auto mt-24 px-4 mb-16">
      <div className="bg-white/10 rounded-2xl p-8 shadow-lg flex flex-col items-center">
        <FaEnvelope size={32} className="text-blue-300 mb-2" />
        <h2 className="text-xl font-bold mb-2">Contact</h2>
        <p className="text-center mb-2">Une question ? Un besoin ? Contactez-nous à <a href="mailto:support@threatai.com" className="text-blue-200 underline">support@threatai.com</a></p>
      </div>
    </motion.section>

    {/* Footer */}
  </div>
  );
};

export default Home;
