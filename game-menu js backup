const IDIOM_QUEST_STORAGE_KEY = 'idiomquest_save_v1';

const idiomQuestCategories = [
    {
        id: 'animals',
        title: 'Animals',
        levelsLabel: 'Levels 0 - 25',
        startLevel: 1,
        unlocked: true,
        expanded: true,
        iconType: 'paw',
        imageSrc: './assets/animals.webp'
    },
    {
        id: 'food-and-drink',
        title: 'Food & Drink',
        levelsLabel: 'Levels 26 - 50',
        startLevel: 26,
        unlocked: false,
        expanded: false,
        iconType: 'food',
        imageSrc: './assets/food-drinks.webp'
    },
    {
        id: 'body-and-health',
        title: 'Body & Health',
        levelsLabel: 'Levels 51 - 75',
        startLevel: 51,
        unlocked: false,
        expanded: false,
        iconType: 'heart'
    },
    {
        id: 'weather-and-nature',
        title: 'Weather & Nature',
        levelsLabel: 'Levels 76 - 100',
        startLevel: 76,
        unlocked: false,
        expanded: false,
        iconType: 'tree'
    },
    {
        id: 'money-and-business',
        title: 'Money & Business',
        levelsLabel: 'Levels 101 - 125',
        startLevel: 101,
        unlocked: false,
        expanded: false,
        iconType: 'coins'
    },
    {
        id: 'time-and-speed',
        title: 'Time & Speed',
        levelsLabel: 'Levels 126 - 150',
        startLevel: 126,
        unlocked: false,
        expanded: false,
        iconType: 'clock'
    },
    {
        id: 'sports-and-games',
        title: 'Sports & Games',
        levelsLabel: 'Levels 151 - 175',
        startLevel: 151,
        unlocked: false,
        expanded: false,
        iconType: 'trophy'
    },
    {
        id: 'travel-nautical-and-movement',
        title: 'Travel, Nautical & Movement',
        levelsLabel: 'Levels 176 - 200',
        startLevel: 176,
        unlocked: false,
        expanded: false,
        iconType: 'compass'
    },
    {
        id: 'emotions-mood-and-personality',
        title: 'Emotions, Mood & Personality',
        levelsLabel: 'Levels 201 - 225',
        startLevel: 201,
        unlocked: false,
        expanded: false,
        iconType: 'smile'
    },
    {
        id: 'communication-secrets-and-honesty',
        title: 'Communication, Secrets & Honesty',
        levelsLabel: 'Levels 226 - 250',
        startLevel: 226,
        unlocked: false,
        expanded: false,
        iconType: 'chat'
    },
    {
        id: 'colors',
        title: 'Colors',
        levelsLabel: 'Levels 251 - 275',
        startLevel: 251,
        unlocked: false,
        expanded: false,
        iconType: 'palette'
    },
    {
        id: 'effort-difficulty-and-problem-solving',
        title: 'Effort, Difficulty & Problem-Solving',
        levelsLabel: 'Levels 276 - 300',
        startLevel: 276,
        unlocked: false,
        expanded: false,
        iconType: 'puzzle'
    },
    {
        id: 'knowledge-intelligence-and-sanity',
        title: 'Knowledge, Intelligence & Sanity',
        levelsLabel: 'Levels 301 - 325',
        startLevel: 301,
        unlocked: false,
        expanded: false,
        iconType: 'brain'
    },
    {
        id: 'clothing-and-household-objects',
        title: 'Clothing & Household objects',
        levelsLabel: 'Levels 326 - 350',
        startLevel: 326,
        unlocked: false,
        expanded: false,
        iconType: 'home'
    },
    {
        id: 'luck-risk-and-danger',
        title: 'Luck, Risk & Danger',
        levelsLabel: 'Levels 351 - 375',
        startLevel: 351,
        unlocked: false,
        expanded: false,
        iconType: 'shield'
    }
];

