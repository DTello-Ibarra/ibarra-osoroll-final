// CMS 2 Lab 7 starter
const POST_TYPE = 'menu_item';
const TAXONOMY = 'menu_category';
const API = new URL('../wp-json/wp/v2/', window.location.href).href;

// Turn rendered HTML into plain text
function toText(html) {
    return new DOMParser().parseFromString(
        html, 'text/html'
    ).body.textContent || '';
}

async function getJSON(path) {
    const res = await fetch(API + path);

    if (!res.ok) {
        throw new Error('Request failed: ' + res.status + ' ' + path);
    }

    return res.json();
}

function renderItems(items) {
    const list = document.querySelector('#menu');
    list.replaceChildren();

    if (items.length === 0) {
        const empty = document.createElement('p');
        empty.textContent = 'Nothing here yet.';
        list.append(empty);
        return;
    }

    for (const item of items) {
        const card = document.createElement('article');
        card.className = 'card';

        const media = item._embedded &&
            item._embedded['wp:featuredmedia'];

        if (media && media[0] && media[0].source_url) {
            const img = document.createElement('img');
            img.src = media[0].source_url;
            img.alt = media[0].alt_text || '';
            card.append(img);
        }

        const title = document.createElement('h3');
        title.textContent = toText(item.title.rendered);
        card.append(title);

        if (item.meta && item.meta.price) {
            const price = document.createElement('p');
            price.className = 'price';
            price.textContent = item.meta.price;
            card.append(price);
        }

        if (item.meta && item.meta.calories != null) {
            const calories = document.createElement('p');
            calories.className = 'calories';
            calories.textContent = 'Calories: ' + item.meta.calories;
            card.append(calories);
        }

        const link = document.createElement('a');
        link.href = item.link;
        link.textContent = 'View details';
        card.append(link);

        list.append(card);
    }
}

let activeCategory = null;

async function loadItems(termId = activeCategory) {
    activeCategory = termId;

    const searchTerm = document.querySelector(
    '#search-input'
).value
    .toLowerCase()
    .replace(/\b(food|foods|dish|dishes|menu|show|me)\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();

    let path = POST_TYPE + '?per_page=24&_embed';

    if (termId) {
        path += '&' + TAXONOMY + '=' + encodeURIComponent(termId);
    }

    if (searchTerm) {
        path += '&search=' + encodeURIComponent(searchTerm);
    }

    renderItems(await getJSON(path));
}

async function buildFilters() {
    const terms = await getJSON(
        TAXONOMY + '?per_page=100&hide_empty=true'
    );

    const bar = document.querySelector('#filters');

    function setActiveButton(selectedButton) {
        const buttons = bar.querySelectorAll('button');

        buttons.forEach(button => {
            button.classList.remove('active');
            button.setAttribute('aria-pressed', 'false');
        });

        selectedButton.classList.add('active');
        selectedButton.setAttribute('aria-pressed', 'true');
    }

    const all = document.createElement('button');
    all.textContent = 'All';

    all.addEventListener('click', () => {
    setActiveButton(all);
    document.querySelector('#search-input').value = '';
    loadItems(null);
    });

    bar.append(all);

    for (const term of terms) {
        const btn = document.createElement('button');
        btn.textContent = toText(term.name);

        btn.addEventListener('click', () => {
            setActiveButton(btn);
            loadItems(term.id);
        });

        bar.append(btn);
    }

    setActiveButton(all);
}

async function start() {
    try {
        await buildFilters();
        await loadItems();
    } catch (err) {
        document.querySelector('#menu').textContent =
            'Could not load content. ' + err.message;
    }
}

document.querySelector('#search-form').addEventListener(
    'submit',
    (event) => {
        event.preventDefault();
        loadItems();
    }
);

start();