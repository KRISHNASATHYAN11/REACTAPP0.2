import React from 'react'
import { Link } from 'react-router-dom'
Link

const Features = () => {
  return (
    <div>
        <div className="container text-center">
            <h2>FEATURES</h2>

            <h4>Component-Based Architecture</h4>
            <ul>
                <li>In React, everything is built using components — small, reusable pieces of UI.</li>
                <li>Each component handles its own logic and UI, making apps modular and easy to maintain.</li>
            </ul>
            <h4>JSX (JavaScript XML)</h4>
            <ul>
                <li>JSX allows you to write HTML-like code inside JavaScript.</li>
                <li>Makes your UI code easy to read and write.</li>
            </ul>
            <h4>Virtual DOM</h4>
            <ul>
                <li>React uses a Virtual DOM, which is a lightweight copy of the real DOM.</li>
                <li>When something changes, React updates only the changed parts — not the whole page.</li>
            </ul>
            <h4>Unidirectional Data Flow</h4>
            <ul>
                <li>React data moves from parent to child components only (top → down).</li>
                <li>This helps keep data flow predictable and debugging easier.</li>
            </ul>
            <h4>Declarative UI</h4>
            <ul>
                <li>You tell React what you want to show, not how to do it.</li>
                <li>React takes care of updating and managing the UI automatically.</li>
            </ul>
            <h4>React Hooks (Modern Feature)</h4>
            <ul>
                <li>Hooks let you use state and lifecycle features in functional components.</li>
                <li>Examples: useState(), useEffect(), useContext()</li>
            </ul>
            <h4>React Router</h4>
            <ul>
                <li>A special library that allows you to navigate between pages without reloading the browser.</li>
                <li>Makes building Single Page Applications (SPA) easy.</li>
            </ul>
            <h4>React Native</h4>
            <ul>
                <li>React’s power isn’t limited to websites — it can also build mobile apps using React Native (for Android & iOS).</li>
                
            </ul>
            <h4>Rich Ecosystem and Community Support</h4>
            <ul>
                <li>Tons of free libraries</li>
                <li>Tutorials, tools, and UI kits</li>
                <li>Tutorials, tools, and UI kits</li>
            </ul>
            <h4>Fast Development and Easy Testing</h4>
            <ul>
                <li>React supports tools like React Developer Tools, Jest, and Testing Library for debugging and testing.</li>
                <li>React’s modular structure allows you to test each component independently.</li>
            </ul>
        </div>
        <div className='linkstyle'><Link to={'/advantage'}>ADVANTAGES</Link></div>







    </div>
  )
}

export default Features