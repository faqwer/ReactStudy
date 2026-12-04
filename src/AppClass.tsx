import React, { Component } from 'react'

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
  }

  render() {
    return (
      <div>
        <h1>ReactLifeCycle</h1>
        <div>count: {this.state.count}</div>
        <div>value: {this.state.value}</div>
        <button onClick={this.increaseCount}>Click me</button>
      </div>
    )
  }
}
