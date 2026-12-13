import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import { Header } from './assets/conponents/Header'
import { Home } from './assets/pages/Home'
import { Project } from './assets/pages/Project'
import { Footer } from './assets/conponents/Footer'
import { ProjectDetail } from './assets/pages/ProjectDetail'

function App() {
  return (
    <BrowserRouter basename="/portfolio/">
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project" element={<Project />} />
        <Route path="/project/:slug" element={<ProjectDetail />} /> 
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App
