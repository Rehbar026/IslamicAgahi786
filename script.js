// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {

    // --- Translation Data (Dummy Content) ---
    const translations = {
        en: {
            siparas: "30 Siparas",
            kalmas: "6 Kalmas",
            scholars: "Scholars",
            gallery: "Gallery",
            siparasTitle: "30 Siparas (Audio & Urdu Translation)",
            kalmasTitle: "6 Kalmas of Islam",
            scholarsTitle: "Scholarly Discourses",
            galleryTitle: "Multimedia Gallery"
        },
        ur: {
            siparas: "30 سپارے",
            kalmas: "6 کلمے",
            scholars: "علماء کرام",
            gallery: "ملٹی میڈیا",
            siparasTitle: "30 سپارے (آڈیو اور اردو ترجمہ)",
            kalmasTitle: "اسلام کے 6 کلمے",
            scholarsTitle: "علمائے کرام کے بیانات",
            galleryTitle: "ملٹی میڈیا گیلری"
        },
        ar: {
            siparas: "30 أجزاء",
            kalmas: "6 كلمات",
            scholars: "العلماء",
            gallery: "صالة عرض",
            siparasTitle: "30 أجزاء (صوتي وترجمة)",
            kalmasTitle: "كلمات الإسلام الست",
            scholarsTitle: "محاضرات علمية",
            galleryTitle: "معرض الوسائط المتعددة"
        }
    };

    // --- State Management ---
    let currentLang = 'en';

    // --- Populate Grids (Dummy Data) ---
    const siparaGrid = document.getElementById('sipara-grid');
    const kalmaGrid = document.getElementById('kalma-grid');

    // Generate 30 Siparas with Real Audio Stream
    // Note: Using high-quality Surah MP3s (1-30) as reliable placeholders for Sipara audio to demonstrate voice functionality.
    for (let i = 1; i <= 30; i++) {
        const div = document.createElement('div');
        div.className = 'audio-item glass-panel';

        // Format number to 3 digits e.g. 001, 002
        let numId = String(i).padStart(3, '0');
        let audioUrl = `https://server8.mp3quran.net/afs/${numId}.mp3`; // Mishary Alafasy

        div.innerHTML = `
            <h3>Sipara ${i} / پارہ ${i}</h3>
            <p>Audio Recitation included</p>
            <div class="audio-controls">
                <audio controls preload="none">
                    <source src="${audioUrl}" type="audio/mpeg">
                    Your browser does not support the audio element.
                </audio>
            </div>
        `;
        siparaGrid.appendChild(div);
    }

    // Generate 6 Kalmas with Authentic Audio
    for (let i = 1; i <= 6; i++) {
        const div = document.createElement('div');
        div.className = 'audio-item glass-panel';

        let audioUrl = `assets/audio/kalmas/kalma_${i}.mp3`;

        div.innerHTML = `
            <h3>Kalma ${i} / کلمہ ${i}</h3>
            <p>Voice Recitation</p>
            <div class="audio-controls">
                <audio controls preload="none">
                    <source src="${audioUrl}" type="audio/mpeg">
                    Your browser does not support the audio element.
                </audio>
            </div>
        `;
        kalmaGrid.appendChild(div);
    }

    // --- Tab Switching Logic ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active to clicked
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // --- Language Switching Logic ---
    const langBtns = document.querySelectorAll('.lang-btn');
    const elementsToTranslate = document.querySelectorAll('[data-i18n]');

    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');

            // Update active state
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Apply translation
            elementsToTranslate.forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (translations[lang] && translations[lang][key]) {
                    el.textContent = translations[lang][key];
                }
            });

            // Adjust document direction
            if (lang === 'ur' || lang === 'ar') {
                document.body.classList.add('rtl');
            } else {
                document.body.classList.remove('rtl');
            }

            currentLang = lang;
        });
    });

    // Pause other audios when one plays
    document.addEventListener('play', function (e) {
        var audios = document.getElementsByTagName('audio');
        for (var i = 0, len = audios.length; i < len; i++) {
            if (audios[i] != e.target) {
                audios[i].pause();
            }
        }
    }, true);
});