const idiomQuestStoreSections = [
    {
        section: 'Coins',
        items: [
            {
                id: 'small-pack',
                type: 'coin',
                title: 'Small Pack',
                subtitle: '500 coins',
                coins: 500,
                price: 'R19.99',
                iconType: 'coin',
                imageSrc: './assets/small.webp'
            },
            {
                id: 'bronze-pack',
                type: 'coin',
                title: 'Bronze Pack',
                subtitle: '1,500 coins',
                coins: 1500,
                price: 'R49.99',
                iconType: 'coin',
                imageSrc: './assets/bronze.webp'
            },
            {
                id: 'silver-pack',
                type: 'coin',
                title: 'Silver Pack',
                subtitle: '4,000 coins',
                coins: 4000,
                price: 'R99.99',
                iconType: 'coin',
                imageSrc: './assets/silver.webp'
            },
            {
                id: 'gold-pack',
                type: 'coin',
                title: 'Gold Pack',
                subtitle: '9,000 coins',
                coins: 9000,
                price: 'R199.99',
                iconType: 'coin',
                imageSrc: './assets/gold.webp'
            },
            {
                id: 'platinum-pack',
                type: 'coin',
                title: 'Platinum Pack',
                subtitle: '23,000 coins',
                coins: 23000,
                price: 'R499.99',
                iconType: 'coin',
                imageSrc: './assets/platinum.webp'
            },
            {
                id: 'diamond-pack',
                type: 'coin',
                title: 'Diamond Pack',
                subtitle: '45,000 coins',
                coins: 45000,
                price: 'R899.99',
                iconType: 'diamond',
                imageSrc: './assets/diamond.webp'
            }
        ]
    },
    {
        section: 'Passes',
        items: [
            {
                id: 'weekly-pass',
                type: 'pass',
                title: 'Weekly Pass',
                price: 'R49.99',
                iconType: 'pass-week',
                perks: [
                    'No ads',
                    '200 coins daily',
                    '2 hints daily',
                    '1 reveal daily'
                ],
                totals: [
                    '1,400 Coins',
                    '14 Hints',
                    '7 Reveals'
                ]
            },
            {
                id: 'monthly-pass',
                type: 'pass',
                title: 'Monthly Pass',
                price: 'R149.99',
                iconType: 'pass-month',
                perks: [
                    'No ads',
                    '300 coins daily',
                    '2 hints daily',
                    '2 reveals daily'
                ],
                totals: [
                    '9,000 Coins',
                    '60 Hints',
                    '60 Reveals'
                ]
            },
            {
                id: 'yearly-pass',
                type: 'pass',
                title: 'Yearly Pass',
                price: 'R699.99',
                iconType: 'pass-year',
                perks: [
                    'No ads',
                    '500 coins daily',
                    '3 hints daily',
                    '3 reveals daily'
                ],
                totals: [
                    '182,500 Coins',
                    '1,095 Hints',
                    '1,095 Reveals'
                ]
            },
            {
                id: 'forever-pass',
                type: 'pass',
                title: 'Forever Pass',
                price: 'R1,499.99',
                iconType: 'pass-forever',
                perks: [
                    'No ads forever',
                    '500 coins daily forever',
                    '3 hints daily forever',
                    '3 reveals daily forever'
                ],
                totals: [
                    'Unlimited Coins',
                    'Unlimited Hints',
                    'Unlimited Reveals'
                ]
            }
        ]
    },
    {
        section: 'Ads',
        items: [
            {
                id: 'remove-ads-permanently',
                type: 'ads',
                title: 'Remove Ads Permanently',
                subtitle: 'No forced ads forever',
                price: 'R129.99',
                iconType: 'no-ads',
                imageSrc: './assets/no-ads.webp'
            }
        ]
    }
];

const idiomQuestDefaultState = {
    coins: 1200,
    musicEnabled: true,
    soundEnabled: true,
    language: 'English'
};

function loadIdiomQuestState() {
    try {
        const raw = localStorage.getItem(IDIOM_QUEST_STORAGE_KEY);
        if (!raw) return { ...idiomQuestDefaultState };

        const parsed = JSON.parse(raw);
        return {
            coins: typeof parsed.coins === 'number' ? parsed.coins : idiomQuestDefaultState.coins,
            musicEnabled: typeof parsed.musicEnabled === 'boolean' ? parsed.musicEnabled : idiomQuestDefaultState.musicEnabled,
            soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : idiomQuestDefaultState.soundEnabled,
            language: typeof parsed.language === 'string' && parsed.language.trim()
                ? parsed.language
                : idiomQuestDefaultState.language
        };
    } catch (error) {
        console.error('idiomQuest: Could not load saved game state.', error);
        return { ...idiomQuestDefaultState };
    }
}

const idiomQuestState = loadIdiomQuestState();

function saveIdiomQuestState() {
    try {
        localStorage.setItem(IDIOM_QUEST_STORAGE_KEY, JSON.stringify({
            coins: idiomQuestState.coins,
            musicEnabled: idiomQuestState.musicEnabled,
            soundEnabled: idiomQuestState.soundEnabled,
            language: idiomQuestState.language
        }));
    } catch (error) {
        console.error('idiomQuest: Could not save game state.', error);
    }
}

/* PORTRAIT ORIENTATION */
function lockIdiomQuestPortrait() {
    if (screen.orientation && typeof screen.orientation.lock === 'function') {
        screen.orientation.lock('portrait').catch(() => {
            // Orientation locking may not be supported by every browser.
        });
    }
}

/* COIN COUNTER */
function updateIdiomQuestCoins() {
    const coinEls = document.querySelectorAll('.idiomquest-coin-value');
    coinEls.forEach((coinEl) => {
        coinEl.textContent = String(idiomQuestState.coins);
    });
}

