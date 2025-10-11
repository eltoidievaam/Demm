import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Main = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [touchStart, setTouchStart] = useState(null);
    const [touchEnd, setTouchEnd] = useState(null);
    const [isMobile, setIsMobile] = useState(false);
    const [isTablet, setIsTablet] = useState(false);
    const navigate = useNavigate();

   
    useEffect(() => {
        const checkScreenSize = () => {
            const width = window.innerWidth;
            setIsMobile(width < 768);
            setIsTablet(width >= 768 && width < 1024);
        };
        
        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
        return () => window.removeEventListener('resize', checkScreenSize);
    }, []);

   
    const categories = [
        {
            id: 1,
            title: "Смесители",
            image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            route: "/catalog",
            category: "Смесители"
        },
        {
            id: 2,
            title: "Душевые системы",
            image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            route: "/catalog",
            category: "Душевые системы"
        },
        {
            id: 3,
            title: "Мойки",
            image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            route: "/catalog",
            category: "Мойки"
        },
        {
            id: 4,
            title: "Унитазы",
            image: "https://avatars.mds.yandex.net/i?id=a744ac99f14a6d3ab00c1ac2669b99a9ec49728f-12420722-images-thumbs&n=13",
            route: "/catalog",
            category: "Унитазы"
        },
        {
            id: 5,
            title: "Аксессуары",
            image: "https://images.unsplash.com/photo-1564540583246-934409427776?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            route: "/catalog",
            category: "Аксессуары"
        }
    ];

    
    const slides = [
        { id: 1, title: "Изысканные смесители", subtitle: "для вашего интерьера", description: "Гарантируем высочайшую безопасность и надежность в соответствии с международными стандартами качества", image: "https://avatars.mds.yandex.net/get-altay/2812564/2a0000017490a303cf011281505ff346c57e/XXL_height" },
        { id: 2, title: "Изысканные смесители", subtitle: "для вашего интерьера", description: "Гарантируем высочайшую безопасность и надежность в соответствии с международными стандартами качества", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=800&fit=crop" },
        { id: 3, title: "Изысканные смесители", subtitle: "для вашего интерьера", description: "Гарантируем высочайшую безопасность и надежность в соответствии с международными стандартами качества", image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1920&h=800&fit=crop" },
        { id: 4, title: "Изысканные смесители", subtitle: "для вашего интерьера", description: "Гарантируем высочайшую безопасность и надежность в соответствии с международными стандартами качества", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&h=800&fit=crop" },
        { id: 5, title: "Изысканные смесители", subtitle: "для вашего интерьера", description: "Гарантируем высочайшую безопасность и надежность в соответствии с международными стандартами качества", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1920&h=800&fit=crop" },
        { id: 6, title: "Изысканные смесители", subtitle: "для вашего интерьера", description: "Гарантируем высочайшую безопасность и надежность в соответствии с международными стандартами качества", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=800&fit=crop" }
    ];

   
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [slides.length]);

   
    const minSwipeDistance = 50;

    const onTouchStart = (e) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
    };

    const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;

        if (isLeftSwipe) {
            nextSlide();
        }
        if (isRightSwipe) {
            prevSlide();
        }
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    const handleCategoryClick = (category) => {
        navigate('/catalog', { state: { selectedCategory: category } });
    };

    

    const handlePromotionClick = () => {
    navigate('/catalog', { state: { showSaleOnly: true } });
};

    {categories.map((category) => (
    <div
        key={category.id}
        onClick={() => handleCategoryClick(category.category)} 
        style={{
            position: 'relative',
            borderRadius: '16px',
            overflow: 'hidden',
            cursor: 'pointer',
        }}
    >
        <img
            src={category.image}
            alt={category.title}
            style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
            }}
        />
        <div
            style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
                color: '#fff',
                fontSize: '24px',
                fontWeight: 'bold',
                textShadow: '1px 1px 3px rgba(0,0,0,0.5)'
            }}
        >
            {category.title}
        </div>
    </div>
))}


    const getResponsiveStyles = () => ({
        container: {
            width: '100%',
            overflow: 'hidden'
        },
        maxWidthContainer: {
            maxWidth: '1920px',
            margin: '0 auto',
            position: 'relative'
        },
        heroSection: {
            position: 'relative',
            height: isMobile ? '400px' : isTablet ? '500px' : '601px',
            width: '100%',
            overflow: 'hidden'
        },
        heroContent: {
            position: 'absolute',
            left: isMobile ? '20px' : isTablet ? '40px' : 'clamp(40px, 7vw, 100px)',
            bottom: isMobile ? '30px' : isTablet ? '40px' : 'clamp(40px, 6vw, 80px)',
            color: 'white',
            maxWidth: isMobile ? 'calc(100% - 40px)' : isTablet ? '400px' : 'clamp(350px, 55vw, 650px)',
            zIndex: 2
        },
        heroTitle: {
            fontSize: isMobile ? '28px' : isTablet ? '40px' : '56px',
            fontWeight: '700',
            marginBottom: isMobile ? '16px' : '30px',
            lineHeight: '1.1',
            textShadow: '3px 3px 10px rgba(0,0,0,0.7)',
            fontFamily: 'Arial, sans-serif',
            letterSpacing: '-1px'
        },
        heroDescription: {
            fontSize: isMobile ? '14px' : '16px',
            marginBottom: '0',
            maxWidth: isMobile ? '100%' : '450px',
            lineHeight: '1.5',
            opacity: '0.9',
            fontFamily: 'Arial, sans-serif',
            fontWeight: '400',
            textShadow: '2px 2px 6px rgba(0,0,0,0.6)'
        },
        catalogLink: {
            fontSize: isMobile ? '10px' : 'clamp(10px, 0.8vw, 12px)',
            fontWeight: '400',
            marginBottom: '15px',
            opacity: '0.85',
            letterSpacing: '1px',
            fontFamily: 'Arial, sans-serif',
            textTransform: 'uppercase',
            cursor: 'pointer'
        },
        categoriesSection: {
            width: '100%',
            backgroundColor: '#ffffff',
            padding: isMobile ? '40px 20px' : isTablet ? '60px 40px' : '152px 80px'
        },
        categoriesGrid: {
            display: 'grid',
            gridTemplateColumns: isMobile 
                ? '1fr' 
                : isTablet 
                    ? 'repeat(2, 1fr)' 
                    : '306px 526px 416px',
            gridTemplateRows: isMobile 
                ? 'repeat(5, 200px)' 
                : isTablet 
                    ? 'repeat(3, 250px)' 
                    : '310px 310px',
            gap: isMobile ? '16px' : '24px',
            width: isMobile ? '100%' : 'fit-content',
            justifyItems: isMobile ? 'stretch' : 'start',
            margin: '0 auto'
        },
        promotionsSection: {
            width: '100%',
            backgroundColor: '#ffffff',
            padding: isMobile ? '40px 20px' : isTablet ? '60px 40px' : '80px 80px'
        },
        promotionsGrid: {
            width: '100%',
            maxWidth: '1456px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
            gap: isMobile ? '16px' : '24px'
        },
        aboutSection: {
            width: '100%',
            backgroundColor: '#ffffff',
            padding: isMobile ? '40px 20px' : isTablet ? '60px 40px' : '80px 80px'
        },
        aboutGrid: {
            width: '100%',
            maxWidth: '1296px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
            borderRadius: '16px',
            overflow: 'hidden',
            position: 'relative',
            minHeight: isMobile ? 'auto' : '491px'
        }
    });

    const styles = getResponsiveStyles();

    return (
        <div style={styles.container}>
            <div style={styles.maxWidthContainer}>

               
                <div
                    style={styles.heroSection}
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={onTouchEnd}
                >
                    <div
                        style={{
                            display: 'flex',
                            transform: `translateX(-${currentSlide * 100}%)`,
                            transition: 'transform 0.5s ease-in-out',
                            height: '100%'
                        }}
                    >
                        {slides.map((slide) => (
                            <div
                                key={slide.id}
                                style={{
                                    minWidth: '100%',
                                    height: '100%',
                                    position: 'relative'
                                }}
                            >
                                <img
                                    src={slide.image}
                                    alt={slide.title}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        position: 'absolute',
                                        top: 0,
                                        left: 0
                                    }}
                                />
                                <div 
                                    style={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 100%)',
                                        zIndex: 1
                                    }}
                                />
                                <div style={styles.heroContent}>
                                    <p
                                        style={styles.catalogLink}
                                        onClick={() => navigate("/catalog")}
                                    >
                                        Перейти в каталог →
                                    </p>
                                    <h1 style={styles.heroTitle}>
                                        {slide.title} <br /> {slide.subtitle}
                                    </h1>
                                    <p style={styles.heroDescription}>
                                        {slide.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                   
                    {!isMobile && (
                        <div style={{
                            position: 'absolute',
                            bottom: 'clamp(30px, 4vw, 50px)',
                            right: 'clamp(40px, 8vw, 140px)',
                            display: 'flex',
                            gap: 'clamp(8px, 1vw, 12px)',
                            zIndex: 3
                        }}>
                            {slides.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    style={{
                                        width: 'clamp(8px, 1vw, 10px)',
                                        height: 'clamp(8px, 1vw, 10px)',
                                        borderRadius: '50%',
                                        border: '1px solid rgba(255,255,255,0.5)',
                                        backgroundColor: currentSlide === index ? 'white' : 'transparent',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        padding: '0'
                                    }}
                                />
                            ))}
                        </div>
                    )}

                   
                    {!isMobile && !isTablet && (
                        <>
                            <button
                                onClick={prevSlide}
                                style={{
                                    position: 'absolute',
                                    left: 'clamp(20px, 3vw, 40px)',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    backgroundColor: 'rgba(255,255,255,0.1)',
                                    color: 'white',
                                    border: '1px solid rgba(255,255,255,0.3)',
                                    borderRadius: '50%',
                                    width: '50px',
                                    height: '50px',
                                    fontSize: '20px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'all 0.3s ease',
                                    zIndex: 3
                                }}
                            >
                                ←
                            </button>
                            <button
                                onClick={nextSlide}
                                style={{
                                    position: 'absolute',
                                    right: 'clamp(20px, 3vw, 40px)',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    backgroundColor: 'rgba(255,255,255,0.1)',
                                    color: 'white',
                                    border: '1px solid rgba(255,255,255,0.3)',
                                    borderRadius: '50%',
                                    width: '50px',
                                    height: '50px',
                                    fontSize: '20px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'all 0.3s ease',
                                    zIndex: 3
                                }}
                            >
                                →
                            </button>
                        </>
                    )}
                </div>

             
                <div style={styles.categoriesSection}>
                    <div style={styles.categoriesGrid}>
                        {categories.map((category, index) => {
                            let gridStyles = {};
                            
                            if (!isMobile && !isTablet) {
                              
                                switch(index) {
                                    case 0: gridStyles = { gridColumn: '1', gridRow: '1' }; break;
                                    case 1: gridStyles = { gridColumn: '2', gridRow: '1',  width: '526px' }; break;
                                    case 2: gridStyles = { gridColumn: '3', gridRow: '1 / 3', height: '644px' }; break;
                                    case 3: gridStyles = { gridColumn: '1', gridRow: '2', gridColumnStart: '1', gridColumnEnd: 'span 1', width: '526px' }; break;
                                    case 4: gridStyles = { gridColumn: '2', gridRow: '2', marginLeft: '210px' }; break;
                                }
                            }

                            return (
                                <div
                                    key={category.id}
                                    onClick={() => handleCategoryClick(category.category)}
                                    style={{
                                        ...gridStyles,
                                        width: isMobile ? '100%' : isTablet ? '100%' : index === 3 ? '526px' : index === 2 ? '416px' : '306px',
                                        height: isMobile ? '200px' : isTablet ? '250px' : index === 2 ? '644px' : '310px',
                                        position: 'relative',
                                        borderRadius: '20px',
                                        overflow: 'hidden',
                                        cursor: 'pointer',
                                        transition: 'transform 0.3s ease',
                                        backgroundImage: `url(${category.image})`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center'
                                    }}
                                    onMouseEnter={(e) => {
                                        if (!isMobile) {
                                            e.currentTarget.style.transform = 'scale(1.02)';
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (!isMobile) {
                                            e.currentTarget.style.transform = 'scale(1)';
                                        }
                                    }}
                                >
                                    <div 
                                        style={{
                                            position: 'absolute',
                                            inset: 0,
                                            background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 100%)',
                                            zIndex: 1
                                        }}
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        bottom: isMobile ? '16px' : '24px',
                                        left: isMobile ? '16px' : '24px',
                                        right: isMobile ? '16px' : '24px',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        color: 'white',
                                        zIndex: 2
                                    }}>
                                        <h3 style={{
                                            fontSize: isMobile ? '18px' : index === 2 ? '24px' : '20px',
                                            fontWeight: '600',
                                            margin: 0,
                                            fontFamily: 'Arial, sans-serif'
                                        }}>
                                            {category.title}
                                        </h3>
                                        <div style={{
                                            width: isMobile ? '28px' : index === 2 ? '40px' : '32px',
                                            height: isMobile ? '28px' : index === 2 ? '40px' : '32px',
                                            borderRadius: '50%',
                                            backgroundColor: 'rgba(255,255,255,0.2)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: isMobile ? '14px' : index === 2 ? '20px' : '16px'
                                        }}>
                                            →
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

               
                <div style={styles.promotionsSection}>
                    <div style={{
                        width: '100%',
                        maxWidth: '1456px',
                        margin: '0 auto',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '40px',
                        flexDirection: isMobile ? 'column' : 'row',
                        gap: isMobile ? '20px' : '0'
                    }}>
                        <h2 style={{
                            fontSize: isMobile ? '28px' : '36px',
                            fontWeight: '700',
                            color: '#2c3e50',
                            margin: 0,
                            fontFamily: 'Arial, sans-serif',
                            textAlign: isMobile ? 'center' : 'left'
                        }}>
                            Актуальные акции
                        </h2>
                        <button
                            onClick={handlePromotionClick}
                            style={{
                                backgroundColor: '#3b5998',
                                color: 'white',
                                border: 'none',
                                borderRadius: '25px',
                                padding: isMobile ? '14px 28px' : '12px 24px',
                                fontSize: '14px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                fontFamily: 'Arial, sans-serif',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#2d4373';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#3b5998';
                            }}
                        >
                            Все акции →
                        </button>
                    </div>

                    <div style={styles.promotionsGrid}>
                       
                        <div
                            onClick={handlePromotionClick}
                            style={{
                                position: 'relative',
                                borderRadius: '16px',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                transition: 'transform 0.3s ease',
                                backgroundImage: 'url(https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                minHeight: isMobile ? '300px' : '680px'
                            }}
                            onMouseEnter={(e) => {
                                if (!isMobile) {
                                    e.currentTarget.style.transform = 'scale(1.02)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!isMobile) {
                                    e.currentTarget.style.transform = 'scale(1)';
                                }
                            }}
                        >
                            <div 
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 100%)',
                                    zIndex: 1
                                }}
                            />
                            <div style={{
                                position: 'absolute',
                                bottom: isMobile ? '20px' : '30px',
                                left: isMobile ? '16px' : '20px',
                                right: isMobile ? '16px' : '20px',
                                color: 'white',
                                zIndex: 2
                            }}>
                                <div style={{
                                    fontSize: '12px',
                                    opacity: '0.8',
                                    marginBottom: '8px'
                                }}>
                                    Акция действует до 11.11.2025
                                </div>
                                <h3 style={{
                                    fontSize: isMobile ? '20px' : '24px',
                                    fontWeight: '700',
                                    margin: '0 0 12px 0',
                                    lineHeight: '1.2'
                                }}>
                                    Скидка 15% на все смесители
                                </h3>
                                <p style={{
                                    fontSize: isMobile ? '13px' : '14px',
                                    opacity: '0.9',
                                    margin: '0 0 16px 0',
                                    lineHeight: '1.4'
                                }}>
                                    Премиальные смесители для кухни, ванны и душа по акционным ценам! Акция действует только на товары в наличии.
                                </p>
                            </div>
                        </div>

                       
                        <div
                            onClick={handlePromotionClick}
                            style={{
                                position: 'relative',
                                borderRadius: '16px',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                transition: 'transform 0.3s ease',
                                backgroundImage: 'url(https://images.unsplash.com/photo-1620626011761-996317b8d101?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                minHeight: isMobile ? '300px' : '680px'
                            }}
                            onMouseEnter={(e) => {
                                if (!isMobile) {
                                    e.currentTarget.style.transform = 'scale(1.02)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!isMobile) {
                                    e.currentTarget.style.transform = 'scale(1)';
                                }
                            }}
                        >
                            <div 
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 100%)',
                                    zIndex: 1
                                }}
                            />
                            <div style={{
                                position: 'absolute',
                                bottom: isMobile ? '20px' : '30px',
                                left: isMobile ? '16px' : '20px',
                                right: isMobile ? '16px' : '20px',
                                color: 'white',
                                zIndex: 2
                            }}>
                                <div style={{
                                    fontSize: '12px',
                                    opacity: '0.8',
                                    marginBottom: '8px'
                                }}>
                                    Акция действует до 30.11.2025
                                </div>
                                <h3 style={{
                                    fontSize: isMobile ? '20px' : '24px',
                                    fontWeight: '700',
                                    margin: '0 0 12px 0',
                                    lineHeight: '1.2'
                                }}>
                                    Осенняя распродажа
                                </h3>
                                <p style={{
                                    fontSize: isMobile ? '13px' : '14px',
                                    opacity: '0.9',
                                    margin: '0 0 16px 0',
                                    lineHeight: '1.4'
                                }}>
                                    Большой выбор аксессуаров для ванной со скидками до 40%. Товары со скидкой отмечены в каталоге красной табличкой SALE.
                                </p>
                            </div>
                        </div>

                       
                        <div
                            onClick={handlePromotionClick}
                            style={{
                                position: 'relative',
                                borderRadius: '16px',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                transition: 'transform 0.3s ease',
                                backgroundImage: 'url(https://images.unsplash.com/photo-1507652313519-d4e9174996dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                minHeight: isMobile ? '300px' : '680px'
                            }}
                            onMouseEnter={(e) => {
                                if (!isMobile) {
                                    e.currentTarget.style.transform = 'scale(1.02)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!isMobile) {
                                    e.currentTarget.style.transform = 'scale(1)';
                                }
                            }}
                        >
                            <div 
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 100%)',
                                    zIndex: 1
                                }}
                            />
                            <div style={{
                                position: 'absolute',
                                bottom: isMobile ? '20px' : '30px',
                                left: isMobile ? '16px' : '20px',
                                right: isMobile ? '16px' : '20px',
                                color: 'white',
                                zIndex: 2
                            }}>
                                <div style={{
                                    fontSize: '12px',
                                    opacity: '0.8',
                                    marginBottom: '8px'
                                }}>
                                    Акция действует до 31.12.2025
                                </div>
                                <h3 style={{
                                    fontSize: isMobile ? '20px' : '24px',
                                    fontWeight: '700',
                                    margin: '0 0 12px 0',
                                    lineHeight: '1.2'
                                }}>
                                    Душевые системы по выгодным ценам!
                                </h3>
                                <p style={{
                                    fontSize: isMobile ? '13px' : '14px',
                                    opacity: '0.9',
                                    margin: '0 0 16px 0',
                                    lineHeight: '1.4'
                                }}>
                                    Душевые системы, стойки и гарнитуры по выгодным ценам. Доставка в любой регион России. Гарантия от производителя.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

             
                <div style={styles.aboutSection}>
                    <div style={styles.aboutGrid}>
                    
                        <div style={{
                            position: 'relative',
                            display: 'flex',
                            flexDirection: 'column',
                            height: isMobile ? '300px' : '100%',
                            backgroundImage: 'url(https://www.demmrubinetteria.it/eng/rubinetteria/immagini/hh2.jpg)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }}>
                            <div 
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 100%)',
                                    zIndex: 1
                                }}
                            />
                        </div>

                      
                        <div style={{
                            padding: isMobile ? '30px 20px' : '40px',
                            backgroundColor: '#ffffff',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between'
                        }}>
                            <div>
                                <h2 style={{
                                    fontSize: isMobile ? '28px' : '36px',
                                    fontWeight: '700',
                                    color: '#2c3e50',
                                    margin: '0 0 24px 0',
                                    fontFamily: 'Arial, sans-serif'
                                }}>
                                    О компании
                                </h2>

                                <p style={{
                                    fontSize: isMobile ? '13px' : '14px',
                                    lineHeight: '1.6',
                                    color: '#34495e',
                                    margin: '0 0 24px 0',
                                    fontFamily: 'Arial, sans-serif'
                                }}>
                                    Компания DEMM, созданная в Маджентино, провинция Брешия, работает в секторе производства сантехники более 50 лет. Компания DEMM постоянно инвестирует в исследования и разработку новых продуктов с целью обеспечения максимальной эффективности при одновременном обеспечении качества и дизайна.
                                </p>

                                <div style={{
                                    backgroundColor: '#ecf0f1',
                                    padding: isMobile ? '16px' : '20px',
                                    borderRadius: '12px',
                                    borderLeft: '4px solid #3498db',
                                    marginBottom: '24px'
                                }}>
                                    <p style={{
                                        fontSize: isMobile ? '14px' : '16px',
                                        fontWeight: '600',
                                        color: '#2c3e50',
                                        margin: 0,
                                        lineHeight: '1.4',
                                        fontFamily: 'Arial, sans-serif'
                                    }}>
                                        «Гарантируем высочайшую безопасность и надежность в соответствии с международными стандартами качества»
                                    </p>
                                </div>

                                <p style={{
                                    fontSize: isMobile ? '13px' : '14px',
                                    lineHeight: '1.6',
                                    color: '#34495e',
                                    margin: '0 0 32px 0',
                                    fontFamily: 'Arial, sans-serif'
                                }}>
                                    Мы производим обширную коллекцию классических и современных смесителей и душевых кабин. Изготавливаем продукцию в самых высоких сроках. Мы дипломированы, доверенные и всегда рады сотрудничать!
                                </p>
                            </div>

                            <button
                                onClick={() => navigate('/about-company')}
                                style={{
                                    backgroundColor: '#3b5998',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '25px',
                                    padding: isMobile ? '14px 28px' : '12px 24px',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    fontFamily: 'Arial, sans-serif',
                                    alignSelf: 'flex-start',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = '#2d4373';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = '#3b5998';
                                }}
                            >
                                Подробнее →
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Main;