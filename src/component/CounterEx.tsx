import { useState } from 'react'

let counter1 = 0

const CounterEx = () => {
  let counter2 = 0
  const [counter3, setCounter3] = useState(0)

  const increase = () => {
    counter1 += 1
    counter2 += 1
    setCounter3(counter3 + 1)
    console.log(counter1, counter2, counter3)
  }

  return (
    <div>
      <div>전역 변수 {counter1}</div>
      <div>지역 변수 {counter2}</div>
      <div>state {counter3}</div>
      <button onClick={increase}>Click me</button>
    </div>
  )
}

export default CounterEx
