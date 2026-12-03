type RPSBtnProps = {
  value: string
  label: string
  onSelect: (userChoice: string) => void
}

const RPSBtn = (props: RPSBtnProps) => {
  return (
    <button className={props.label} onClick={() => props.onSelect(props.value)}>
      {props.label}
    </button>
  )
}

export default RPSBtn
