// Цифровые часы
function updateDigitalClock() {
  const now = new Date();
  const timeString = now.toLocaleTimeString('ru-RU');
  document.getElementById('digital-clock').textContent = timeString;
}
setInterval(updateDigitalClock, 1000);
updateDigitalClock();

// Аналоговые часы
function updateAnalogClock() {
  const now = new Date();
  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hours = now.getHours() % 12;

  const secondDeg = (seconds / 60) * 360;
  const minuteDeg = ((minutes + seconds / 60) / 60) * 360;
  const hourDeg = ((hours + minutes / 60) / 12) * 360;

  document.getElementById('secondHand').style.transform = `translateX(-50%) rotate(${secondDeg}deg)`;
  document.getElementById('minuteHand').style.transform = `translateX(-50%) rotate(${minuteDeg}deg)`;
  document.getElementById('hourHand').style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
}
setInterval(updateAnalogClock, 1000);
updateAnalogClock();