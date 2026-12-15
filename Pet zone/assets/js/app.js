/* =====================================
   PET ZONE - MAIN JAVASCRIPT
===================================== */


/* تسجيل الدخول التجريبي */

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email =
            document.getElementById("loginEmail").value;

        const password =
            document.getElementById("loginPassword").value;

        const message =
            document.getElementById("authMessage");


        if (email && password.length >= 6) {

            localStorage.setItem("petZoneUser", email);

            message.textContent =
                "تم تسجيل الدخول التجريبي بنجاح";

            message.style.color = "#a7c8b1";

            setTimeout(() => {

                window.location.href = "birds.html";

            }, 1000);

        } else {

            message.textContent =
                "يرجى التأكد من البيانات المدخلة";

            message.style.color = "#ff9999";

        }

    });

}


/* المفضلة */

function getFavorites() {

    return JSON.parse(
        localStorage.getItem("petZoneFavorites") || "[]"
    );

}


function saveFavorite(id) {

    let favorites = getFavorites();

    if (favorites.includes(id)) {

        favorites = favorites.filter(item => item !== id);

    } else {

        favorites.push(id);

    }

    localStorage.setItem(
        "petZoneFavorites",
        JSON.stringify(favorites)
    );

}


/* زر اللغة */

const languageToggle =
    document.getElementById("languageToggle");


if (languageToggle) {

    languageToggle.addEventListener("click", function() {

        const currentLanguage =
            localStorage.getItem("petZoneLanguage") || "ar";

        const newLanguage =
            currentLanguage === "ar" ? "en" : "ar";

        localStorage.setItem(
            "petZoneLanguage",
            newLanguage
        );

        location.reload();

    });

}


/* زر المظهر */

const themeToggle =
    document.getElementById("themeToggle");


if (themeToggle) {

    themeToggle.addEventListener("click", function() {

        document.body.classList.toggle("light-mode");

    });

}