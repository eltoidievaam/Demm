
import React, { useState, useEffect } from 'react';

const Question = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    agreement: false
  });

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.agreement) {
      alert('Пожалуйста, заполните все поля и согласитесь с условиями');
      return;
    }

    const message = `Здравствуйте, у меня есть вопросы. Меня зовут ${formData.name}, мой номер телефона: ${formData.phone}`;
    const whatsappUrl = `https://wa.me/996500550158?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    setFormData({ name: '', phone: '', agreement: false });
  };

  return (
   <div
  style={{
    width: '100%',
    maxWidth: '1920px',
    minHeight: '700px',
    backgroundImage:
      'url(https://avatars.mds.yandex.net/i?id=9d1e5847434351d822f59f5c1e10c45a_l-9182048-images-thumbs&ref=rim&n=13&w=1000&h=707)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: isMobile ? '40px 20px' : '0 40px',
    boxSizing: 'border-box',
    margin: '0 auto',
    // marginBottom: '200px'
  }}
>

      {/* Темный overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 100%)',
          zIndex: 1
        }}
      />

      {/* Контент */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          color: 'white',
          maxWidth: '600px',
          width: '100%',
          padding: isMobile ? '0 10px' : '0',
          textAlign: isMobile ? 'center' : 'left'
        }}
      >
        <h2
          style={{
            fontSize: isMobile ? '32px' : '48px',
            fontWeight: '400',
            margin: '0 0 20px 0',
            fontFamily: 'Arial, sans-serif',
            lineHeight: '1.2'
          }}
        >
          Остались вопросы?
        </h2>

        <p
          style={{
            fontSize: '16px',
            lineHeight: '1.5',
            margin: '0 0 40px 0',
            fontFamily: 'Arial, sans-serif',
            opacity: '0.9',
            fontWeight: '300'
          }}
        >
          Заполните форму, мы свяжемся с вами в ближайшее время,<br />
          ответим на все вопросы и предоставим консультацию по ассортименту.
        </p>

        {/* Форма */}
        <form onSubmit={handleSubmit}>
          <div
            style={{
              display: 'flex',
              flexDirection: isMobile ? 'column' : 'row',
              gap: '20px',
              marginBottom: '20px'
            }}
          >
            <input
              type="text"
              name="name"
              placeholder="Ваше имя"
              value={formData.name}
              onChange={handleInputChange}
              required
              style={{
                flex: 1,
                padding: '15px 20px 15px 0',
                border: 'none',
                fontSize: '16px',
                fontFamily: 'Arial, sans-serif',
                backgroundColor: 'transparent',
                color: '#FFFFFFB2',
                outline: 'none',
                borderBottom: '2px solid  #FFFFFFB2'
              }}
            />

            <input
              type="tel"
              name="phone"
              placeholder="Номер телефона"
              value={formData.phone}
              onChange={handleInputChange}
              required
              style={{
                flex: 1,
                padding: '15px 20px 15px 0',
                border: 'none',
                fontSize: '16px',
                fontFamily: 'Arial, sans-serif',
                backgroundColor: 'transparent',
                color: '#FFFFFFB2',
                outline: 'none',
                borderBottom: '2px solid  #FFFFFFB2'
              }}
            />
          </div>

          {/* Чекбокс */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              marginBottom: '30px',
              gap: '10px',
              flexDirection: isMobile ? 'column' : 'row'
            }}
          >
            <input
              type="checkbox"
              name="agreement"
              id="agreement"
              checked={formData.agreement}
              onChange={handleInputChange}
              required
              style={{
                transform: 'scale(1.2)',
                marginTop: isMobile ? '0' : '2px'
              }}
            />
            <label
              htmlFor="agreement"
              style={{
                fontSize: '14px',
                color: 'white',
                fontFamily: 'Arial, sans-serif',
                lineHeight: '1.4',
                cursor: 'pointer',
                opacity: '0.9'
              }}
            >
              Я соглашаюсь с Политикой конфиденциальности
            </label>
          </div>

          {/* Кнопка */}
          <div style={{ textAlign: isMobile ? 'center' : 'left' }}>
            <button
              type="submit"
              style={{
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white',
                border: '2px solid rgba(255,255,255,0.3)',
                borderRadius: '25px',
                padding: '15px 35px',
                fontSize: '16px',
                fontWeight: '500',
                cursor: 'pointer',
                fontFamily: 'Arial, sans-serif',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.3)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
              }}
            >
              Оставить заявку
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Question;
