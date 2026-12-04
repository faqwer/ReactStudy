import React, { Component } from 'react'
import BoxClassEx from './component/BoxClassEx'

interface Props {}

type AppClassState = {
  count: number
  value: number
}

export default class AppClass extends Component<Props, AppClassState> {
  constructor(props) {
    super(props)
    this.state = {
      count: 0,
      value: 1,
    }
  }

  increaseCount = () => {
    this.setState((prevState: any) => ({
      count: prevState.count + 1,
      value: prevState.value + 1,
    }))
    console.log('increaseCount', this.state)
  }

  componentDidMount(): void {
    //app 초기 작업 or API 호출
    console.log('componentDidMount')
  }

  componentDidUpdate(
    prevProps: Readonly<Props>,
    prevState: Readonly<AppClassState>,
    snapshot?: any,
  ): void {
    console.log('componentDidUpdate', this.state)
  }

  render() {
    return (
      <div>
        <h1>ReactLifeCycle</h1>
        <div>count: {this.state.count}</div>
        <div>value: {this.state.value}</div>
        <button onClick={this.increaseCount}>Click me</button>
        {this.state.count % 2 === 0 && <BoxClassEx />}
      </div>
    )
  }
}
