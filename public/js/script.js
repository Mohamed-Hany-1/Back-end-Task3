const form = document.getElementById("weather-form");
const input = document.getElementById("country-input");
const btn = document.getElementById("submit-btn");
const results = document.getElementById("results");
const errorBox = document.getElementById("error-box");

const resCountry = document.getElementById("res-country");
const resLat = document.getElementById("res-lat");
const resLon = document.getElementById("res-lon");
const resTemp = document.getElementById("res-temp");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const country = input.value.trim();
  if (!country) return;

  errorBox.classList.remove("visible");
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span>';

  try {
    const response = await fetch(`/weather?address=${encodeURIComponent(country)}`);
    const data = await response.json();

    if (data.error) {
      errorBox.textContent = data.error;
      errorBox.classList.add("visible");
      results.classList.remove("visible");
    } else {
      resCountry.textContent = data.country;
      resLat.textContent = data.latitude;
      resLon.textContent = data.longitude;
      resTemp.textContent = `${data.temperature}°C`;
      results.classList.add("visible");
    }
  } catch (err) {
    errorBox.textContent = "Failed to connect to the server.";
    errorBox.classList.add("visible");
  } finally {
    btn.disabled = false;
    btn.textContent = "Get Weather";
  }
});
