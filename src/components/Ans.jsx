import React, { useState } from 'react'
import './ans.css'
import assets from '../assets/assets'
import { useLocation } from 'react-router-dom'

const Ans = ({ minId = 0, maxId = Infinity }) => {
  const [activeId, setActiveId] = useState(null)
  const location = useLocation()

  // Filter items based on props
  const filteredItems = assets.items.filter(
    item => item.id >= minId && item.id <= maxId
  )

  return (
    <div className='main-answer-question-section bg-cl'>
      <h1>Frequently Asked Questions</h1>
      <div className='ans-section'>
        {filteredItems.map(item => (
          <div
            className={`active-ans ${activeId === item.id ? 'is-active' : ''}`}
            key={item.id}
            onClick={() =>
              activeId === item.id ? setActiveId(null) : setActiveId(item.id)
            }
          >
            <div className='ans-heading' id='ans-wer'>
              <h4>{item.title}</h4>
              <h5>{activeId === item.id ? '_' : '+'}</h5>
            </div>
            {activeId === item.id && <p className='para'>{item.description}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Ans
