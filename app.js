
const snow = document.getElementById("snow");
const music = document.getElementById("christmas-music");
const musicBtn = document.getElementById("music-btn");
const wishIcons = document.getElementById("wish-icons");
const iconPicker = document.getElementById("icon-picker");

// ===== 飄雪 =====
if (snow) {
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
}

// ===== 音樂控制 =====
if (music && musicBtn) {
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
}

// ===== 聖誕樹圖示選擇 =====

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

if (iconPicker && wishIcons) {
  iconPicker.addEventListener("click", (event) => {
    const button = event.target.closest(".icon-option");

    if (!button) return;

    if (placedIcons >= iconPositions.length) {
      alert("聖誕樹上的位置已經放滿囉！");
      return;
    }

    const position = iconPositions[placedIcons];

    const item = document.createElement("button");
    item.className = "wish-icon";
    item.textContent = button.dataset.icon;
    item.style.left = position.x + "%";
    item.style.top = position.y + "px";
    item.type = "button";
    item.title = "聖誕祝福";

   item.addEventListener("click", () => {
  document.getElementById("unlock-modal").classList.remove("hidden");
  document.getElementById("wish-code").value = "";
  document.getElementById("unlock-message").textContent = "";
  document.getElementById("wish-message").textContent = "";
});


    wishIcons.appendChild(item);

    button.classList.add("selected");
    button.disabled = true;

    placedIcons++;
  });
}

// ===== 密碼解鎖功能 =====

const unlockModal = document.getElementById("unlock-modal");
const unlockBtn = document.getElementById("unlock-btn");
const wishCode = document.getElementById("wish-code");
const unlockMessage = document.getElementById("unlock-message");
const wishMessage = document.getElementById("wish-message");
const closeModal = document.getElementById("close-modal");

// 暫時測試用的祝福
const testCode = "123456";
const testWish = "聖誕快樂！願你在新的一年裡，所有期待都能慢慢實現。🎄";

unlockBtn.addEventListener("click", () => {
  if (wishCode.value === testCode) {
    unlockMessage.textContent = "密碼正確！🎉";
    wishMessage.textContent = testWish;
  } else {
    unlockMessage.textContent = "密碼不正確，請再試一次。";
    wishMessage.textContent = "";
  }
});

// 關閉視窗
closeModal.addEventListener("click", () => {
  unlockModal.classList.add("hidden");
});


