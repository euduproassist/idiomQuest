const IDIOM_QUEST_STORAGE_KEY = 'idiomquest_save_v1';

const idiomQuestDefaultState = {
    coins: 1200,
    music: true,
    sound: true,
    language: 'English'
};

function loadIdiomQuestState() {
    try {
        const raw = localStorage.getItem(IDIOM_QUEST_STORAGE_KEY);
        if (!raw) return { ...idiomQuestDefaultState };

        const parsed = JSON.parse(raw);
        return {
            coins: typeof parsed.coins === 'number' ? parsed.coins : idiomQuestDefaultState.coins,
            music: typeof parsed.music === 'boolean' ? parsed.music : idiomQuestDefaultState.music,
            sound: typeof parsed.sound === 'boolean' ? parsed.sound : idiomQuestDefaultState.sound,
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
            music: idiomQuestState.music,
            sound: idiomQuestState.sound,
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
function updateIdiomQuestSettingsUI() {
    const musicBtn = document.getElementById('idiomQuestMusicBtn');
    const soundBtn = document.getElementById('idiomQuestSoundBtn');
    const langValueEl = document.getElementById('idiomQuestLanguageValue');

    if (musicBtn) {
        musicBtn.setAttribute('aria-pressed', String(idiomQuestState.music));
        musicBtn.classList.toggle('is-muted', !idiomQuestState.music);
    }

    if (soundBtn) {
        soundBtn.setAttribute('aria-pressed', String(idiomQuestState.sound));
        soundBtn.classList.toggle('is-muted', !idiomQuestState.sound);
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
function showIdiomQuestSettingsScreen() {
    const homeLayer = document.getElementById('idiomQuestHomeLayer');
    const settingsLayer = document.getElementById('idiomQuestSettingsLayer');
    const bgImg = document.getElementById('idiomQuestBgImg');

    updateIdiomQuestCoins();
    updateIdiomQuestSettingsUI();

    if (homeLayer) homeLayer.classList.remove('is-active');
    if (bgImg) bgImg.classList.add('is-active');
    if (settingsLayer) settingsLayer.classList.add('is-active');
}

/* BUTTON EVENTS */
function bindIdiomQuestEvents() {
    const settingsBtn = document.getElementById('idiomQuestSettingsBtn');
    const closeSettingsBtn = document.getElementById('idiomQuestCloseSettingsBtn');
    const musicBtn = document.getElementById('idiomQuestMusicBtn');
    const soundBtn = document.getElementById('idiomQuestSoundBtn');
    const languageRow = document.getElementById('idiomQuestLanguageRow');
    const helpRow = document.getElementById('idiomQuestHelpRow');
    const deleteAccountBtn = document.getElementById('idiomQuestDeleteAccountBtn');
    const privacyBtn = document.getElementById('idiomQuestPrivacyBtn');

    const playBtn = document.getElementById('idiomQuestPlayBtn');
    const dailyBtn = document.getElementById('idiomQuestDailyBtn');
    const statsBtn = document.getElementById('idiomQuestStatsBtn');
    const giftBtn = document.getElementById('idiomQuestGiftBtn');
    const storeBtn = document.getElementById('idiomQuestStoreBtn');

    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            showIdiomQuestSettingsScreen();
            console.log('idiomQuest: Settings opened');
        });
    }

    if (closeSettingsBtn) {
        closeSettingsBtn.addEventListener('click', () => {
            showIdiomQuestHomeScreen();
            console.log('idiomQuest: Settings closed');
        });
    }

    if (musicBtn) {
        musicBtn.addEventListener('click', () => {
            idiomQuestState.music = !idiomQuestState.music;
            updateIdiomQuestSettingsUI();
            saveIdiomQuestState();
            console.log('idiomQuest: Music toggled ->', idiomQuestState.music);
        });
    }

    if (soundBtn) {
        soundBtn.addEventListener('click', () => {
            idiomQuestState.sound = !idiomQuestState.sound;
            updateIdiomQuestSettingsUI();
            saveIdiomQuestState();
            console.log('idiomQuest: Sound toggled ->', idiomQuestState.sound);
        });
    }

    if (languageRow) {
        languageRow.addEventListener('click', () => {
            console.log('idiomQuest: Language clicked');
        });
    }

    if (helpRow) {
        helpRow.addEventListener('click', () => {
            console.log('idiomQuest: Help clicked');
        });
    }

    if (deleteAccountBtn) {
        deleteAccountBtn.addEventListener('click', () => {
            console.log('idiomQuest: Delete Account clicked');
        });
    }

    if (privacyBtn) {
        privacyBtn.addEventListener('click', () => {
            console.log('idiomQuest: Privacy & Data clicked');
        });
    }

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
    updateIdiomQuestSettingsUI();
    bindIdiomQuestEvents();

    setTimeout(() => {
        showIdiomQuestLoadingScreen();
    }, 3000);
});

/* ORIENTATION CHANGE */
window.addEventListener('orientationchange', () => {
    lockIdiomQuestPortrait();
});
