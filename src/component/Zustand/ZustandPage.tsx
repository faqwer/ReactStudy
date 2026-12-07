import counterStore from '../../stores/counterStore'
import CountBox from './CountBox'

const ZustandPage = () => {
  const { count, increase, increaseBy, decrease, decreaseBy } = counterStore()
  return (
    <div>
      <h1>ZustandPage</h1>
      <h2>count: {count}</h2>
      <CountBox />
      <button onClick={increase}>increase</button>
      <button
        onClick={() => {
          increaseBy(10)
        }}
      >
        increase 10
      </button>
      <button onClick={decrease}>decrease</button>
      <button
        onClick={() => {
          decreaseBy(10)
        }}
      >
        decrease 10
      </button>
    </div>
  )
}

export default ZustandPage
