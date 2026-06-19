import React from 'react';

export default function IndexRoute() {
  return (
    <div style={{ 
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', 
      color: '#1e293b', 
      backgroundColor: '#ffffff', 
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '4rem 2rem'
    }}>
      
      {/* En-tête principal */}
      <header style={{ textAling: 'center', marginBottom: '3.5rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, color: '#0f172a', margin: '0 0 1rem 0', letterSpacing: '-0.5px' }}>
          Projets Bootstrap
        </h1>
        <p style={{ fontSize: '1.25rem', color: '#64748b', fontWeight: 400, margin: 0 }}>
          Deux pages web responsives réalisées avec Bootstrap. Cliquez pour ouvrir.
        </p>
      </header>

      {/* Conteneur des deux cartes */}
      <main style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', 
        gap: '2.5rem',
        width: '100%',
        maxWidth: '960px'
      }}>
        
        {/* Carte 1 : Restaurant */}
        <div style={{ 
          background: '#ffffff', 
          borderRadius: '24px', 
          padding: '2.5rem', 
          border: '1px solid #f1f5f9',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start'
        }}>
          <span style={{ fontSize: '3rem', marginBottom: '1.5rem', lineHeight: '1' }}>🍽️</span>
          <h2 style={{ fontSize: '1.65rem', fontWeight: 700, color: '#0f172a', margin: '0 0 0.75rem 0' }}>
            Restaurant — Le Festin Royal
          </h2>
          <p style={{ color: '#64748b', lineHeight: '1.6', fontSize: '1.05rem', margin: '0 0 2rem 0' }}>
            Bootstrap & système de grille : navbar, héros, menu en grille, à propos, contact et footer.
          </p>
          <a 
            href="/restaurant.html" 
            style={{ 
              marginTop: 'auto',
              fontSize: '1.1rem',
              fontWeight: 600,
              color: '#0f172a', 
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center'
            }}
          >
            Ouvrir le projet <span style={{ marginLeft: '0.5rem' }}>→</span>
          </a>
        </div>

        {/* Carte 2 : Agence de Voyage */}
        <div style={{ 
          background: '#ffffff', 
          borderRadius: '24px', 
          padding: '2.5rem', 
          border: '1px solid #f1f5f9',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start'
        }}>
          <span style={{ fontSize: '3rem', marginBottom: '1.5rem', lineHeight: '1' }}>✈️</span>
          <h2 style={{ fontSize: '1.65rem', fontWeight: 700, color: '#0f172a', margin: '0 0 0.75rem 0' }}>
            Agence de voyage — FLY Gate
          </h2>
          <p style={{ color: '#64748b', lineHeight: '1.6', fontSize: '1.05rem', margin: '0 0 2rem 0' }}>
            Composants Bootstrap : navbar, héros, destinations, accordéon de circuits, formulaire et footer.
          </p>
          <a 
            href="/travel.html" 
            style={{ 
              marginTop: 'auto',
              fontSize: '1.1rem',
              fontWeight: 600,
              color: '#0f172a', 
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center'
            }}
          >
            Ouvrir le projet <span style={{ marginLeft: '0.5rem' }}>→</span>
          </a>
        </div>

      </main>

    </div>
  );
}