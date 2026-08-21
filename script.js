/* =====================================================
   ELEMENTS
===================================================== */

const pages =
    document.querySelectorAll(".page");

const music =
    document.getElementById("bgMusic");

const musicButton =
    document.getElementById("musicButton");

const progressFill =
    document.getElementById("progressFill");

const heartsContainer =
    document.getElementById(
        "hearts-container"
    );

const confettiContainer =
    document.getElementById(
        "confetti-container"
    );


/* =====================================================
   STATE
===================================================== */

let currentPage = 1;

const totalPages = 9;

let musicStarted = false;

let typingStarted = false;

let giftOpened = false;


/* =====================================================
   MUSIC
===================================================== */

function startMusic() {

    if (musicStarted) {
        return;
    }

    music.volume = 0.7;

    const playPromise =
        music.play();


    if (playPromise !== undefined) {

        playPromise
            .then(() => {

                musicStarted = true;

                musicButton.innerHTML =
                    "🎵";

                musicButton.classList.add(
                    "playing"
                );

            })
            .catch(() => {

                /*
                    Browser may block autoplay.

                    Music will start after
                    the user's next interaction.
                */

                musicStarted = false;

            });

    }

}


/* =====================================================
   MUSIC BUTTON
===================================================== */

musicButton.addEventListener(
    "click",
    function () {

        if (music.paused) {

            music.play();

            musicButton.innerHTML =
                "🎵";

            musicButton.classList.add(
                "playing"
            );

        } else {

            music.pause();

            musicButton.innerHTML =
                "🔇";

            musicButton.classList.remove(
                "playing"
            );

        }

    }
);


/* =====================================================
   START BUTTON
===================================================== */

const startButton =
    document.getElementById(
        "startButton"
    );


startButton.addEventListener(
    "click",
    function () {

        startMusic();

        createHearts();

        createConfetti(40);

        goToPage(2);

    }
);


/* =====================================================
   NEXT BUTTONS
===================================================== */

const nextButtons =
    document.querySelectorAll(
        ".next-button"
    );


nextButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                startMusic();

                goToPage(
                    currentPage + 1
                );

            }
        );

    }
);


/* =====================================================
   GO TO PAGE
===================================================== */

function goToPage(pageNumber) {

    if (
        pageNumber < 1 ||
        pageNumber > totalPages
    ) {
        return;
    }


    const current =
        document.getElementById(
            `page${currentPage}`
        );

    const next =
        document.getElementById(
            `page${pageNumber}`
        );


    if (!current || !next) {
        return;
    }


    if (current === next) {
        return;
    }


    current.classList.add("exit");

    current.classList.remove("active");


    setTimeout(
        function () {

            current.classList.remove(
                "exit"
            );

            next.classList.add(
                "active"
            );

        },
        150
    );


    currentPage =
        pageNumber;


    updateProgress();


    handlePageEnter(
        pageNumber
    );

}


/* =====================================================
   PROGRESS
===================================================== */

function updateProgress() {

    const percentage =
        (
            currentPage /
            totalPages
        ) * 100;


    progressFill.style.width =
        `${percentage}%`;

}


/* =====================================================
   PAGE ENTER EVENTS
===================================================== */

function handlePageEnter(
    pageNumber
) {

    /* Birthday */

    if (pageNumber === 3) {

        createConfetti(100);

    }


    /* Typing */

    if (
        pageNumber === 4 &&
        !typingStarted
    ) {

        typingStarted = true;

        setTimeout(
            startTyping,
            500
        );

    }


    /* Final */

    if (pageNumber === 9) {

        setTimeout(
            function () {

                createConfetti(250);

            },
            500
        );

    }

}


/* =====================================================
   TYPING EFFECT
===================================================== */

const typingText =
    document.getElementById(
        "typingText"
    );

const typingNext =
    document.getElementById(
        "typingNext"
    );


