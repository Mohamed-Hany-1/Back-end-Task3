    const request = require("request")

    const geocode =(address , callback) =>{

    const geocodeUrl = "https://api.weatherapi.com/v1/current.json?key=43faab1538ad4f4c85c195516262711&q="+ encodeURIComponent(address) 


request ({url : geocodeUrl , json : true} , (error , response) => {
    
    if(error){
      callback("unable to connect geocode service" , undefined)
    }
        else if (response.body.error){
           callback(response.body.error.message , undefined)
        }
        else {

            callback(undefined , {
            lat : response.body.location.lat ,
            lon : response.body.location.lon
            })
            
        }
 })
 
}

module.exports = geocode
