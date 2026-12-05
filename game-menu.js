const IDIOM_QUEST_STORAGE_KEY = 'idiomquest_save_v1';

const idiomQuestDefaultState = {
    coins: 1200
};

function loadIdiomQuestState() {
    try {
        const raw = localStorage.getItem(IDIOM_QUEST_STORAGE_KEY);
        if (!raw) return { ...idiomQuestDefaultState };
        const parsed = JSON.parse(raw);
        return {
            coins: typeof parsed.coins === 'number' ? parsed.coins : idiomQuestDefaultState.coins
        };
    } catch {
        return { ...idiomQuestDefaultState };
    }
}

function saveIdiomQuestState() {
    try {
        localStorage.setItem(IDIOM_QUEST_STORAGE_KEY, JSON.stringify({
            coins: idiomQuestState.coins
        }));
    } catch {
        // Ignore storage errors
    }
}

const idiomQuestState = loadIdiomQuestState();

function lockIdiomQuestPortrait() {
    if (screen.orientation && screen.orientation.lock) {
        screen.orientation.lock('portrait').catch(() => {});
    }
}

function updateIdiomQuestCoins() {
    const coinEl = document.getElementById('idiomQuestCoinCount');
    if (coinEl) {
        coinEl.textContent = String(idiomQuestState.coins);
    }
}

function showIdiomQuestLoadingScreen() {
    const logoScreen = document.getElementById('idiomQuestLogoScreen');
    const bgImg = document.getElementById('idiomQuestBgImg');
    const loadingLayer = document.getElementById('idiomQuestLoadingLayer');

    if (logoScreen) logoScreen.classList.remove('is-active');
    if (bgImg) bgImg.classList.add('is-active');
    if (loadingLayer) loadingLayer.classList.add('is-active');

    startIdiomQuestLoadingBar();
}

function startIdiomQuestLoadingBar() {
    const fillEl = document.getElementById('idiomQuestProgressFill');
    const textEl = document.getElementById('idiomQuestLoadingText');

    let progress = 0;
    let dots = 0;

    const dotsTimer = setInterval(() => {
        dots = (dots % 3) + 1;
        if (textEl) {
            textEl.textContent = 'LOADING' + '.'.repeat(dots);
        }
    }, 380);

    const totalTime = 2400;
    const stepTime = 25;
    const stepIncrement = 100 / (totalTime / stepTime);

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

function showIdiomQuestHomeScreen() {
    const loadingLayer = document.getElementById('idiomQuestLoadingLayer');
    const homeLayer = document.getElementById('idiomQuestHomeLayer');
    const bgImg = document.getElementById('idiomQuestBgImg');

    if (loadingLayer) loadingLayer.classList.remove('is-active');
    if (bgImg) bgImg.classList.add('is-active');
    if (homeLayer) homeLayer.classList.add('is-active');
}

function bindIdiomQuestEvents() {
    const playBtn = document.getElementById('idiomQuestPlayBtn');
    const dailyBtn = document.getElementById('idiomQuestDailyBtn');
    const statsBtn = document.getElementById('idiomQuestStatsBtn');
    const giftBtn = document.getElementById('idiomQuestGiftBtn');
    const storeBtn = document.getElementById('idiomQuestStoreBtn');

    if (playBtn) {
        playBtn.addEventListener('click', () => {
            console.log('idiomQuest: PLAY clicked');
        });
    }

    if (dailyBtn) {
        dailyBtn.addEventListener('click', () => {
            console.log('idiomQuest: DAILY CHALLENGE clicked');
        });
    }

    if (statsBtn) {
        statsBtn.addEventListener('click', () => {
            console.log('idiomQuest: Stats clicked');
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
            console.log('idiomQuest: Store clicked');
        });
    }
}

window.addEventListener('load', () => {
    lockIdiomQuestPortrait();
    updateIdiomQuestCoins();
    bindIdiomQuestEvents();

    setTimeout(() => {
        showIdiomQuestLoadingScreen();
    }, 3000);
});

window.addEventListener('orientationchange', () => {
    lockIdiomQuestPortrait();
});
