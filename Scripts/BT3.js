function showTime() {
    const date = new Date();
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();
    let session = "AM";

    // dinh dang 12h
    if (hours === 0) {
        hours = 12;
    }
    if (hours > 12) {
        hours = hours - 12;
        session = "PM";
    }

    // them 0 vao neu gio chi co 1 chu so (01,02,03)
    hours = (hours < 10) ? "0" + hours : hours;
    minutes = (minutes < 10) ? "0" + minutes : minutes;
    seconds = (seconds < 10) ? "0" + seconds : seconds;

    // Tao chuoi thoi gian
    const time = `${hours}:${minutes}:${seconds} ${session}`;

    // Hien thi len
    document.getElementById("digital-clock").innerText = time;

    // Update moi giay
    setTimeout(showTime, 1000);
}

// Start
showTime();
