const request = require("request")

const forecast =(latitude , longitude , callback) =>{


const url = "https://api.weatherapi.com/v1/current.json?key=43faab1538ad4f4c85c195516262711&q=" + latitude + "," + longitude

request ({url , json : true} , (error , response) => {
    
    if(error){
      callback ( "UNABLE TO CONNECT WEATHER API SERVICE" , undefined)
    }
        else if (response.body.error){
            callback (response.body.error.message , undefined)
        }
        else {
           callback (undefined , {
            location: response.body.location.name ,
            temp: response.body.current.temp_c})
        }
 })

   }
   
   module.exports = forecast