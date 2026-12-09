document.addEventListener("DOMContentLoaded", () => {
    const tabs = document.querySelectorAll(".acad-tab");
    const activeTabHeading = document.getElementById("activeTabHeading");
    const officialUrlBtn = document.getElementById("officialUrlBtn");
    const pdfButtonsContainer = document.getElementById("pdfButtonsContainer");

    const pdfFrame = document.getElementById("pdfFrame");
    const viewerPlaceholder = document.getElementById("viewerPlaceholder");
    const viewerTitle = document.getElementById("viewerTitle");
    const openExternalPdf = document.getElementById("openExternalPdf");
    const closeViewerBtn = document.getElementById("closeViewerBtn");

    // Official website URLs per tab (can be overridden in asset.js)
    const OFFICIAL_URLS = {
        PYQ: SYSTEM_ASSETS?.officialUrls?.pyq || "https://cbseacademic.nic.in/previous_year_question_paper.html",
        SQP: SYSTEM_ASSETS?.officialUrls?.sqp || "https://cbseacademic.nic.in/SQP_CLASSXII_2025_26.html",
        SUPPORT: SYSTEM_ASSETS?.officialUrls?.support || "https://cbseacademic.nic.in/additional_studymaterial.html"
    };

    const TAB_LABELS = {
        PYQ: "Previous Year Questions (PYQ)",
        SQP: "Sample Question Paper (SQP)",
        SUPPORT: "Support Material"
    };

    // Default PDFs (merged PYQ & SQP + Support Material; Formula Sheet kept separate)
    const DEFAULT_PDFS = [
        {
            title: "Class 10 Science PYQ Set (2022–2025)",
            category: "PYQ",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
        },
        {
            title: "Class 11 Physics PYQ Compilation",
            category: "PYQ",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
        },
        {
            title: "Class 12 Sample Question Paper — Physics",
            category: "SQP",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
        },
        {
            title: "Class 10 Sample Question Paper — Maths",
            category: "SQP",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
        },
        {
            title: "Class 11 & 12 Support Material — Core Subjects",
            category: "SUPPORT",
            url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
        }
    ];

    // Load PDFs added from Admin Dashboard if present, else use defaults
    const adminPdfs = JSON.parse(localStorage.getItem("edu_admin_pdfs_v1") || "null");
    const allPdfs = Array.isArray(adminPdfs) && adminPdfs.length > 0
        ? adminPdfs.filter((p) => p.category !== "FORMULA").map((p) => ({
            title: p.title,
            category: p.category === "SUPPORT" ? "SUPPORT" : p.category,
            url: p.url
        }))
        : DEFAULT_PDFS;

    // Convert Google Drive view links into embeddable preview URLs
    function toEmbeddablePdfUrl(rawUrl) {
        if (!rawUrl) return "";
        const driveMatch = rawUrl.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
        if (driveMatch && driveMatch[1]) {
            return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
        }
        return rawUrl;
    }

    let currentCategory = "PYQ";

    function loadPdfInViewer(pdfItem, buttonEl) {
        document.querySelectorAll(".pdf-item-btn").forEach((b) => b.classList.remove("selected"));
        if (buttonEl) buttonEl.classList.add("selected");

        const embedUrl = toEmbeddablePdfUrl(pdfItem.url);
        viewerTitle.textContent = pdfItem.title;
        openExternalPdf.href = pdfItem.url;
        openExternalPdf.classList.remove("hidden");
        closeViewerBtn.classList.remove("hidden");

        viewerPlaceholder.classList.add("hidden");
        pdfFrame.classList.remove("hidden");
        pdfFrame.src = embedUrl;
    }

    function resetViewer() {
        document.querySelectorAll(".pdf-item-btn").forEach((b) => b.classList.remove("selected"));
        pdfFrame.src = "";
        pdfFrame.classList.add("hidden");
        viewerPlaceholder.classList.remove("hidden");
        viewerTitle.textContent = "Select a PDF to view";
        openExternalPdf.classList.add("hidden");
        closeViewerBtn.classList.add("hidden");
    }

    function renderCategory(category) {
        currentCategory = category;
        activeTabHeading.textContent = TAB_LABELS[category] || category;
        officialUrlBtn.href = OFFICIAL_URLS[category] || "https://cbseacademic.nic.in/";

        pdfButtonsContainer.innerHTML = "";
        const matching = allPdfs.filter((item) => item.category === category);

        if (matching.length === 0) {
            const emptyMsg = document.createElement("p");
            emptyMsg.className = "hint-text";
            emptyMsg.textContent = "No PDFs available in this section yet.";
            pdfButtonsContainer.appendChild(emptyMsg);
            return;
        }

        matching.forEach((item) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "pdf-item-btn";
            btn.innerHTML = `
                <span>📥 ${item.title}</span>
                <span class="badge-tag">View PDF</span>
            `;
            btn.addEventListener("click", () => loadPdfInViewer(item, btn));
            pdfButtonsContainer.appendChild(btn);
        });
    }

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            tabs.forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");
            renderCategory(tab.dataset.category);
        });
    });

    closeViewerBtn.addEventListener("click", resetViewer);

    // Initial render
    renderCategory(currentCategory);
});
