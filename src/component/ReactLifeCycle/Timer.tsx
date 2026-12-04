import { useEffect } from 'react'

const Timer = () => {
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('타이머 실행중')
    }, 1000)

    return () => {
      console.log('타이머 종료')
      clearInterval(timer)
    }
  }, [])

  return <div>Timer</div>
}

export default Timer
