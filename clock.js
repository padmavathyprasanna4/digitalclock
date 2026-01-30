// Function to format time to HH:MM:SS format with AM/PM
function formatTime(date) {
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();
    let ampm = hours >= 12 ? 'PM' : 'AM';

    // Convert 24-hour format to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 becomes 12

    // Add leading zero for single digit minutes and seconds
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    return hours + ':' + minutes + ':' + seconds + ' ' + ampm;
}

// Function to format date as MM/DD/YYYY
function formatDate(date) {
    const day = date.getDate();
    const month = date.getMonth() + 1; // January is 0
    const year = date.getFullYear();
    
    return day + '/' + month + '/' + year;
}

// Function to update clock and date
function updateClock() {
    const now = new Date();
    document.getElementById('clock').textContent = formatTime(now);
    document.getElementById('date').textContent = formatDate(now);
}

// Update every second
setInterval(updateClock, 1000);

// Initial call to display time immediately
updateClock();
