"use strict";
// Sidebar Navigation
//=========================================================================================================================================================================================>
// DOM Elements Selection (Sidebar Buttons & Content Sections)
//===============================================================================================================================================================================>
const todayinspace = document.querySelector(".todayinspace")
const launches = document.querySelector(".launches")
const planets = document.querySelector(".planets")
const section1 = document.querySelector("#today-in-space")
const section2 = document.querySelector("#launches")
const section3 = document.querySelector("#planets")
// --- 1. Launches Button Click Event ---
launches.addEventListener("click", function () {

    section1.classList.add("hidden");
    section2.classList.remove("hidden");
    section3.classList.add("hidden");

    todayinspace.classList.remove("bg-blue-500/10", "text-blue-400");
    planets.classList.remove("bg-blue-500/10", "text-blue-400");
    launches.classList.add("bg-blue-500/10", "text-blue-400");
});
// --- 2. Planets Button Click Event ---
planets.addEventListener("click", function () {
    section1.classList.add("hidden");
    section2.classList.add("hidden");
    section3.classList.remove("hidden");
    todayinspace.classList.remove("bg-blue-500/10", "text-blue-400");
    launches.classList.remove("bg-blue-500/10", "text-blue-400");
    planets.classList.add("bg-blue-500/10", "text-blue-400");
});
todayinspace.addEventListener("click", function () {
    section1.classList.remove("hidden");
    section2.classList.add("hidden");
    section3.classList.add("hidden");
    launches.classList.remove("bg-blue-500/10", "text-blue-400");
    planets.classList.remove("bg-blue-500/10", "text-blue-400");
    todayinspace.classList.add("bg-blue-500/10", "text-blue-400");
});

