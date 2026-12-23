        
//バーガーボタンと、ナビメニューの連動設定 
const burger = document.querySelector('.burger');
const nav = document.querySelector('nav');
const menu = document.querySelector('nav a');

if (burger && nav) {
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        nav.classList.toggle('drawer');
    });

    if (menu) {
        menu.addEventListener('click', () => {
            burger.classList.remove('active');
            nav.classList.remove('drawer');
        });
    }
}

const productPage = window.location.pathname.match(/\/(web|script|banner)_product\/\1(\d+)\.html$/);

if (productPage) {
    const category = productPage[1];
    const pageNumber = Number(productPage[2]);
    const pageCounts = { web: 13, script: 3, banner: 12 };
    const pageCount = pageCounts[category];

    if (pageNumber >= 1 && pageNumber <= pageCount) {
        const previousPage = pageNumber === 1 ? pageCount : pageNumber - 1;
        const nextPage = pageNumber === pageCount ? 1 : pageNumber + 1;
        const navigation = document.createElement('nav');
        navigation.className = 'product-navigation';
        navigation.setAttribute('aria-label', '作品ページの移動');

        const previousLink = document.createElement('a');
        previousLink.className = 'product-navigation__link';
        previousLink.href = `${category}${String(previousPage).padStart(2, '0')}.html`;
        previousLink.textContent = '← 前の作品';

        const pageCountLabel = document.createElement('span');
        pageCountLabel.className = 'product-navigation__count';
        pageCountLabel.textContent = `${String(pageNumber).padStart(2, '0')} / ${pageCount}`;

        const nextLink = document.createElement('a');
        nextLink.className = 'product-navigation__link';
        nextLink.href = `${category}${String(nextPage).padStart(2, '0')}.html`;
        nextLink.textContent = '次の作品 →';

        navigation.append(previousLink, pageCountLabel, nextLink);
        document.querySelector('.content').append(navigation);
    }
}

