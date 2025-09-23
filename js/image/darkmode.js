// App.DarkMode - handles dark/light mode toggle
window.App = window.App || {};
App.DarkMode = (() => {
    function init() {
        const darkToggle = document.getElementById("darkModeToggle");
        if (!darkToggle) return;

        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
            document.body.classList.add("dark-mode");
            darkToggle.textContent = "☀️";
        }

        darkToggle.onclick = () => {
            document.body.classList.toggle("dark-mode");
            if (document.body.classList.contains("dark-mode")) {
                localStorage.setItem("theme", "dark");
                darkToggle.textContent = "☀️";
            } else {
                localStorage.setItem("theme", "light");
                darkToggle.textContent = "🌙";
            }
        };
    }

    return { init };
})();
