type RPSBoxProps = {
  name: string
  item: { name: string; img: string } | null
  result: number
}

const RPSBox = (props: RPSBoxProps) => {
  return (
    <div className={props.name.toLowerCase() + '-result-' + props.result}>
      {props.name}
      {props.item ? <img src={props.item.img} alt={props.item.name} /> : ''}
      {props.result != 0 ? (
        <div>
          {props.result === 1
            ? 'Draw'
            : props.name === 'You'
              ? props.result === 2
                ? 'Win'
                : 'Lose'
              : props.result === 2
                ? 'Lose'
                : 'Win'}
        </div>
      ) : (
        ''
      )}
    </div>
  )
}

export default RPSBox
