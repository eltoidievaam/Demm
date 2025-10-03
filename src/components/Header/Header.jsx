import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import logo from "../../assets/images/logo.png";
import search from "../../assets/images/search.png";
import sale from "../../assets/images/sale.png";

const products = [
  {
    id: 1,
    name: "Смеситель для кухни GROHE Eurosmart",
    image: "https://www.sanusel.ru/upload/iblock/0c7/r48e3ex4z2y3taj063b6vd1s18lh66zs/grohe-eurosmart-33281003_int2.jpg",
    price: 8500,
    category: "Смесители"
  },
  {
    id: 2,
    name: "Душевая стойка HANSGROHE Croma Select S",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=400&h=300&fit=crop&crop=center",
    price: 15900,
    category: "Душевые системы"
  },
  {
    id: 3,
    name: "Смеситель для ванны IDEAL STANDARD CeraTherm 100",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop&crop=center",
    price: 12750,
    category: "Смесители"
  },
  {
    id: 4,
    name: "Кухонная мойка FRANKE Mythos MTG 651",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop&crop=focalpoint&fp-x=0.7&fp-y=0.3",
    price: 16400,
    category: "Мойки"
  },
  {
    id: 5,
    name: "Смеситель настольный KLUDI BALANCE",
    image: "https://media.san-premium.ru/cache/f1/2f/f12fa3d37854f21fe8fd86ffda349516.jpg",
    price: 9400,
    category: "Смесители"
  },
   {
        id: 6,
        name: "Душевая кабина RAVAK Brilliant BSDPS",
        image: "https://www.ravak.ru/img/_/bsdps.foto/bsdps1.jpg?1641470955",
        price: 35900,
        oldPrice: null,
        isNew: false,
        isHit: true,
        isSale: false,
        category: "Душевые системы",
        description: "Полукруглая душевая кабина с раздвижными дверями и противоскользящим поддоном"
    },
    {
        id: 7,
        name: "Унитаз подвесной GEBERIT Acanto",
        image: "https://images.unsplash.com/photo-1605117882932-f9e32b03fea9?w=400&h=300&fit=crop&crop=focalpoint&fp-x=0.2&fp-y=0.6",
        price: 28500,
        oldPrice: 31200,
        isNew: false,
        isHit: false,
        isSale: true,
        category: "Унитазы",
        description: "Подвесной унитаз с инновационной системой слива и антибактериальным покрытием"
    },
    {
        id: 8,
        name: "Кран для раковины DURAVIT C.1",
        image: "https://avatars.mds.yandex.net/i?id=c2ab46afc6b61714555b465ba09c4e7395dcd063-4502683-images-thumbs&n=13",
        price: 4800,
        oldPrice: 5200,
        isNew: true,
        isHit: false,
        isSale: true,
        category: "Смесители",
        description: "Стильный кран для раковины с инновационным дизайном и хром покрытием"
    },
    {
        id: 9,
        name: "Полотенцесушитель ZEHNDER Charleston",
        image: "https://akva-vent.ru/userfls/shop/shop_product_500x500/37/362547_111707.jpg",
        price: 12900,
        oldPrice: null,
        isNew: false,
        isHit: false,
        isSale: false,
        category: "Аксессуары",
        description: "Дизайнерский полотенцесушитель с хромированным покрытием"
    },
    {
        id: 10,
        name: "Душевой поддон ROLTECHNIK Flat Kvadro",
        image: "https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?w=400&h=300&fit=crop&crop=center",
        price: 18500,
        oldPrice: 20100,
        isNew: false,
        isHit: true,
        isSale: true,
        category: "Душевые системы",
        description: "Квадратный душевой поддон из искусственного камня с антискользящим покрытием"
    },
    {
        id: 11,
        name: "Смеситель скрытого монтажа AXOR Starck",
        image: "https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?w=400&h=300&fit=crop&crop=center",
        price: 22500,
        oldPrice: null,
        isNew: false,
        isHit: true,
        isSale: false,
        category: "Смесители",
        description: "Премиальный смеситель скрытого монтажа от известного дизайнера Philippe Starck"
    },
    {
        id: 12,
        name: "Зеркальный шкафчик VILLEROY & BOCH My View",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop&crop=center",
        price: 24800,
        oldPrice: 27500,
        isNew: true,
        isHit: false,
        isSale: true,
        category: "Аксессуары",
        description: "Зеркальный шкафчик с LED-подсветкой и сенсорным управлением"
    },
    {
        id: 13,
        name: "Душевая панель GROHE Rainshower System",
        image: "https://avatars.mds.yandex.net/get-mpic/4408567/img_id2997486069848484449.jpeg/180x240",
        price: 45600,
        oldPrice: 52000,
        isNew: true,
        isHit: true,
        isSale: true,
        category: "Душевые системы",
        description: "Элитная душевая панель с дождевой лейкой и термостатом"
    },
    {
        id: 14,
        name: "Душевое ограждение IDEAL STANDARD Kubo",
        image: "https://zavodstekol.ru/wp-content/uploads/2024/06/pikaso_texttoimage_the-shower-cabin-is-made-of-glass-in-a-minimalist-.jpeg",
        price: 28400,
        oldPrice: null,
        isNew: false,
        isHit: false,
        isSale: false,
        category: "Душевые системы",
        description: "Стеклянное душевое ограждение с легким открыванием дверей"
    },
    {
        id: 15,
        name: "Гидромассажная система JACUZZI Aquasoul",
        image: "https://aqua-mania.ru/content/pictures/467/052/71/4c67f05beab27ca1/vanna_s_gidromassazhem_jacuzzi_aquasoul_9443_588a.jpg",
        price: 125000,
        oldPrice: null,
        isNew: true,
        isHit: true,
        isSale: false,
        category: "Душевые системы",
        description: "Премиальная гидромассажная система с хромотерапией"
    },
    {
        id: 16,
        name: "Душевая лейка HANSGROHE Rainfinity",
        image: "https://www-megabad-com-res.cloudinary.com/image/upload/ar_1:1,c_pad,fl_progressive,q_auto:good,w_700/f_auto/hansgrohe-brausenprogramm-rainfinity-brausesets-duschset-130-12562150",
        price: 6700,
        oldPrice: null,
        isNew: true,
        isHit: true,
        isSale: false,
        category: "Душевые системы",
        description: "Ручной душ с тремя режимами струи и технологией PowderRain"
    },

    // Душевые стойки
    {
        id: 17,
        name: "Душевая стойка GROHE Euphoria System",
        image: "https://santehpremium.ru/content/product/mid/img_100498.jpg",
        price: 19800,
        oldPrice: 22000,
        isNew: false,
        isHit: false,
        isSale: true,
        category: "Душевые стойки",
        description: "Душевая стойка с большой верхней лейкой и ручным душем"
    },
    {
        id: 18,
        name: "Стойка HANSGROHE Raindance Select E",
        image: "https://dizainvanna.ru/image/cache/catalog/products_images/Dush/Hansgrohe/S-136914_3-1000x800-w9-46-75-15-0.jpg",
        price: 32500,
        oldPrice: null,
        isNew: true,
        isHit: true,
        isSale: false,
        category: "Душевые стойки",
        description: "Высокотехнологичная душевая стойка с сенсорным управлением"
    },
    {
        id: 19,
        name: "Душевая стойка ROCA Tema",
        image: "https://kvadrat-nsk.ru/upload/iblock/8ae/r5h51l0tphdaqvvy1kd3ox6p29nlhspy.jpg",
        price: 14200,
        oldPrice: 16800,
        isNew: false,
        isHit: false,
        isSale: true,
        category: "Душевые стойки",
        description: "Компактная душевая стойка с регулируемой высотой"
    },
    {
        id: 20,
        name: "Стойка KLUDI A-QA с термостатом",
        image: "https://santehgrad.ru/images/product_images/popup_images/dushevaya_cictema_kludi_a_qa_c_termoctatom_kruglaya_2.jpg",
        price: 26700,
        oldPrice: null,
        isNew: false,
        isHit: true,
        isSale: false,
        category: "Душевые стойки",
        description: "Душевая стойка с точным термостатическим управлением"
    },
    {
        id: 21,
        name: "Душевая стойка JACOB DELAFON Kumin",
        image: "https://avatars.mds.yandex.net/get-goods_pic/11452497/hat484abade83e881e693e19a7fb7a03495/600x600",
        price: 21300,
        oldPrice: 24000,
        isNew: false,
        isHit: false,
        isSale: true,
        category: "Душевые стойки",
        description: "Элегантная душевая стойка с дождевой лейкой"
    },

    // Излив
    {
        id: 22,
        name: "Излив для ванны GROHE Lineare",
        image: "https://santehpodbor.ru/upload/iblock/bbc/3nl0ghyfn3meg4gvqog620vydaiwtfsj.jpg",
        price: 5400,
        oldPrice: null,
        isNew: false,
        isHit: false,
        isSale: false,
        category: "Излив",
        description: "Современный излив для ванны с минималистичным дизайном"
    },
    {
        id: 23,
        name: "Излив настенный HANSGROHE Talis E",
        image: "https://hansgrohe-market.ru/image/cache/catalog/tovary/2/oad-iblock-d00-d001d06872bc1fcb2704f3bdd4ca92ce-400x400.jpg",
        price: 4200,
        oldPrice: 4800,
        isNew: false,
        isHit: false,
        isSale: true,
        category: "Излив",
        description: "Элегантный настенный излив с хромированным покрытием"
    },
    {
        id: 24,
        name: "Излив поворотный KLUDI Balance",
        image: "https://i.sdvk.ru/i/Kludi/524479175-87162/83187.jpg",
        price: 6800,
        oldPrice: null,
        isNew: true,
        isHit: false,
        isSale: false,
        category: "Излив",
        description: "Поворотный излив с длинным изливом для удобного использования"
    },
    {
        id: 25,
        name: "Излив для мойки BLANCO LATO",
        image: "https://static.santehnika-online.ru/static/8sFssXZwEvtnZtF_JetjBaH7heT-hRoq6bOf1i3xtYU/g:no/wm:1/aHR0cHM6Ly91cGxvYWQtaW1hZ2VzLndlYnNpdGUueWFuZGV4Y2xvdWQubmV0L3BpY3R1cmVzL2RvemF0b3J5X2RseWFfa3Vob25ueWhfbW9lay9kb3phdG9yX2RseWFfa3Vob25ub3lfbW95a2kvYmIyOGMyOTItZTkyZi0xMWVhLTgxNzYtMDA1MDU2MDEwNGFhL0RPWkFUT1JZX0JMQU5DT19MQVRPX0NIRVJOWVlfTUFUT1ZZWV9OMDAwMzI4NTg2XzYuSlBH.jpg",
        price: 3800,
        oldPrice: 4200,
        isNew: false,
        isHit: false,
        isSale: true,
        category: "Излив",
        description: "Практичный излив для кухонной мойки с антибактериальным покрытием"
    },
    {
        id: 26,
        name: "Излив каскадный AXOR Starck X",
        image: "https://avatars.mds.yandex.net/i?id=3f05340a52a74b2698941563b6b0004d_l-5171568-images-thumbs&n=13",
        price: 15600,
        oldPrice: null,
        isNew: true,
        isHit: true,
        isSale: false,
        category: "Излив",
        description: "Дизайнерский каскадный излив от Philippe Starck"
    },

    // Аксессуары
    {
        id: 27,
        name: "Полотенцесушитель ZEHNDER Charleston",
        image: "https://akva-vent.ru/userfls/shop/shop_product_500x500/37/362547_111707.jpg",
        price: 12900,
        oldPrice: null,
        isNew: false,
        isHit: false,
        isSale: false,
        category: "Аксессуары",
        description: "Дизайнерский полотенцесушитель с хромированным покрытием"
    },
    {
        id: 28,
        name: "Зеркальный шкафчик VILLEROY & BOCH My View",
        image: "https://asset.source.thenbs.com/api/thumbnail/bfc76852-37fc-4c5a-9a5c-9ea628ef7cb1",
        price: 24800,
        oldPrice: 27500,
        isNew: true,
        isHit: false,
        isSale: true,
        category: "Аксессуары",
        description: "Зеркальный шкафчик с LED-подсветкой и сенсорным управлением"
    },
    {
        id: 29,
        name: "Держатель для полотенец GROHE Essentials",
        image: "https://avatars.mds.yandex.net/get-goods_pic/13733998/hat4702c77c61566c3b0721da06c6a15755/600x600",
        price: 1800,
        oldPrice: null,
        isNew: false,
        isHit: false,
        isSale: false,
        category: "Аксессуары",
        description: "Кольцо для полотенец из прочной латуни с хромовым покрытием"
    },
    {
        id: 30,
        name: "Дозатор для мыла HANSGROHE Logis",
        image: "https://basket-11.wbcontent.net/vol1641/part164178/164178289/images/c246x328/1.webp",
        price: 2400,
        oldPrice: 2800,
        isNew: false,
        isHit: false,
        isSale: true,
        category: "Аксессуары",
        description: "Настенный дозатор для жидкого мыла из латуни"
    },
    {
        id: 31,
        name: "Корзина для белья JACOB DELAFON Parallel",
        image: "https://furnitura.ru/upload/resize_cache/iblock/699/498_398_19a6a2ba02980ca55c3e13fee392ac571/g5nlx9ovl1brjctaetjgtho7lhcekdmd.jpg",
        price: 8900,
        oldPrice: null,
        isNew: false,
        isHit: false,
        isSale: false,
        category: "Аксессуары",
        description: "Стильная корзина для белья с вентиляцией"
    },
    {
        id: 32,
        name: "Крючок для халата DURAVIT C.1",
        image: "https://avatars.mds.yandex.net/i?id=cdbbef1321894b77e1b056af71e72148eb5a38c5-11944133-images-thumbs&n=13",
        price: 1200,
        oldPrice: null,
        isNew: false,
        isHit: false,
        isSale: false,
        category: "Аксессуары",
        description: "Минималистичный крючок для халата из латуни"
    },
    {
        id: 33,
        name: "Мыльница KEUCO Edition 11",
        image: "https://avatars.mds.yandex.net/i?id=ec9cc52abe71befd7f5f05438191b504bd5d13e1-5345374-images-thumbs&n=13",
        price: 3200,
        oldPrice: 3600,
        isNew: false,
        isHit: false,
        isSale: true,
        category: "Аксессуары",
        description: "Элегантная настенная мыльница из хрусталя"
    },
    {
        id: 34,
        name: "Стакан для зубных щеток GROHE Selection",
        image: "https://sankeram.ru/upload/iblock/8c2/y5va3ru55z0zk3bf1j4igy6901bhwyda.jpg",
        price: 2800,
        oldPrice: null,
        isNew: true,
        isHit: false,
        isSale: false,
        category: "Аксессуары",
        description: "Стеклянный стакан с хромированным держателем"
    },

    // Мойки
    {
        id: 35,
        name: "Кухонная мойка FRANKE Mythos MTG 651",
        image: "https://mirmoyki.ru/upload/iblock/30c/30cd6cd2d628cfe92125811f605cf40a.jpg",
        price: 16400,
        oldPrice: 18200,
        isNew: true,
        isHit: true,
        isSale: true,
        category: "Мойки",
        description: "Гранитная кухонная мойка с защитой от царапин и высокой износостойкостью"
    },
    {
        id: 36,
        name: "Мойка из нержавейки BLANCO Andano",
        image: "https://www.russia-santehnika.ru/images/stories/virtuemart/product/30376530.jpg",
        price: 12300,
        oldPrice: 13800,
        isNew: false,
        isHit: false,
        isSale: true,
        category: "Мойки",
        description: "Мойка из высококачественной нержавеющей стали с шумоизоляцией"
    },
    {
        id: 37,
        name: "Раковина IDEAL STANDARD Tonic II",
        image: "https://vannamoskva.ru/upload/iblock/e6b/yqen4kk8dhsd9qque4dpee4wr8s17bb9/R4361WG_RW3416G.jpg",
        price: 8900,
        oldPrice: null,
        isNew: true,
        isHit: false,
        isSale: false,
        category: "Мойки",
        description: "Накладная раковина из тонкой керамики с глянцевым покрытием"
    },

    // Унитазы
    {
        id: 38,
        name: "Унитаз подвесной GEBERIT Acanto",
        image: "https://static.baza.farpost.ru/v/1616375368054_bulletin",
        price: 28500,
        oldPrice: 31200,
        isNew: false,
        isHit: false,
        isSale: true,
        category: "Унитазы",
        description: "Подвесной унитаз с инновационной системой слива и антибактериальным покрытием"
    },
    {
        id: 39,
        name: "Биде подвесное DURAVIT D-Code",
        image: "https://vodoparoff.ru/assets/images/products/20536/dur-2249150000-1a.jpg",
        price: 15600,
        oldPrice: null,
        isNew: false,
        isHit: false,
        isSale: false,
        category: "Унитазы",
        description: "Современное подвесное биде с гигиеническим покрытием"
    },

    // Ванны
    {
        id: 40,
        name: "Ванна акриловая VILLEROY & BOCH Libra",
        image: "https://gidratop.ru/upload/iblock/48f/dvxlfcn5s1hjhoxmiiyout2xrxz2fyqj.webp",
        price: 45000,
        oldPrice: 52000,
        isNew: false,
        isHit: true,
        isSale: true,
        category: "Ванны",
        description: "Отдельностоящая акриловая ванна овальной формы"
    }
];

