import { useState } from 'react'
import { Routes, Route, Link, Navigate } from 'react-router'
import CounterEx from './component/CounterEx/CounterEx'
import RPSContainer from './component/RPS/RPSContainer'
import ReactLifeCycle from './component/ReactLifeCycle/ReactLifeCycle'
import WeatherApp from './component/WeatherApp/WeatherApp'
import Homepage from './component/RouterPage/Homepage'
import ProductsPage from './component/RouterPage/ProductsPage'
import ProductsDetailPage from './component/RouterPage/ProductsDetailPage'
import LoginPage from './component/RouterPage/LoginPage'

import './App.css'
import UserPage from './component/RouterPage/UserPage'
import ZustandPage from './component/Zustand/ZustandPage'
import ZustandContactList from './component/Zustand/ZustandContactList'
import ReduxPage from './component/Redux/ReduxPage'
import { Provider } from 'react-redux'
import store from './stores/reduxCounterStore'

const App = () => {
  const [authenticate, setAuthenticate] = useState(false)
  const PrivateRoute = () => {
    return authenticate == true ? <UserPage /> : <Navigate to="/login" />
  }

  return (
    <Provider store={store}>
      <header>
        <nav>
          <Link to="/">Homepage</Link>
          <Link to="/reduxPage">ReduxPage</Link>
          <Link to="/zustand">Zustand</Link>
          <Link to="/zustandContactList">zustandContactList</Link>
          <Link to="/products">products</Link>
          <Link to="/counterEx">counter</Link>
          <Link to="/rps">RPS</Link>
          <Link to="/reactLifeCycle">ReactLifeCycle</Link>
          <Link to="/weather">Weather</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/reduxPage" element={<ReduxPage />} />
        <Route path="/zustand" element={<ZustandPage />} />
        <Route path="/zustandContactList" element={<ZustandContactList />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductsDetailPage />} />
        <Route path="/counterEx" element={<CounterEx />} />
        <Route path="/rps" element={<RPSContainer />} />
        <Route path="/reactLifeCycle" element={<ReactLifeCycle />} />
        <Route path="/weather" element={<WeatherApp />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/user" element={<PrivateRoute />} />
      </Routes>
    </Provider>
  )
}

export default App
