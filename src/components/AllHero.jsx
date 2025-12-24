import React from 'react'
import {Link} from 'react-router-dom'
import './allhero.css'
const AllHero = ({title, current}) => {
  return (
    <div className='main-allhero-section'>
        <div className="content-all-sctions">
        <h3>{title}</h3>
        <h4>
        <Link to={'/'}>Home</Link>
        <span>/</span>
       <span>{current}</span> 
        </h4>
        </div>
    </div>
  )
}

export default AllHero