/* SETTINGS UI SYNC */
function syncIdiomQuestAudioUi() {
    const musicBtn = document.getElementById('idiomQuestMusicBtn');
    const soundBtn = document.getElementById('idiomQuestSoundBtn');
    const langValueEl = document.getElementById('idiomQuestLanguageValue');

    if (musicBtn) {
        musicBtn.classList.toggle('is-on', idiomQuestState.musicEnabled);
        musicBtn.setAttribute('aria-pressed', String(idiomQuestState.musicEnabled));
    }

    if (soundBtn) {
        soundBtn.classList.toggle('is-on', idiomQuestState.soundEnabled);
        soundBtn.setAttribute('aria-pressed', String(idiomQuestState.soundEnabled));
    }

    if (langValueEl) {
        langValueEl.textContent = idiomQuestState.language;
    }
}

/* PROGRESS SCREEN SVG & IMAGE HELPERS */
function getCategoryIconSvg(iconType) {
    switch (iconType) {
        case 'paw':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6.5" cy="8.5" r="2.1"/><circle cx="10.5" cy="6" r="2.2"/><circle cx="14.5" cy="6.5" r="2.1"/><circle cx="17.8" cy="9.5" r="2"/><path d="M12 11.2c-3.1 0-5.6 2.1-5.6 4.7 0 1.8 1.5 2.8 3.2 2.5.8-.2 1.6-.5 2.4-.5s1.6.3 2.4.5c1.7.3 3.2-.7 3.2-2.5 0-2.6-2.5-4.7-5.6-4.7Z"/></svg>';
        case 'food':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v7h2V3h1.5v7H12V3h1.5v8.5c0 1.4-.9 2.5-2.2 2.8V21H8.7v-6.7c-1.3-.3-2.2-1.4-2.2-2.8V3H7Zm9.5 0c1.9 0 3.5 1.8 3.5 4.5v6.5h-2V21h-2.5V3h1Z"/></svg>';
        case 'heart':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5 4.6 13.2a4.8 4.8 0 0 1 6.8-6.8l.6.6.6-.6a4.8 4.8 0 0 1 6.8 6.8L12 20.5Z"/></svg>';
        case 'tree':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8a5.2 5.2 0 0 0-5.1 4.2A4.4 4.4 0 0 0 7.5 15.6H11v5.6h2v-5.6h3.5a4.4 4.4 0 0 0 .6-8.6A5.2 5.2 0 0 0 12 2.8Z"/></svg>';
        case 'coins':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="9" cy="7.5" rx="5" ry="2.5"/><path d="M4 7.5v3c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-3c0 1.4-2.2 2.5-5 2.5s-5-1.1-5-2.5Zm0 4.5v3c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-3c0 1.4-2.2 2.5-5 2.5s-5-1.1-5-2.5Zm10.5 1.5c2.5 0 5.5-.9 5.5-2.3v2.8c0 1.4-2.2 2.5-5 2.5h-.5v-3Zm0 4.2c2.5 0 5.5-.9 5.5-2.3v2.8c0 1.4-2.2 2.5-5 2.5h-.5v-3Z"/></svg>';
        case 'clock':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9Zm1 9.4 3.5 2.1-1 1.7L11 13.5V7h2v5.4Z"/></svg>';
        case 'trophy':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v4c0 2.8-1.9 5.1-4.6 5.8L14 17h3v2H7v-2h3l.6-3.2C7.9 13.1 6 10.8 6 8V4Zm-2 1h2v4c-1.4-.2-2.4-1.4-2.4-2.9V6A1 1 0 0 1 4 5Zm14 0h2a1 1 0 0 1 1 1v.1C21 7.6 20 8.8 18.6 9V5Z"/></svg>';
        case 'compass':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9Zm3.6 5.4-1.8 4.9-4.9 1.8 1.8-4.9 4.9-1.8Z"/></svg>';
        case 'smile':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9Zm-3.2 7a1.3 1.3 0 1 1 0 2.6A1.3 1.3 0 0 1 8.8 10Zm6.4 0a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6ZM12 17.5a4.6 4.6 0 0 1-4-2.3h8a4.6 4.6 0 0 1-4 2.3Z"/></svg>';
        case 'chat':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-4 4v-4H6a2 2 0 0 1-2-2V5Z"/></svg>';
        case 'palette':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0 0 18h1.5a2 2 0 0 0 0-4H12a1.5 1.5 0 0 1 0-3h4.5a4.5 4.5 0 0 0 0-9H12Zm-3.5 7.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3.5-2a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm4 1a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"/></svg>';
        case 'puzzle':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 3a2.5 2.5 0 0 1 2.5 2.5V7h3.5A1.5 1.5 0 0 1 18 8.5V12h1.5a2.5 2.5 0 0 1 0 5H18v2.5a1.5 1.5 0 0 1-1.5 1.5H13v-1.5a2.5 2.5 0 0 0-5 0V21H5.5A1.5 1.5 0 0 1 4 19.5V16h1.5a2.5 2.5 0 0 0 0-5H4V8.5A1.5 1.5 0 0 1 5.5 7H9V5.5A2.5 2.5 0 0 1 10.5 3Z"/></svg>';
        case 'brain':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4a3.5 3.5 0 0 0-3.5 3.5c0 .4.1.8.2 1.1A3.5 3.5 0 0 0 4 12c0 1.2.6 2.3 1.5 2.9-.1.4-.2.8-.2 1.2A3.5 3.5 0 0 0 8.8 19.6c.4.3.9.4 1.4.4H11V4H9Zm4 0v16h.8c.5 0 1-.1 1.4-.4a3.5 3.5 0 0 0 3.5-3.5c0-.4-.1-.8-.2-1.2.9-.6 1.5-1.7 1.5-2.9 0-1.3-.7-2.5-1.7-3.4.1-.3.2-.7.2-1.1A3.5 3.5 0 0 0 15 4h-2Z"/></svg>';
        case 'home':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2 3.5 11H6v9h5v-5h2v5h5v-9h2.5L12 3.2Z"/></svg>';
        case 'shield':
        default:
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8 4.8 6v5.7c0 4.8 3.1 9.1 7.2 10.5 4.1-1.4 7.2-5.7 7.2-10.5V6L12 2.8Z"/></svg>';
    }
}

