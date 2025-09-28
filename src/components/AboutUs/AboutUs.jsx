
// import React, { useState, useRef } from 'react'
// import Demm from "../../assets/images/demm.png"

// const AboutUs = () => {
//     const [videoStarted, setVideoStarted] = useState(false)
//     const videoRef = useRef(null)

//     const handlePlayClick = () => {
//         setVideoStarted(true)
//         setTimeout(() => {
//             videoRef.current?.play()
//         }, 100)
//     }

//     return (
//         <div
//             style={{
//                 maxWidth: '1920px',
//                 padding: '20px',
//                 boxSizing: 'border-box',
//                 // border: '1px solid black',
//                 margin: '0 auto',
//             }}
//         >
//             <h1
//                 style={{
//                     textAlign: 'center',
//                     fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
//                     marginBottom: '20px',
//                 }}
//             >
//                 DEMM
//             </h1>

//             <p
//                 style={{
//                     fontSize: 'clamp(1rem, 2vw, 1.1rem)',
//                     lineHeight: '1.6',
//                     marginBottom: '20px',
//                     textAlign: 'center',
//                 }}
//             >
//                 DEMM rubinetteria – семейная компания созданная в г. Марментино в провинции Брешиа,
//                 работает в сфере производства смесителей и ванных комнат в течение последних 50 лет.
//             </p>

//             <h4
//                 style={{
//                     fontSize: 'clamp(1rem, 2vw, 1.1rem)',
//                     lineHeight: '1.6',
//                     textAlign: 'center',
//                 }}
//             >
//                 Инновации, дизайн и качество являются краеугольным камнем DЕММ в производстве самых
//                 современных продуктов. DЕММ стремится к постоянным исследованиям в <br /> области охраны
//                 окружающей среды и энергосбережения. Новое поколение продуктов DЕММ было создано с заботой
//                 об окружающей среде и экологических последствий, <br /> и в то же время сочетание элегантного и
//                 утонченного дизайна, ожидаемого от всегда требовательной публики.
//             </h4>

//             {/* Видео же Сүрөт блогу */}
//             <div
//                 style={{
//                     position: 'relative',
//                     marginTop: '40px',
//                     textAlign: 'center',
//                     display: 'flex',
//                     justifyContent: 'center',
//                 }}
//             >
//                 {/* Эгер видео баштала элек болсо – сүрөт */}
//                 {!videoStarted && (
//                     <img
//                         src={Demm}
//                         alt="Video preview"
//                         style={{
//                             width: '90%',
//                             maxWidth: '800px',
//                             borderRadius: '10px',
//                             boxShadow: '0 0 20px rgba(0,0,0,0.2)',
//                             objectFit: 'cover',
//                         }}
//                     />
//                 )}

//                 {/* Видео — башталганда гана */}
//                 {videoStarted && (
//                     <video
//                         ref={videoRef}
//                         width="90%"
//                         style={{
//                             maxWidth: '800px',
//                             borderRadius: '10px',
//                             boxShadow: '0 0 20px rgba(0,0,0,0.2)',
//                             objectFit: 'cover',
//                         }}
//                         controls
//                     >
//                         <source
//                             src="https://demmrubinetteria.shop/wp-content/uploads/2024/10/demm-ita1.mp4"
//                             type="video/mp4"
//                         />
//                         Сиздин браузер видео форматты колдобойт.
//                     </video>
//                 )}

