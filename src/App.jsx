
import './App.css'
import Batsman from './Batsman'

function App() {

  function handleClick(){
    alert('I am clicked')
  }
   const handleClick2 = () =>{
    alert('U clicked me 2')
   }

   const handleClick3 = (num) =>{
    const count = num + 103
    alert(count)

   }

  return (
    <>
      
      <Batsman></Batsman>
      <h1>Hello React</h1>
      <button onClick={handleClick}>click me</button>
      <button onClick={handleClick2 }>Click Me 2</button>
      <button onClick={() => handleClick3(5)}>why u clicked me?</button>
      
    </>
  )
}

export default App
