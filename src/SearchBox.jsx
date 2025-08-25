import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './searchbox.css';

export default function SearchBox({updateInfo}) {
    const API_URL="https://api.openweathermap.org/data/2.5/weather"
    // q={city name}&appid={API key}"
    const API_KEY=YOUR_API_KEY


    let [city,setCity]=useState("")
    let [error,setError]=useState(false);

    let handleChange=(event)=>{
        setCity(event.target.value)
    }

   
    let getWeather=async()=>{
      try{
         let response=await fetch(`${API_URL}?q=${city} &appid=${API_KEY}&units=metric`)
        let jsonResponse=await response.json();
        console.log(jsonResponse);
        let result={
          city:city,
            temp:jsonResponse.main.temp,
            tempMin:jsonResponse.main.temp_min,
            tempMax:jsonResponse.main.temp_max,
            humidity:jsonResponse.main.humidity,
            feelsLike:jsonResponse.main.feels_like,
            weather:jsonResponse.weather[0].description

        }
        console.log(result);
        return result     // parent app changes
        
      }catch(err){
        throw(err);
      }
       
    };
     let handleSubmit= async(event)=>{
      try{
        event.preventDefault();
        console.log(city);
        setCity("")
        let newInfo= await getWeather();//parent app changes
        updateInfo(newInfo);  // passing info to parent function
      }catch(errr){
        setError(true)
      }
    };


  return (
    <>
    <div className='searchbox'>
      <h3>SearchBox</h3>
      <form onSubmit={handleSubmit} >
      <TextField id="outlined-basic" label="city name" variant="outlined"  value={city} onChange={handleChange} required/> 
      <br></br> <br></br>
    <Button variant="contained" type="submit" >Search</Button>
        {error && <p style={{color:"red"}}>No such place sxists in our API!!</p>}
      </form>
    </div>
    </> 
  )
}

