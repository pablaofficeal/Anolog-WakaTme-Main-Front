import { useEffect, useState } from 'react'
import React from 'react'
import Menu from './components/Menu'
import './lib/logo2'
import './lib/logo'
import Loader from './components/ScreenLoader'
import Footer from './components/Footer'
import ImpAllText from './components/contents/ImpAllText'



function App() {
  return (
    <main className="layout">
        <Menu />
      <section className="page">
        <section className="card">
          <ImpAllText />
        </section>
        <section className="card">
          <h1>Version V4</h1>
        </section>
      </section>
      <Footer />
    </main>
  )
}

export default App
