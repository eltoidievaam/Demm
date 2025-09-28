import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import logo from "../../assets/images/logo.png";
import search from "../../assets/images/search.png";
import sale from "../../assets/images/sale.png";
import bag from "../../assets/images/bag.png";

const Header = () => {
  const [cartCount, setCartCount] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={{ width: "100%", fontFamily: "sans-serif" }}>
      {/* ✅ Мобилдик жана планшет үчүн: Логотип + байланыш бир сапта */}
      {isMobile && (
        <div
          style={{
            backgroundColor: "#fff",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px 20px",
            borderBottom: "1px solid #eee",
          }}
        >
          {/* Logo */}
          <Link to="/">
            <img
              src={logo}
              alt="Logo"
              style={{ maxWidth: "100px", height: "auto" }}
            />
          </Link>

          {/* Contact Info */}
          <div style={{ textAlign: "right", whiteSpace: "nowrap" }}>
            <div
              style={{
                fontSize: "16px",
                fontWeight: 600,
                color: "#213F74",
              }}
            >
              +7 999 999-99-99
            </div>
            <div
              style={{
                fontSize: "12px",
                color: "#00072DCC",
                display: "flex",
                alignItems: "center",
              }}
            >
              <span style={{ color: "#00DE59", marginRight: "4px" }}>✦</span>
              Звоните с 8:10 до 18:10
            </div>
          </div>
        </div>
      )}

      {/* Main Header */}
      <div style={{ backgroundColor: "white", padding: "15px 0" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 20px",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            alignItems: isMobile ? "flex-start" : "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {/* Logo - десктоп үчүн гана (мобилде жогоруда) */}
          {!isMobile && (
            <Link to="/">
              <img
                src={logo}
                alt="Logo"
                style={{
                  maxWidth: "138px",
                  height: "auto",
                }}
              />
            </Link>
          )}

          {/* Search bar */}
          <div
            style={{
              flex: 1,
              width: isMobile ? "100%" : "auto",
              maxWidth: "600px",
              position: "relative",
            }}
          >
            <input
              type="text"
              placeholder="Поиск по сайту..."
              style={{
                width: "100%",
                padding: "12px 45px 12px 15px",
                border: "1px solid #ddd",
                borderRadius: "25px",
                fontSize: "14px",
                outline: "none",
              }}
            />
            <button
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                width: "24px",
                height: "24px",
              }}
            >
              <img src={search} alt="Search" />
            </button>
          </div>

          {/* Contact info - десктоп үчүн гана */}
          {!isMobile && (
            <div style={{ textAlign: "right", whiteSpace: "nowrap" }}>
              <div
                style={{
                  fontSize: "20px",
                  fontWeight: 600,
                  color: "#213F74",
                }}
              >
                +7 999 999-99-99
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#00072DCC",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <span style={{ color: "#00DE59", marginRight: "4px" }}>✦</span>
                Звоните с 8:10 до 18:10
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation - десктоп үчүн гана */}
      {!isMobile && (
        <div style={{ backgroundColor: "#213F74", padding: 0 }}>
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              padding: "10px 20px",
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            {/* Акции */}
            <Link
              to="/all-promotions"
              style={{
                backgroundColor: "#C6BCB2",
                color: "white",
                border: "none",
                padding: "10px 15px",
                fontSize: "14px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                textDecoration: "none",
              }}
            >
              <img
                src={sale}
                alt="Sale"
                style={{ width: "24px", height: "24px" }}
              />
              Акции
            </Link>

            {/* Навигациялык шилтемелер */}
            <nav
              style={{
                display: "flex",
                flexDirection: "row",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              {[
                { to: "/about-company", label: "О компании" },
                { to: "/question", label: "Вопросы" },
                { to: "/catalog", label: "Каталог" },
                
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  style={{
                    color: "white",
                    textDecoration: "none",
                    padding: "10px 15px",
                    fontSize: "14px",
                    display: "block",
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
