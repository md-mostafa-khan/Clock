let hour = document.querySelector('.hr');
let minute = document.querySelector('.min');
let second = document.querySelector('.sec');

setInterval(() => {
  let date = new Date();
  let hh = date.getHours() * 30;
  let mm = date.getMinutes() * 6;
  let ss = date.getSeconds() * 6;

  hour.style.transform = `rotate(${hh + mm / 12}deg)`;
  minute.style.transform = `rotate(${mm}deg)`;
  second.style.transform = `rotate(${ss}deg)`;
  
}, 1000);