//===============================================================================================================================================================================>
// "Today In Space" Section
//========================================
// This section is responsible for the API call
async function getTodaySpace() {
    try {
        const response = await fetch("https://api.nasa.gov/planetary/apod?api_key=YWASzgzMaTaZ5xQxxvevjiMxNCGBzpBeCuWeFbjT");
        const finalResponse = await response.json()
        console.log(finalResponse);
        displaySection(finalResponse)
    } catch (error) {
        console.log(error);

    }
}
// This section is responsible for displaying the API data
function displaySection(spaceData) {
    let formattedDate = new Date(spaceData.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    document.getElementById("apod-date").textContent = `Astronomy Picture of the Day - ${formattedDate}`;
    const dateTypeElement = document.querySelector(".datetypa1");
    dateTypeElement.textContent = formattedDate;
    document.getElementById("apod-date-detail").textContent = formattedDate;
    document.getElementById("apod-date-info").textContent = formattedDate;
    document.getElementById("apod-title").textContent = spaceData.title;
    document.getElementById("apod-image").src = spaceData.url;

    document.getElementById("apod-explanation").textContent = spaceData.explanation;
}
getTodaySpace();
//===============================================================================================================================================================================>
// "Launches" Section
//========================================
// "Launches" Section - API
async function getlaunches() {
    try {
        const response = await fetch("https://ll.thespacedevs.com/2.3.0/launches/upcoming");
        const finalResponse = await response.json()
        displaylaunches1(finalResponse)
        displaylaunches2(finalResponse.results)
        console.log(finalResponse);

    } catch (error) {
        console.log(error);
    }
}
//========================================
// This function is responsible for displaying the First Featured Launch Card (Index 0)
//========================================
function displaylaunches1(data) {
    const firstLaunch = data.results[0];
    let launchTime = new Date(firstLaunch.net).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'UTC' //
    }) + " UTC"; //##
    let formattedDate2 = new Date(firstLaunch.last_updated).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    }).replace(',', '');//#################

    let rocketName = firstLaunch.name.split(' | ')[0]; //############ 
    const title = document.querySelector(".lunnches");
    const lunnches3 = document.querySelector(".lunnches3");
    const lunnches4 = document.querySelector(".lunnches4");
    const lunnches5 = document.querySelector(".lunnches5");
    const lunnches6 = document.querySelector(".lunnches6");
    const leadingrelaxed = document.querySelector(".leading-relaxed2");
    title.textContent = firstLaunch.name;
    lunnches3.textContent = formattedDate2;
    lunnches4.textContent = launchTime,
        lunnches5.textContent = firstLaunch.pad.location.name,
        lunnches6.textContent = firstLaunch.pad.country.name;
    leadingrelaxed.textContent = firstLaunch.status.description
    document.getElementById("lunnches1").textContent = firstLaunch.launch_service_provider.name;
    document.getElementById("lunnches2").textContent = rocketName;
    document.getElementById("imgsection2").src = firstLaunch.image.image_url
}
//========================================
// This function is responsible for displaying the Remaining 9 Launch Cards (Index 1 to End)
//========================================
function displaylaunches2(array) {
    let cartoona = "";
    for (let i = 1; i < array.length; ++i) {
        console.log(array[i]);

        const launchDate = new Date(array[i].net);
        const formattedDate = launchDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        const launchTime = launchDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        cartoona += `
          <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
            <div class="relative h-48 bg-slate-900/50 flex items-center justify-center rounded-xl overflow-hidden shadow-lg border border-slate-700/30">
              <img src="${array[i].image.image_url}" class="w-full h-full object-cover" alt="Launch">
              <div class="absolute top-3 right-3">
                <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold shadow-md">
                   Go
                </span>
              </div>
            </div>
            <div class="p-5">
              <div class="mb-3">
                <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors text-white">
                   ${array[i].name}
                </h4>
                <p class="text-sm text-slate-400 flex items-center gap-2">
                  <i class="fas fa-building text-xs"></i>
                  ${array[i].launch_service_provider?.name || 'Unknown Provider'}
                </p>
              </div>
              <div class="space-y-2 mb-4">
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-calendar text-slate-500 w-4"></i>
                  <span class="text-slate-300">${formattedDate}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-clock text-slate-500 w-4"></i>
                  <span class="text-slate-300">${launchTime}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-rocket text-slate-500 w-4"></i>
                  <span class="text-slate-300">${array[i].name ? array[i].name.split(' | ')[0] : 'Rocket'}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                  <span class="text-slate-300 line-clamp-1">${array[i].pad?.location?.name || 'Unknown Location'}</span>
                </div>
              </div>
              <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                <button class="flex-1 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                  Details
                </button>
                <button class="px-3 py-2 bg-slate-700 text-slate-400 rounded-lg hover:bg-slate-600 transition-colors">
                  <i class="far fa-heart"></i>
                </button>
              </div>
            </div>
          </div>`;
    }


    document.getElementById("launches-grid").innerHTML = cartoona;
}
getlaunches();
//===============================================================================================================================================================================>
// "Planets" Section (Solar System Data Fetch & Display)
//===============================================================================================================================================================================>
// This section is responsible for the Planets API call
//========================================
async function getToplanets() {
    try {
        const response = await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets");
        const finalResponse = await response.json();
        displanets(finalResponse.bodies); 
        console.log(finalResponse);
    } catch (error) {
        console.log(error);
    }
}

