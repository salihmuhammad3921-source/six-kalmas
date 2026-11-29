const kalmay = [
    ["پہلا کلمہ طیب", "لَا إِلٰهَ إِلَّا اللهُ مُحَمَّدٌ رَّسُوْلُ اللهِ"],

    ["دوسرا کلمہ شہادت", "أَشْهَدُ أَنْ لَّا إِلٰهَ إِلَّا اللهُ وَحْدَهٗ لَا شَرِيْكَ لَهٗ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهٗ وَرَسُوْلُهٗ"],

    ["تیسرا کلمہ تمجید", "سُبْحَانَ اللهِ وَالْحَمْدُ لِلّٰهِ وَلَا إِلٰهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيْمِ"],

    ["چوتھا کلمہ توحید", "لَا إِلٰهَ إِلَّا اللهُ وَحْدَهٗ لَا شَرِيْكَ لَهٗ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِيْ وَيُمِيْتُ وَهُوَ حَيٌّ لَّا يَمُوْتُ أَبَدًا أَبَدًا ذُو الْجَلَالِ وَالْإِكْرَامِ بِيَدِهِ الْخَيْرُ وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ"],

    ["پانچواں کلمہ استغفار", "أَسْتَغْفِرُ اللهَ رَبِّيْ مِنْ كُلِّ ذَنْبٍ أَذْنَبْتُهٗ عَمَدًا أَوْ خَطَأً سِرًّا أَوْ عَلَانِيَةً وَأَتُوْبُ إِلَيْهِ مِنَ الذَّنْبِ الَّذِيْ أَعْلَمُ وَمِنَ الذَّنْبِ الَّذِيْ لَا أَعْلَمُ إِنَّكَ أَنْتَ عَلَّامُ الْغُيُوْبِ وَسَتَّارُ الْعُيُوْبِ وَغَفَّارُ الذُّنُوْبِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيْمِ"],

    ["چھٹا کلمہ رد کفر", "اَللّٰهُمَّ إِنِّيْ أَعُوْذُ بِكَ مِنْ أَنْ أُشْرِكَ بِكَ شَيْئًا وَّأَنَا أَعْلَمُ بِهٖ وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ بِهٖ تُبْتُ عَنْهُ وَتَبَرَّأْتُ مِنَ الْكُفْرِ وَالشِّرْكِ وَالْكِذْبِ وَالْغِيْبَةِ وَالْبِدْعَةِ وَالنَّمِيْمَةِ وَالْفَوَاحِشِ وَالْبُهْتَانِ وَالْمَعَاصِيْ كُلِّهَا وَأَسْلَمْتُ وَأَقُوْلُ لَا إِلٰهَ إِلَّا اللهُ مُحَمَّدٌ رَّسُوْلُ اللهِ"]
];

const tarjuma = [
    "اللہ کے سوا کوئی معبود نہیں، محمد ﷺ اللہ کے رسول ہیں۔",

    "میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اور میں گواہی دیتا ہوں کہ محمد ﷺ اس کے بندے اور رسول ہیں۔",

    "اللہ پاک ہے، تمام تعریفیں اللہ کے لیے ہیں، اللہ کے سوا کوئی معبود نہیں، اللہ سب سے بڑا ہے۔ گناہ سے بچنے کی طاقت اور نیکی کرنے کی قوت صرف اللہ کی طرف سے ہے۔",

    "اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں۔ اسی کی بادشاہی ہے اور اسی کے لیے تعریف ہے۔ وہی زندہ کرتا اور مارتا ہے۔ وہ ہمیشہ زندہ ہے، اسے کبھی موت نہیں آئے گی۔ وہ بڑے جلال اور عزت والا ہے۔ اسی کے ہاتھ میں بھلائی ہے اور وہ ہر چیز پر قادر ہے۔",

    "میں اللہ سے، جو میرا رب ہے، ہر اس گناہ کی معافی مانگتا ہوں جو میں نے جان بوجھ کر کیا یا بھول کر، چھپ کر کیا یا ظاہر میں۔",

    "اے اللہ! میں تیری پناہ مانگتا ہوں اس بات سے کہ جان بوجھ کر کسی کو تیرا شریک بناؤں، اور تجھ سے معافی مانگتا ہوں۔ میں تمام گناہوں سے توبہ کرتا ہوں۔"
];

const list = document.getElementById("list");
const player = new Audio();

kalmay.forEach(([naam, matn], i) => {

    list.innerHTML += `
        <section class="card">

            <h2>${naam}</h2>

            <p class="arabic" lang="ar">
                ${matn}
            </p>

            <p class="urdu">
                ${tarjuma[i]}
            </p>

            <button data-file="audio/ar${i + 1}.mp3">
                ▶ عربی آواز
            </button>

            <button data-file="audio/ur${i + 1}.mp3">
                ▶ اردو آواز
            </button>

        </section>
    `;

});

// Audio Player

list.addEventListener("click", (e) => {

    const file = e.target.dataset.file;

    if (!file) return;

    player.src = file;

    player.play().catch(() => {
        alert("آڈیو فائل نہیں ملی یا چل نہیں سکی");
    });

});

// Install App

const installBtn = document.getElementById("install");
const help = document.getElementById("help");

let installPrompt = null;

const isInstalled =
    window.matchMedia("(display-mode: standalone)").matches ||
    navigator.standalone === true;

if (isInstalled) {
    installBtn.hidden = true;
} else {
    installBtn.hidden = false;
}

// Android Install

window.addEventListener("beforeinstallprompt", (e) => {

    e.preventDefault();

    installPrompt = e;

    installBtn.hidden = false;

});

installBtn.addEventListener("click", async () => {

    if (installPrompt) {

        installPrompt.prompt();

        const result = await installPrompt.userChoice;

        installPrompt = null;

        if (result.outcome === "accepted") {
            installBtn.hidden = true;
        }

        return;
    }

    // iPhone instructions

    if (/iPhone|iPad|iPod/.test(navigator.userAgent)) {

        help.textContent =
            "آئی فون: Safari میں Share کا بٹن دبائیں، پھر Add to Home Screen منتخب کریں۔";

    } else {

        help.textContent =
            "Browser کے مینو میں Install App یا Add to Home Screen منتخب کریں۔";

    }

    help.hidden = false;

});

// App Installed

window.addEventListener("appinstalled", () => {

    installBtn.hidden = true;

    help.hidden = true;

});

// Service Worker

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker.register("./sw.js")
            .catch(error => {
                console.log("Service Worker Error:", error);
            });

    });

}