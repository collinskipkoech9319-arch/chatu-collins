import axios from 'axios'
import React, { useState } from 'react'
import{Link, useNavigate} from 'react-router-dom'



const Signin = () => {
  // creating user input hhoks
  const [email, setEmail] = useState("")
  const [password, setPassword] =useState("")
  const [loading, setLoading] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  // function to post data to the database
  const submit = async (e) => {
    // preventing the default behavior of form reloading
    e.preventDefault()
    // uploading the loading message
    setLoading("Be patient as we process your request to log you in")
    // uploading data into the database
    try {
      const data= new FormData()
      data.append("email",email)
      data.append("password", password)

      // connecting the backend
      const response = await axios.post("http://collinschatu.alwaysdata.net/api/signin", data)
      // updating loading message to empty
      setLoading("")
      // checking if the user exists
      if (response.data.user) {
        // adding the user in the browser local storage
        localStorage.setItem("user", JSON.stringify(response.data.user))
        // redirecting the user to the landing page
        navigate("/")
      }
      else {
        // when the user input wrong email or password
        setError(response.data.message)
      }
      
    } catch (error) {
      // making/set loading empty
      setLoading("")
      // updating the error message
      setError(error.response.data.message)
    }
  }
  return (
    <div className='row mt-4 justify-content-center'>
      <div className='col-md-6 card shadow p-4'>
        <h2>Sign in</h2>
        <form onSubmit={submit}>
          {error}
          {loading}
          <input type="email" placeholder="Enter Your Email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required/> <br />
          <input type="password" placeholder="Enter Your Password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required/> <br />
          <button type="submit" className="btn btn-primary">
                        Sign in
                    </button>

          <p>Don't have an account? <Link to="/Signup" >Sign Up</Link></p>
        </form>
        </div>
    </div>

  )
}

export default Signin