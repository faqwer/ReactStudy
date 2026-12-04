import React from 'react'
import { useNavigate } from 'react-router'

const ProductsPage = () => {
  const navigate = useNavigate()
  const productsDetail = () => {
    navigate('/products/eeeeeee?name="qwewqewqe"&num=12')
  }

  return (
    <div>
      <h1>ProductsPage</h1>
      <button
        onClick={() => {
          productsDetail()
        }}
      >
        디테일 페이지 가기
      </button>
    </div>
  )
}

export default ProductsPage
