import React from 'react'
import user from './assent/user-name (1).jpg'
import pass from './assent/password (1).jpg'
import './Login.css'


const Login = () => {
  return (
    
    <div className="container">
     <div className="input">
        <img src={user} alt="" />
        <input type="text" />
          <img src={pass} alt="" />
        <input type="text" />  
     </div>
     <div className="btn">
        <button> Login </button>
        <button> sing up </button>

     </div>

    </div>
  )
}

export default Login