let globalPlanets = [];
function displanets(planet) {
    globalPlanets=planet
    let cartoona = "";
    for (let i = 0; i < planet.length; i++) {
        let distanceAU = (planet[i].semimajorAxis / 149597871).toFixed(2);
        let moonsCount = planet[i].moons ? planet[i].moons.length : 0;
        cartoona += ` 
          <div onclick="changePlanetDetail(${i})" class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
               data-planet-id="${planet[i].id}" 
               style="--planet-color: #f97316" 
               onmouseover="this.style.borderColor='#f9731680'"
               onmouseout="this.style.borderColor='#334155'">
               
            <div class="relative mb-3 h-24 flex items-center justify-center">
              <img class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                   src="${planet[i].image}"/>
            </div>
            
            <h4 class="font-semibold text-center text-sm">${planet[i].englishName}</h4>
            <p class="text-xs text-slate-400 text-center">${distanceAU} AU</p>
          </div>`;
    }

    document.getElementById("planets-grid").innerHTML = cartoona;
}
function changePlanetDetail(index) {
    let planet = globalPlanets[index];
    let planetName = `${planet.englishName}`;
    let description = `${planet.description}`;
    let imageSrc = planet.image;   
    let distance = `${(planet.semimajorAxis / 1000000).toFixed(1)}M km`;
    let radius = `${planet.meanRadius.toLocaleString()} km`;
    let density = `${planet.density} g/cm³`;
    let gravity = `${planet.gravity} m/s²`;
    let orbitalPeriod = `${planet.sideralOrbit.toFixed(2)} days`;
    let rotation = `${Math.abs(planet.sideralRotation).toFixed(2)} hours`;
    let moonsCount = `${planet.moons ? planet.moons.length : 0}`;   
    let mass = planet.mass ? `${planet.mass.massValue} × 10<sup>${planet.mass.massExponent}</sup> kg` : "N/A";
    let discoverer = planet.discoveredBy || "Known since antiquity";
    let discoveryDate = planet.discoveryDate || "Ancient times";
    let bodyType = planet.type || planet.bodyType || "Planet";
    let volume = planet.vol ? `${planet.vol.volValue} × 10<sup>${planet.vol.volExponent}</sup> km³` : "N/A";
    let perihelion = `${(planet.perihelion / 1000000).toFixed(1)}M km`;
    let aphelion = `${(planet.aphelion / 1000000).toFixed(1)}M km`;
    let eccentricity = planet.eccentricity.toFixed(5); 
    let inclination = `${planet.inclination.toFixed(2)}°`;
    let axialTilt = `${planet.axialTilt ? planet.axialTilt.toFixed(2) : '0.00'}°`;

    let tempInCelsius = planet.avgTemp ? `${Math.round(planet.avgTemp - 273.15)}°C` : "N/A";

    let escapeVelocity = planet.escape ? `${(planet.escape / 1000).toFixed(2)} km/s` : "N/A";

    document.getElementById("planet-detail-name").textContent = planetName;
    document.getElementById("planet-detail-description").textContent = description;
    document.getElementById("planet-detail-image").src = imageSrc;
    document.getElementById("planet-distance").textContent = distance;
    document.getElementById("planet-radius").textContent = radius;
    document.getElementById("planet-density").textContent = density;
    document.getElementById("planet-orbital-period").textContent = orbitalPeriod;
    document.getElementById("planet-rotation").textContent = rotation;
    document.getElementById("planet-moons").textContent = moonsCount;
    document.getElementById("planet-gravity").textContent = gravity;
    document.getElementById("planet-mass").innerHTML = mass;

    // 3. تحديث الـ Sidebar اليمين (Discovery Info)
    document.getElementById("planet-discoverer").textContent = discoverer;
    document.getElementById("planet-discovery-date").textContent = discoveryDate;
    document.getElementById("planet-body-type").textContent = bodyType;
    document.getElementById("planet-volume").innerHTML = volume; 

    // 4. تحديث الـ Sidebar اليمين (Quick Facts) -> [تم تصحيح الـ IDs هنا]
    document.getElementById("planet-mass-fact").innerHTML = mass;            
    document.getElementById("planet-gravity-fact").textContent = gravity;      
    document.getElementById("planet-density-fact").textContent = density;      
    document.getElementById("planet-axial-tilt-fact").textContent = axialTilt; 

    // 5. تحديث الـ Sidebar اليمين (Orbital Characteristics)
    document.getElementById("planet-perihelion").textContent = perihelion;
    document.getElementById("planet-aphelion").textContent = aphelion;
    document.getElementById("planet-eccentricity").textContent = eccentricity;
    document.getElementById("planet-inclination").textContent = inclination;
    document.getElementById("planet-axial-tilt").textContent = axialTilt;
    document.getElementById("planet-temp").textContent = tempInCelsius;
    document.getElementById("planet-escape").textContent = escapeVelocity;
}
getToplanets()