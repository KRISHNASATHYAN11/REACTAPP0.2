import React from 'react'
import { Link } from 'react-router-dom'
const Components = () => {
  return (
    <div>
        <div className="container text-center">
            <h1>COMPONENTS</h1>
            <p>Components are the building blocks of a react application.</p>
            <h3>Types of Components in React</h3>
            <p>There are two types of components:</p>
            <ul><li>FUNCTIONAL COMPONENTS</li><br />
            <li>CLASS COMPONENTS</li>
            </ul>
            <h3>FUNCTIONAL COMPONENTS</h3>
            <p>Uses simple javascript functions that return JSX(UI)</p>
            <ul>
                <li>Easy to write and understand</li>
                <li>Use hooks(like useState,useEffect)</li>
                <li>Preferred in modern React</li>
            </ul>
            <h3>CLASS COMPONENTS</h3>
        <p>These are ES6 javascript classess that extend from React.Component.</p>
        <ul>
            <li>Used before hooks existed</li>
            <li>supports lifecycle methods. <br />(componentDidMount,componentWillUnmount)</li>
            </ul>
        </div>
         <div className='linkstyle'>
            <Link to={'/purchase'}>PURCHASE</Link>
            </div>

        





    </div>
  )
}

export default Components