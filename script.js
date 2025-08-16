function updateTime() {
  const now = new Date();

  // Get hours, minutes, seconds
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // Convert to 12-hour format
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;

  // Pad with leading zeros
  const hourStr = String(hours).padStart(2, '0');
  const minuteStr = String(minutes).padStart(2, '0');
  const secondStr = String(seconds).padStart(2, '0');

  // Set values in HTML
  document.getElementById('hour').textContent = hourStr;
  document.getElementById('minutes').textContent = minuteStr;
  document.getElementById('seconds').textContent = secondStr;
  document.getElementById('ampm').textContent = ampm;
}

// Call every second
setInterval(updateTime, 1000);
updateTime(); // initial call


let schedule = {
  wakeUp: null,
  lunch: null,
  nap: null,
  night: null
};

// Track dropdown selections
document.querySelectorAll('.dropdown').forEach((dropdown, index) => {
  dropdown.addEventListener('change', function() {
    const time = this.value;
    switch(index) {
      case 0: schedule.wakeUp = time; break;
      case 1: schedule.lunch = time; break;
      case 2: schedule.nap = time; break;
      case 3: schedule.night = time; break;
    }
    updateAllTimesBox();
  });
});

function updateAllTimesBox() {
  document.querySelector('.all-times-heading').innerHTML = `
    Wake Up Time: ${schedule.wakeUp || 'Select Time'} <br>
    Lunch Time: ${schedule.lunch || 'Select Time'} <br>
    Nap Time: ${schedule.nap || 'Select Time'} <br>
    Sleep Time: ${schedule.night || 'Select Time'}
  `;
}

// Alarm checking function
function checkAlarm() {
  const now = new Date();
  let hours = now.getHours() % 12 || 12;
  hours = String(hours).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const ampm = now.getHours() >= 12 ? 'PM' : 'AM';

  const currentTime = `${hours}:${minutes} ${ampm}`;

  if (currentTime === schedule.wakeUp) alert("Good Morning! Wake Up!");
  else if (currentTime === schedule.lunch) alert("It's Lunch Time!");
  else if (currentTime === schedule.nap) alert("Time for a Nap!");
  else if (currentTime === schedule.night) alert("Good Night! Sleep Time!");
}

// Start alarm only when button is clicked
document.getElementById('setAlarmBtn').addEventListener('click', () => {
  updateAllTimesBox();
  alert("Alarm Set Successfully!");
  // Start checking every minute
  setInterval(checkAlarm, 60000);
});
