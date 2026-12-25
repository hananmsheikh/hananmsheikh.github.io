const button = document.querySelector("#theme-btn");

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  button.textContent = isDark ? "الوضع النهاري" : "الوضع الليلي";
}

// عند فتح الصفحة: اقرأ الاختيار المحفوظ وطبّقه
applyTheme(localStorage.getItem("theme") === "dark");

// عند الضغط: اعكس الوضع، ثم احفظه
button.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark");
  applyTheme(isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});