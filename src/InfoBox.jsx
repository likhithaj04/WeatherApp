import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './infobox.css'; 

export default function InfoBox({info}) {
  let init_URL="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq4LAs92n69HAsmbIQTpJ4hbTluGBv9ukCrg&s";
  let Hot_URL="https://studywrap.com/wp-content/uploads/2019/09/summer-in-india-1024x512.jpg";
let cold_URL="https://etripto.in/uploads/0000/1/2024/11/23/10-best-snowfall-places-in-india.jpg";
let rain_URL="https://etripto.in/uploads/0000/1/2024/11/23/10-best-snowfall-places-in-india.jpg";
  return (
    <>
    <div className='container'>
        <h1>Weather Information</h1>
      <div className="cardbody">
       <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity>80?rain_URL : info.temp>15? Hot_URL:cold_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          <p>Temperature= {info.temp}&deg;C</p>
          <p>Humidity= {info.humidity}</p>
          <p>Minimun Temperature = {info.tempMin} &deg;C</p>
          <p>Miximum Temperature = {info.tempMax} &deg;C</p>

          <p>Weather can be described as {info.weather} and feels like {info.feelsLike}&deg;C</p>
        </Typography>
      </CardContent>
      
    </Card>
    </div>
    </div>
    </>
  )
}
