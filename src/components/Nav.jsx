import React from 'react'
import { Link } from 'react-router-dom'

function Nav() {
  return (
    <div className="navbar">
        <Link to="/">Dashboard</Link>
        <Link to="/patients">Patients</Link>
        <Link to="/doctors">Doctors</Link>
    </div>
  )
}

export default Nav
