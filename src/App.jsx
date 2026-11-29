import React, { useEffect } from 'react';
import { useHashRoute } from './hooks/useHashRoute.js';
import { getServiceBySlug } from './data/services.js';
import { Navbar } from './components/Navbar.jsx';
import { Footer } from './components/Footer.jsx';
import { Home } from './pages/Home.jsx';
import { Services } from './pages/Services.jsx';
import { ServiceDetail } from './pages/ServiceDetail.jsx';
import { About } from './pages/About.jsx';
import { Team } from './pages/Team.jsx';
import { Contact } from './pages/Contact.jsx';
import { NotFound } from './pages/NotFound.jsx';

function getPageMetadata(path) {
  if (path === '/') {
    return {
      title: 'Allana Web — Software, Web, AI & Data Studio in Dubai',
      description:
        'Allana Web builds custom software, websites, AI tools, data dashboards, and social media campaigns for businesses in Dubai and the Gulf.',
    };
  }
  if (path === '/services') {
    return {
      title: 'Services — Allana Web Dubai',
      description:
        'Explore Software Development, Web Development, AI Development, Data Analysis, and Social Media Marketing delivered by Allana Web in Dubai.',
    };
  }
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    const service = getServiceBySlug(slug);
    if (service) {
      return {
        title: `${service.title} — Allana Web Dubai`,
        description: service.shortSummary,
      };
    }
  }
  if (path === '/about') {
    return {
      title: 'About Allana Web — Dubai Technology Studio',
      description:
        'Learn how Zaheer Hussain and the Allana Web team in Al Nada 1, Dubai scope, build, and hand over digital projects for Gulf companies.',
    };
  }
  if (path === '/team') {
    return {
      title: 'Leadership & Team — Allana Web Dubai',
      description:
        'Meet Chief Executive Officer Zaheer Hussain, AI/ML Engineer Ali Raza, and the engineering, data, and marketing specialists at Allana Web.',
    };
  }
  if (path === '/contact') {
    return {
      title: 'Contact Allana Web — Mai Tower, Al Nada 1, Dubai',
      description:
        'Contact Allana Web in Mai Tower, Al Nada 1, Dubai via WhatsApp (+971 55 457 3600), phone, or our project inquiry form.',
    };
  }
  return {
    title: 'Page Not Found — Allana Web',
    description: 'The requested page could not be found on Allana Web.',
  };
}

export default function App() {
  const { path } = useHashRoute();

  useEffect(() => {
    const { title, description } = getPageMetadata(path);
    document.title = title;

    let metaTag = document.querySelector('meta[name="description"]');
    if (!metaTag) {
      metaTag = document.createElement('meta');
      metaTag.setAttribute('name', 'description');
      document.head.appendChild(metaTag);
    }
    metaTag.setAttribute('content', description);
  }, [path]);

  const renderPage = () => {
    if (path === '/') return <Home />;
    if (path === '/services') return <Services />;
    if (path.startsWith('/services/')) {
      const slug = path.replace('/services/', '');
      return <ServiceDetail slug={slug} />;
    }
    if (path === '/about') return <About />;
    if (path === '/team') return <Team />;
    if (path === '/contact') return <Contact />;
    return <NotFound />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink-primary">
      <Navbar currentPath={path} />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}