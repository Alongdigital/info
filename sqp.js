document.addEventListener("DOMContentLoaded", () => {
    const officialBtn = document.getElementById("sqpOfficialBtn");
    const filterPills = document.querySelectorAll(".filter-pill");
    const searchInput = document.getElementById("sqpSearchInput");
    const buttonList = document.getElementById("sqpButtonList");

    const sqpFrame = document.getElementById("sqpFrame");
    const placeholder = document.getElementById("sqpPlaceholder");
    const viewerTitle = document.getElementById("sqpViewerTitle");
    const newTabLink = document.getElementById("sqpNewTabLink");
    const closeBtn = document.getElementById("sqpCloseBtn");

    if (typeof SYSTEM_ASSETS !== "undefined" && SYSTEM_ASSETS.officialUrls?.sqp) {
        officialBtn.href = SYSTEM_ASSETS.officialUrls.sqp;
    }

    const DEFAULT_SQPS = [
        {
            title: "Class 10 Science Sample Paper Set-1",
            classLevel: "10",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
        },
        {
            title: "Class 10 Social Science Sample Paper",
            classLevel: "10",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
        },
        {
            title: "Class 11 Physics Practice SQP",
            classLevel: "11",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
        },
        {
            title: "Class 12 Physics Sample Paper",
            classLevel: "12",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
        },
        {
            title: "Class 12 Mathematics Sample Paper",
            classLevel: "12",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
        }
    ];

    function detectClassFromTitle(title) {
        if (/\b10\b/.test(title)) return "10";
        if (/\b11\b/.test(title)) return "11";
        if (/\b12\b/.test(title)) return "12";
        return "ALL";
    }

    const storedPdfs = JSON.parse(localStorage.getItem("edu_admin_pdfs_v1") || "null");
    const sqpItems = Array.isArray(storedPdfs) && storedPdfs.some((p) => p.category === "SQP")
        ? storedPdfs
            .filter((p) => p.category === "SQP")
            .map((p) => ({
                title: p.title,
                classLevel: p.classLevel || detectClassFromTitle(p.title),
                url: p.url
            }))
        : DEFAULT_SQPS;

    function toPreviewUrl(url) {
        if (!url) return "";
        const match = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
        return match && match[1] ? `https://drive.google.com/file/d/${match[1]}/preview` : url;
    }

    let activeClass = "ALL";

    function openPdf(item, btnEl) {
        document.querySelectorAll(".sqp-pdf-btn").forEach((b) => b.classList.remove("active"));
        if (btnEl) btnEl.classList.add("active");

        viewerTitle.textContent = item.title;
        newTabLink.href = item.url;
        newTabLink.classList.remove("hidden");
        closeBtn.classList.remove("hidden");

        placeholder.classList.add("hidden");
        sqpFrame.classList.remove("hidden");
        sqpFrame.src = toPreviewUrl(item.url);
    }

    function closePdf() {
        document.querySelectorAll(".sqp-pdf-btn").forEach((b) => b.classList.remove("active"));
        sqpFrame.src = "";
        sqpFrame.classList.add("hidden");
        placeholder.classList.remove("hidden");
        viewerTitle.textContent = "No SQP selected";
        newTabLink.classList.add("hidden");
        closeBtn.classList.add("hidden");
    }

    function renderSqpButtons() {
        const query = searchInput.value.trim().toLowerCase();
        buttonList.innerHTML = "";

        const filtered = sqpItems.filter((item) => {
            const matchClass = activeClass === "ALL" || item.classLevel === activeClass;
            const matchQuery = !query || item.title.toLowerCase().includes(query);
            return matchClass && matchQuery;
        });

        if (filtered.length === 0) {
            const empty = document.createElement("p");
            empty.className = "panel-note";
            empty.textContent = "No matching SQP PDFs found.";
            buttonList.appendChild(empty);
            return;
        }

        filtered.forEach((item) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "sqp-pdf-btn";
            btn.innerHTML = `
                <span>📄 ${item.title}</span>
                <span class="cls-tag">${item.classLevel !== "ALL" ? `Class ${item.classLevel}` : "SQP"}</span>
            `;
            btn.addEventListener("click", () => openPdf(item, btn));
            buttonList.appendChild(btn);
        });
    }

    filterPills.forEach((pill) => {
        pill.addEventListener("click", () => {
            filterPills.forEach((p) => p.classList.remove("active"));
            pill.classList.add("active");
            activeClass = pill.dataset.class;
            renderSqpButtons();
        });
    });

    searchInput.addEventListener("input", renderSqpButtons);
    closeBtn.addEventListener("click", closePdf);

    renderSqpButtons();
});
