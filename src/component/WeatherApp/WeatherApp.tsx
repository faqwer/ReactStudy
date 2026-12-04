import { useEffect, useState } from 'react'
import WeatherBtn from './WeatherBtn'
import WeatherBox from './WeatherBox'
import { ClipLoader } from 'react-spinners'

import './WeatherApp.css'

const WeatherApp = () => {
  const [weatherData, setWeaterData] = useState(null)
  const cities = ['new york', 'seoul']
  const [city, setCity] = useState('')
  const [selCity, setSelCity] = useState('')
  const [loading, setLoading] = useState(false)

  const getCurrentLocation = () => {
    const success = (position) => {
      console.log(
        'Current Position: ',
        position.coords.latitude,
        position.coords.longitude,
      )
      getWeatherByCurrentLocation(
        position.coords.latitude,
        position.coords.longitude,
      )
    }

    const error = () => {
      console.log('Sorry, no position available.')
    }
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(success, error)
    } else {
      console.log('Geolocation is not supported by this browser.')
    }
  }

  const getWeatherByCurrentLocation = async (lat: number, lon: number) => {
    let url: string = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=fe93bcad0f12a487198e7218fff57f18&units=metric`
    setLoading(true)
    let response = await fetch(url)
    let data = await response.json()
    setWeaterData(data)
    setSelCity('')
    setLoading(false)
  }

  const getWeatherByCity = async () => {
    let url: string = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=fe93bcad0f12a487198e7218fff57f18&units=metric`
    setLoading(true)
    let response = await fetch(url)
    let data = await response.json()
    setWeaterData(data)
    setSelCity(city)
    setLoading(false)
  }

  useEffect(() => {
    console.log('WeatherApp Mount')
    if (city == '') {
      getCurrentLocation()
    } else {
      getWeatherByCity()
    }
  }, [city])

  return (
    <div className="container">
      <h1>WeatherApp</h1>
      <div className="weatherBox">
        {loading ? (
          <ClipLoader
            color="#fff200ff"
            loading={loading}
            size={150}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
        ) : (
          <WeatherBox data={weatherData} />
        )}
      </div>
      <WeatherBtn
        cities={cities}
        fc={getCurrentLocation}
        setCity={setCity}
        selCity={selCity}
      />
    </div>
  )
}

export default WeatherApp
