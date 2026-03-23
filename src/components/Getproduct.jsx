import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'


const Getproduct = () => {
    const [loading, setLoading] = useState("")
  const[error, setError] = useState("")
  const[Products, setProducts] = useState([])
  const img_url = "http://collinschatu.alwaysdata.net/static/images/"
  const navigate = useNavigate ()

  // function to get produv=cts from the database
  const getproducts = async () => {
    // updating the loading message
    setLoading("Please wait, we are retrieving the products...")
    // connecting axios to the flask endpoint
    try {
      // fetching the products from the database
      const response = await axios.get("http://collinschatu.alwaysdata.net/api/get_products_details")
      setLoading("")
      setProducts(response.data) 
      console.log(response)
    } catch (error) {
      setLoading("")
      setError(error.message)
    }
  }
  useEffect(() =>{
    getproducts()
  }, [])
  return (
    <div className='text-success row'>
      <h2>Available products</h2>
      {loading}
      {error}
      {/* mapping all the products to a card */}
      {Products.map((product) => (
        <div className='col-md-3 justify-content-center mb-4'>
          <div className='card shadow'>
            <img src={img_url + product.product_photo} alt=""  className='product_img'/>
            <div className='card-body'>
              <h5>{product.product_name}</h5>
              <p>{product.product_description}</p>
              <p>{product.product_cost}</p>
              <button className='btn btn-dark mt-2 w-100' onClick={() => navigate('/makepayment', {state : {product}})}>Purchase now</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Getproduct