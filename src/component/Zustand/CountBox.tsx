import counterStore from '../../stores/counterStore'

const CountBox = () => {
  const { count }: { count: number } = counterStore()

  return <h3>countbox: {count}</h3>
}

export default CountBox
