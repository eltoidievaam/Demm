import React from 'react'
import ProductCard from '../../components/ProductCard/ProductCard'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import Question from '../../components/Question/Question'

export default function Promotions  () {
  return (
    <div>
       <Header/>
      <ProductCard showSaleOnly={true} />
      <Question/>
      <Footer/>
    </div>
  )
}
