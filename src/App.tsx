import { useEffect, useState } from 'react'
import './assets/css/main.css'
import React from 'react'
import Menu from './components/Menu'
import Loader from './components/loader'
import logo from './lib/logo'



function App() {
  const [message, setMessage] = useState('Loading...')
  const [error, setError] = useState('')
  console.log(logo)

  useEffect(() => {
    const loadMessage = async () => {
      try {
        const response = await fetch('/api/hello')
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }

        const data = await response.json()
        setMessage(data.message ?? 'Message field is missing')
      } catch (err) {
        console.error(err)
        setError('Could not load message from API')
        setMessage('')
      }
    }

    loadMessage()
  }, [])

  return (
    <main className="layout">
        <Menu />
      <section className="page">
        <section className="card">
          <p className="label">Message from API</p>
          <h1 className="title">{error ? 'Request failed' : message}</h1>
          {error && <p className="error">{error}</p>}
          <Loader />
        </section>
      </section>
    </main>
  )
}

export default App