import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'


const Makepayement = () => {
      const [phone, setPhone] = useState("")
    const [message, setMessage] = useState("")
    const [error, setError] = useState("")
    const {product} = useLocation().state || {}
    const img_url = "http://collinschatu.alwaysdata.net/static/images/"

    // function to make payment
    const submit = async(e) => {
        // preventing form default loading behavior
        e.preventDefault()
        // set loading message
        setMessage ("please wait as we process...")
        // attaching user inputs to the data variable
        const data = new FormData()
        data.append("phone", phone)
        data.append ("amount", product.product_cost)
        // connecting  to the backend
        try {
            const responce = await axios.post ("http://collinschatu.alwaysdata.net/api/mpesa_payment", data)
            setMessage ("please compelete payment on your phone")

            
        } catch (error) {
          setError(error.message)  
        }

    }
  return (
    <div>
        <h1>Makepayment - Lipa na Mpesa</h1>
        {/* binding the product information to makepayement page */}
        <img src={img_url + product.product_photo} alt="" />
        <p>Product Name: {product.product_name}</p>
        <p>Product Description: {product.product_description}</p>
        <p>Product Cost: {product.product_cost}</p>
        <p>product Photo: {product.product_photo}</p>

        <form onSubmit={submit}> 
            {error}
            {message}
            <input type="tel" placeholder='Enter phone 254xxxx' value={phone} onChange={(e) => setPhone(e.target.value)}/> <br />
            <button type='submit'>Make payment</button>
        </form>
    </div>
  )
}

export default Makepayement