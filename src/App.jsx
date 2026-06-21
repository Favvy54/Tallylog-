import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-blue-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white">TallyLog</h1>
        <p className="text-yellow-400 text-xl mt-4">
          Know Your Numbers. Grow Your Business.
        </p>
      </div>
    </div>
  )
}

export default App



