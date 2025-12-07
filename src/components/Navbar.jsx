// import React from 'react'

import { NavLink } from "react-router-dom"

const Navbar = () => {
  return (
    <header className="header">
        <NavLink to = "/" className="w-10 h-10 rounded-lg bg-wheat items-center justify-center flex font-bold shadow-md">
            <p className="bg-linear-to-r from-[#00c6ff] to-[#0072ff] bg-clip-text text-transparent">OM</p>
        </NavLink>
    </header>
  )
}

export default Navbar