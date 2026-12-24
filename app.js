
const snow = document.getElementById("snow");

// 製作飄雪
for (let i = 0; i < 50; i++) {
  const flake = document.createElement("div");
  flake.className = "snowflake";
  flake.textContent = "❄";

  flake.style.left = Math.random() * 100 + "%";
  flake.style.fontSize = (Math.random() * 12 + 8) + "px";
  flake.style.animationDuration = (Math.random() * 8 + 5) + "s";
  flake.style.animationDelay = Math.random() * 8 + "s";

  snow.appendChild(flake);
}

// 音樂控制
const music = document.getElementById("christmas-music");
const musicBtn = document.getElementById("music-btn");

musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicBtn.textContent = "♫ 暫停音樂";
    } catch (error) {
      musicBtn.textContent = "無法播放音樂";
    }
  } else {
    music.pause();
    musicBtn.textContent = "♫ 播放音樂";
  }
});

// 祝福圖示區域
const wishIcons = document.getElementById("wish-icons");

const sampleWishes = [
  { icon: "🎸", x: 35, y: 190 },
  { icon: "☃️", x: 65, y: 250 },
  { icon: "🎁", x: 50, y: 330 },
  { icon: "⭐", x: 30, y: 400 },
  { icon: "🔔", x: 70, y: 440 }
];

sampleWishes.forEach((wish) => {
  const item = document.createElement("button");

  item.className = "wish-icon";
  item.textContent = wish.icon;
  item.style.left = wish.x + "%";
  item.style.top = wish.y + "px";
  item.title = "聖誕祝福";

  item.addEventListener("click", () => {
    alert("這是祝福圖示！完整解鎖功能稍後會接上。");
  });

  wishIcons.appendChild(item);
});

