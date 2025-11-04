


async function search(city){
  var apiUrl = await fetch (`https://api.weatherapi.com/v1/forecast.json?key=b01bc7d6af4245aea26224012250111&q=${city}&days=3`) 
  var data =  await apiUrl.json()


 displayCurrent(data.location , data.current)
 displayAnother(data.forecast.forecastday)

}


function displayCurrent(location, current){
    var todayCard = document.querySelector("#today")

    var date = new Date()
  var dayName = date.toLocaleDateString("en-US", {
    weekday: "long"
  })
  var day = date.getDate();
  var monthName = date.toLocaleDateString("en-US" , {
    month: "long"
  })

    todayCard.querySelector(".day").textContent = dayName
    todayCard.querySelector(".date").textContent = `${day} ${monthName}`
    todayCard.querySelector(".location").textContent = location.name;
    todayCard.querySelector(".degree").innerHTML = `${current.temp_c} <sup>°</sup>C` 
    todayCard.querySelector(".degree-img img").src = `https:${current.condition.icon}`
    todayCard.querySelector(".custom").textContent = current.condition.text
    todayCard.querySelector(".card-text").innerHTML = `

        <span>
            <img src="img/icon-umberella.png" alt="umberella icon">
            ${current.humidity}%
        </span>
        <span>
            <img src="img/icon-wind.png" alt="wind icon">
            ${current.wind_kph} km/h
        </span>
        <span>
            <img src="img/icon-compass.png" alt="compass icon">
            ${current.wind_dir}
        </span>


`
}


function displayAnother(days){

    var anotherCards = document.querySelectorAll(".col-md-4 .forecast-card")
    
    // sec day
    var tomorrow = days[1]
    var tomorrowCard = anotherCards[0]
    tomorrowCard.querySelector(".day").textContent= new Date(tomorrow.date).toLocaleDateString("en-US",{weekday: "long"}) 
    tomorrowCard.querySelector(".degree-img img").src = `https:${tomorrow.day.condition.icon}`
    tomorrowCard.querySelector(".degree").innerHTML = `${tomorrow.day.maxtemp_c}<sup> o </sup>C`
    tomorrowCard.querySelector("small").innerHTML = `${tomorrow.day.mintemp_c}<sup>o</sup>`
    tomorrowCard.querySelector(".custom").textContent = tomorrow.day.condition.text

    // third day
    var afterTomorrow = days[2]
    var afterTomorrowCard= anotherCards[1]
    afterTomorrowCard.querySelector(".day").textContent= new Date(afterTomorrow.date).toLocaleDateString("en-US",{weekday: "long"}) 
    afterTomorrowCard.querySelector(".degree-img img").src = `https:${afterTomorrow.day.condition.icon}`
    afterTomorrowCard.querySelector(".degree").innerHTML = `${afterTomorrow.day.maxtemp_c}<sup> o </sup>C`
    afterTomorrowCard.querySelector("small").innerHTML = `${afterTomorrow.day.mintemp_c}<sup>o</sup>`
    afterTomorrowCard.querySelector(".custom").textContent = afterTomorrow.day.condition.text

}

document.querySelector(".search-input").addEventListener("keyup" , a => {
    search(a.target.value)
   
})

window.addEventListener("load" , () => {
    if (navigator.geolocation){
        navigator.geolocation.getCurrentPosition(success)
  
    }
   
})


function success(position){
              var latitude = position.coords.latitude;
    var longitude = position.coords.longitude;
    search(`${latitude}, ${longitude}`)
}

