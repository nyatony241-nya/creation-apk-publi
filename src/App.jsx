import React, { useEffect, useState } from 'react';
import { Download, Building2, Users, Briefcase, MapPin, Zap, CheckCircle2, ShieldCheck } from 'lucide-react';
import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'glass' : ''}`}>
        <div className="container">
          <a href="#" className="logo">PUB<span>LI</span></a>
          <div className="nav-links">
            <a href="#features">Fonctionnalités</a>
            <a href="#solution">La Solution</a>
            <a href="#pricing">Tarifs</a>
          </div>
          <div className="nav-actions">
            <button className="btn btn-outline">Se Connecter</button>
            <button className="btn btn-primary">Télécharger l'App</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content animate-fade-in-up">
            <span className="hero-tag">Le 1er Réseau Social 100% Gabonais 🇬🇦</span>
            <h1>Touchez <span className="text-gradient">VRAIMENT</span> votre cible au Gabon.</h1>
            <p>Fini les publicités perdues à cause des VPN. Avec PUBLI, connectez votre business directement aux utilisateurs locaux. Boostez votre visibilité par ville ou province, en toute simplicité.</p>
            <div className="hero-actions">
              <button className="btn btn-primary"><Download size={20} /> Télécharger l'Application</button>
              <button className="btn btn-dark">Inscrire mon Business</button>
            </div>
          </div>
          <div className="hero-image-wrapper animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {/* Embed the generated mockup */}
            <img 
              src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/smartphone.svg" 
              alt="Application PUBLI" 
              className="hero-image"
              style={{ display: 'none' }} 
            />
            <div style={{
              background: 'linear-gradient(135deg, #FF6600, #1A1A1A)',
              borderRadius: '30px',
              padding: '10px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
            }}>
              <img 
                src="https://images.unsplash.com/photo-1616423640778-28d1b53229bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Mockup" 
                style={{ borderRadius: '24px', width: '100%', maxWidth: '350px', display: 'block' }} 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <div className="section-header">
            <h2>Une plateforme pensée pour <span className="text-gradient">tous</span></h2>
            <p>Que vous soyez un simple utilisateur, un petit commerce ou une grande entreprise, PUBLI a la solution pour vous.</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <Users size={32} />
              </div>
              <h3>Utilisateurs Simples</h3>
              <p>Découvrez les meilleurs plans, services et commerces autour de vous. Ne manquez plus aucune promotion locale.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <Briefcase size={32} />
              </div>
              <h3>Business & Commerces</h3>
              <p>Faites grandir votre activité. Créez votre vitrine digitale et attirez de nouveaux clients chaque jour.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <Building2 size={32} />
              </div>
              <h3>Entreprises</h3>
              <p>Des outils avancés pour la communication corporate. Gagnez en notoriété et touchez le grand public gabonais.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution / Boost Section */}
      <section id="solution" className="features" style={{ backgroundColor: '#F8F9FA' }}>
        <div className="container">
          <div className="section-header">
            <h2>Le problème des <span style={{ color: '#FF0000' }}>VPN</span> résolu.</h2>
            <p>Aujourd'hui au Gabon, cibler localement sur les réseaux classiques est impossible car la majorité utilise des VPN. Sur PUBLI, votre audience est garantie 100% locale.</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <MapPin size={32} />
              </div>
              <h3>Ciblage Ultra-Précis</h3>
              <p>Boostez vos publications spécifiquement à Libreville, Port-Gentil, Franceville ou dans la province de votre choix.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <Zap size={32} />
              </div>
              <h3>Boosts Flexibles</h3>
              <p>Des options de mise en avant adaptées à votre rythme : boosts journaliers, hebdomadaires ou mensuels.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <ShieldCheck size={32} />
              </div>
              <h3>Authenticité Garantie</h3>
              <p>Une communauté vérifiée, finis les faux profils et la portée artificielle des pays étrangers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing">
        <div className="container">
          <div className="section-header">
            <h2>Des tarifs <span className="text-gradient">abordables</span> pour tous</h2>
            <p>Accédez à des outils professionnels sans vous ruiner. Payez facilement via Mobile Money.</p>
          </div>
          
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>Profil Starter</h3>
              <div className="price">Gratuit<span>/à vie</span></div>
              <ul className="pricing-features">
                <li><CheckCircle2 size={20} color="#FF6600"/> Création de profil</li>
                <li><CheckCircle2 size={20} color="#FF6600"/> Consultation des offres</li>
                <li><CheckCircle2 size={20} color="#FF6600"/> Interaction basique</li>
                <li style={{ opacity: 0.3 }}><CheckCircle2 size={20} /> Boost de publications</li>
              </ul>
              <button className="btn btn-outline" style={{ color: 'white', borderColor: 'white', width: '100%' }}>S'inscrire</button>
            </div>
            
            <div className="pricing-card popular">
              <span className="pricing-badge">LE PLUS POPULAIRE</span>
              <h3>Business Pro</h3>
              <div className="price">5.000F<span>/mois</span></div>
              <ul className="pricing-features">
                <li><CheckCircle2 size={20} color="#FF6600"/> Vitrine professionnelle</li>
                <li><CheckCircle2 size={20} color="#FF6600"/> 2 Boosts offerts / mois</li>
                <li><CheckCircle2 size={20} color="#FF6600"/> Visibilité par Ville</li>
                <li><CheckCircle2 size={20} color="#FF6600"/> Badge de confiance</li>
              </ul>
              <button className="btn btn-primary" style={{ width: '100%' }}>Passer Pro</button>
            </div>
            
            <div className="pricing-card">
              <h3>Entreprise Premium</h3>
              <div className="price">15.000F<span>/mois</span></div>
              <ul className="pricing-features">
                <li><CheckCircle2 size={20} color="#FF6600"/> Compte Corporate</li>
                <li><CheckCircle2 size={20} color="#FF6600"/> Boosts Nationaux illimités</li>
                <li><CheckCircle2 size={20} color="#FF6600"/> Statistiques avancées</li>
                <li><CheckCircle2 size={20} color="#FF6600"/> Support prioritaire</li>
              </ul>
              <button className="btn btn-outline" style={{ color: 'white', borderColor: 'white', width: '100%' }}>Contacter les Ventes</button>
            </div>
          </div>
        </div>
      </section>

      {/* Payments */}
      <section className="payments">
        <div className="container">
          <p>PAIEMENTS SÉCURISÉS ET LOCAUX</p>
          <div className="payment-logos">
            {/* Placeholders for Moov and Airtel Money */}
            <div style={{ display: 'flex', gap: '30px', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#E40000', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '40px', height: '40px', backgroundColor: '#E40000', borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>AM</div>
                Airtel Money
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#005CA9', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '40px', height: '40px', backgroundColor: '#005CA9', borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>MM</div>
                Moov Money
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div>
              <a href="#" className="footer-logo">PUBLI</a>
              <p className="footer-desc">Le premier réseau social pensé par et pour le Gabon. Connectez-vous, partagez et faites grandir votre business sans frontières numériques.</p>
            </div>
            <div>
              <h4>Liens Rapides</h4>
              <ul>
                <li><a href="#features">Fonctionnalités</a></li>
                <li><a href="#pricing">Tarifs</a></li>
                <li><a href="#">Télécharger l'App</a></li>
              </ul>
            </div>
            <div>
              <h4>Légal & Support</h4>
              <ul>
                <li><a href="#">Conditions d'utilisation</a></li>
                <li><a href="#">Politique de confidentialité</a></li>
                <li><a href="#">Nous contacter</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} PUBLI Gabon. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