const Header = ({ onSearch, onProductClick }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.trim()) {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(value.toLowerCase()) ||
        product.category.toLowerCase().includes(value.toLowerCase())
      );
      setSearchResults(filtered);
      setShowResults(true);
    } else {
      setSearchResults([]);
      setShowResults(false);
    }

    if (onSearch) {
      onSearch(value);
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setShowResults(false);
    if (onSearch) {
      onSearch("");
    }
  };

  const handleProductClick = (product) => {
    console.log('Товар басылды:', product.name);
    
    setShowResults(false);
    setSearchQuery("");
    
    if (onProductClick) {
      console.log('onProductClick иштеди');
      onProductClick(product);
    } else {
      console.log('onProductClick жок!');
    }
  };

  return (
    <div style={{ width: "100%", fontFamily: "sans-serif" }}>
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
          <Link to="/">
            <img
              src={logo}
              alt="Logo"
              style={{ maxWidth: "100px", height: "auto" }}
            />
          </Link>

          <div style={{ textAlign: "right", whiteSpace: "nowrap" }}>
            <div style={{ fontSize: "16px", fontWeight: 600, color: "#213F74" }}>
              +7 999 999-99-99
            </div>
            <div style={{ fontSize: "12px", color: "#00072DCC", display: "flex", alignItems: "center" }}>
              <span style={{ color: "#00DE59", marginRight: "4px" }}>✦</span>
              Звоните с 8:10 до 18:10
            </div>
          </div>
        </div>
      )}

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
          {!isMobile && (
            <Link to="/">
              <img src={logo} alt="Logo" style={{ maxWidth: "138px", height: "auto" }} />
            </Link>
          )}

          <div
            ref={searchRef}
            style={{
              flex: 1,
              width: isMobile ? "100%" : "auto",
              maxWidth: "600px",
              position: "relative",
            }}
          >
            <input
              type="text"
              placeholder="Поиск товаров..."
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={() => searchQuery && setShowResults(true)}
              style={{
                width: "100%",
                padding: "12px 75px 12px 15px",
                border: "2px solid #ddd",
                borderRadius: showResults ? "25px 25px 0 0" : "25px",
                fontSize: "14px",
                outline: "none",
                transition: "all 0.3s ease",
              }}
            />

            {searchQuery && (
              <button
                onClick={clearSearch}
                style={{
                  position: "absolute",
                  right: "45px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "#e74c3c",
                  border: "none",
                  borderRadius: "50%",
                  cursor: "pointer",
                  width: "20px",
                  height: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: "14px",
                  fontWeight: "bold",
                  transition: "all 0.3s ease",
                  zIndex: 10,
                }}
              >
                ×
              </button>
            )}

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
                zIndex: 10,
              }}
            >
              <img src={search} alt="Search" />
            </button>

            {showResults && searchResults.length > 0 && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  right: 0,
                  backgroundColor: "white",
                  border: "2px solid #ddd",
                  borderTop: "1px solid #eee",
                  borderRadius: "0 0 20px 20px",
                  maxHeight: "400px",
                  overflowY: "auto",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                  zIndex: 9999,
                }}
              >
                <div style={{ padding: "10px 15px", borderBottom: "1px solid #eee" }}>
                  <div style={{ fontSize: "13px", color: "#7f8c8d", fontWeight: "600" }}>
                    Все результаты ›
                  </div>
                </div>

                {searchResults.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleProductClick(product)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "12px 15px",
                      cursor: "pointer",
                      borderBottom: "1px solid #f5f5f5",
                      transition: "background 0.2s ease",
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = "#f8f9fa";
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = "white";
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{
                        width: "50px",
                        height: "50px",
                        objectFit: "cover",
                        borderRadius: "8px",
                        border: "1px solid #eee",
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "14px", color: "#2c3e50", fontWeight: "500", marginBottom: "4px", lineHeight: "1.3" }}>
                        {product.name}
                      </div>
                      <div style={{ fontSize: "13px", color: "#2c3e50", fontWeight: "600" }}>
                        {product.price.toLocaleString()} сом
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {showResults && searchQuery && searchResults.length === 0 && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  right: 0,
                  backgroundColor: "white",
                  border: "2px solid #ddd",
                  borderTop: "1px solid #eee",
                  borderRadius: "0 0 20px 20px",
                  padding: "20px",
                  textAlign: "center",
                  color: "#7f8c8d",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                  zIndex: 9999,
                }}
              >
                Товары не найдены
              </div>
            )}
          </div>

          {!isMobile && (
            <div style={{ textAlign: "right", whiteSpace: "nowrap" }}>
              <div style={{ fontSize: "20px", fontWeight: 600, color: "#213F74" }}>
                +7 999 999-99-99
              </div>
              <div style={{ fontSize: "12px", color: "#00072DCC", display: "flex", alignItems: "center" }}>
                <span style={{ color: "#00DE59", marginRight: "4px" }}>✦</span>
                Звоните с 8:10 до 18:10
              </div>
            </div>
          )}
        </div>
      </div>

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
              <img src={sale} alt="Sale" style={{ width: "24px", height: "24px" }} />
              Акции
            </Link>

            <nav style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", gap: "10px" }}>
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