function renderCategoryIconContent(category) {
    const fallbackSvg = getCategoryIconSvg(category.iconType);
    if (!category.imageSrc) {
        return fallbackSvg;
    }

    return `<img src="${category.imageSrc}" alt="${category.title}" loading="lazy">`;
}

function attachCategoryImageFallbacks(container, category) {
    if (!category.imageSrc) return;
    const imgEl = container.querySelector('.idiomquest-category-icon-wrap img');
    if (!imgEl) return;

    imgEl.addEventListener('error', () => {
        const wrapEl = imgEl.parentElement;
        if (wrapEl) {
            wrapEl.innerHTML = getCategoryIconSvg(category.iconType);
        }
    }, { once: true });
}

function getLockIconSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 10h-1V7a4 4 0 0 0-8 0v3H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-6.8-3a1.8 1.8 0 0 1 3.6 0v3h-3.6V7Zm2.7 9.4v1.8h-1.8v-1.8a1.4 1.4 0 1 1 1.8 0Z"/></svg>';
}

function getArrowChevronSvg(expanded) {
    const points = expanded ? '6 14 12 9 18 14' : '6 10 12 15 18 10';
    return `<svg viewBox="0 0 24 24" fill="none" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="${points}"/></svg>`;
}

function getLevelImageSrc(levelNum) {
    if (levelNum >= 1 && levelNum <= 50) {
        return `./assets/level-${levelNum}.webp`;
    }
    return null;
}

