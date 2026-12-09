document.addEventListener("DOMContentLoaded", () => {
    const adminUser = sessionStorage.getItem("adminUserId") || "ADMIN01";
    document.getElementById("activeAdminBadge").textContent = adminUser;

    const toast = document.getElementById("statusToast");
    function notify(msg) {
        toast.textContent = msg;
        toast.classList.remove("hidden");
        clearTimeout(notify._timer);
        notify._timer = setTimeout(() => toast.classList.add("hidden"), 2800);
    }

    // Tab Navigation
    const navButtons = document.querySelectorAll(".nav-btn");
    const panels = document.querySelectorAll(".tab-panel");
    const pageTitle = document.getElementById("pageTitle");

    const tabTitles = {
        marksTab: "Marks & Marksheets Control",
        pdfsTab: "PDFs & Drive Hub (PYQ/SQP)",
        linksTab: "Links & Assets Control",
        securityTab: "Security & Access"
    };

    navButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            navButtons.forEach((b) => b.classList.remove("active"));
            panels.forEach((p) => p.classList.remove("active"));

            btn.classList.add("active");
            const targetId = btn.dataset.tab;
            document.getElementById(targetId).classList.add("active");
            pageTitle.textContent = tabTitles[targetId] || "Admin Dashboard";
        });
    });

    // Logout
    document.getElementById("logoutBtn").addEventListener("click", () => {
        sessionStorage.removeItem("adminAuthToken");
        sessionStorage.removeItem("adminUserId");
        window.location.href = "admin-login.html";
    });

    // --- 1. MARKS & MARKSHEETS STATE ---
    const MARKS_KEY = "edu_admin_marks_v1";
    let marksList = JSON.parse(localStorage.getItem(MARKS_KEY) || "null") || [
        { id: "STU202601", roll: "11113", name: "Aarav Sharma", classSec: "11-A", subject: "Physics", marks: 88 },
        { id: "STU202602", roll: "11114", name: "Riya Verma", classSec: "11-A", subject: "Chemistry", marks: 82 }
    ];

    function saveMarks() {
        localStorage.setItem(MARKS_KEY, JSON.stringify(marksList));
    }

    const marksInput = document.getElementById("marksInput");
    document.getElementById("incMarkBtn").addEventListener("click", () => {
        marksInput.value = Math.min(100, Number(marksInput.value || 0) + 5);
    });
    document.getElementById("decMarkBtn").addEventListener("click", () => {
        marksInput.value = Math.max(0, Number(marksInput.value || 0) - 5);
    });

    const marksheetForm = document.getElementById("marksheetForm");
    const searchRecordsInput = document.getElementById("searchRecordsInput");

    function renderMarksTable() {
        const query = searchRecordsInput.value.trim().toLowerCase();
        const tbody = document.getElementById("marksRecordsBody");
        tbody.innerHTML = "";

        marksList
            .filter((item) =>
                !query ||
                item.id.toLowerCase().includes(query) ||
                item.roll.toLowerCase().includes(query) ||
                item.name.toLowerCase().includes(query) ||
                item.subject.toLowerCase().includes(query)
            )
            .forEach((item, idx) => {
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td><strong>${item.id}</strong><br><small>${item.roll}</small></td>
                    <td>${item.name}<br><small>${item.classSec}</small></td>
                    <td>${item.subject}</td>
                    <td><strong>${item.marks}</strong></td>
                    <td>
                        <button class="action-chip chip-plus" data-act="inc" data-idx="${idx}">+1</button>
                        <button class="action-chip chip-minus" data-act="dec" data-idx="${idx}">-1</button>
                        <button class="action-chip chip-del" data-act="del" data-idx="${idx}">✕</button>
                    </td>
                `;
                tbody.appendChild(tr);
            });
    }

    marksheetForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const record = {
            id: document.getElementById("stuIdInput").value.trim().toUpperCase(),
            roll: document.getElementById("rollInput").value.trim(),
            name: document.getElementById("stuNameInput").value.trim(),
            classSec: document.getElementById("classSecInput").value.trim(),
            subject: document.getElementById("subjectInput").value.trim(),
            marks: Math.max(0, Math.min(100, Number(marksInput.value)))
        };

        const existingIdx = marksList.findIndex(
            (r) => r.id === record.id && r.roll === record.roll && r.subject.toLowerCase() === record.subject.toLowerCase()
        );

        if (existingIdx >= 0) {
            marksList[existingIdx] = record;
            notify("Marksheet record updated.");
        } else {
            marksList.push(record);
            notify("New marksheet record added.");
        }

        saveMarks();
        renderMarksTable();
        marksheetForm.reset();
        marksInput.value = 80;
    });

    document.getElementById("marksRecordsBody").addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-act]");
        if (!btn) return;
        const idx = Number(btn.dataset.idx);
        const act = btn.dataset.act;

        if (act === "inc") marksList[idx].marks = Math.min(100, marksList[idx].marks + 1);
        if (act === "dec") marksList[idx].marks = Math.max(0, marksList[idx].marks - 1);
        if (act === "del") marksList.splice(idx, 1);

        saveMarks();
        renderMarksTable();
        notify("Marks updated.");
    });

    searchRecordsInput.addEventListener("input", renderMarksTable);
    renderMarksTable();

    // --- 2. PDFs & DRIVE HUB STATE ---
    const PDFS_KEY = "edu_admin_pdfs_v1";
    let pdfsList = JSON.parse(localStorage.getItem(PDFS_KEY) || "null") || [
        { title: "Class 10 Science PYQ (2020-2025)", category: "PYQ", url: "https://drive.google.com", locked: false },
        { title: "Class 12 Physics SQP Set-1", category: "SQP", url: "https://drive.google.com", locked: false }
    ];

    function savePdfs() {
        localStorage.setItem(PDFS_KEY, JSON.stringify(pdfsList));
    }

    function renderPdfTable() {
        const tbody = document.getElementById("pdfListBody");
        tbody.innerHTML = "";
        pdfsList.forEach((pdf, idx) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td><a href="${pdf.url}" target="_blank" rel="noopener" style="color:#38bdf8;">${pdf.title}</a></td>
                <td>${pdf.category}</td>
                <td>${pdf.locked ? "🔒 Locked" : "🔓 Open"}</td>
                <td>
                    <button class="action-chip chip-plus" data-pdf-act="lock" data-idx="${idx}">Lock/Unlock</button>
                    <button class="action-chip chip-del" data-pdf-act="del" data-idx="${idx}">Remove</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    document.getElementById("pdfUploadForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const fileObj = document.getElementById("pdfFilePicker").files[0];
        const titleInput = document.getElementById("pdfTitle").value.trim();
        const finalTitle = fileObj ? `${titleInput} (${fileObj.name})` : titleInput;

        pdfsList.push({
            title: finalTitle,
            category: document.getElementById("pdfCategory").value,
            url: document.getElementById("driveUrlInput").value.trim(),
            locked: Boolean(document.getElementById("pdfPasswordInput").value.trim())
        });

        savePdfs();
        renderPdfTable();
        e.target.reset();
        notify("PDF resource added to hub.");
    });

    document.getElementById("pdfListBody").addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-pdf-act]");
        if (!btn) return;
        const idx = Number(btn.dataset.idx);
        if (btn.dataset.pdfAct === "lock") pdfsList[idx].locked = !pdfsList[idx].locked;
        if (btn.dataset.pdfAct === "del") pdfsList.splice(idx, 1);

        savePdfs();
        renderPdfTable();
        notify("PDF hub updated.");
    });

    renderPdfTable();

    // --- 3. LINKS & ASSETS CONTROL ---
    const ASSETS_OVERRIDE_KEY = "edu_custom_assets_v1";
    let customAssets = JSON.parse(localStorage.getItem(ASSETS_OVERRIDE_KEY) || "null") || [
        { key: "api_results", url: "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec" },
        { key: "drive_pyq_sqp_hub", url: "https://drive.google.com/drive/folders/YOUR_FOLDER_ID" }
    ];

    function saveAssets() {
        localStorage.setItem(ASSETS_OVERRIDE_KEY, JSON.stringify(customAssets));
    }

    function renderAssetsTable() {
        const tbody = document.getElementById("assetLinksBody");
        tbody.innerHTML = "";
        customAssets.forEach((a, idx) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td><code>${a.key}</code></td>
                <td style="word-break:break-all;">${a.url}</td>
                <td><button class="action-chip chip-del" data-asset-del="${idx}">Remove</button></td>
            `;
            tbody.appendChild(tr);
        });
    }

    document.getElementById("assetLinkForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const key = document.getElementById("assetKeyInput").value.trim();
        const url = document.getElementById("assetUrlInput").value.trim();
        const foundIdx = customAssets.findIndex((item) => item.key === key);

        if (foundIdx >= 0) {
            customAssets[foundIdx].url = url;
        } else {
            customAssets.push({ key, url });
        }

        saveAssets();
        renderAssetsTable();
        e.target.reset();
        notify("Asset URL saved.");
    });

    document.getElementById("assetLinksBody").addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-asset-del]");
        if (!btn) return;
        customAssets.splice(Number(btn.dataset.assetDel), 1);
        saveAssets();
        renderAssetsTable();
        notify("Asset URL removed.");
    });

    renderAssetsTable();

    // --- 4. SECURITY PASSCODE ---
    document.getElementById("securityForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const pass = document.getElementById("portalLockPass").value;
        localStorage.setItem("edu_portal_passcode", pass);
        e.target.reset();
        notify("Security passcode updated.");
    });
});
