import { useEffect, useState } from 'react'
import './assets/css/main.css'
import React from 'react'
import Menu from './components/Menu'
import './lib/logo2'
import './lib/logo'
import Loader from './components/ScreenLoader'
import Footer from './components/Footer'



function App() {
  return (
    <main className="layout">
        <Menu />
      <section className="page">
        <section className="card">
          <h1>Analog-WakaTime</h1>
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
