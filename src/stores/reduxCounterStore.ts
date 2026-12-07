import { createStore } from 'redux'

let initialState = {
  count: 0,
}

function counterReducer(state = initialState, action) {
  console.log(action)

  switch (action.type) {
    case 'incremented':
      return { ...state, count: state.count + action.payload.num }
    case 'decremented':
      return { ...state, count: state.count - action.payload.num }
    default:
      return { ...state }
  }
}

let store = createStore(counterReducer)

export default store