const message = `
كيف أبدأ كلامي معاك، وماذا سأكتب لك عندما مرت عيناك في باقي العمر، وأن في عينيك جرت تعيد اصطفاف نجومها؟👀♥️
إلى ملاكي🫂♥️

في يوم ميلادك لم أبحث عن كلمات تليق بك، لأنني أدركت أن كل الكلمات تقف عاجزة في هذا اليوم. أدعو الله أن يجعل هذا العام بداية لأيام تليق بك، وأن يرزقك من الطمأنينة ما يكفي ليجعل كل تعب مررتِ به مجرد ذكرى♥️🌑🫂.

لكن أعلم أن الأيام الكبيرة تستحق هذا التعب، لذلك كلما شعرتِ بالتعب تذكري أن هذه البداية، وأنك تمضين بنفسك نحو أجمل ما في الحياة، والله دائمًا غارس لكِ الأمل في قلبك، وهو يعلم أنك ستصلين إليه.♥️🥹🫂

وتصبح قصتك مصدر إلهام لكل من ظن أن الطريق انتهى، فأنتِ تخطين خطوة بعد خطوة، وأنا واثق أن هذا الطريق سيأتيكِ بالنضج الذي تستحقينه.🌑♥️🫂

كل عام وأنتِ أقرب إلى أحلامك، وأقرب إلى الله، وأقرب إلى كل ما تشتهينه.🌑♥️✨


`;


function startTyping() {

    typingText.textContent = "";

    typingNext.classList.add(
        "hidden"
    );


    let index = 0;


    function typeCharacter() {

        if (
            index <
            message.length
        ) {

            typingText.textContent +=
                message[index];

            index++;


            setTimeout(
                typeCharacter,
                35
            );

        } else {

            typingNext.classList.remove(
                "hidden"
            );

        }

    }


    typeCharacter();

}


/* =====================================================
   TYPING NEXT
===================================================== */

typingNext.addEventListener(
    "click",
    function () {

        goToPage(5);

    }
);


/* =====================================================
   FLOATING HEARTS
===================================================== */

function createHearts() {

    setInterval(
        function () {

            createSingleHeart();

        },
        1200
    );

}


function createSingleHeart() {

    const heart =
        document.createElement(
            "div"
        );


    heart.className =
        "floating-heart";


    const hearts = [
        "❤️",
        "💗",
        "💕",
        "💖",
        "💓"
    ];


    heart.textContent =
        hearts[
            Math.floor(
                Math.random() *
                hearts.length
            )
        ];


    heart.style.left =
        Math.random() * 100 +
        "vw";


    heart.style.fontSize =
        (
            12 +
            Math.random() * 18
        ) + "px";


    heart.style.animationDuration =
        (
            6 +
            Math.random() * 6
        ) + "s";


    heartsContainer.appendChild(
        heart
    );


    setTimeout(
        function () {

            heart.remove();

        },
        13000
    );

}


/* =====================================================
   CONFETTI
===================================================== */

function createConfetti(
    amount = 100
) {

    const symbols = [
        "❤️",
        "💗",
        "✨",
        "🎉",
        "🎊",
        "💕"
    ];


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const piece =
            document.createElement(
                "div"
            );


        piece.className =
            "confetti";


        piece.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        piece.style.left =
            Math.random() * 100 +
            "vw";


        piece.style.fontSize =
            (
                10 +
                Math.random() * 15
            ) + "px";


        piece.style.animationDuration =
            (
                2 +
                Math.random() * 4
            ) + "s";


        piece.style.animationDelay =
            (
                Math.random() * 1.5
            ) + "s";


        confettiContainer.appendChild(
            piece
        );


        setTimeout(
            function () {

                piece.remove();

            },
            6500
        );

    }

}


/* =====================================================
   GAME
===================================================== */

const yesButton =
    document.getElementById(
        "yesButton"
    );

const noButton =
    document.getElementById(
        "noButton"
    );

const gameMessage =
    document.getElementById(
        "gameMessage"
    );


yesButton.addEventListener(
    "click",
    function () {

        gameMessage.textContent =
            "I knew you'd say YES! ❤️";


        createConfetti(80);


        setTimeout(
            function () {

                goToPage(7);

            },
            1200
        );

    }
);


