import { Link} from "react-router-dom"
import axios from "axios"
import { useState } from "react"

import React from 'react'

const Signup = () => {
   // Adding the states for each input
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [phone, setPhone]= useState("")
    const [loading, setLoading]= useState("")
    const [success, setSuccess]= useState("")
    const [error, setError]= useState("")
    // Function to post data in the database
    const submit = async (e) => {
        // preventing the defult reloading behavior of the form
        e.preventDefault()
        // updating the loading message
        setLoading("Kindly remain calm as we process your request!!")
        // posting user input to the database
        try {
            // storing user inputs into data variable
            const data = new FormData()
            data.append("username", username)
            data.append("email", email)
            data.append("password", password)
            data.append("phone", phone)

            // posting the data to the database using backend api
            const response = await axios.post("http://collinschatu.alwaysdata.net/api/signup", data)
            // updating loading message to empty
            setLoading("")
            // updating success message
            setSuccess (response.data.success)
            
            // clearing the inputs
            setUsername("")
            setEmail("")
            setPassword("")
            setPhone("")
        } catch (error) {
            // updating loading message to empty
            setLoading("")
            // updating the error message
            setError(error.message)
        }
    }
    return (
        <div className="text-success row mt-4 justify-content-center">
            <div className="col-md-6 card shadow p-4">
                <h2>Sign up</h2>
                <form onSubmit={submit}>
                    {loading}
                    {success}
                    {error}
                    <input type="text" placeholder="Enter Your Username" className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} required/> <br />
                    
                    <input type="email" placeholder="Enter Your Email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required/> <br />
                    
                    <input type="password" placeholder="Enter Your Password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required/> <br />
                    
                    <input type="tel" placeholder="Enter your phone number" className="form-control" value={phone} onChange={(e) => setPhone(e.target.value)} required/> <br />
                    
                    <button type="submit" className="btn btn-primary">
                        Signup
                    </button>
                    <p>Already have an account? <Link to= "/Signin">Sign In</Link></p>
                </form>
            </div>
        </div>
    )
}

export default Signup