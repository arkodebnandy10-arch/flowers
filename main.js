/* ==========================================
   LOVE DAHLIA V3
   LAYERED TYPOGRAPHIC FLOWER
========================================== */

(() => {
    "use strict";

    const NS = "http://www.w3.org/2000/svg";

    const oldCanvas = document.getElementById("flowerCanvas");

    const svg = document.createElementNS(NS, "svg");

    svg.setAttribute("id", "flowerCanvas");
    svg.setAttribute("viewBox", "-330 -310 660 850");
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");

    svg.style.width = "100%";
    svg.style.height = "100%";
    svg.style.background = "#000";
    svg.style.touchAction = "none";

    oldCanvas.replaceWith(svg);

    const defs = document.createElementNS(NS, "defs");
    svg.appendChild(defs);

    const words =
        typeof loveLanguages !== "undefined"
            ? loveLanguages
            : ["I love you", "Je t'aime", "Te amo"];

    let wordIndex = 0;

    function nextWord() {
        return words[wordIndex++ % words.length];
    }

    function element(name, parent, attributes = {}) {

        const el = document.createElementNS(NS, name);

        for (const [key, value] of Object.entries(attributes)) {
            el.setAttribute(key, value);
        }

        parent.appendChild(el);

        return el;
    }

    function group(parent = svg, transform = "") {

        return element("g", parent, {
            transform
        });
    }

    function addText(
        parent,
        x,
        y,
        color,
        size = 7,
        rotation = 0,
        content = nextWord()
    ) {

        const t = element("text", parent, {
            x,
            y,
            fill: color,
            "font-size": size,
            "font-family": "Arial, sans-serif",
            "text-anchor": "middle",
            transform: `rotate(${rotation} ${x} ${y})`
        });

        t.textContent = content;

        return t;
    }

    /* ======================================
       FLOWER PETALS
    ====================================== */

    let petalId = 0;

    function createPetal(
        parent,
        angle,
        length,
        width,
        baseRadius,
        colors
    ) {

        const id = `petalClip${petalId++}`;

        const petal = group(
            parent,
            `rotate(${angle}) translate(0 ${-baseRadius})`
        );

        const shape = `
            M 0 12
            C ${-width * 0.28} ${-length * 0.15},
              ${-width * 1.25} ${-length * 0.52},
              ${-width * 0.72} ${-length * 0.78}
            Q ${-width * 0.45} ${-length * 0.96},
              0 ${-length}
            Q ${width * 0.45} ${-length * 0.96},
              ${width * 0.72} ${-length * 0.78}
            C ${width * 1.25} ${-length * 0.52},
              ${width * 0.28} ${-length * 0.15},
              0 12
            Z
        `;

        const clip = element("clipPath", defs, {
            id,
            clipPathUnits: "userSpaceOnUse"
        });

        element("path", clip, {
            d: shape
        });

        const textGroup = group(petal);

        textGroup.setAttribute(
            "clip-path",
            `url(#${id})`
        );

        const rows = Math.ceil(length / 7);

        for (let i = 0; i < rows; i++) {

            const t = i / rows;

            const y = -t * length;

            const curve =
                Math.sin(t * Math.PI) * 8;

            const color =
                colors[i % colors.length];

            const phrase =
                `${nextWord()}  ${nextWord()}  ${nextWord()}  `;

            addText(
                textGroup,
                0,
                y - curve,
                color,
                6.5,
                Math.sin(t * Math.PI) * 5,
                phrase.repeat(4)
            );
        }

        for (let side of [-1, 1]) {

            for (let i = 2; i < rows - 2; i += 2) {

                const t = i / rows;

                const spread =
                    Math.sin(Math.PI * t) *
                    width * 0.7;

                addText(
                    textGroup,
                    side * spread,
                    -t * length,
                    colors[2],
                    6,
                    side * 18
                );
            }
        }

        return petal;
    }

    /* ======================================
       LAYERED FLOWER HEAD
    ====================================== */

    function createFlower() {

        const flower = group();

        const layers = [

    /* =====================================
       OUTER LAYER - DARK CRIMSON RED
    ===================================== */

    {
        count: 13,
        length: 185,
        width: 44,
        radius: 26,
        offset: 0,

        colors: [
            "#590018",
            "#800020",
            "#a50034",
            "#c21845"
        ]
    },

    /* =====================================
       MIDDLE LAYER - ROMANTIC PINK
    ===================================== */

    {
        count: 11,
        length: 145,
        width: 39,
        radius: 18,
        offset: 16,

        colors: [
            "#d81b60",
            "#f53683",
            "#ff69a6",
            "#ff9bc6"
        ]
    },

    /* =====================================
       INNER LAYER - SOFT WHITE & BLUSH
    ===================================== */

    {
        count: 9,
        length: 105,
        width: 31,
        radius: 11,
        offset: 9,

        colors: [
            "#ffd1e1",
            "#ffe6ef",
            "#fff1f6",
            "#ffffff"
        ]
    }


        ];

        layers.forEach(layer => {

            for (let i = 0; i < layer.count; i++) {

                const angle =
                    i * (360 / layer.count) +
                    layer.offset;

                createPetal(
                    flower,
                    angle,
                    layer.length,
                    layer.width,
                    layer.radius,
                    layer.colors
                );
            }
        });

        createCenter();
    }

    /* ======================================
       GOLDEN CENTER
    ====================================== */

    function createCenter() {

        const center = group();

        const colors = [
    "#e69500",
    "#ffb300",
    "#ffd700",
    "#fff176",
    "#fff9c4"

        ];

        for (let ring = 0; ring < 8; ring++) {

            const radius = ring * 4.2;

            const count = Math.max(
                1,
                Math.floor(radius * 1.3)
            );

            for (let i = 0; i < count; i++) {

                const a =
                    (i / count) * Math.PI * 2;

                addText(
                    center,
                    Math.cos(a) * radius,
                    Math.sin(a) * radius,
                    colors[ring % colors.length],
                    5.5,
                    a * 180 / Math.PI
                );
            }
        }
    }

    /* ======================================
       CURVED TEXT STEM
    ====================================== */

    function createStem() {

        const stem = group();

        for (let y = 35; y <= 475; y += 8) {

            const x =
                12 * Math.sin(y * 0.012);

            for (let side of [-1, 0, 1]) {

                addText(
                    stem,
                    x + side * 5,
                    y,
                    side === 0
                        ? "#a2f5b0"
                        : "#36b76b",
                    6.5,
                    90
                );
            }
        }
    }

    /* ======================================
       TEXT-BASED LEAVES
    ====================================== */

    function createLeaf(direction, baseY) {

        const leaf = group(
            svg,
            `translate(0 ${baseY}) scale(${direction} 1)`
        );

        const id = `leafClip${direction}`;

        const shape = `
            M 0 0
            Q 50 -85, 160 -30
            Q 105 45, 0 0
            Z
        `;

        const clip = element("clipPath", defs, {
            id,
            clipPathUnits: "userSpaceOnUse"
        });

        element("path", clip, {
            d: shape
        });

        const content = group(leaf);

        content.setAttribute(
            "clip-path",
            `url(#${id})`
        );

        const colors = [
            "#249b59",
            "#4fd47b",
            "#8bf5a6",
            "#c2ffd0"
        ];

        for (let y = -80; y <= 55; y += 8) {

            const phrase =
                `${nextWord()}  ${nextWord()}  `;

            addText(
                content,
                80,
                y,
                colors[Math.abs(Math.floor(y / 8)) % 4],
                7,
                -8,
                phrase.repeat(5)
            );
        }

        for (let x = 12; x <= 150; x += 14) {

            addText(
                content,
                x,
                -12,
                "#b6ffc4",
                6,
                -10
            );
        }
    }

    /* ======================================
       BUILD FLOWER
    ====================================== */

    createStem();

    createLeaf(-1, 280);
    createLeaf(1, 325);

    createFlower();

    /* ======================================
       ZOOM AND PAN
    ====================================== */

    const initialView = {
        x: -330,
        y: -310,
        w: 660,
        h: 850
    };

    let view = { ...initialView };

    function updateView() {

        svg.setAttribute(
            "viewBox",
            `${view.x} ${view.y} ${view.w} ${view.h}`
        );
    }

    function zoom(factor, clientX, clientY) {

        const point = svg.createSVGPoint();

        point.x = clientX;
        point.y = clientY;

        const matrix = svg.getScreenCTM();

        if (!matrix) return;

        const world =
            point.matrixTransform(matrix.inverse());

        const newWidth = Math.max(
            70,
            Math.min(2200, view.w * factor)
        );

        const ratio = newWidth / view.w;

        view.x =
            world.x - (world.x - view.x) * ratio;

        view.y =
            world.y - (world.y - view.y) * ratio;

        view.w *= ratio;
        view.h *= ratio;

        updateView();
    }

    svg.addEventListener(
        "wheel",
        event => {

            event.preventDefault();

            zoom(
                event.deltaY < 0 ? 0.85 : 1.15,
                event.clientX,
                event.clientY
            );
        },
        { passive: false }
    );

    /* ======================================
       DRAG SUPPORT
    ====================================== */

    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    svg.addEventListener("pointerdown", event => {

        if (event.pointerType === "touch") return;

        dragging = true;

        lastX = event.clientX;
        lastY = event.clientY;

        svg.setPointerCapture(event.pointerId);
    });

    svg.addEventListener("pointermove", event => {

        if (!dragging) return;

        const rect = svg.getBoundingClientRect();

        const scaleX = view.w / rect.width;
        const scaleY = view.h / rect.height;

        view.x -=
            (event.clientX - lastX) * scaleX;

        view.y -=
            (event.clientY - lastY) * scaleY;

        lastX = event.clientX;
        lastY = event.clientY;

        updateView();
    });

    svg.addEventListener("pointerup", () => {
        dragging = false;
    });

    svg.addEventListener("pointercancel", () => {
        dragging = false;
    });

    /* ======================================
       BUTTONS
    ====================================== */

    function screenCenter() {

        const rect = svg.getBoundingClientRect();

        return {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2
        };
    }

    document.getElementById("zoomIn")
        .addEventListener("click", () => {

            const p = screenCenter();

            zoom(0.8, p.x, p.y);
        });

    document.getElementById("zoomOut")
        .addEventListener("click", () => {

            const p = screenCenter();

            zoom(1.25, p.x, p.y);
        });

    document.getElementById("resetView")
        .addEventListener("click", () => {

            view = { ...initialView };

            updateView();
        });

    updateView();

    console.log("🌺 Original Love Dahlia restored!");

})();