//                 {/* Ортодо кнопка — видео башталмайынча */}
//                 {!videoStarted && (
//                     <button
//                         onClick={handlePlayClick}
//                         style={{
//                             position: 'absolute',
//                             top: '50%',
//                             left: '50%',
//                             transform: 'translate(-50%, -50%)',
//                             backgroundColor: 'rgba(0, 0, 0, 0.6)',
//                             border: 'none',
//                             borderRadius: '50%',
//                             width: '80px',
//                             height: '80px',
//                             fontSize: '2rem',
//                             color: '#fff',
//                             cursor: 'pointer',
//                             display: 'flex',
//                             alignItems: 'center',
//                             justifyContent: 'center',
//                             backdropFilter: 'blur(4px)',
//                             transition: 'background 0.3s',
//                             zIndex: 1,
//                         }}
//                         onMouseOver={(e) =>
//                             (e.target.style.backgroundColor = 'rgba(0, 0, 0, 0.8)')
//                         }
//                         onMouseOut={(e) =>
//                             (e.target.style.backgroundColor = 'rgba(0, 0, 0, 0.6)')
//                         }
//                     >
//                         ▶
//                     </button>
//                 )}
//             </div>
//             <p
//                 style={{
//                     fontSize: 'clamp(1rem, 2vw, 1.1rem)',
//                     lineHeight: '1.6',
//                     marginBottom: '20px',
//                     textAlign: 'center',
//                     marginTop: '50px',
//                     fontSize: '20px'
//                 }}>
//                 DЕММ постоянно инвестирует в исследования и разработку новых продуктов с целью обеспечения максимальной эффективности при обеспечении качества и дизайна. <br /> Тесная связь между человеческими ресурсами и передовыми технологиями гарантирует, что DЕММ может обеспечить высочайшую безопасность  и надежность <br /> в соответствии с международными стандартами качества в отрасли.
//             </p>


//             <div style={{
//                 backgroundColor: '#ecf0f1',
//                 padding: '20px',
//                 borderRadius: '12px',
//                 borderLeft: '4px solid #3498db',
//                 marginBottom: '24px',
//                 width: '1500px',
//                marginLeft:'200px'
//             }}>
//                 <h4
//                     style={{
//                         fontSize: 'clamp(1rem, 2vw, 1.1rem)',
//                         lineHeight: '1.6',
//                         marginBottom: '20px',
//                         textAlign: 'center',
//                         marginTop: '30px',
//                         color: ' #242424',
//                         fontSize: '16px',
//                         fontWeight: '600',
//                         color: '#2c3e50',
//                         margin: 0,
//                         lineHeight: '1.4',
//                         fontFamily: 'Arial, sans-serif'

//                     }}>
//                     Полный ассортимент изделий для ванной комнаты и кухни:

//                     <br />– смесители,
//                     <br />– термостатические смесительные клапаны,
//                     <br />– традиционные смесители с двумя ручками,
//                     <br />– душевые стойки и все необходимое для талассотерапии.
//                 </h4>
//             </div>

//             <h2 
//             style={{
//                     fontSize: 'clamp(1rem, 2vw, 1.1rem)',
//                     lineHeight: '1.6',
//                     marginBottom: '20px',
//                     textAlign: 'center',
//                     marginTop: '20px',
//                     fontSize: '20px'
//                 }}>
//                 Выигрышное сочетание дизайна и технологий при отличном соотношении цены и качества!
//             </h2>
//             </div>
//             )
// }

//             export default AboutUs
import React, { useState, useRef, useEffect } from 'react'
import Demm from "../../assets/images/demm.png"

