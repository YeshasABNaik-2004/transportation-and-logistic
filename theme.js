document.addEventListener("DOMContentLoaded", function () {
    const themeToggle = document.getElementById("themeToggle");
    const body = document.body;
  
    // Load saved theme from local storage
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      body.classList.add("dark-mode");
    }
  
    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        body.classList.toggle("dark-mode");
  
        // Save the user's theme preference
        if (body.classList.contains("dark-mode")) {
          localStorage.setItem("theme", "dark");
        } else {
          localStorage.setItem("theme", "light");
        }
  
        // Debugging: Log dark mode status
        console.log("Dark mode toggled:", body.classList.contains("dark-mode"));
  
        // Debugging: Check if dashboard is updating
        const dashboard = document.querySelector(".dashboard");
        if (dashboard) {
          console.log("Dashboard found:", dashboard);
        } else {
          console.warn("Dashboard element not found!");
        }
      });
    } else {
      console.warn("Theme toggle button not found!");
    }
  });
  