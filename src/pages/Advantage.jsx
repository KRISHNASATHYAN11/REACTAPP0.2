import React from 'react'
import { Link } from 'react-router-dom'

const Advantage = () => {
  return (
    <div>
        <div className="container"><br /><br />
            <h1 className='homehead'>ADVANTAGES OF REACT</h1>
            <ul className='text-center'>
                <li>Component-Based Architecture –
                    <p>Makes code reusable, organized, and easier to maintain.</p> </li>
                <li>Virtual DOM – <p>Improves performance by updating only the changed parts of the UI.</p></li>
                <li>Declarative UI – <p>Makes code easier to read and manage by describing what the UI should look like.</p> </li>
                <li>One-Way Data Flow – <p>Ensures data moves in one direction, making debugging simpler.</p> </li>
                <li>Reusable Components – <p>Saves time and maintains consistency across the app.</p> </li>
                <li>React Hooks – <p> Simplifies state and side-effect management in functional components.</p></li>
                <li>React Router Support – <p>Enables smooth navigation in single-page applications.</p> </li>
                <li>Fast Rendering –<p>Efficient UI updates without reloading the page.</p> </li>
                <li>Large Community Support –<p>Plenty of libraries, tutorials, and tools available.</p> </li>
                <li>Cross-Platform Development – <p>Supports both web (React.js) and mobile (React Native).</p> </li>
                <li>Easy Testing and Debugging –<p>Components can be tested individually.</p> </li>
                <li>SEO Friendly –<p>Helps in faster page loading and better search engine optimization.</p> </li>
                
            </ul>






        </div>
         <div className='linkstyle'><Link to={'/components'}>COMPONENTS</Link></div>
    </div>
  )
}

export default Advantage