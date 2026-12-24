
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


// ===== 祝福圖示選擇功能 =====

const wishIcons = document.getElementById("wish-icons");
const iconPicker = document.getElementById("icon-picker");

// 聖誕樹上可以放置圖示的位置
const iconPositions = [
  { x: 35, y: 165 },
  { x: 65, y: 205 },
  { x: 48, y: 250 },
  { x: 25, y: 300 },
  { x: 75, y: 325 },
  { x: 40, y: 365 },
  { x: 60, y: 405 },
  { x: 30, y: 445 },
  { x: 70, y: 465 }
];

let placedIcons = 0;

// 點擊底下的圖示
iconPicker.addEventListener("click", (event) => {
  const button = event.target.closest(".icon-option");

  if (!button) return;

  // 位置已經放滿
  if (placedIcons >= iconPositions.length) {
    alert("聖誕樹上的位置已經放滿囉！");
    return;
  }

  const position = iconPositions[placedIcons];

  // 建立新的樹上圖示
  const item = document.createElement("button");
  item.className = "wish-icon";
  item.textContent = button.dataset.icon;
  item.style.left = position.x + "%";
  item.style.top = position.y + "px";
  item.type = "button";
  item.title = "聖誕祝福";

  item.addEventListener("click", () => {
    alert("專屬祝福解鎖功能即將加入！");
  });

  wishIcons.appendChild(item);

  // 標示目前選取的圖示
  button.classList.add("selected");

  placedIcons++;
});

