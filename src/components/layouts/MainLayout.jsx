/* eslint-disable no-unused-vars */
// src/components/layouts/MainLayout.jsx
import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../common/Header'
import Footer from '../common/Footer'

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-primary-cream">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout // <-- تأكد من وجود هذا السطر