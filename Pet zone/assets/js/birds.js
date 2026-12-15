/* =====================================
   PET ZONE - BIRDS PAGE
===================================== */

const birdsContainer =
    document.getElementById("birdsContainer");


let selectedCategory = "all";


/* عرض الطيور */

function displayBirds(list) {

    if (!birdsContainer) return;

    birdsContainer.innerHTML = "";


    if (list.length === 0) {

        birdsContainer.innerHTML =
            '<p class="empty-message">لا توجد نتائج.</p>';

        return;

    }


    list.forEach(bird => {

        const card = document.createElement("article");

        card.className = "bird-card";


        card.innerHTML = `

            <img
                src="${bird.image}"
                alt="${bird.nameAr}"
                onerror="this.src='https://placehold.co/600x400?text=Bird'"
            >

            <div class="bird-info">

                <h3>${bird.nameAr}</h3>

                <p>البلد الأصلي: ${bird.countryAr}</p>

                <p class="bird-price">
                    ${bird.price} ${bird.currency}
                </p>

                <div class="bird-actions">

                    <a
                        href="bird-details.html?id=${bird.id}"
                        class="button button-primary">

                        التفاصيل

                    </a>

                    <button
                        class="favorite-btn"
                        onclick="toggleBirdFavorite(${bird.id})">

                        ♡

                    </button>

                </div>

            </div>

        `;


        birdsContainer.appendChild(card);

    });

}


/* تشغيل المفضلة */

function toggleBirdFavorite(id) {

    saveFavorite(id);

    alert("تم تحديث قائمة المفضلة");

}


/* البحث */

const searchInput =
    document.getElementById("birdSearch");


function filterBirds() {

    const searchText =
        searchInput.value.toLowerCase();


    const filtered = birds.filter(bird => {

        const matchesSearch =
            bird.nameAr.toLowerCase().includes(searchText) ||
            bird.nameEn.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            bird.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });


    displayBirds(filtered);

}


if (searchInput) {

    searchInput.addEventListener(
        "input",
        filterBirds
    );

}


/* التصنيفات */

document.querySelectorAll(".category-btn")
    .forEach(button => {

        button.addEventListener("click", function() {

            document.querySelectorAll(".category-btn")
                .forEach(btn => btn.classList.remove("active"));

            this.classList.add("active");

            selectedCategory =
                this.dataset.category;

            filterBirds();

        });

    });


/* العرض الأول */

displayBirds(birds);