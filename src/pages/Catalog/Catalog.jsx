import React, { useState } from 'react';
import Header from "../../components/Header/Header";
import ProductCard from "../../components/ProductCard/ProductCard";
import Question from '../../components/Question/Question';
import Footer from '../../components/Footer/Footer';

function Catalog() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleProductClick = (product) => {
    console.log('Catalog.jsx: handleProductClick чакырылды', product.name);
    
    
    setSearchQuery('');
    
    
    setTimeout(() => {
      const productElement = document.getElementById(`product-${product.id}`);
      console.log('Элемент табылды:', productElement);
      
      if (productElement) {
       
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
        
       
        setTimeout(() => {
          productElement.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
          });
          
        
          productElement.style.transition = 'all 0.3s ease';
          productElement.style.border = '3px solid #3498db';
          productElement.style.transform = 'scale(1.02)';
          
          setTimeout(() => {
            productElement.style.border = '1px solid #f1f3f4';
            productElement.style.transform = 'scale(1)';
          }, 2000);
        }, 500);
      } else {
        console.log('Элемент табылган жок! ID:', `product-${product.id}`);
      }
    }, 300);
  };

  return (
    <div>
      <Header 
        onSearch={setSearchQuery} 
        onProductClick={handleProductClick}
      />
      <ProductCard searchQuery={searchQuery} />
      <Question/>
      <Footer/>
    </div>
  );
}

export default Catalog;