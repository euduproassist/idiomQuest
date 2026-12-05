const IDIOM_QUEST_STORAGE_KEY = 'idiomquest_save_v1';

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
    const homeLayer = document.getElementById('idiomQuestHomeLayer');
    const bgImg = document.getElementById('idiomQuestBgImg');

    if (loadingLayer) loadingLayer.classList.remove('is-active');
    if (settingsLayer) settingsLayer.classList.remove('is-active');
    if (bgImg) bgImg.classList.add('is-active');
    if (homeLayer) homeLayer.classList.add('is-active');
}

/* SETTINGS SCREEN */
function openIdiomQuestSettingsScreen() {
    const homeLayer = document.getElementById('idiomQuestHomeLayer');
    const settingsLayer = document.getElementById('idiomquestSettingsLayer') || document.getElementById('idiomQuestSettingsLayer');
    const bgImg = document.getElementById('idiomQuestBgImg');

    updateIdiomQuestCoins();
    syncIdiomQuestAudioUi();

    if (homeLayer) homeLayer.classList.remove('is-active');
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
    const musicBtn = document.getElementById('idiomQuestMusicBtn');
    const soundBtn = document.getElementById('idiomQuestSoundBtn');

    const playBtn = document.getElementById('idiomQuestPlayBtn');
    const dailyBtn = document.getElementById('idiomQuestDailyBtn');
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

/* APPLICATION STARTUP */
window.addEventListener('load', () => {
    lockIdiomQuestPortrait();
    updateIdiomQuestCoins();
    syncIdiomQuestAudioUi();
    bindIdiomQuestEvents();

    setTimeout(() => {
        showIdiomQuestLoadingScreen();
    }, 3000);
});

/* ORIENTATION CHANGE */
window.addEventListener('orientationchange', () => {
    lockIdiomQuestPortrait();
});
