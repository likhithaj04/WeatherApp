import React, { useState } from 'react'
import SearchBox from './SearchBox'
import InfoBox from './InfoBox'

export default function WeatherApp() {
   let [weatherinfo,setWeatherinfo]=useState({
        city:'Delhi',
        feelsLike:40.65,
        humidity:66,
        temp:33.65,
        tempMax:33.65,
        tempMin:33.65,
        weather:"broken Clouds"
   })

   let updateInfo=(newInfo)=>{
    setWeatherinfo(newInfo)
   }

  return (
    <div style={{textAlign:"center"}}>
      <h1>Weather App</h1>
      <SearchBox updateInfo={updateInfo}/>
      <InfoBox info={weatherinfo}/>
    </div>
  )
}
