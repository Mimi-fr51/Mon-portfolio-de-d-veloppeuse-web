import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Code2, GraduationCap, Rocket, Zap, Heart, ArrowRight, Terminal, Database, Layout, Sparkles, Download, Send } from 'lucide-react';

export default function PortfolioDynamique() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['accueil', 'apropos', 'competences', 'projets', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simuler l'envoi du formulaire
    setFormStatus('Message envoyé avec succès ! 🎉');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setFormStatus(''), 3000);
  };

  const downloadCV = () => {
    // Lien vers votre CV
    const link = document.createElement('a');
    link.href = '/CV_Marammm_Agrebi.pdf'; // Assurez-vous que le CV est dans le dossier public
    link.download = 'CV_Marammm_Agrebi.pdf';
    link.click();
  };

  const stats = [
    { number: '1+', label: 'Année', sublabel: 'Formation', icon: GraduationCap },
    { number: '10+', label: 'Projets', sublabel: 'Réalisés', icon: Rocket },
    { number: '5+', label: 'Technologies', sublabel: 'Maîtrisées', icon: Zap },
    { number: '100%', label: 'Motivation', sublabel: 'Alternance', icon: Heart }
  ];

  const skills = {
    frontend: {
      title: 'Frontend',
      icon: Layout,
      items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Tailwind CSS', 'Vite']
    },
    backend: {
      title: 'Backend',
      icon: Database,
      items: ['Node.js', 'Python (bases)']
    },
    outils: {
      title: 'Outils',
      icon: Terminal,
      items: ['Git & GitHub', 'VS Code', 'Pack Office', 'npm/yarn']
    }
  };

  const projects = [
    {
      title: 'Site E-commerce (Cosmétiques)',
      desc: 'Boutique en ligne de produits cosmétiques avec interface responsive, gestion des produits et panier d\'achat',
      tech: ['React', 'HTML/CSS', 'Tailwind', 'JavaScript'],
      status: 'EN COURS'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-pink-50 via-white to-blue-50 min-h-screen relative overflow-hidden">
      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
        @keyframes blob { 0%, 100% { transform: translate(0, 0) scale(1); } 33% { transform: translate(30px, -50px) scale(1.1); } 66% { transform: translate(-20px, 20px) scale(0.9); } }
        @keyframes gradient { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInLeft { from { opacity: 0; transform: translateX(-30px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeInRight { from { opacity: 0; transform: translateX(30px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes bounceIn { 0% { opacity: 0; transform: scale(0.3); } 50% { opacity: 1; transform: scale(1.05); } 70% { transform: scale(0.9); } 100% { transform: scale(1); } }
        @keyframes wave { 0%, 100% { transform: rotate(0deg); } 25% { transform: rotate(-10deg); } 75% { transform: rotate(10deg); } }
        @keyframes pulse-slow { 0%, 100% { opacity: 0.5; } 50% { opacity: 0.8; } }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-blob { animation: blob 7s infinite; }
        .animate-gradient { background-size: 300%; animation: gradient 3s ease infinite; }
        .animate-fadeInUp { animation: fadeInUp 1s ease-out; }
        .animate-fadeInLeft { animation: fadeInLeft 1s ease-out; }
        .animate-fadeInRight { animation: fadeInRight 1s ease-out; }
        .animate-bounceIn { animation: bounceIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55); }
        .animate-wave { animation: wave 2s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        .delay-2000 { animation-delay: 2s; }
        .delay-4000 { animation-delay: 4s; }
      `}</style>

      {/* Curseur personnalisé */}
      <div 
        className="pointer-events-none fixed w-8 h-8 rounded-full border-2 border-pink-400 z-50 transition-all duration-150 ease-out"
        style={{ left: `${mousePosition.x}px`, top: `${mousePosition.y}px`, transform: 'translate(-50%, -50%)' }}
      >
        <div className="w-2 h-2 bg-pink-400 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-ping" />
      </div>

      {/* Particules flottantes */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-pink-400 rounded-full animate-float" />
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-purple-400 rounded-full animate-float delay-100" />
        <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-blue-400 rounded-full animate-float delay-200" />
        <div className="absolute top-2/3 right-1/3 w-3 h-3 bg-rose-400 rounded-full animate-float delay-300" />
      </div>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-xl shadow-xl' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2 group">
              <Code2 className="text-pink-500 group-hover:rotate-180 transition-transform duration-500" size={28} />
              <span className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Portfolio</span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              {['Accueil', 'À propos', 'Compétences', 'Projets', 'Contact'].map((item) => {
                const id = item.toLowerCase().replace('à ', 'a').replace('é', 'e');
                return (
                  <button
                    key={item}
                    onClick={() => scrollToSection(id)}
                    className={`relative text-sm font-medium transition-all duration-300 hover:scale-110 ${activeSection === id ? 'text-pink-500' : 'text-gray-700 hover:text-pink-500'}`}
                  >
                    {item}
                    {activeSection === id && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-pink-500 to-purple-500 animate-pulse" />}
                  </button>
                );
              })}
            </div>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 rounded-lg hover:bg-pink-50 transition-all hover:scale-110">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-xl border-t">
            <div className="px-6 py-4 space-y-3">
              {['Accueil', 'À propos', 'Compétences', 'Projets', 'Contact'].map((item) => {
                const id = item.toLowerCase().replace('à ', 'a').replace('é', 'e');
                return (
                  <button key={item} onClick={() => scrollToSection(id)} className="block w-full text-left px-4 py-2 rounded-lg hover:bg-pink-50 transition-all hover:translate-x-2">
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Section Accueil */}
      <section id="accueil" className="min-h-screen flex items-center justify-center pt-20 px-6 relative">
        <div className="absolute top-40 left-20 w-72 h-72 bg-pink-300 rounded-full opacity-20 blur-3xl animate-blob" />
        <div className="absolute bottom-40 right-20 w-80 h-80 bg-blue-300 rounded-full opacity-20 blur-3xl animate-blob delay-2000" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-300 rounded-full opacity-20 blur-3xl animate-blob delay-4000" />
        
        <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center md:justify-start order-1 animate-fadeInLeft">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity animate-pulse-slow" />
              <div className="relative w-80 h-80 rounded-full bg-gradient-to-br from-pink-300 to-pink-400 p-2 transform group-hover:scale-105 group-hover:rotate-3 transition-all duration-500">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
  <img 
    src="/photo-profil.jpg" 
    alt="Maram Agrebi" 
    className="w-full h-full object-cover"
  />
</div>
              </div>
              <div className="absolute top-10 -left-10 w-24 h-24 bg-pink-200 rounded-full opacity-50 animate-float" />
              <div className="absolute bottom-20 -right-10 w-32 h-32 bg-blue-200 rounded-full opacity-50 animate-float delay-100" />
              <Sparkles className="absolute top-5 right-5 text-yellow-400 animate-spin" size={32} />
            </div>
          </div>

          <div className="text-center md:text-left order-2 animate-fadeInRight">
            <p className="text-pink-500 font-medium mb-4 animate-bounceIn">Agrebi Maram</p>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient">Développeuse</span><br />
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 bg-clip-text text-transparent animate-gradient">Web</span><br />
              <span className="text-gray-800">en </span>
              <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 bg-clip-text text-transparent animate-gradient">Alternance</span>
            </h1>
            <p className="text-gray-600 text-lg mb-8 max-w-lg">
              Passionnée par le développement web, je recherche une alternance pour mettre en pratique mes compétences en React.js, Node.js et créer des expériences numériques innovantes.
            </p>
            <div className="flex gap-4 justify-center md:justify-start animate-fadeInUp">
              <button 
                onClick={() => scrollToSection('contact')}
                className="group relative px-8 py-3 bg-gradient-to-r from-pink-400 to-pink-500 text-white rounded-full font-medium overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-110"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Me Contacter
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </span>
              </button>
              <button 
                onClick={downloadCV}
                className="group px-8 py-3 border-2 border-pink-500 text-pink-500 rounded-full font-medium hover:bg-pink-500 hover:text-white transition-all duration-300 hover:scale-110"
              >
                <span className="flex items-center gap-2">
                  Télécharger CV
                  <Download className="group-hover:translate-y-1 transition-transform" size={20} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Statistiques */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="group text-center transform hover:scale-110 transition-all duration-500 animate-bounceIn" style={{ animationDelay: `${idx * 150}ms` }}>
                <div className="relative bg-white/50 backdrop-blur-sm rounded-3xl p-6 border border-white/20 group-hover:border-pink-200 transition-all duration-500 shadow-lg group-hover:shadow-2xl">
                  <Icon className="mx-auto mb-3 text-pink-500 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" size={32} />
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-2 group-hover:animate-pulse">{stat.number}</div>
                  <div className="text-gray-700 font-medium">{stat.label}</div>
                  <div className="text-gray-500 text-sm">{stat.sublabel}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* À propos */}
      <section id="apropos" className="py-20 px-6 bg-white/30 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800">
            À propos de <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">moi</span>
          </h2>
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl hover:shadow-pink-200/50 transition-all duration-500 hover:scale-[1.02]">
            <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
              <p className="hover:text-gray-900 transition-colors">🎓 Actuellement en formation de <strong className="text-pink-500">Développeuse Web Full Stack</strong>, je suis passionnée par la création d'applications web modernes et performantes.</p>
              <p className="hover:text-gray-900 transition-colors">💻 Mes compétences incluent <strong className="text-purple-500">React.js, Node.js, JavaScript, HTML/CSS, et Tailwind CSS</strong>. J'aime transformer des designs en interfaces utilisateur intuitives et responsive.</p>
              <p className="hover:text-gray-900 transition-colors">🎯 Je recherche activement une <strong className="text-pink-500">alternance</strong> pour approfondir mes connaissances techniques, travailler sur des projets concrets et contribuer à une équipe dynamique.</p>
              <p className="hover:text-gray-900 transition-colors">✨ Mon objectif : créer des expériences digitales qui font la différence et continuer à apprendre de nouvelles technologies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Compétences - 3 colonnes */}
      <section id="competences" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-800">
            Mes <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Compétences</span>
          </h2>
          <p className="text-center text-gray-600 mb-12">Technologies et outils que je maîtrise</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(skills).map(([key, skill], idx) => {
              const Icon = skill.icon;
              return (
                <div key={key} className="group animate-bounceIn hover:scale-105 transition-all duration-500" style={{ animationDelay: `${idx * 150}ms` }}>
                  <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-500 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                        <Icon className="text-white" size={28} />
                      </div>
                      <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">{skill.title}</h3>
                    </div>
                    <div className="space-y-3">
                      {skill.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 transition-all duration-300 hover:translate-x-2">
                          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-400 to-purple-400" />
                          <span className="text-gray-700 font-medium hover:text-pink-600 transition-colors">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projets */}
      <section id="projets" className="py-20 px-6 bg-white/30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-800">
            Mes <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Projets</span>
          </h2>
          <p className="text-center text-gray-600 mb-12">Découvrez quelques-uns de mes projets en cours</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="group animate-bounceIn hover:scale-105 transition-all duration-500 md:col-span-3" style={{ animationDelay: `${idx * 150}ms` }}>
                <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500">
                  <div className="relative h-48 bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 flex items-center justify-center">
                    <Rocket className="text-white/80 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" size={64} />
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-pink-600 rounded-full text-xs font-bold animate-pulse">{project.status}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-pink-500 transition-colors">{project.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm">{project.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech, i) => (
                        <span key={i} className="px-3 py-1 bg-gradient-to-r from-pink-50 to-purple-50 text-pink-600 rounded-full text-xs font-medium hover:scale-110 transition-all">{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
        <div className="max-w-4xl mx-auto animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800 text-center">
            Travaillons <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">ensemble</span>
          </h2>
          <p className="text-xl text-gray-600 mb-12 text-center">Vous cherchez une développeuse web en alternance ? Je serais ravie d'échanger avec vous !</p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Formulaire de contact */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Envoyez-moi un message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Nom</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none transition-all"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none transition-all"
                    placeholder="votre.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="4"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none transition-all resize-none"
                    placeholder="Votre message..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full group px-6 py-3 bg-gradient-to-r from-pink-400 to-pink-500 text-white rounded-full font-medium hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  <span className="flex items-center justify-center gap-2">
                    Envoyer
                    <Send className="group-hover:translate-x-1 transition-transform" size={20} />
                  </span>
                </button>
                {formStatus && (
                  <div className="text-center text-green-600 font-medium animate-bounceIn">
                    {formStatus}
                  </div>
                )}
              </form>
            </div>

            {/* Informations de contact */}
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-500">
                <div className="flex items-center justify-center gap-3 text-gray-700">
                  <GraduationCap className="text-pink-500 animate-bounce" size={32} />
                  <div className="text-left">
                    <div className="font-bold text-lg">Disponible en alternance</div>
                    <div className="text-sm text-gray-600">Rythme : 4 jours en entreprise / 1 jour en formation</div>
                  </div>
                </div>
              </div>

              <a href="mailto:mar.dev51100@gmail.com" className="group flex items-center gap-3 px-6 py-4 bg-white/80 backdrop-blur-md rounded-3xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-500">
                <Mail className="text-pink-500 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" size={28} />
                <div>
                  <div className="text-sm text-gray-500">Email</div>
                  <div className="font-medium text-gray-700 group-hover:text-pink-500 transition-colors">mar.dev51100@gmail.com</div>
                </div>
              </a>

              <div className="flex gap-4">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 p-4 bg-white/80 backdrop-blur-md rounded-3xl shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-500 group">
                  <Github className="text-gray-700 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" size={28} />
                  <span className="font-medium text-gray-700">GitHub</span>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 p-4 bg-white/80 backdrop-blur-md rounded-3xl shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-500 group">
                  <Linkedin className="text-blue-600 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" size={28} />
                  <span className="font-medium text-gray-700">LinkedIn</span>
                </a>
              </div>

              <button
                onClick={downloadCV}
                className="w-full group px-6 py-4 bg-gradient-to-r from-purple-400 to-purple-500 text-white rounded-3xl font-medium hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <span className="flex items-center justify-center gap-2">
                  <Download className="group-hover:translate-y-1 transition-transform" size={24} />
                  Télécharger mon CV
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center bg-white/50 border-t border-gray-200">
        <p className="text-gray-600 flex items-center justify-center gap-2">
          <span>© 2025 Agrebi Maram • Fait avec</span>
          <Heart className="text-pink-500 animate-pulse" size={20} fill="currentColor" />
          <span>et React</span>
        </p>
      </footer>
    </div>
  );
}