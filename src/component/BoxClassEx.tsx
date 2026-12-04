import React, { Component } from 'react'

export default class BoxClassEx extends Component {
  componentWillUnmount(): void {
    console.log('componentWillUnmount')
  }

  render() {
    return <div>짝수입니다.</div>
  }
}
