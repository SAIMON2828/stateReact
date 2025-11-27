
import { Suspense } from 'react'
import './App.css'
import Batsman from './Batsman'
import Users from './Users'
import Friends from './friends'

const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
  .then(res => res.json())

const fetchFriends = async() =>{
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  return res.json()
}

function App() {

  const friendPromise = fetchFriends();

  function handleClick() {
    alert('I am clicked')
  }
  const handleClick2 = () => {
    alert('U clicked me 2')
  }

  const handleClick3 = (num) => {
    const count = num + 103
    alert(count)

  }

  return (
    <>
      <Suspense fallback={<h3>Panda is coming for treat...</h3>}>
         <Friends friendPromise ={friendPromise}></Friends>
      </Suspense>
      <Suspense fallback={<h3>Loading...</h3>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense>


      <Batsman></Batsman>
      <h1>Hello React</h1>
      <button onClick={handleClick}>click me</button>
      <button onClick={handleClick2}>Click Me 2</button>
      <button onClick={() => handleClick3(5)}>why u clicked me?</button>

    </>
  )
}

export default App
