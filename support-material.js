document.addEventListener("DOMContentLoaded", () => {
    const smGrid = document.getElementById("smGrid");
    const classButtons = document.querySelectorAll(".cls-btn");
    const streamButtons = document.querySelectorAll(".stream-btn");
    const searchInput = document.getElementById("smSearchInput");

    // Modal elements
    const backdrop = document.getElementById("storeModalBackdrop");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const modalThumbImg = document.getElementById("modalThumbImg");
    const modalBadge = document.getElementById("modalBadge");
    const modalAppTitle = document.getElementById("modalAppTitle");
    const modalPublisher = document.getElementById("modalPublisher");
    const modalRating = document.getElementById("modalRating");
    const modalSize = document.getElementById("modalSize");
    const modalFormat = document.getElementById("modalFormat");
    const modalInstallSize = document.getElementById("modalInstallSize");
    const modalDownloadBtn = document.getElementById("modalDownloadBtn");
    const modalDescription = document.getElementById("modalDescription");
    const modalPreviewToggleBtn = document.getElementById("modalPreviewToggleBtn");
    const modalInlinePreviewWrap = document.getElementById("modalInlinePreviewWrap");
    const modalPdfFrame = document.getElementById("modalPdfFrame");

    // Image mapping from asset.js (fallback SVG data URI if asset.js doesn't define a key)
    const fallbackImg = "data:image/svg+xml;utf8," + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240">
            <rect width="400" height="240" fill="#1e293b"/>
            <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#38bdf8" font-family="sans-serif" font-size="22" font-weight="bold">Support Material</text>
        </svg>`
    );

    const assetImages = (typeof SYSTEM_ASSETS !== "undefined" && SYSTEM_ASSETS.supportMaterialImages)
        ? SYSTEM_ASSETS.supportMaterialImages
        : {};

    function resolveImage(imageKeyOrUrl) {
        if (!imageKeyOrUrl) return assetImages.defaultCover || fallbackImg;
        if (imageKeyOrUrl.startsWith("http") || imageKeyOrUrl.startsWith("data:")) return imageKeyOrUrl;
        return assetImages[imageKeyOrUrl] || assetImages.defaultCover || fallbackImg;
    }

    // Catalog covering Class 9, 10, 11 (PCM, PCB, Finance, Humanities), 12 (PCM, PCB, Finance, Humanities)
    const DEFAULT_MATERIALS = [
        {
            id: "sm-9-sci",
            title: "Class 9 Science Support Material",
            classLevel: "9",
            stream: "GENERAL",
            imageKey: "class9Science",
            rating: "4.8 ★",
            fallbackSize: "3.4 MB",
            format: "PDF",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            description: "Chapter-wise concept notes, solved numericals, activity sheets, and practice exercises for Class 9 Science."
        },
        {
            id: "sm-9-math",
            title: "Class 9 Mathematics Support Material",
            classLevel: "9",
            stream: "GENERAL",
            imageKey: "class9Maths",
            rating: "4.7 ★",
            fallbackSize: "4.1 MB",
            format: "PDF",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            description: "Complete theorem summaries, step-by-step examples, and graded practice sets for Class 9 Maths."
        },
        {
            id: "sm-10-sci",
            title: "Class 10 Science Support Material",
            classLevel: "10",
            stream: "GENERAL",
            imageKey: "class10Science",
            rating: "4.9 ★",
            fallbackSize: "5.2 MB",
            format: "PDF",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            description: "High-yield board preparation material covering chemical reactions, life processes, electricity, and optics."
        },
        {
            id: "sm-10-sst",
            title: "Class 10 Social Science Support Guide",
            classLevel: "10",
            stream: "GENERAL",
            imageKey: "class10Sst",
            rating: "4.7 ★",
            fallbackSize: "4.6 MB",
            format: "PDF",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            description: "Structured notes, map work reminders, and case-based question banks for Class 10 Social Science."
        },
        {
            id: "sm-11-pcm",
            title: "Class 11 PCM Support Material (Physics & Maths)",
            classLevel: "11",
            stream: "PCM",
            imageKey: "pcmCover",
            rating: "4.8 ★",
            fallbackSize: "6.5 MB",
            format: "PDF",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            description: "Foundational mechanics, thermodynamics, calculus, and coordinate geometry support notes for Class 11 PCM."
        },
        {
            id: "sm-11-pcb",
            title: "Class 11 PCB Support Material (Biology & Chem)",
            classLevel: "11",
            stream: "PCB",
            imageKey: "pcbCover",
            rating: "4.8 ★",
            fallbackSize: "5.9 MB",
            format: "PDF",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            description: "Diagram-focused biology summaries, cell structure notes, and physical/organic chemistry fundamentals for PCB."
        },
        {
            id: "sm-11-fin",
            title: "Class 11 Finance & Accounts Support Material",
            classLevel: "11",
            stream: "FINANCE",
            imageKey: "financeCover",
            rating: "4.6 ★",
            fallbackSize: "3.8 MB",
            format: "PDF",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            description: "Financial markets basics, accounting principles, journal entries, and business finance study sheets."
        },
        {
            id: "sm-11-hum",
            title: "Class 11 Humanities Support Material",
            classLevel: "11",
            stream: "HUMANITIES",
            imageKey: "humanitiesCover",
            rating: "4.7 ★",
            fallbackSize: "4.3 MB",
            format: "PDF",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            description: "History timelines, political theory frameworks, sociology concepts, and structured answer outlines."
        },
        {
            id: "sm-12-pcm",
            title: "Class 12 PCM Support Material (Board Edition)",
            classLevel: "12",
            stream: "PCM",
            imageKey: "pcmCover",
            rating: "4.9 ★",
            fallbackSize: "7.4 MB",
            format: "PDF",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            description: "Electrodynamics, modern physics, differential equations, and vectors/3D geometry support pack for Class 12 PCM."
        },
        {
            id: "sm-12-pcb",
            title: "Class 12 PCB Support Material (Board Edition)",
            classLevel: "12",
            stream: "PCB",
            imageKey: "pcbCover",
            rating: "4.9 ★",
            fallbackSize: "6.8 MB",
            format: "PDF",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            description: "Genetics, biotechnology, human physiology, and chemistry reaction maps for Class 12 PCB students."
        },
        {
            id: "sm-12-fin",
            title: "Class 12 Finance & Commerce Support Material",
            classLevel: "12",
            stream: "FINANCE",
            imageKey: "financeCover",
            rating: "4.7 ★",
            fallbackSize: "4.5 MB",
            format: "PDF",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            description: "Financial statement analysis, ratios, capital budgeting, and commerce case summaries for Class 12."
        },
        {
            id: "sm-12-hum",
            title: "Class 12 Humanities Support Material",
            classLevel: "12",
            stream: "HUMANITIES",
            imageKey: "humanitiesCover",
            rating: "4.8 ★",
            fallbackSize: "5.0 MB",
            format: "PDF",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
            description: "Contemporary world politics, modern Indian history, and analytical revision notes for Class 12 Humanities."
        }
    ];

    const materials = (typeof SYSTEM_ASSETS !== "undefined" && Array.isArray(SYSTEM_ASSETS.supportMaterialItems) && SYSTEM_ASSETS.supportMaterialItems.length > 0)
        ? SYSTEM_ASSETS.supportMaterialItems
        : DEFAULT_MATERIALS;

    let selectedClass = "ALL";
    let selectedStream = "ALL";

    function formatBytes(bytes) {
        if (!Number.isFinite(bytes) || bytes <= 0) return null;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }

    // Auto-fetch file size via HEAD request (with GET Range fallback and item fallback)
    async function fetchFileSize(item) {
        if (!item || !item.url) return item?.fallbackSize || "N/A";
        try {
            const headResp = await fetch(item.url, { method: "HEAD" });
            const lenHeader = headResp.headers.get("content-length");
            if (lenHeader) {
                const formatted = formatBytes(Number(lenHeader));
                if (formatted) return formatted;
            }
        } catch {
            // Cross-origin or restricted HEAD falls back below
        }

        try {
            const rangeResp = await fetch(item.url, {
                method: "GET",
                headers: { Range: "bytes=0-0" }
            });
            const contentRange = rangeResp.headers.get("content-range");
            if (contentRange && contentRange.includes("/")) {
                const totalStr = contentRange.split("/")[1];
                const formatted = formatBytes(Number(totalStr));
                if (formatted) return formatted;
            }
        } catch {
            // Ignore CORS/network errors and use fallback
        }

        return item.fallbackSize || "PDF Ready";
    }

    function toEmbedUrl(rawUrl) {
        if (!rawUrl) return "";
        const match = rawUrl.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
        return match && match[1] ? `https://drive.google.com/file/d/${match[1]}/preview` : rawUrl;
    }

    async function openStoreModal(item) {
        const imgSrc = resolveImage(item.imageKey || item.image);
        modalThumbImg.src = imgSrc;
        modalThumbImg.alt = item.title;

        const streamLabel = item.stream && item.stream !== "GENERAL" ? ` • ${item.stream}` : "";
        modalBadge.textContent = `Class ${item.classLevel}${streamLabel}`;
        modalAppTitle.textContent = item.title;
        modalPublisher.textContent = item.publisher || "Academic Support Material";
        modalRating.textContent = item.rating || "4.8 ★";
        modalFormat.textContent = item.format || "PDF";
        modalDescription.textContent = item.description || "Comprehensive support material PDF.";

        modalDownloadBtn.href = item.url;
        modalSize.textContent = "Checking...";
        modalInstallSize.textContent = item.fallbackSize || "PDF";

        // Reset inline preview state
        modalInlinePreviewWrap.classList.add("hidden");
        modalPdfFrame.src = "";
        modalPreviewToggleBtn.textContent = "👁 Preview Inline";

        backdrop.classList.remove("hidden");
        document.body.style.overflow = "hidden";

        const resolvedSize = await fetchFileSize(item);
        modalSize.textContent = resolvedSize;
        modalInstallSize.textContent = resolvedSize;
    }

    function closeStoreModal() {
        backdrop.classList.add("hidden");
        document.body.style.overflow = "";
        modalPdfFrame.src = "";
        modalInlinePreviewWrap.classList.add("hidden");
    }

    modalPreviewToggleBtn.addEventListener("click", () => {
        const isHidden = modalInlinePreviewWrap.classList.contains("hidden");
        if (isHidden) {
            modalPdfFrame.src = toEmbedUrl(modalDownloadBtn.href);
            modalInlinePreviewWrap.classList.remove("hidden");
            modalPreviewToggleBtn.textContent = "✕ Hide Preview";
        } else {
            modalInlinePreviewWrap.classList.add("hidden");
            modalPdfFrame.src = "";
            modalPreviewToggleBtn.textContent = "👁 Preview Inline";
        }
    });

    closeModalBtn.addEventListener("click", closeStoreModal);
    backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeStoreModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !backdrop.classList.contains("hidden")) {
            closeStoreModal();
        }
    });

    function renderCards() {
        const q = searchInput.value.trim().toLowerCase();
        smGrid.innerHTML = "";

        const filtered = materials.filter((item) => {
            const matchCls = selectedClass === "ALL" || String(item.classLevel) === selectedClass;
            const matchStream = selectedStream === "ALL" || item.stream === selectedStream;
            const matchQuery = !q ||
                item.title.toLowerCase().includes(q) ||
                item.description.toLowerCase().includes(q) ||
                item.stream.toLowerCase().includes(q) ||
                String(item.classLevel).includes(q);
            return matchCls && matchStream && matchQuery;
        });

        if (filtered.length === 0) {
            const empty = document.createElement("p");
            empty.style.color = "#94a3b8";
            empty.textContent = "No support material matches the selected class or stream.";
            smGrid.appendChild(empty);
            return;
        }

        filtered.forEach((item) => {
            const card = document.createElement("button");
            card.type = "button";
            card.className = "sm-box-card";

            const streamBadge = item.stream && item.stream !== "GENERAL"
                ? `<span class="pill-stream">${item.stream}</span>`
                : `<span class="pill-stream">Core</span>`;

            card.innerHTML = `
                <div class="card-cover-wrap">
                    <img src="${resolveImage(item.imageKey || item.image)}" alt="${item.title}" class="card-cover-img" loading="lazy">
                </div>
                <div class="card-tags-row">
                    <span class="pill-cls">Class ${item.classLevel}</span>
                    ${streamBadge}
                </div>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <div class="card-footer-meta">
                    <span>${item.rating || "4.8 ★"}</span>
                    <span class="card-size-label">${item.fallbackSize || "PDF"}</span>
                </div>
            `;

            card.addEventListener("click", () => openStoreModal(item));
            smGrid.appendChild(card);
        });
    }

    classButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            classButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            selectedClass = btn.dataset.class;
            renderCards();
        });
    });

    streamButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            streamButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            selectedStream = btn.dataset.stream;
            renderCards();
        });
    });

    searchInput.addEventListener("input", renderCards);

    renderCards();
});
