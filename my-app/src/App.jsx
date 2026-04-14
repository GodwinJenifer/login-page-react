import React from 'react'
import user from './assent/user-name (1).jpg'
import pass from './assent/password (1).jpg'
import './App.css'

function App() {


  return (
    
    <div className="container">
     <div className="main-input">
      <h1 className="h1">
        Login Page
      </h1>
      <div className="input">
        <img  className='img  img2' src={user} alt="" />
        <input className='input-text' type="text"  id='name'/> <label className='la1 ba' for='name'>User-name</label></div>
          <div className=" input    input2">
         <img  className='img  img2' src={pass} alt="" />
        <input type="password"  className='input-pass'  />  <label className='la2 ba'> Password </label>
       </div>
     </div>
     <div className="btn">
        <button> Login </button>
        <button> sing up </button>

     </div>

    </div>
  )
}

export default App
