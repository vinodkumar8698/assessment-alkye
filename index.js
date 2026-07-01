const container = document.getElementById("carousel");

let articles = []

function createCard(item) {

    return `
        <div class="card" onclick="renderA(${item.id})">

            <img
                src="${item.image_url}"
                alt="${item.title}"
                loading="lazy"
            >

            <div class="overlay">

                <div class="badge">
                    ${item.prompt}
                </div>

                <p class="description">
                    ${item.short_description}
                </p>

            </div>

        </div>
    `;
}

async function loadCards() {

    try {

        const response = await fetch("https://alkyetest-738240239910.us-central1.run.app/myapp/list/");

        const data = await response.json();

        articles = data
        container.innerHTML = data
            .map(createCard)
            .join("");

    } catch (error) {

        console.error(error);

        container.innerHTML = "<p>Failed to load data.</p>";

    }

}

loadCards();

const Acontainer = document.getElementById("details");
function renderA(index) {
    const article = articles[index];
    console.log("article", article)
    Acontainer.classList.remove("hidden-d")
    container.classList.add("hidden-d");

    Acontainer.innerHTML = `

        <img
        class="hero-image"
        src="${article.image_url}"
        alt="${article.title}"
        >

        <div class="content">

            <div class="badge">
            ${article.prompt}
            </div>

            <h1 class="title">
            ${article.title}
            </h1>

            <p class="description">
            ${article.content.replace(/\r\n/g, "<br><br>")}
            </p>

        </div>

    `;

}

// loadArticle();


