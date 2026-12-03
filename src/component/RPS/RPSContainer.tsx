import './RPS.css'
import { useState } from 'react'
import RPSBtn from './RPSBtn'
import RPSBox from './RPSBox'

const choice = {
  rock: {
    name: 'Rock',
    img: 'https://img.magnific.com/free-psd/grey-boulder-rock-isolated-transparent-background_632498-25568.jpg?semt=ais_hybrid&w=740&q=80',
  },
  scissors: {
    name: 'Scissors',
    img: 'https://i.namu.wiki/i/PGp3JnsDa9eaMKBC1OwnSU4M0vLE0d_40ehrl0aUYum98U6tg0Nnl8W6_c0bQk2Bp9mQCMTe7eQt32pszxoQGw.webp',
  },
  paper: {
    name: 'Paper',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlGyr7DtVzj_YgnP4rPCHsCiHfSODPkXeXFPQQag8dDA&s=10',
  },
}

const computerChoiceFc = () => {
  const choices = Object.keys(choice)
  const randomIndex = Math.floor(Math.random() * choices.length)
  return choices[randomIndex]
}

const judgement = (userChoice: string, computerChoice: string) => {
  if (userChoice === computerChoice) {
    return 1 // Draw
  } else if (
    (userChoice === 'scissors' && computerChoice === 'paper') ||
    (userChoice === 'rock' && computerChoice === 'scissors') ||
    (userChoice === 'paper' && computerChoice === 'rock')
  ) {
    return 2 // User wins
  } else {
    return 3 // Computer wins
  }
}

const RPSContainer = () => {
  const [userSelect, setUserSelect] = useState(null)
  const [computerSelect, setComputerSelect] = useState(null)
  const [result, setResult] = useState(0)

  const handleUserSelect = (userChoice: string) => {
    console.log('선택: ', userChoice)

    const computerChoice = computerChoiceFc()
    const newResult = judgement(userChoice, computerChoice)

    setUserSelect(choice[userChoice])
    setComputerSelect(choice[computerChoice])
    setResult(newResult)
  }

  return (
    <div>
      <h1>가위바위보</h1>
      <div className="result">
        <h2>
          {result === 0
            ? '게임을 시작해보세요.'
            : result === 1
              ? 'Draw'
              : result === 2
                ? 'You Win!'
                : 'You Lose!'}
        </h2>
      </div>
      <div className="selections">
        <RPSBox name="You" item={userSelect} result={result} />
        <RPSBox name="Computer" item={computerSelect} result={result} />
      </div>
      <div className="btns">
        <RPSBtn value="scissors" label="가위" onSelect={handleUserSelect} />
        <RPSBtn value="rock" label="바위" onSelect={handleUserSelect} />
        <RPSBtn value="paper" label="보" onSelect={handleUserSelect} />
      </div>
    </div>
  )
}

export default RPSContainer
