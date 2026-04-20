const dayEl=document.getElementById("day")
const hourEl=document.getElementById("hour")
const minuteEl=document.getElementById("minute")
const secondEl = document.getElementById("second")

const newYearTime = new Date("Jan 1, 2027 00:00:00").getTime() // milli sec

updateCountdown()

function updateCountdown() {
  const now = new Date().getTime(); // time in milli sec
  const gap = newYearTime - now;

  const second = 1000;
  const minute = 1000 * 60;
  const hour = 1000 * 60 * 60;
  const day = 1000 * 60 * 60 * 24;

  const d = Math.floor(gap / day);
  const h = Math.floor((gap / hour) % 24);
  const m = Math.floor((gap / minute) % 60);
  const s = Math.floor((gap / second) % 60);

  dayEl.innerText = d;
  hourEl.innerText = h;
  minuteEl.innerText = m;
  secondEl.innerText = s;

  setTimeout(updateCountdown,1000)
  
}