/* =====================================================
   NO BUTTON
===================================================== */

function moveNoButton() {

    const container =
        document.querySelector(
            ".game-buttons"
        );


    const containerRect =
        container.getBoundingClientRect();


    const buttonRect =
        noButton.getBoundingClientRect();


    const maxX =
        (
            containerRect.width -
            buttonRect.width
        ) / 2;


    const randomX =
        (
            Math.random() *
            maxX *
            2
        ) - maxX;


    const randomY =
        (
            Math.random() *
            70
        ) - 35;


    noButton.style.transform =
        `translate(
            ${randomX}px,
            ${randomY}px
        )`;


    gameMessage.textContent =
        "Oops... you can't choose NO 😂❤️";

}


noButton.addEventListener(
    "mouseenter",
    moveNoButton
);


noButton.addEventListener(
    "touchstart",
    function (event) {

        event.preventDefault();

        moveNoButton();

    }
);


/* =====================================================
   GALLERY LIGHTBOX
===================================================== */

const photoImages =
    document.querySelectorAll(
        ".photo-card img"
    );


const lightbox =
    document.getElementById(
        "lightbox"
    );


const lightboxImage =
    document.getElementById(
        "lightboxImage"
    );


const closeLightbox =
    document.getElementById(
        "closeLightbox"
    );


photoImages.forEach(
    function (image) {

        image.addEventListener(
            "click",
            function () {

                lightboxImage.src =
                    image.src;

                lightbox.classList.add(
                    "active"
                );

            }
        );

    }
);


closeLightbox.addEventListener(
    "click",
    function () {

        closeGallery();

    }
);


lightbox.addEventListener(
    "click",
    function (event) {

        if (
            event.target ===
            lightbox
        ) {

            closeGallery();

        }

    }
);


function closeGallery() {

    lightbox.classList.remove(
        "active"
    );

    setTimeout(
        function () {

            lightboxImage.src = "";

        },
        300
    );

}


/* =====================================================
   GIFT
===================================================== */

const giftButton =
    document.getElementById(
        "giftButton"
    );


const giftBox =
    document.querySelector(
        ".gift-box"
    );


const giftResult =
    document.getElementById(
        "giftResult"
    );


giftButton.addEventListener(
    "click",
    function () {

        if (giftOpened) {
            return;
        }


        giftOpened = true;


        giftBox.classList.add(
            "opening"
        );


        createConfetti(100);


        setTimeout(
            function () {

                giftButton.style.display =
                    "none";


                giftResult.classList.remove(
                    "hidden"
                );

            },
            1000
        );

    }
);


/* =====================================================
   FINAL BUTTON
===================================================== */

const finalButton =
    document.getElementById(
        "finalButton"
    );


finalButton.addEventListener(
    "click",
    function () {

        goToPage(9);

    }
);


/* =====================================================
   RESTART
===================================================== */

const restartButton =
    document.getElementById(
        "restartButton"
    );


restartButton.addEventListener(
    "click",
    function () {

        currentPage = 1;

        typingStarted = false;

        giftOpened = false;


        giftButton.style.display =
            "block";


        giftBox.classList.remove(
            "opening"
        );


        giftResult.classList.add(
            "hidden"
        );


        noButton.style.transform =
            "translate(0, 0)";


        gameMessage.textContent =
            "";


        pages.forEach(
            function (page) {

                page.classList.remove(
                    "active"
                );

                page.classList.remove(
                    "exit"
                );

            }
        );


        document
            .getElementById("page1")
            .classList.add("active");


        updateProgress();


        music.currentTime = 0;

        music.pause();

        musicStarted = false;

        musicButton.innerHTML =
            "🎵";

        musicButton.classList.remove(
            "playing"
        );

    }
);


/* =====================================================
   PREVENT ZOOM / DOUBLE TAP
===================================================== */

document.addEventListener(
    "dblclick",
    function (event) {

        event.preventDefault();

    },
    {
        passive: false
    }
);


/* =====================================================
   INITIALIZE
===================================================== */

updateProgress();