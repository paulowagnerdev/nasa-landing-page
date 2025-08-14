import { useEffect } from 'react'
import { getNasaData } from './services/nasaApi'
import Home from './pages/Home';
import '../src/styles/app.css'

function App() {
  return (
    <Home />
  )
}

export default App
