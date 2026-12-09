// ===================================
// PORTFOLIO WEBSITE - DITA
// Clean version: section reveal, sequential project reveal,
// sparkle cursor, and hero typewriter.
// ===================================

document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const hasIntersectionObserver = "IntersectionObserver" in window;

    // ===================================
    // 1. SECTION SCROLL REVEAL
    // ===================================
    const revealElements = document.querySelectorAll("main > section");

    if (prefersReducedMotion || !hasIntersectionObserver) {
        revealElements.forEach(section => {
            section.classList.add("is-visible");
        });
    } else {
        const sectionObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, {
            threshold: 0.08,
            rootMargin: "0px 0px -30px 0px"
        });

        revealElements.forEach(section => {
            section.classList.add("reveal");
            sectionObserver.observe(section);
        });
    }

    // ===================================
    // 2. SELECTED WORK: SEQUENTIAL LEFT/RIGHT REVEAL
    // ===================================
    const projectCards = Array.from(
        document.querySelectorAll(".project-grid .project-card")
    );

    if (prefersReducedMotion || !hasIntersectionObserver) {
        projectCards.forEach(card => card.classList.add("project-visible"));
    } else {
        // Set the starting direction before observing the cards.
        projectCards.forEach((card, index) => {
            card.classList.add(index % 2 === 0 ? "reveal-left" : "reveal-right");
        });

        const revealQueue = [];
        const queuedCards = new Set();
        let isProcessingQueue = false;

        const wait = ms => new Promise(resolve => {
            window.setTimeout(resolve, ms);
        });

        async function processRevealQueue() {
            if (isProcessingQueue) return;

            isProcessingQueue = true;

            while (revealQueue.length > 0) {
                const card = revealQueue.shift();
                queuedCards.delete(card);

                card.classList.add("project-visible");

                // A short gap makes each card feel like a separate reveal.
                await wait(280);
            }

            isProcessingQueue = false;
        }

        const projectObserver = new IntersectionObserver((entries, observer) => {
            // Process cards in their original HTML order if several enter
            // the viewport during the same observation cycle.
            const newlyVisible = entries
                .filter(entry => entry.isIntersecting)
                .map(entry => entry.target)
                .sort((a, b) => projectCards.indexOf(a) - projectCards.indexOf(b));

            newlyVisible.forEach(card => {
                if (queuedCards.has(card) || card.classList.contains("project-visible")) {
                    return;
                }

                queuedCards.add(card);
                revealQueue.push(card);
                observer.unobserve(card);
            });

            processRevealQueue();
        }, {
            threshold: 0.18,
            rootMargin: "0px 0px -40px 0px"
        });

        projectCards.forEach(card => projectObserver.observe(card));
    }

    // ===================================
    // 3. CUTE SPARKLE CURSOR (DESKTOP)
    // ===================================
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

    if (hasFinePointer && !prefersReducedMotion) {
        const sparkle = document.createElement("div");
        const miniHeart = document.createElement("div");

        sparkle.className = "cute-cursor";
        miniHeart.className = "cursor-heart";
        sparkle.textContent = "✦";
        miniHeart.textContent = "♡";

        document.body.appendChild(sparkle);
        document.body.appendChild(miniHeart);
        document.body.classList.add("custom-cursor-active");

        document.addEventListener("mousemove", event => {
            sparkle.style.left = `${event.clientX}px`;
            sparkle.style.top = `${event.clientY}px`;
            miniHeart.style.left = `${event.clientX + 12}px`;
            miniHeart.style.top = `${event.clientY - 12}px`;
        });

        document.addEventListener("mouseover", event => {
            const target = event.target instanceof Element ? event.target : null;
            const isInteractive = Boolean(
                target && target.closest("a, button, [data-cursor='hover']")
            );

            sparkle.classList.toggle("is-hovering", isInteractive);
            miniHeart.classList.toggle("is-hovering", isInteractive);
        });

        document.addEventListener("mousedown", () => {
            sparkle.classList.add("is-clicking");
        });

        document.addEventListener("mouseup", () => {
            sparkle.classList.remove("is-clicking");
        });
    }

    // ===================================
    // 4. HERO TYPEWRITER EFFECT
    // ===================================
    const helloElement = document.getElementById("hello-typing");
    const typingElements = document.querySelectorAll(".hero [data-typewriter]");
    const helloText = "HELLO, I'M DIAMONDITA AISYA AZZAHRA";

    const wait = ms => new Promise(resolve => {
        window.setTimeout(resolve, ms);
    });

    if (prefersReducedMotion) {
        if (helloElement) {
            helloElement.textContent = helloText;
            helloElement.classList.add("is-active");
        }

        typingElements.forEach(element => {
            element.classList.add("is-typed");
        });

        return;
    }

    async function loopHello() {
        if (!helloElement) return;

        helloElement.classList.add("is-active");

        while (true) {
            for (let i = 0; i <= helloText.length; i++) {
                helloElement.textContent = helloText.slice(0, i);
                await wait(65);
            }

            await wait(1800);

            for (let i = helloText.length; i >= 0; i--) {
                helloElement.textContent = helloText.slice(0, i);
                await wait(30);
            }

            await wait(500);
        }
    }

    async function typeHeroContent() {
        for (const element of typingElements) {
            const originalText = element.textContent.trim();

            element.textContent = "";
            element.classList.add("is-typing");

            for (let i = 0; i <= originalText.length; i++) {
                element.textContent = originalText.slice(0, i);
                await wait(35);
            }

            element.classList.remove("is-typing");
            element.classList.add("is-typed");

            await wait(250);
        }
    }

    if (helloElement) loopHello();
    if (typingElements.length > 0) typeHeroContent();
});
