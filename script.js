document.addEventListener("DOMContentLoaded", function () {


    const themeButton = document.getElementById("themeButton");

    if (themeButton) {
        themeButton.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");

            if (document.body.classList.contains("dark-mode")) {
                themeButton.textContent = "Light Mode";
            } else {
                themeButton.textContent = "Dark Mode";
            }
        });
    }



    document.querySelectorAll('nav a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const section = document.querySelector(this.getAttribute("href"));

            if (section) {
                event.preventDefault();
                section.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });


    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (name === "" || email === "" || message === "") {
                alert("Please fill in all the fields.");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                alert("Please enter a valid email address.");
                return;
            }

            const subject = encodeURIComponent("Portfolio Contact");
            const body = encodeURIComponent(
                "Name: " + name +
                "\nEmail: " + email +
                "\nMessage: " + message
            );

            window.location.href =
                "mailto:your-email@example.com?subject=" +
                subject + "&body=" + body;
        });
    }


    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 300) {
                backToTop.style.display = "block";
            } else {
                backToTop.style.display = "none";
            }
        });

        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }



    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.15
    });

    sections.forEach(function (section) {
        observer.observe(section);
    });


    window.addEventListener("scroll", function () {
        let current = "";

        document.querySelectorAll("section").forEach(function (section) {
            if (window.scrollY >= section.offsetTop - 150) {
                current = section.getAttribute("id");
            }
        });

        document.querySelectorAll("nav a").forEach(function (link) {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }
        });
    });

});
