//step-1 : Just wire DOM and click handler

const cityInput =document.getElementById('city-input');
const searchBtn= document.getElementById('search-btn');
const statusEle =document.getElementById('status');
const weatherEle=document.getElementById('weather');


searchBtn.addEventListener('click', () =>{
    const city =cityInput.value.trim();
    console.log(city);

});