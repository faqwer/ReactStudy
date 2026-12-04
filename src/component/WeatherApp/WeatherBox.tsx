import { useEffect } from 'react'

const WeatherBox = ({ data }) => {
  // useEffect(() => {
  console.log(data)
  // }, [data])

  return (
    <>
      <div>{data?.name}</div>
      <div>{data?.weather[0].description}</div>
      <div>
        <div>
          현재온도: {Math.floor(data?.main.temp)}°C /{' '}
          {Math.floor(data?.main.temp) * 1.8 + 32}°F
        </div>
        <div>
          최고온도: {Math.floor(data?.main.temp_max)}°C /{' '}
          {Math.floor(data?.main.temp_max) * 1.8 + 32}°F
        </div>
        <div>
          최저온도: {Math.floor(data?.main.temp_min)}°C /{' '}
          {Math.floor(data?.main.temp_min) * 1.8 + 32}°F
        </div>
      </div>
    </>
  )
}

export default WeatherBox
