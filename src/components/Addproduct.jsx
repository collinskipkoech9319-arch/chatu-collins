import axios from 'axios'
import React, { useState } from 'react'


const Addproduct = () => {
  // creting the user input hooks
  const [productname, setProductname]= useState("")
  const [productdescription, setProductdescription]= useState("")
  const [productcost, setProductcost] = useState("")
  const [productphoto, setProductphoto] = useState("")
  const [loading, setLoading] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  // function to post data in tyhe database
  const submit = async (e) => {
    // prevent the default reloading of the behavior of the form
    e.preventDefault ()
    // updating the loading message
    setLoading ("Please wait...")

    // adding the user inputs into the variable
      const data = new FormData()
      data.append ("product_name", productname)
      data.append ("product_description", productdescription)
      data.append ("product_cost", productcost)
      data.append ("product_photo", productphoto)
      
    try {
      const response = await axios.post("http://collinschatu.alwaysdata.net/api/add_product", data)
      setLoading("")
      setSuccess(response.data.message)

      setProductname("")
      setProductdescription("")
      setProductcost("")
      setProductphoto("")
      
    } catch (error) {
      setLoading("")
      setError(error.message)
    }


  }
  return (
    <div className='row mt-4 justify-content-center'>
        <div className='col-md-6 card shadow p-4'>
          <h2>Add Products</h2>
          <form onSubmit={submit}>
            {loading}
            {success}
            {error}
            <input type="text" placeholder='Enter the productname' className='form-control' value={productname} onChange={(e) => setProductname (e.target.value)} required/>
            <p>The updated value is:{productname}</p>
            <textarea name="" id="" placeholder='Description' className='form-control' value={productdescription}onChange= {(e) => setProductdescription (e.target.value)}>description</textarea>
            <p>The updated value is :{productdescription}</p>
            <input type="number" placeholder='Enter the cost(ksh)' className='form-control' value={productcost} onChange={(e) => setProductcost(e.target.value)}/> <br />
            <p>the updated value is :{productcost}</p>
            <input type="file"placeholder='choose file' className='form-control' accept='images/*'  onChange={(e) => setProductphoto(e.target.files[0])}/> <br />
          

            <button type='submit' className='btn btn-success'>
              Add product
            </button>
          </form>
        </div>
    </div>
  )
}

export default Addproduct