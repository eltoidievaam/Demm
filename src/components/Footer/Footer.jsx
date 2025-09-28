import React, { useState, useEffect } from 'react';
import logo from '../../assets/images/logo.png';

export default function Footer() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isLaptop = windowWidth >= 1024;
  const isMobileOrTablet = windowWidth < 1024;

  return (
    <footer
      style={{
        position: 'relative',
        padding: '0 20px',
        backgroundColor: 'white',
        maxWidth: 1920,
        width: '100%',
        margin: '0 auto',
        boxShadow: '0 -5px 20px rgba(0,0,0,0.1)',
        display: 'flex',
        flexDirection: isMobileOrTablet ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: isMobileOrTablet ? 'center' : 'space-between',
        gap: isMobileOrTablet ? 10 : 40,
        fontFamily: 'Arial, sans-serif',
        color: '#213F74',
        boxSizing: 'border-box',
        height: isLaptop ? 80 : 'auto',  // <-- Футердин бийиктиги
      }}
    >
      {/* Лого + WhatsApp батырмасы */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: isLaptop ? 50 : 20,
          flexShrink: 0,
        }}
      >
        <img
          src={logo}
          alt="Logo"
          style={{
            width: isMobileOrTablet ? 50 : 60,
            height: isMobileOrTablet ? 50 : 60,
            borderRadius: 12,
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            backgroundColor: 'white',
          }}
        />

        {/* WhatsApp */}
        <a
          href="https://wa.me/996500550158"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            backgroundColor: '#25D366',
            color: 'white',
            textDecoration: 'none',
            padding: '0 25px',
            borderRadius: 30,
            fontWeight: '600',
            fontSize: isLaptop ? 20 : 16,
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 15px rgba(37, 211, 102, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: isMobileOrTablet ? 40 : 50, // батырманын бийиктиги
            lineHeight: 1,
            cursor: 'pointer',
          }}
        >
          WhatsApp
        </a>
      </div>

      {/* Адрес жана Телефон блогу */}
      <div
        style={{
          display: 'flex',
          flexDirection: isMobileOrTablet ? 'column' : 'row',
          alignItems: isMobileOrTablet ? 'center' : 'baseline',
          gap: isMobileOrTablet ? 5 : 15,
          whiteSpace: 'nowrap',
          flexShrink: 0,
          marginTop: isMobileOrTablet ? 10 : 0,
        }}
      >
        <div
          style={{
            fontWeight: '700',
            fontSize: isMobileOrTablet ? 16 : 18,
            color: '#213F74',
            minWidth: isMobileOrTablet ? 'auto' : 140,
            textAlign: isMobileOrTablet ? 'center' : 'right',
          }}
        >
          +7 999 999-99-99
        </div>
        <div
          style={{
            fontSize: isMobileOrTablet ? 14 : 16,
            color: '#213F74',
            minWidth: isMobileOrTablet ? 'auto' : 180,
            textAlign: isMobileOrTablet ? 'center' : 'left',
          }}
        >
          г. Новосибирск, улица Дом, офис
        </div>
      </div>
    </footer>
  );
}
