// בחירת הכפתור והאייקון שלו מה-HTML
const themeToggleBtn = document.getElementById("themeToggle");
const themeIcon = themeToggleBtn.querySelector("i");

// 1. בדיקה ראשונית: האם למשתמש יש הגדרה שמורה בזיכרון הדפדפן?
const currentTheme = localStorage.getItem("theme");

if (currentTheme === "dark") {
    // אם המשתמש בחר בעבר במצב כהה, נפעיל אותו מיד בטעינת הדף
    document.documentElement.setAttribute("data-theme", "dark");
    updateIcon(true);
} else {
    updateIcon(false);
}

// 2. האזנה ללחיצה על הכפתור
themeToggleBtn.addEventListener("click", () => {
    // בדיקה מה המצב הנוכחי ברגע הלחיצה
    let theme = document.documentElement.getAttribute("data-theme");

    if (theme === "dark") {
        // אם כהה -> נעביר לבהיר
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("theme", "light"); // שמירה בזיכרון המקומי
        updateIcon(false);
    } else {
        // אם בהיר -> נעביר לכהה
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark"); // שמירה בזיכרון המקומי
        updateIcon(true);
    }
});

// 3. פונקציית עזר להחלפת האייקון (שמש/ירח) בהתאם למצב
function updateIcon(isDark) {
    if (isDark) {
        themeIcon.classList.remove("fa-moon");
        themeIcon.classList.add("fa-sun"); // אייקון שמש למצב כהה (לחיצה תחזיר לבהיר)
    } else {
        themeIcon.classList.remove("fa-sun");
        themeIcon.classList.add("fa-moon"); // אייקון ירח למצב בהיר
    }
}
