import React, { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Minus, X, Filter } from 'lucide-react';

const products = [
    {
        id: 1,
        name: "Смеситель для кухни GROHE Eurosmart",
        image: "https://www.sanusel.ru/upload/iblock/0c7/r48e3ex4z2y3taj063b6vd1s18lh66zs/grohe-eurosmart-33281003_int2.jpg",
        price: 8500,
        oldPrice: 9200,
        isNew: true,
        isHit: false,
        isSale: true,
        category: "Смесители",
        description: "Высококачественный смеситель для кухни с поворотным изливом и керамическими картриджами"
    },
    {
        id: 2,
        name: "Душевая стойка HANSGROHE Croma Select S",
        image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=400&h=300&fit=crop&crop=center",
        price: 15900,
        oldPrice: null,
        isNew: false,
        isHit: true,
        isSale: false,
        category: "Душевые системы",
        description: "Современная душевая стойка с термостатом и тропическим душем"
    },
    {
        id: 3,
        name: "Смеситель для ванны IDEAL STANDARD CeraTherm 100",
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop&crop=center",
        price: 12750,
        oldPrice: 14500,
        isNew: false,
        isHit: false,
        isSale: true,
        category: "Смесители",
        description: "Элегантный смеситель для ванны с длинным изливом и автоматическим переключателем"
    },
    {
        id: 4,
        name: "Кухонная мойка FRANKE Mythos MTG 651",
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop&crop=focalpoint&fp-x=0.7&fp-y=0.3",
        price: 16400,
        oldPrice: 18200,
        isNew: true,
        isHit: true,
        isSale: true,
        category: "Мойки",
        description: "Гранитная кухонная мойка с защитой от царапин и высокой износостойкостью"
    },
    {
        id: 5,
        name: "Смеситель настольный KLUDI BALANCE",
        image: "https://media.san-premium.ru/cache/f1/2f/f12fa3d37854f21fe8fd86ffda349516.jpg",
        price: 9400,
        oldPrice: 11100,
        isNew: false,
        isHit: true,
        isSale: true,
        category: "Смесители",
        description: "Настольный смеситель премиум класса с эко-функцией"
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

export default function ProductCard({ searchQuery = '' }) {
    const [cart, setCart] = useState([]);
    const [quantities, setQuantities] = useState({});
    const [selectedCategory, setSelectedCategory] = useState('Все товары');
    const [showCart, setShowCart] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    const categories = ['Все товары', 'Смесители', 'Душевые системы', 'Мойки', 'Унитазы', 'Аксессуары'];

    useEffect(() => {
        const checkScreenSize = () => {
            setIsMobile(window.innerWidth < 1024);
        };
        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
        return () => window.removeEventListener('resize', checkScreenSize);
    }, []);

    const filteredProducts = products.filter(product => {
        const categoryMatch = selectedCategory === 'Все товары' || product.category === selectedCategory;
        const searchMatch = searchQuery === '' ||
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.category.toLowerCase().includes(searchQuery.toLowerCase());
        return categoryMatch && searchMatch;
    });

    const addToCart = (product) => {
         const quantity = quantities[product.id] || 1;
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prevCart, { ...product, quantity }];
        });

        setQuantities(prev => ({ ...prev, [product.id]: 1 }));
    };

    const removeFromCart = (productId) => {
         setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

   

    const updateQuantity = (productId, newQuantity) => {
         if (newQuantity <= 0) {
            removeFromCart(productId);
            return;}
        // } else (newQuantity >= 1) {
        //     setQuantities(prev => ({ ...prev, [productId]: newQuantity }));
        // };

        setCart(prevCart =>
            prevCart.map(item =>
                item.id === productId
                    ? { ...item, quantity: newQuantity }
                    : item
            )
        );
    };

   

    const buyNow = (product) => {
        const quantity = quantities[product.id] || 1;
        const totalPrice = product.price * quantity;
        const message = `Здравствуйте! Хочу купить: ${product.name} - ${quantity} шт. Общая стоимость: ${totalPrice} сом`;
        const whatsappUrl = `https://wa.me/996500550158?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    
          const CartModal = () => (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(0,0,0,0.5)',
                zIndex: 1000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px'
            }}
            onClick={() => setShowCart(false)}
        >
            <div
                style={{
                    background: 'white',
                    borderRadius: '20px',
                    maxWidth: '600px',
                    width: '100%',
                    maxHeight: '80vh',
                    overflow: 'hidden',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
                }}
                onClick={e => e.stopPropagation()}
            >
                <div
                    style={{
                        padding: '24px',
                        borderBottom: '1px solid #e9ecef',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}
                >
                    <h2
                        style={{
                            fontSize: '24px',
                            fontWeight: '700',
                            color: '#2c3e50',
                            margin: 0
                        }}
                    >
                        Корзина ({cartItemsCount})
                    </h2>
                    <button
                        onClick={() => setShowCart(false)}
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: '#7f8c8d',
                            padding: '8px'
                        }}
                    >
                        <X size={24} />
                    </button>
                </div>

                <div
                    style={{
                        padding: '24px',
                        maxHeight: '400px',
                        overflowY: 'auto'
                    }}
                >
                    {cart.length === 0 ? (
                        <div
                            style={{
                                textAlign: 'center',
                                padding: '40px',
                                color: '#7f8c8d'
                            }}
                        >
                            <ShoppingCart size={64} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
                            <p style={{ fontSize: '18px', margin: 0 }}>Корзина пуста</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {cart.map(item => (
                                <div
                                    key={item.id}
                                    style={{
                                        display: 'flex',
                                        gap: '16px',
                                        padding: '16px',
                                        background: '#f8f9fa',
                                        borderRadius: '12px',
                                        alignItems: 'center'
                                    }}
                                >
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        style={{
                                            width: '80px',
                                            height: '60px',
                                            objectFit: 'cover',
                                            borderRadius: '8px'
                                        }}
                                    />
                                    <div style={{ flex: 1 }}>
                                        <h4
                                            style={{
                                                fontSize: '16px',
                                                fontWeight: '600',
                                                color: '#2c3e50',
                                                margin: '0 0 8px 0',
                                                lineHeight: '1.3'
                                            }}
                                        >
                                            {item.name}
                                        </h4>
                                        <div
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '12px',
                                                flexWrap: 'wrap'
                                            }}
                                        >
                                            <div
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '8px'
                                                }}
                                            >
                                                <button
                                                    onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                                                    style={{
                                                        background: '#e9ecef',
                                                        border: 'none',
                                                        borderRadius: '6px',
                                                        width: '32px',
                                                        height: '32px',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    <Minus size={14} />
                                                </button>
                                                <span
                                                    style={{
                                                        fontSize: '16px',
                                                        fontWeight: '600',
                                                        minWidth: '20px',
                                                        textAlign: 'center'
                                                    }}
                                                >
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                                    style={{
                                                        background: '#e9ecef',
                                                        border: 'none',
                                                        borderRadius: '6px',
                                                        width: '32px',
                                                        height: '32px',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    <Plus size={14} />
                                                </button>
                                            </div>
                                            <span
                                                style={{
                                                    fontSize: '18px',
                                                    fontWeight: '700',
                                                    color: '#2c3e50'
                                                }}
                                            >
                                                {(item.price * item.quantity).toLocaleString()} сом
                                            </span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        style={{
                                            background: '#e74c3c',
                                            border: 'none',
                                            borderRadius: '6px',
                                            width: '32px',
                                            height: '32px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            cursor: 'pointer',
                                            color: 'white'
                                        }}
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {cart.length > 0 && (
                    <div
                        style={{
                            padding: '24px',
                            borderTop: '1px solid #e9ecef',
                            background: '#f8f9fa'
                        }}
                    >
                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: '20px'
                            }}
                        >
                            <span style={{ fontSize: '20px', fontWeight: '700', color: '#2c3e50' }}>
                                Итого:
                            </span>
                            <span style={{ fontSize: '24px', fontWeight: '800', color: '#2c3e50' }}>
                                {cartTotal.toLocaleString()} сом
                            </span>
                        </div>
                        <button
                            onClick={() => {
                                const orderMessage = `Здравствуйте! Хочу оформить заказ:\n\n${cart.map(item =>
                                    `${item.name} - ${item.quantity} шт. (${(item.price * item.quantity).toLocaleString()} сом)`
                                ).join('\n')}\n\nОбщая сумма: ${cartTotal.toLocaleString()} сом`;

                                const whatsappUrl = `https://wa.me/996500550158?text=${encodeURIComponent(orderMessage)}`;
                                window.open(whatsappUrl, '_blank');
                            }}
                            style={{
                                width: '100%',
                                background: 'linear-gradient(135deg, #27ae60 0%, #229954 100%)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '12px',
                                padding: '16px',
                                fontSize: '18px',
                                fontWeight: '700',
                                cursor: 'pointer',
                                boxShadow: '0 6px 20px rgba(39, 174, 96, 0.3)'
                            }}
                        >
                            Оформить заказ в WhatsApp
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
    

    return (
         <div
        
            style={{
                maxWidth: '1920px',
                margin: '0 auto',
                padding: isMobile ? '20px 16px' : '40px 20px',
                backgroundColor: '#f8f9fa',
                minHeight: '100vh'
            }}
         >
            {/* Header */}
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: isMobile ? 'flex-start' : 'center',
                    marginBottom: '40px',
                    flexDirection: isMobile ? 'column' : 'row',
                    gap: '20px'
                }}
            >
                <div>
                    <h1
                        style={{
                            fontSize: isMobile ? '28px' : '36px',
                            fontWeight: '800',
                            color: '#2c3e50',
                            margin: 0,
                            marginBottom: '8px'
                        }}
                    >
                        Каталог сантехники
                    </h1>
                    <p
                        style={{
                            fontSize: isMobile ? '14px' : '16px',
                            color: '#7f8c8d',
                            margin: 0
                        }}
                    >
                        Качественная сантехника от ведущих мировых брендов
                    </p>
                </div>

                <button
                    onClick={() => setShowCart(true)}
                    style={{
                        background: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '16px',
                        padding: isMobile ? '14px 20px' : '16px 28px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        fontSize: isMobile ? '14px' : '16px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 8px 25px rgba(52, 152, 219, 0.4)',
                        position: 'relative'
                    }}
                    onMouseOver={(e) => {
                        e.target.style.transform = 'translateY(-3px)';
                        e.target.style.boxShadow = '0 12px 35px rgba(52, 152, 219, 0.5)';
                    }}
                    onMouseOut={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = '0 8px 25px rgba(52, 152, 219, 0.4)';
                    }}
                >
                    <ShoppingCart size={isMobile ? 18 : 22} />
                    Корзина ({cartItemsCount})
                    {cartItemsCount > 0 && (
                        <span
                            style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                background: '#e74c3c',
                                color: 'white',
                                borderRadius: '50%',
                                width: '24px',
                                height: '24px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '12px',
                                fontWeight: '700'
                            }}
                        >
                            {cartItemsCount}
                        </span>
                    )}
                </button>
            </div>

            {/* Categories - Only show on desktop/laptop */}
            {!isMobile && (
                <div
                    style={{
                        display: 'flex',
                        gap: '16px',
                        marginBottom: '50px',
                        flexWrap: 'wrap',
                        justifyContent: 'center'
                    }}
                >
                    {categories.map((category, index) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            style={{
                                background: selectedCategory === category
                                    ? 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)'
                                    : 'white',
                                color: selectedCategory === category ? 'white' : '#666',
                                border: '2px solid #e9ecef',
                                borderRadius: '30px',
                                padding: '12px 24px',
                                fontSize: '15px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                boxShadow: selectedCategory === category
                                    ? '0 4px 15px rgba(52, 152, 219, 0.3)'
                                    : '0 2px 10px rgba(0,0,0,0.05)'
                            }}
                            onMouseOver={(e) => {
                                if (selectedCategory !== category) {
                                    e.target.style.background = '#f8f9fa';
                                    e.target.style.borderColor = '#3498db';
                                    e.target.style.color = '#3498db';
                                }
                            }}
                            onMouseOut={(e) => {
                                if (selectedCategory !== category) {
                                    e.target.style.background = 'white';
                                    e.target.style.borderColor = '#e9ecef';
                                    e.target.style.color = '#666';
                                }
                            }}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            )}


            {/* Mobile Category Filter */}
            {isMobile && (
                <div style={{ marginBottom: '30px' }}>
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '16px',
                            fontSize: '16px',
                            border: '2px solid #e9ecef',
                            borderRadius: '12px',
                            background: 'white',
                            color: '#2c3e50',
                            fontWeight: '600'
                        }}
                    >
                        {categories.map(category => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {/* Products Grid */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile
                        ? '1fr'
                        : 'repeat(auto-fit, minmax(306px, 1fr))',
                    gap: isMobile ? '20px' : '24px',
                    maxWidth: '1920px',
                    margin: '0 auto'
                }}
            >
               
                {filteredProducts.map((product) => (
                    <div
                        key={product.id}
                         id={`product-${product.id}`}
                        style={{
                            background: 'white',
                            borderRadius: '20px',
                            overflow: 'hidden',
                            boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
                            transition: 'all 0.4s ease',
                            position: 'relative',
                            minHeight: isMobile ? '420px' : '480px',
                            maxWidth: isMobile ? '100%' : '582px',
                            width: '100%',
                            border: '1px solid #f1f3f4'
                        }}
                        onMouseOver={(e) => {
                            if (!isMobile) {
                                e.currentTarget.style.transform = 'translateY(-12px)';
                                e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.15)';
                                e.currentTarget.style.borderColor = '#3498db';
                            }
                        }}
                        onMouseOut={(e) => {
                            if (!isMobile) {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.1)';
                                e.currentTarget.style.borderColor = '#f1f3f4';
                            }
                        }}
                    >
                        {/* Badges */}
                        <div
                            style={{
                                position: 'absolute',
                                top: '16px',
                                left: '16px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                                zIndex: 3
                            }}
                        >
                            {product.isNew && (
                                <span
                                    style={{
                                        background: 'linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)',
                                        color: 'white',
                                        padding: '6px 12px',
                                        borderRadius: '20px',
                                        fontSize: '12px',
                                        fontWeight: '700',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                        boxShadow: '0 4px 12px rgba(39, 174, 96, 0.3)'
                                    }}
                                >
                                    NEW
                                </span>
                            )}
                            {product.isHit && (
                                <span
                                    style={{
                                        background: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)',
                                        color: 'white',
                                        padding: '6px 12px',
                                        borderRadius: '20px',
                                        fontSize: '12px',
                                        fontWeight: '700',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                        boxShadow: '0 4px 12px rgba(231, 76, 60, 0.3)'
                                    }}
                                >
                                    HIT
                                </span>
                            )}
                            {product.isSale && (
                                <span
                                    style={{
                                        background: 'linear-gradient(135deg, #f39c12 0%, #e67e22 100%)',
                                        color: 'white',
                                        padding: '6px 12px',
                                        borderRadius: '20px',
                                        fontSize: '12px',
                                        fontWeight: '700',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                        boxShadow: '0 4px 12px rgba(243, 156, 18, 0.3)'
                                    }}
                                >
                                    SALE
                                </span>
                            )}
                        </div>

                        {/* Product Image */}
                        <div
                            style={{
                                height: isMobile ? '200px' : '240px',
                                backgroundImage: `url(${product.image})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                position: 'relative',
                                borderRadius: '0 0 20px 20px'
                            }}
                        >
                            <div
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.1) 100%)',
                                    borderRadius: '0 0 20px 20px'
                                }}
                            />
                        </div>

                        {/* Product Info */}
                        <div style={{ padding: isMobile ? '20px' : '24px' }}>
                            <h3
                                style={{
                                    fontSize: isMobile ? '16px' : '18px',
                                    fontWeight: '700',
                                    color: '#2c3e50',
                                    marginBottom: '12px',
                                    lineHeight: '1.4',
                                    height: isMobile ? '40px' : '48px',
                                    overflow: 'hidden',
                                    display: '-webkit-box',
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: 'vertical'
                                }}
                            >
                                {product.name}
                            </h3>

                            <p
                                style={{
                                    color: '#7f8c8d',
                                    fontSize: isMobile ? '13px' : '14px',
                                    lineHeight: '1.6',
                                    marginBottom: '20px',
                                    height: isMobile ? '52px' : '60px',
                                    overflow: 'hidden',
                                    display: '-webkit-box',
                                    WebkitLineClamp: 3,
                                    WebkitBoxOrient: 'vertical'
                                }}
                            >
                                {product.description}
                            </p>

                            {/* Price */}
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    marginBottom: '24px',
                                    flexWrap: 'wrap'
                                }}
                            >
                                <span
                                    style={{
                                        fontSize: isMobile ? '22px' : '26px',
                                        fontWeight: '800',
                                        color: '#2c3e50'
                                    }}
                                >
                                    {product.price.toLocaleString()} сом
                                </span>
                                {product.oldPrice && (
                                    <span
                                        style={{
                                            fontSize: isMobile ? '16px' : '18px',
                                            color: '#95a5a6',
                                            textDecoration: 'line-through',
                                            fontWeight: '500'
                                        }}
                                    >
                                        {product.oldPrice.toLocaleString()} сом
                                    </span>
                                )}
                                {product.oldPrice && (
                                    <span
                                        style={{
                                            background: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)',
                                            color: 'white',
                                            padding: '4px 8px',
                                            borderRadius: '12px',
                                            fontSize: '12px',
                                            fontWeight: '700'
                                        }}
                                    >
                                        -{Math.round((1 - product.price / product.oldPrice) * 100)}%
                                    </span>
                                )}
                            </div>

                            {/* Quantity Controls */}
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '16px',
                                    marginBottom: '24px',
                                    justifyContent: 'center'
                                }}
                            >
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        updateQuantity(product.id, (quantities[product.id] || 1) - 1);
                                    }}
                                    disabled={(quantities[product.id] || 1) <= 1}
                                    style={{
                                        background: (quantities[product.id] || 1) <= 1 ? '#f8f9fa' : '#ecf0f1',
                                        border: '2px solid #bdc3c7',
                                        borderRadius: '12px',
                                        width: isMobile ? '40px' : '44px',
                                        height: isMobile ? '40px' : '44px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: (quantities[product.id] || 1) <= 1 ? 'not-allowed' : 'pointer',
                                        transition: 'all 0.3s ease',
                                        color: (quantities[product.id] || 1) <= 1 ? '#bdc3c7' : '#2c3e50',
                                        opacity: (quantities[product.id] || 1) <= 1 ? 0.5 : 1
                                    }}
                                    onMouseOver={(e) => {
                                        if ((quantities[product.id] || 1) > 1) {
                                            e.target.style.background = '#d5dbdb';
                                            e.target.style.borderColor = '#95a5a6';
                                        }
                                    }}
                                    onMouseOut={(e) => {
                                        if ((quantities[product.id] || 1) > 1) {
                                            e.target.style.background = '#ecf0f1';
                                            e.target.style.borderColor = '#bdc3c7';
                                        }
                                    }}
                                >
                                    <Minus size={isMobile ? 16 : 18} />
                                </button>

                                <span
                                    style={{
                                        fontSize: isMobile ? '16px' : '18px',
                                        fontWeight: '700',
                                        minWidth: '40px',
                                        textAlign: 'center',
                                        color: '#2c3e50'
                                    }}
                                >
                                    {quantities[product.id] || 1}
                                </span>

                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        updateQuantity(product.id, (quantities[product.id] || 1) + 1);
                                    }}
                                    style={{
                                        background: '#ecf0f1',
                                        border: '2px solid #bdc3c7',
                                        borderRadius: '12px',
                                        width: isMobile ? '40px' : '44px',
                                        height: isMobile ? '40px' : '44px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        color: '#2c3e50'
                                    }}
                                    onMouseOver={(e) => {
                                        e.target.style.background = '#d5dbdb';
                                        e.target.style.borderColor = '#95a5a6';
                                    }}
                                    onMouseOut={(e) => {
                                        e.target.style.background = '#ecf0f1';
                                        e.target.style.borderColor = '#bdc3c7';
                                    }}
                                >
                                    <Plus size={isMobile ? 16 : 18} />
                                </button>
                            </div>

                            {/* Action Buttons */}
                            <div
                                style={{
                                    display: 'flex',
                                    gap: isMobile ? '8px' : '12px',
                                    flexDirection: isMobile ? 'column' : 'row'
                                }}
                            >
                                <button
                                    onClick={() => addToCart(product)}
                                    style={{
                                        flex: 1,
                                        background: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '16px',
                                        padding: isMobile ? '14px 20px' : '16px 20px',
                                        fontSize: isMobile ? '14px' : '15px',
                                        fontWeight: '700',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '8px',
                                        boxShadow: '0 6px 20px rgba(52, 152, 219, 0.3)'
                                    }}
                                    onMouseOver={(e) => {
                                        if (!isMobile) {
                                            e.target.style.transform = 'translateY(-2px)';
                                            e.target.style.boxShadow = '0 8px 25px rgba(52, 152, 219, 0.4)';
                                        }
                                    }}
                                    onMouseOut={(e) => {
                                        if (!isMobile) {
                                            e.target.style.transform = 'translateY(0)';
                                            e.target.style.boxShadow = '0 6px 20px rgba(52, 152, 219, 0.3)';
                                        }
                                    }}
                                >
                                    <ShoppingCart size={isMobile ? 16 : 18} />
                                    В корзину
                                </button>

                                <button
                                    onClick={() => buyNow(product)}
                                    style={{
                                        flex: 1,
                                        background: 'linear-gradient(135deg, #27ae60 0%, #229954 100%)',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '16px',
                                        padding: isMobile ? '14px 20px' : '16px 20px',
                                        fontSize: isMobile ? '14px' : '15px',
                                        fontWeight: '700',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        boxShadow: '0 6px 20px rgba(39, 174, 96, 0.3)'
                                    }}
                                    onMouseOver={(e) => {
                                        if (!isMobile) {
                                            e.target.style.transform = 'translateY(-2px)';
                                            e.target.style.boxShadow = '0 8px 25px rgba(39, 174, 96, 0.4)';
                                        }
                                    }}
                                    onMouseOut={(e) => {
                                        if (!isMobile) {
                                            e.target.style.transform = 'translateY(0)';
                                            e.target.style.boxShadow = '0 6px 20px rgba(39, 174, 96, 0.3)';
                                        }
                                    }}
                                >
                                    Купить сейчас
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Show message if no products found */}
            {filteredProducts.length === 0 && (
                <div
                    style={{
                        textAlign: 'center',
                        padding: '60px 20px',
                        color: '#7f8c8d'
                    }}
                >
                    <Filter size={64} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
                    <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>Товары не найдены</h3>
                    <p style={{ fontSize: '16px', margin: 0 }}>Попробуйте выбрать другую категорию</p>
                </div>
            )}

            
        </div>

    );
    
}
