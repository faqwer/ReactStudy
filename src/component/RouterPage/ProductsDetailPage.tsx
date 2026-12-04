import React from 'react'
import { useParams, useSearchParams } from 'react-router'

const ProductsDetailPage = () => {
  const params = useParams()
  const { id } = useParams()
  const [query, setQuery] = useSearchParams()

  console.log(params)
  console.log(id)
  console.log(query.get('num'))
  console.log(query)

  return <div>ProductsDetailPage</div>
}

export default ProductsDetailPage
