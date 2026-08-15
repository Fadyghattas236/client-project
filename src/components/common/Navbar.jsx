/* eslint-disable no-unused-vars */
import React from 'react'
import { Link } from 'react-router-dom'
import { NavLinks } from '../../constants/navigation'

const Navbar = ({ className = '' }) => {
  return (
    <nav className={`flex items-center gap-1 ${className}`}>
      {NavLinks.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-primary-dark hover:text-primary-green hover:bg-primary-green/10 transition-all duration-300 font-medium relative group"
        >
          <link.icon size={18} />
          <span>{link.name}</span>
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-primary-gold transition-all duration-300 group-hover:w-full" />
        </Link>
      ))}
    </nav>
  )
}

export default Navbar