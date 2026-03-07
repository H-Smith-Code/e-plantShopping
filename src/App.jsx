import { useState } from 'react'
import Landing from './components/landing/landing-page.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='container'>
        <Landing />
      </div>
    </>
  )
}

export default App
