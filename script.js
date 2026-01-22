const days = [
      "Yakshanba",
      "Dushanba",
      "Seshanba",
      "Chorshanba",
      "Payshanba",
      "Juma",
      "Shanba"
    ];
const months = [
      "Yanvar",
      "Fevral",
      "Mart",
      "Aprel",
      "May",
      "Iyun",
      "Iyul",
      "Avgust",
      "Sentyabr",
      "Oktyabr",
      "Noyabr",
      "Dekabr"
    ];
  function updateClock() {
      const now = new Date();

      let h = now.getHours();
      let m = now.getMinutes();
      let s = now.getSeconds();

      h = h < 10 ? "0" + h : h;
      m = m < 10 ? "0" + m : m;
      s = s < 10 ? "0" + s : s;
document.getElementById("time").innerHTML = `${h}:${m}:${s}`;

      const dayName = days[now.getDay()];
      const day = now.getDate();
      const month = months[now.getMonth()];

      document.getElementById("date").innerHTML =
        `${dayName}, ${day} ${month}`;
    }

    setInterval(updateClock, 1000);
    updateClock();