// ===== Supabase 連線 =====
const SUPABASE_URL = "https://xeeqrwapyezgopcusgal.supabase.co";
const SUPABASE_KEY = "sb_publishable_kikBNxOZhkw45rvRBqdMaA_w74CEZHv";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const snow = document.getElementById("snow");
const music = document.getElementById("christmas-music");
const musicBtn = document.getElementById("music-btn");
const wishIcons = document.getElementById("wish-icons");
const iconPicker = document.getElementById("icon-picker");

const adminIcon = document.getElementById("admin-icon");
const adminMessage = document.getElementById("admin-message");
const adminCode = document.getElementById("admin-code");
const createWishBtn = document.getElementById("create-wish-btn");

const unlockModal = document.getElementById("unlock-modal");
const unlockBtn = document.getElementById("unlock-btn");
const wishCode = document.getElementById("wish-code");
const unlockMessage = document.getElementById("unlock-message");
const wishMessage = document.getElementById("wish-message");
const closeModal = document.getElementById("close-modal");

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

// ===== 祝福資料 =====
let wishes = JSON.parse(localStorage.getItem("christmasWishes") || "[]");
let selectedWish = null;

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


// ===== 顯示祝福圖示與管理清單 =====
function renderWishes() {
  wishIcons.innerHTML = "";

  const adminWishes = document.getElementById("admin-wishes");
  if (adminWishes) {
    adminWishes.innerHTML = "";
  }

  wishes.forEach((wish, index) => {
    const position = iconPositions[index];

    const item = document.createElement("button");
    item.className = "wish-icon";
    item.textContent = wish.icon;
    item.style.left = position.x + "%";
    item.style.top = position.y + "px";
    item.type = "button";
    item.title = "聖誕祝福";

    item.addEventListener("click", () => {
      selectedWish = wish;
      unlockModal.classList.remove("hidden");
      wishCode.value = "";
      unlockMessage.textContent = "";
      wishMessage.textContent = "";
    });

    wishIcons.appendChild(item);

    // 管理區的祝福清單
    if (adminWishes) {
      const row = document.createElement("div");
      row.className = "admin-wish-item";

      const info = document.createElement("span");
      info.textContent = wish.icon + " 祝福 " + (index + 1);

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "撤回";
      deleteBtn.type = "button";

    deleteBtn.addEventListener("click", async () => {
  const { data: { session } } =
    await supabaseClient.auth.getSession();

  if (!session) {
    alert("請先登入管理者帳號！");
    return;
  }

  const { data: isAdmin, error } =
    await supabaseClient.rpc("is_wish_admin");

  if (error || !isAdmin) {
    alert("你沒有管理者權限！");
    return;
  }

  const confirmed = confirm("確定要撤回這筆祝福嗎？");

  if (!confirmed) return;

  wishes.splice(index, 1);

  localStorage.setItem(
    "christmasWishes",
    JSON.stringify(wishes)
  );

  renderWishes();
  alert("祝福已撤回！");
});

      row.appendChild(info);
      row.appendChild(deleteBtn);
      adminWishes.appendChild(row);
    }
  });
}




// ===== 建立祝福 =====
if (createWishBtn) {
  createWishBtn.addEventListener("click", async () => {
  const { data: { session } } = await supabaseClient.auth.getSession();

  if (!session) {
    alert("請先登入管理者帳號！");
    return;
  }

  const { data: isAdmin, error } =
    await supabaseClient.rpc("is_wish_admin");

  if (error || !isAdmin) {
    alert("你沒有管理者權限！");
    return;
  }
    const icon = adminIcon.value;
    const message = adminMessage.value.trim();
    const code = adminCode.value.trim();

    if (!message) {
      alert("請先寫下祝福內容！");
      return;
    }

    if (!/^\d{6}$/.test(code)) {
      alert("請輸入六位數字密碼！");
      return;
    }

    if (wishes.some(wish => wish.code === code)) {
      alert("這組密碼已經使用過了，請換一組！");
      return;
    }

    if (wishes.length >= iconPositions.length) {
      alert("聖誕樹上的位置已經放滿囉！");
      return;
    }

    const newWish = { icon, message, code };

    wishes.push(newWish);
    localStorage.setItem("christmasWishes", JSON.stringify(wishes));

    renderWishes();

    adminMessage.value = "";
    adminCode.value = "";

    alert("祝福建立成功！🎄");
  });
}

// ===== 密碼解鎖 =====
if (unlockBtn) {
  unlockBtn.addEventListener("click", () => {
    if (!selectedWish) return;

    if (wishCode.value === selectedWish.code) {
      unlockMessage.textContent = "密碼正確！🎉";
      wishMessage.textContent = selectedWish.message;
    } else {
      unlockMessage.textContent = "密碼不正確，請再試一次。";
      wishMessage.textContent = "";
    }
  });
}

// ===== 關閉視窗 =====
if (closeModal) {
  closeModal.addEventListener("click", () => {
    unlockModal.classList.add("hidden");
    selectedWish = null;
  });
}

// ===== 載入已建立的祝福 =====
renderWishes();
// ===== 管理者登入 =====
const loginBtn = document.getElementById("login-btn");

loginBtn.addEventListener("click", async () => {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;
  const message = document.getElementById("login-message");

  message.textContent = "登入中⋯⋯";

  const { error } = await supabaseClient.auth.signInWithPassword({
    email: email,
    password: password
  });

  if (error) {
    message.textContent = "登入失敗：" + error.message;
    return;
  }

  const { data: isAdmin, error: adminError } =
    await supabaseClient.rpc("is_wish_admin");

  if (adminError || !isAdmin) {
    await supabaseClient.auth.signOut();
    message.textContent = "這個帳號沒有管理者權限。";
    return;
  }

  message.textContent = "管理者登入成功！✨";
});

