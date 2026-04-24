import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'

function App() {
  // const result = useState(0);
  // console.log(result[0], result[1]);
  const [count, setCount] = useState(0)

  const changeCount = () => setCount((count) => count + 1);
  return (
    <>
      <section id="center">

        <div>
          <h1>Get started</h1>        
        </div>
        <button
          type="button"
          className="counter"
          onClick={changeCount}
        >
          Count is {count}
        </button>
      </section>
    </>
  )
}

export default App