function renderIdiomQuestProgressList() {
    const listEl = document.getElementById('idiomQuestProgressList');
    if (!listEl) return;

    listEl.innerHTML = '';

    idiomQuestCategories.forEach((category) => {
        const card = document.createElement('div');
        card.className = 'idiomquest-category-card' + (category.expanded ? ' is-expanded' : '');
        card.dataset.categoryId = category.id;

        const headerBtn = document.createElement('button');
        headerBtn.type = 'button';
        headerBtn.className = 'idiomquest-category-header';
        headerBtn.setAttribute('aria-expanded', String(category.expanded));

        const isArrow = Boolean(category.unlocked);
        const statusBadgeHtml = isArrow
            ? getArrowChevronSvg(category.expanded)
            : getLockIconSvg();

        headerBtn.innerHTML = `
            <span class="idiomquest-category-icon-wrap">${renderCategoryIconContent(category)}</span>
            <span class="idiomquest-category-divider" aria-hidden="true"></span>
            <span class="idiomquest-category-meta">
                <div class="idiomquest-category-title">${category.title}</div>
                <div class="idiomquest-category-levels">${category.levelsLabel}</div>
            </span>
            <span class="idiomquest-category-status${isArrow ? ' is-arrow-badge' : ''}" aria-hidden="true">${statusBadgeHtml}</span>
        `;

        attachCategoryImageFallbacks(headerBtn, category);

        headerBtn.addEventListener('click', () => {
            category.expanded = !category.expanded;
            renderIdiomQuestProgressList();
        });

        const slotsGrid = document.createElement('div');
        slotsGrid.className = 'idiomquest-category-slots';

        for (let i = 0; i < 25; i += 1) {
            const levelNum = category.startLevel + i;
            const slotBtn = document.createElement('button');
            slotBtn.type = 'button';
            const isSlotUnlocked = category.unlocked && i === 0;
            const levelImgSrc = getLevelImageSrc(levelNum);

            slotBtn.className = 'idiomquest-level-slot'
                + (isSlotUnlocked ? ' is-unlocked' : ' is-locked')
                + (levelImgSrc ? ' has-photo' : '');

            const labelText = isSlotUnlocked
                ? (levelNum === 1 ? 'START' : String(levelNum))
                : String(levelNum);

            const lockOverlay = isSlotUnlocked ? '' : getLockIconSvg();
            const photoMarkup = levelImgSrc
                ? `<img src="${levelImgSrc}" alt="Level ${levelNum}" class="idiomquest-level-slot-img" loading="lazy"><span class="idiomquest-level-slot-scrim" aria-hidden="true"></span>`
                : '';

            slotBtn.innerHTML = `${photoMarkup}${lockOverlay}<span>${labelText}</span>`;

            if (levelImgSrc) {
                const imgEl = slotBtn.querySelector('.idiomquest-level-slot-img');
                if (imgEl) {
                    imgEl.addEventListener('error', () => {
                        slotBtn.classList.remove('has-photo');
                        imgEl.remove();
                        const scrimEl = slotBtn.querySelector('.idiomquest-level-slot-scrim');
                        if (scrimEl) scrimEl.remove();
                    }, { once: true });
                }
            }

            slotBtn.addEventListener('click', () => {
                console.log('idiomQuest: Progress slot clicked:', category.id, 'Level', levelNum);
            });

            slotsGrid.appendChild(slotBtn);
        }

        card.appendChild(headerBtn);
        card.appendChild(slotsGrid);
        listEl.appendChild(card);
    });
}

/* STORE SCREEN ICONS & RENDERING */
function getStoreIconSvg(iconType) {
    switch (iconType) {
        case 'diamond':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.2 4h11.6L22 9.5 12 20.5 2 9.5 6.2 4Zm1.1 2L4.6 9.5 12 17.7l7.4-8.2L16.7 6H7.3Z"/></svg>';
        case 'no-ads':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8A9.2 9.2 0 1 0 21.2 12 9.2 9.2 0 0 0 12 2.8Zm0 2a7.16 7.16 0 0 1 4.55 1.63L6.43 16.55A7.2 7.2 0 0 1 12 4.8Zm0 14.4a7.16 7.16 0 0 1-4.55-1.63L17.57 7.45A7.2 7.2 0 0 1 12 19.2Z"/></svg>';
        case 'coin':
        default:
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="#ffffff" stroke-width="1.8"/></svg>';
    }
}

function getPassBadgeHtml(iconType) {
    switch (iconType) {
        case 'pass-week':
            return `
                <div class="idiomquest-pass-calendar" aria-hidden="true">
                    <div class="idiomquest-pass-calendar-rings">
                        <span class="idiomquest-pass-calendar-ring"></span>
                        <span class="idiomquest-pass-calendar-ring"></span>
                    </div>
                    <div class="idiomquest-pass-calendar-header"></div>
                    <div class="idiomquest-pass-calendar-body">7</div>
                </div>
            `;
        case 'pass-month':
            return `
                <div class="idiomquest-pass-calendar" aria-hidden="true">
                    <div class="idiomquest-pass-calendar-rings">
                        <span class="idiomquest-pass-calendar-ring"></span>
                        <span class="idiomquest-pass-calendar-ring"></span>
                    </div>
                    <div class="idiomquest-pass-calendar-header"></div>
                    <div class="idiomquest-pass-calendar-body idiomquest-pass-calendar-body--30">30</div>
                </div>
            `;
        case 'pass-year':
            return `
                <div class="idiomquest-pass-calendar" aria-hidden="true">
                    <div class="idiomquest-pass-calendar-rings">
                        <span class="idiomquest-pass-calendar-ring"></span>
                        <span class="idiomquest-pass-calendar-ring"></span>
                    </div>
                    <div class="idiomquest-pass-calendar-header"></div>
                    <div class="idiomquest-pass-calendar-body idiomquest-pass-calendar-body--365">365</div>
                </div>
            `;
        case 'pass-forever':
        default:
            return `<span class="idiomquest-pass-infinity" aria-hidden="true">∞</span>`;
    }
}

function createStoreBuyButton(item) {
    const buyBtn = document.createElement('button');
    buyBtn.type = 'button';
    buyBtn.className = 'idiomquest-store-buy-btn';
    buyBtn.setAttribute('aria-label', `Buy ${item.title} for ${item.price}`);
    buyBtn.innerHTML = `
        <span class="idiomquest-store-buy-label">BUY</span>
        <span class="idiomquest-store-buy-price">${item.price}</span>
    `;
    buyBtn.addEventListener('click', () => {
        handleIdiomQuestStorePurchase(item);
    });
    return buyBtn;
}

