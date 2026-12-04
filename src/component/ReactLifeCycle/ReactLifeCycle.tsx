import { useEffect, useState } from 'react'
import Timer from './Timer'

const ReactLifeCycle = () => {
  const [count, setCount] = useState(0)
  const [value, setValue] = useState(1)
  const [showTimer, setShowTimer] = useState(true)

  const handleClick = () => {
    setCount((prev) => prev + 1)
    setValue((prev) => prev + 1)
  }

  useEffect(() => {
    console.log('앱시작')
    // 앱 초기 작업 or API 호출

    return () => {
      console.log('API 호출 종료')
    }
  }, [])

  useEffect(() => {
    console.log('count 업데이트')
  }, [count])

  useEffect(() => {
    console.log('value 업데이트')
  }, [value])

  return (
    <div>
      <h1>ReactLifeCycle</h1>
      {/* {console.log('렌더!!')} */}
      <div>count: {count}</div>
      <div>value: {value}</div>
      <button onClick={() => handleClick()}>Click me</button>
      <button onClick={() => setShowTimer((prev) => !prev)}>
        Toggle Timer
      </button>
      {showTimer && <Timer />}
    </div>
  )
}

export default ReactLifeCycle
