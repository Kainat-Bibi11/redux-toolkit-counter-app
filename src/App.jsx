import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount } from './redux/features/counterSlice'

const App = () => {
  const dispatch = useDispatch()
  const count = useSelector((state)=> state.counter.value)
  const [num , setNum] = useState(5)

  return (
    <div className='counter'>
     <h1>{count}</h1>
     <input type='number' value={num} onChange={(e)=>{setNum(e.target.value)}}/>
     <button onClick={()=>{dispatch(increment())}}>Increment</button>
     <button onClick={()=>{dispatch(decrement())}}>Decrement</button>
     <button onClick={()=>{dispatch(incrementByAmount(Number(num)))}}>Increase by Amount</button>
    </div>
  )
}

export default App