function renderPassStoreCard(item) {
    const card = document.createElement('div');
    card.className = 'idiomquest-store-card idiomquest-store-card--pass';
    card.dataset.storeId = item.id;

    const iconWrap = document.createElement('span');
    iconWrap.className = 'idiomquest-store-icon-wrap';
    iconWrap.innerHTML = getPassBadgeHtml(item.iconType);

    const divider = document.createElement('span');
    divider.className = 'idiomquest-store-divider';
    divider.setAttribute('aria-hidden', 'true');

    const meta = document.createElement('div');
    meta.className = 'idiomquest-store-meta';

    const titleEl = document.createElement('div');
    titleEl.className = 'idiomquest-store-title';
    titleEl.textContent = item.title;
    meta.appendChild(titleEl);

    if (Array.isArray(item.perks) && item.perks.length > 0) {
        const perksList = document.createElement('ul');
        perksList.className = 'idiomquest-pass-perks';
        item.perks.forEach((perk) => {
            const li = document.createElement('li');
            li.innerHTML = `<span class="idiomquest-pass-check" aria-hidden="true">✓</span><span>${perk}</span>`;
            perksList.appendChild(li);
        });
        meta.appendChild(perksList);
    }

    const rightCol = document.createElement('div');
    rightCol.className = 'idiomquest-pass-right';

    const totalBlock = document.createElement('div');
    totalBlock.className = 'idiomquest-pass-total-block';

    const totalTitle = document.createElement('div');
    totalTitle.className = 'idiomquest-pass-total-title';
    totalTitle.textContent = 'TOTAL';
    totalBlock.appendChild(totalTitle);

    if (Array.isArray(item.totals)) {
        item.totals.forEach((line) => {
            const lineEl = document.createElement('div');
            lineEl.className = 'idiomquest-pass-total-line';
            lineEl.textContent = line;
            totalBlock.appendChild(lineEl);
        });
    }

    rightCol.appendChild(totalBlock);
    rightCol.appendChild(createStoreBuyButton(item));

    card.appendChild(iconWrap);
    card.appendChild(divider);
    card.appendChild(meta);
    card.appendChild(rightCol);
    return card;
}

function renderIdiomQuestStoreList() {
    const listEl = document.getElementById('idiomQuestStoreList');
    if (!listEl) return;

    listEl.innerHTML = '';

    idiomQuestStoreSections.forEach((sectionGroup) => {
        const sectionLabel = document.createElement('div');
        sectionLabel.className = 'idiomquest-store-section-label';
        sectionLabel.textContent = sectionGroup.section.toUpperCase();
        listEl.appendChild(sectionLabel);

        sectionGroup.items.forEach((item) => {
            if (item.type === 'pass') {
                listEl.appendChild(renderPassStoreCard(item));
                return;
            }

            const card = document.createElement('div');
            card.className = 'idiomquest-store-card';
            card.dataset.storeId = item.id;

            const iconWrap = document.createElement('span');
            iconWrap.className = 'idiomquest-store-icon-wrap';
            if (item.imageSrc) {
                iconWrap.innerHTML = `<img src="${item.imageSrc}" alt="${item.title}" loading="lazy">`;
                const imgEl = iconWrap.querySelector('img');
                if (imgEl) {
                    imgEl.addEventListener('error', () => {
                        iconWrap.innerHTML = getStoreIconSvg(item.iconType);
                    }, { once: true });
                }
            } else {
                iconWrap.innerHTML = getStoreIconSvg(item.iconType);
            }

            const divider = document.createElement('span');
            divider.className = 'idiomquest-store-divider';
            divider.setAttribute('aria-hidden', 'true');

            const meta = document.createElement('div');
            meta.className = 'idiomquest-store-meta';

            const titleEl = document.createElement('div');
            titleEl.className = 'idiomquest-store-title';
            titleEl.textContent = item.title;
            meta.appendChild(titleEl);

            if (item.subtitle) {
                const subEl = document.createElement('div');
                subEl.className = 'idiomquest-store-sub';
                subEl.textContent = item.subtitle;
                meta.appendChild(subEl);
            }

            card.appendChild(iconWrap);
            card.appendChild(divider);
            card.appendChild(meta);
            card.appendChild(createStoreBuyButton(item));
            listEl.appendChild(card);
        });
    });
}

function handleIdiomQuestStorePurchase(item) {
    if (item.type === 'coin' && typeof item.coins === 'number') {
        idiomQuestState.coins += item.coins;
        updateIdiomQuestCoins();
        saveIdiomQuestState();
    }
    console.log('idiomQuest: Store purchase triggered:', item.id, item.price);
}

