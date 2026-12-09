document.addEventListener("DOMContentLoaded", () => {
    const officialBtn = document.getElementById("pyqOfficialBtn");
    const filterPills = document.querySelectorAll(".filter-pill");
    const searchInput = document.getElementById("pyqSearchInput");
    const buttonList = document.getElementById("pyqButtonList");

    const pyqFrame = document.getElementById("pyqFrame");
    const placeholder = document.getElementById("pyqPlaceholder");
    const viewerTitle = document.getElementById("pyqViewerTitle");
    const newTabLink = document.getElementById("pyqNewTabLink");
    const closeBtn = document.getElementById("pyqCloseBtn");

    if (typeof SYSTEM_ASSETS !== "undefined" && SYSTEM_ASSETS.officialUrls?.pyq) {
        officialBtn.href = SYSTEM_ASSETS.officialUrls.pyq;
    }

    const DEFAULT_PYQS = [
        {
            title: "Class 10 Science PYQ (2025)",
            classLevel: "10",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
        },
        {
            title: "Class 10 Mathematics Standard PYQ (2024)",
            classLevel: "10",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
        },
        {
            title: "Class 11 Physics Annual PYQ Set",
            classLevel: "11",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
        },
        {
            title: "Class 12 Physics Board PYQ (2025)",
            classLevel: "12",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
        },
        {
            title: "Class 12 Chemistry Board PYQ (2024)",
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
    const pyqItems = Array.isArray(storedPdfs) && storedPdfs.some((p) => p.category === "PYQ")
        ? storedPdfs
            .filter((p) => p.category === "PYQ")
            .map((p) => ({
                title: p.title,
                classLevel: p.classLevel || detectClassFromTitle(p.title),
                url: p.url
            }))
        : DEFAULT_PYQS;

    function toPreviewUrl(url) {
        if (!url) return "";
        const match = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
        return match && match[1] ? `https://drive.google.com/file/d/${match[1]}/preview` : url;
    }

    let activeClass = "ALL";

    function openPdf(item, btnEl) {
        document.querySelectorAll(".pyq-pdf-btn").forEach((b) => b.classList.remove("active"));
        if (btnEl) btnEl.classList.add("active");

        viewerTitle.textContent = item.title;
        newTabLink.href = item.url;
        newTabLink.classList.remove("hidden");
        closeBtn.classList.remove("hidden");

        placeholder.classList.add("hidden");
        pyqFrame.classList.remove("hidden");
        pyqFrame.src = toPreviewUrl(item.url);
    }

    function closePdf() {
        document.querySelectorAll(".pyq-pdf-btn").forEach((b) => b.classList.remove("active"));
        pyqFrame.src = "";
        pyqFrame.classList.add("hidden");
        placeholder.classList.remove("hidden");
        viewerTitle.textContent = "No PYQ selected";
        newTabLink.classList.add("hidden");
        closeBtn.classList.add("hidden");
    }

    function renderPyqButtons() {
        const query = searchInput.value.trim().toLowerCase();
        buttonList.innerHTML = "";

        const filtered = pyqItems.filter((item) => {
            const matchClass = activeClass === "ALL" || item.classLevel === activeClass;
            const matchQuery = !query || item.title.toLowerCase().includes(query);
            return matchClass && matchQuery;
        });

        if (filtered.length === 0) {
            const empty = document.createElement("p");
            empty.className = "panel-note";
            empty.textContent = "No matching PYQ PDFs found.";
            buttonList.appendChild(empty);
            return;
        }

        filtered.forEach((item) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "pyq-pdf-btn";
            btn.innerHTML = `
                <span>📄 ${item.title}</span>
                <span class="cls-tag">${item.classLevel !== "ALL" ? `Class ${item.classLevel}` : "PYQ"}</span>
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
            renderPyqButtons();
        });
    });

    searchInput.addEventListener("input", renderPyqButtons);
    closeBtn.addEventListener("click", closePdf);

    renderPyqButtons();
});
