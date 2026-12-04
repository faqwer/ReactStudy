import { useEffect } from 'react'

const WeatherBtn = ({ cities, fc, setCity, selCity }) => {
  useEffect(() => {
    console.log(cities)
  }, [])

  return (
    <div className="btn-box">
      <button
        className={selCity == '' ? 'act' : ''}
        onClick={() => {
          fc()
        }}
      >
        Current Location
      </button>
      {cities.map((city) => (
        <button
          className={city == selCity ? 'act' : ''}
          onClick={() => {
            setCity(city)
          }}
        >
          {city}
        </button>
      ))}
    </div>
  )
}

export default WeatherBtn
