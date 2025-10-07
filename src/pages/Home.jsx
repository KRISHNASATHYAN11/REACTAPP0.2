import React from 'react'
import { Link } from 'react-router-dom'
Link

const Home = () => {
  return (
    <div className="container">
    <div className='homehead'>
        <br /><br />
        <h1>REACT</h1>
        <p>React.js is a JavaScript library used to build user interfaces (UI) — especially single-page applications (SPAs) where you don’t have to reload the entire page to update content.</p>

        <ul>
         <li>React is a JavaScript library for building user interfaces.</li><br />
        <li>React is used to build single-page applications.</li><br />
        <li>React allows us to create reusable UI components.</li><br />
        </ul>
        <div className='image'>
        <img className='image-fluid' src="https://ecodesoft.com/wp-content/uploads/2022/10/react.jpg" alt="" />
        </div>





    </div><br />
    <div className='linkstyle'><Link to={'/features'}> FEATURES</Link></div>
    
   
   
    </div>
    
    
  )
}

export default Home