const AboutUs = () => {
    const [videoStarted, setVideoStarted] = useState(false)
    const videoRef = useRef(null)

    const handlePlayClick = () => {
        setVideoStarted(true)
        setTimeout(() => {
            videoRef.current?.play()
        }, 100)
    }

    return (
        <div
            style={{
                maxWidth: '1920px',
                padding: '20px',
                boxSizing: 'border-box',
                margin: '0 auto',
            }}
        >
            <h1 style={{
                textAlign: 'center',
                fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
                marginBottom: '20px',
            }}>
                DEMM
            </h1>

            <p style={{
                fontSize: 'clamp(1rem, 2vw, 1.1rem)',
                lineHeight: '1.6',
                marginBottom: '20px',
                textAlign: 'center',
            }}>
                DEMM rubinetteria – семейная компания созданная в г. Марментино в провинции Брешиа, работает в сфере производства смесителей и ванных комнат в течение последних 50 лет.
            </p>

            <h4 style={{
                fontSize: 'clamp(1rem, 2vw, 1.1rem)',
                lineHeight: '1.6',
                textAlign: 'center',
            }}>
                Инновации, дизайн и качество являются краеугольным камнем DЕММ...<br />
                (текст кыскартылды ушул жерде)
            </h4>

            {/* Видео / Сүрөт */}
            <div style={{
                position: 'relative',
                marginTop: '40px',
                textAlign: 'center',
                display: 'flex',
                justifyContent: 'center',
                flexWrap: 'wrap',
            }}>
                {!videoStarted && (
                    <img
                        src={Demm}
                        alt="Video preview"
                        style={{
                            width: '90%',
                            maxWidth: '800px',
                            borderRadius: '10px',
                            boxShadow: '0 0 20px rgba(0,0,0,0.2)',
                            objectFit: 'cover',
                        }}
                    />
                )}

                {videoStarted && (
                    <video
                        ref={videoRef}
                        width="90%"
                        style={{
                            maxWidth: '800px',
                            borderRadius: '10px',
                            boxShadow: '0 0 20px rgba(0,0,0,0.2)',
                            objectFit: 'cover',
                        }}
                        controls
                    >
                        <source
                            src="https://demmrubinetteria.shop/wp-content/uploads/2024/10/demm-ita1.mp4"
                            type="video/mp4"
                        />
                        Сиздин браузер видео форматты колдобойт.
                    </video>
                )}

                {!videoStarted && (
                    <button
                        onClick={handlePlayClick}
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            backgroundColor: 'rgba(0, 0, 0, 0.6)',
                            border: 'none',
                            borderRadius: '50%',
                            width: '80px',
                            height: '80px',
                            fontSize: '2rem',
                            color: '#fff',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backdropFilter: 'blur(4px)',
                            transition: 'background 0.3s',
                            zIndex: 1,
                        }}
                        onMouseOver={(e) =>
                            (e.target.style.backgroundColor = 'rgba(0, 0, 0, 0.8)')
                        }
                        onMouseOut={(e) =>
                            (e.target.style.backgroundColor = 'rgba(0, 0, 0, 0.6)')
                        }
                    >
                        ▶
                    </button>
                )}
            </div>

            <p style={{
                fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                lineHeight: '1.6',
                marginBottom: '20px',
                textAlign: 'center',
                marginTop: '50px',
            }}>
                DЕММ постоянно инвестирует в исследования и разработку новых продуктов...
            </p>

            <div style={{
                backgroundColor: '#ecf0f1',
                padding: '20px',
                borderRadius: '12px',
                borderLeft: '4px solid #3498db',
                marginBottom: '24px',
                width: '100%',
                maxWidth: '1100px',
                margin: '0 auto',
                marginTop: '30px',
            }}>
                <h4 style={{
                    fontSize: 'clamp(1rem, 2vw, 1.1rem)',
                    lineHeight: '1.6',
                    textAlign: 'center',
                    color: '#2c3e50',
                    fontWeight: '600',
                    margin: 0,
                    fontFamily: 'Arial, sans-serif'
                }}>
                    Полный ассортимент изделий для ванной комнаты и кухни:
                    <br />– смесители,
                    <br />– термостатические смесительные клапаны,
                    <br />– традиционные смесители с двумя ручками,
                    <br />– душевые стойки и все необходимое для талассотерапии.
                </h4>
            </div>

            <h2 style={{
                fontSize: 'clamp(1rem, 2vw, 1.5rem)',
                lineHeight: '1.6',
                marginBottom: '20px',
                textAlign: 'center',
                marginTop: '20px',
            }}>
                Выигрышное сочетание дизайна и технологий при отличном соотношении цены и качества!
            </h2>
        </div>
    )
}

export default AboutUs
