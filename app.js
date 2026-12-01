const path = require("path");
const express = require("express");
const forecast = require("./data1/forecast");
const geocode = require("./data1/geocode");

const app = express();
const port = process.env.PORT || 3000;

const publicDirectoryPath = path.join(__dirname, "public");
app.use(express.static(publicDirectoryPath));

app.get("/weather", (req, res) => {
  const address = req.query.address;

  if (!address) {
    return res.send({
      error: "Please provide a country name",
    });
  }

  geocode(address, (error, data) => {
    if (error) {
      return res.send({ error });
    }

    forecast(data.lat, data.lon, (forecastError, forecastData) => {
      if (forecastError) {
        return res.send({ error: forecastError });
      }

      res.send({
        country: forecastData.location || address,
        latitude: data.lat,
        longitude: data.lon,
        temperature: forecastData.temp,
      });
    });
  });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});