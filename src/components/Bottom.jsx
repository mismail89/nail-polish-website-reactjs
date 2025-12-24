import React from 'react'
import './bottom.css'
import { FaArrowRight } from "react-icons/fa6";
import { IoIosCall } from "react-icons/io";
import {Link} from 'react-router-dom'

const Bottom = () => {
  return (
    <div className='bottom-sticky'>
        <div className='first-bottom' id='main-bootom'>
            <Link to={'/booking'}>RESERVE NOW <FaArrowRight/></Link>
        </div>
        <div className='second-bottom'>
            <a href="https://maps.app.goo.gl/6QVwZ3LqmWyYChLs5">DIRECTION <FaArrowRight/></a>
        </div>
        <div className='third-bottom'>
            <a href="tel:+16237726276">CALL US <IoIosCall/></a>
        </div>
    </div>
  )
}


export default Bottom