import React from 'react'
import Header from '../../components/Header/Header'
import ProductCard from '../../components/ProductCard/ProductCard'
import Question from '../../components/Question/Question'
import Footer from '../../components/Footer/Footer'


const Catalog = () => {
  return (
    <div>
        <Header/>
        <ProductCard/>
        <Question/>
        <Footer/>
    </div>
  )
}

export default Catalog