const hour = document.querySelector('.hour')
const min = document.querySelector('.min')
const sec = document.querySelector('.sec')
const h1 = document.querySelector('h1')

let deg = 6;

const updateClock = () => {
    let day = moment()

    let h = day.hours() * 30 ;
    let m = day.minutes() * deg ;
    let s = day.seconds() * deg ;

    hour.style.transform = `rotate(${h}deg)`
    min.style.transform = `rotate(${m}deg)`
    sec.style.transform = `rotate(${s}deg)`
    
    h1.innerHTML = moment().format('hh:mm:ss a')
}
updateClock()
setInterval(updateClock, 1000);

