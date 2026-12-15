/* =====================================
   PET ZONE - BIRD DETAILS
===================================== */


/* قراءة رقم الطائر من الرابط */

const parameters = new URLSearchParams(
    window.location.search
);

const birdId = Number(parameters.get("id"));


/* البحث عن الطائر */

const selectedBird = birds.find(
    bird => bird.id === birdId
);


const detailsContainer =
    document.getElementById("birdDetails");


/* عرض التفاصيل */

if (selectedBird && detailsContainer) {

    detailsContainer.innerHTML = `

        <div>

            <img
                src="${selectedBird.image}"
                alt="${selectedBird.nameAr}"
            >

        </div>


        <div class="details-info">

            <p class="eyebrow">PET ZONE COLLECTION</p>

            <h1>${selectedBird.nameAr}</h1>

            <p>
                الاسم الإنجليزي:
                ${selectedBird.nameEn}
            </p>

            <p>
                البلد الأصلي:
                ${selectedBird.countryAr}
            </p>

            <p>
                الوصف:
                ${selectedBird.descriptionAr}
            </p>

            <h2 class="bird-price">
                ${selectedBird.price}
                ${selectedBird.currency}
            </h2>

            <button
                class="button button-primary"
                onclick="addToFavorites()">

                أضف إلى المفضلة ♡

            </button>

            <br><br>

            <a href="birds.html" class="button button-outline">

                العودة إلى المعرض

            </a>

        </div>

    `;

} else if (detailsContainer) {

    detailsContainer.innerHTML =
        '<p class="empty-message">الطائر غير موجود.</p>';

}


/* إضافة إلى المفضلة */

function addToFavorites() {

    if (!selectedBird) return;

    saveFavorite(selectedBird.id);

    alert("تمت إضافة الطائر إلى المفضلة");

}