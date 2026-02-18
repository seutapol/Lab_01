import { useState } from 'react'

function Toggle() {
  const [isHighlighted, setIsHighlighted] = useState(false)

  function toggleHighlight() {
    setIsHighlighted(!isHighlighted)
  }

  return (
    <div>
      <h2>Highlight Toggle</h2>

      <button onClick={toggleHighlight}>
        Toggle Highlight
      </button>

      <p className={isHighlighted ? "highlight" : ""}>
        React vs jQuery example
      </p>
    </div>
  )
}

export default Toggle
