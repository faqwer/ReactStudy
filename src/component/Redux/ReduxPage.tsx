import { useDispatch, useSelector } from 'react-redux'

const ReduxPage = () => {
  const count = useSelector((state: { count: number }) => state.count)
  const dispatch = useDispatch()

  const countIncrease = () => {
    dispatch({
      type: 'incremented',
      payload: { num: 4 },
    })
  }
  const countDecrease = () => {
    dispatch({
      type: 'decremented',
      payload: { num: 4 },
    })
  }

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={countIncrease}>증가</button>
      <button onClick={countDecrease}>감소</button>
    </div>
  )
}

export default ReduxPage