/* SCREEN TRANSITIONS */
function showIdiomQuestLoadingScreen() {
    const logoScreen = document.getElementById('idiomQuestLogoScreen');
    const bgImg = document.getElementById('idiomQuestBgImg');
    const loadingLayer = document.getElementById('idiomQuestLoadingLayer');

    if (logoScreen) logoScreen.classList.remove('is-active');
    if (bgImg) bgImg.classList.add('is-active');
    if (loadingLayer) loadingLayer.classList.add('is-active');

    startIdiomQuestLoadingBar();
}

/* LOADING BAR */
function startIdiomQuestLoadingBar() {
    const fillEl = document.getElementById('idiomQuestProgressFill');
    const textEl = document.getElementById('idiomQuestLoadingText');

    let progress = 0;
    let dots = 0;
    const totalTime = 2400;
    const stepTime = 25;
    const stepIncrement = 100 / (totalTime / stepTime);

    const dotsTimer = setInterval(() => {
        dots = (dots % 3) + 1;
        if (textEl) {
            textEl.textContent = 'LOADING' + '.'.repeat(dots);
        }
    }, 380);

    const progressTimer = setInterval(() => {
        progress = Math.min(100, progress + stepIncrement);
        if (fillEl) {
            fillEl.style.width = `${Math.floor(progress)}%`;
        }

        if (progress >= 100) {
            clearInterval(progressTimer);
            clearInterval(dotsTimer);
            setTimeout(showIdiomQuestHomeScreen, 350);
        }
    }, stepTime);
}

/* HOME SCREEN */
function showIdiomQuestHomeScreen() {
    const loadingLayer = document.getElementById('idiomQuestLoadingLayer');
    const settingsLayer = document.getElementById('idiomQuestSettingsLayer');
    const progressLayer = document.getElementById('idiomQuestProgressLayer');
    const storeLayer = document.getElementById('idiomQuestStoreLayer');
    const homeLayer = document.getElementById('idiomQuestHomeLayer');
    const bgImg = document.getElementById('idiomQuestBgImg');

    if (loadingLayer) loadingLayer.classList.remove('is-active');
    if (settingsLayer) settingsLayer.classList.remove('is-active');
    if (progressLayer) progressLayer.classList.remove('is-active');
    if (storeLayer) storeLayer.classList.remove('is-active');
    if (bgImg) bgImg.classList.add('is-active');
    if (homeLayer) homeLayer.classList.add('is-active');
}

/* PROGRESS SCREEN */
function openIdiomQuestProgressScreen() {
    const homeLayer = document.getElementById('idiomQuestHomeLayer');
    const settingsLayer = document.getElementById('idiomQuestSettingsLayer');
    const storeLayer = document.getElementById('idiomQuestStoreLayer');
    const progressLayer = document.getElementById('idiomQuestProgressLayer');
    const bgImg = document.getElementById('idiomQuestBgImg');

    renderIdiomQuestProgressList();

    if (homeLayer) homeLayer.classList.remove('is-active');
    if (settingsLayer) settingsLayer.classList.remove('is-active');
    if (storeLayer) storeLayer.classList.remove('is-active');
    if (bgImg) bgImg.classList.add('is-active');
    if (progressLayer) progressLayer.classList.add('is-active');
}

function closeIdiomQuestProgressScreen() {
    showIdiomQuestHomeScreen();
}

/* STORE SCREEN */
function openIdiomQuestStoreScreen() {
    const homeLayer = document.getElementById('idiomQuestHomeLayer');
    const settingsLayer = document.getElementById('idiomQuestSettingsLayer');
    const progressLayer = document.getElementById('idiomQuestProgressLayer');
    const storeLayer = document.getElementById('idiomQuestStoreLayer');
    const bgImg = document.getElementById('idiomQuestBgImg');

    updateIdiomQuestCoins();
    renderIdiomQuestStoreList();

    if (homeLayer) homeLayer.classList.remove('is-active');
    if (settingsLayer) settingsLayer.classList.remove('is-active');
    if (progressLayer) progressLayer.classList.remove('is-active');
    if (bgImg) bgImg.classList.add('is-active');
    if (storeLayer) storeLayer.classList.add('is-active');
}

function closeIdiomQuestStoreScreen() {
    showIdiomQuestHomeScreen();
}

/* SETTINGS SCREEN */
function openIdiomQuestSettingsScreen() {
    const homeLayer = document.getElementById('idiomQuestHomeLayer');
    const progressLayer = document.getElementById('idiomQuestProgressLayer');
    const storeLayer = document.getElementById('idiomQuestStoreLayer');
    const settingsLayer = document.getElementById('idiomQuestSettingsLayer');
    const bgImg = document.getElementById('idiomQuestBgImg');

    updateIdiomQuestCoins();
    syncIdiomQuestAudioUi();

    if (homeLayer) homeLayer.classList.remove('is-active');
    if (progressLayer) progressLayer.classList.remove('is-active');
    if (storeLayer) storeLayer.classList.remove('is-active');
    if (bgImg) bgImg.classList.add('is-active');
    if (settingsLayer) settingsLayer.classList.add('is-active');
}

