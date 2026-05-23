import React from 'react'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import ProductViewer from './components/ProductViewer'
import clsx from 'clsx'

const App = () => {
  return (
    <main>
        <NavBar/>
        <Hero />
        <ProductViewer/>
    </main>
  )
}

export default App