function closeIdiomQuestSettingsScreen() {
    showIdiomQuestHomeScreen();
}

function toggleIdiomQuestAudio(type) {
    if (type === 'music') {
        idiomQuestState.musicEnabled = !idiomQuestState.musicEnabled;
    } else if (type === 'sound') {
        idiomQuestState.soundEnabled = !idiomQuestState.soundEnabled;
    }
    syncIdiomQuestAudioUi();
    saveIdiomQuestState();
}

function handleIdiomQuestSettingsOption(option) {
    console.log('idiomQuest: Settings option clicked:', option);
}

function handleIdiomQuestSettingsFooter(action) {
    console.log('idiomQuest: Settings footer action:', action);
}

/* BUTTON EVENTS */
function bindIdiomQuestEvents() {
    const settingsBtn = document.getElementById('idiomQuestSettingsBtn');
    const closeSettingsBtn = document.getElementById('idiomQuestCloseSettingsBtn');
    const closeProgressBtn = document.getElementById('idiomQuestCloseProgressBtn');
    const closeStoreBtn = document.getElementById('idiomQuestCloseStoreBtn');
    const musicBtn = document.getElementById('idiomQuestMusicBtn');
    const soundBtn = document.getElementById('idiomQuestSoundBtn');

    const playBtn = document.getElementById('idiomQuestPlayBtn');
    const statsBtn = document.getElementById('idiomQuestStatsBtn');
    const giftBtn = document.getElementById('idiomQuestGiftBtn');
    const storeBtn = document.getElementById('idiomQuestStoreBtn');

    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            openIdiomQuestSettingsScreen();
            console.log('idiomQuest: Settings opened');
        });
    }

    if (closeSettingsBtn) {
        closeSettingsBtn.addEventListener('click', () => {
            closeIdiomQuestSettingsScreen();
            console.log('idiomQuest: Settings closed');
        });
    }

    if (closeProgressBtn) {
        closeProgressBtn.addEventListener('click', () => {
            closeIdiomQuestProgressScreen();
            console.log('idiomQuest: Progress closed');
        });
    }

    if (closeStoreBtn) {
        closeStoreBtn.addEventListener('click', () => {
            closeIdiomQuestStoreScreen();
            console.log('idiomQuest: Store closed');
        });
    }

    if (musicBtn) {
        musicBtn.addEventListener('click', () => {
            toggleIdiomQuestAudio('music');
            console.log('idiomQuest: Music toggled ->', idiomQuestState.musicEnabled);
        });
    }

    if (soundBtn) {
        soundBtn.addEventListener('click', () => {
            toggleIdiomQuestAudio('sound');
            console.log('idiomQuest: Sound toggled ->', idiomQuestState.soundEnabled);
        });
    }

    document.querySelectorAll('.idiomquest-settings-card').forEach((card) => {
        card.addEventListener('click', () => handleIdiomQuestSettingsOption(card.dataset.option));
    });

    document.querySelectorAll('.idiomquest-footer-btn').forEach((btn) => {
        btn.addEventListener('click', () => handleIdiomQuestSettingsFooter(btn.dataset.footer));
    });

    if (playBtn) {
        playBtn.addEventListener('click', () => {
            console.log('idiomQuest: PLAY clicked');
        });
    }

    if (statsBtn) {
        statsBtn.addEventListener('click', () => {
            openIdiomQuestProgressScreen();
            console.log('idiomQuest: Progress opened');
        });
    }

    if (giftBtn) {
        giftBtn.addEventListener('click', () => {
            idiomQuestState.coins += 50;
            updateIdiomQuestCoins();
            saveIdiomQuestState();
            console.log('idiomQuest: Gift claimed (+50)');
        });
    }

    if (storeBtn) {
        storeBtn.addEventListener('click', () => {
            openIdiomQuestStoreScreen();
            console.log('idiomQuest: Store opened');
        });
    }
}

/* APPLICATION STARTUP */
window.addEventListener('load', () => {
    lockIdiomQuestPortrait();
    updateIdiomQuestCoins();
    syncIdiomQuestAudioUi();
    renderIdiomQuestProgressList();
    renderIdiomQuestStoreList();
    bindIdiomQuestEvents();

    setTimeout(() => {
        showIdiomQuestLoadingScreen();
    }, 3000);
});

/* ORIENTATION CHANGE */
window.addEventListener('orientationchange', () => {
    lockIdiomQuestPortrait();
});
