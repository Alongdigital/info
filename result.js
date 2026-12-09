document.addEventListener("DOMContentLoaded", () => {
    const resultForm = document.getElementById("resultForm");
    const errorMsg = document.getElementById("errorMsg");
    const marksheetWrapper = document.getElementById("marksheetWrapper");
    const fetchBtn = document.getElementById("fetchBtn");

    // Set Logo from asset.js if available
    if (typeof SYSTEM_ASSETS !== "undefined" && SYSTEM_ASSETS.images?.boardLogo) {
        document.getElementById("boardLogoImg").src = SYSTEM_ASSETS.images.boardLogo;
    }

    // Parse custom roll number format (e.g., 11113 -> Class 11-A, Roll 13)
    function decodeRollNumber(rollStr) {
        if (rollStr.length >= 4) {
            const cls = rollStr.slice(0, 2);
            const secCode = rollStr.slice(2, 3);
            const roll = rollStr.slice(3);
            const sectionMap = { "1": "A", "2": "B", "3": "C", "4": "D" };
            const section = sectionMap[secCode] || secCode;
            return `Class ${cls}-${section} (Roll ${roll})`;
        }
        return "Standard";
    }

    // Demo fallback data (Used before Google Apps Script backend is linked)
    const DEMO_RESULTS = {
        "STU202601_11113": {
            name: "AARAV SHARMA",
            studentId: "STU202601",
            rollNumber: "11113",
            motherName: "SUNITA SHARMA",
            fatherName: "RAJESH SHARMA",
            subjects: [
                { code: "301", name: "ENGLISH CORE", theory: 74, practical: 19, grade: "A1" },
                { code: "042", name: "PHYSICS", theory: 63, practical: 29, grade: "A1" },
                { code: "043", name: "CHEMISTRY", theory: 61, practical: 28, grade: "A2" },
                { code: "041", name: "MATHEMATICS", theory: 76, practical: 20, grade: "A1" },
                { code: "083", name: "COMPUTER SCIENCE", theory: 65, practical: 30, grade: "A1" }
            ]
        }
    };

    resultForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        errorMsg.classList.add("hidden");
        marksheetWrapper.classList.add("hidden");

        const studentId = document.getElementById("studentId").value.trim().toUpperCase();
        const rollNumber = document.getElementById("rollNumber").value.trim();

        fetchBtn.textContent = "Fetching...";
        fetchBtn.disabled = true;

        try {
            let studentData = null;

            // Check if Apps Script API endpoint is configured in asset.js
            const apiUrl = (typeof SYSTEM_ASSETS !== "undefined" && SYSTEM_ASSETS.apis?.resultEndpoint) 
                ? SYSTEM_ASSETS.apis.resultEndpoint 
                : null;

            if (apiUrl && apiUrl.startsWith("http")) {
                const response = await fetch(`${apiUrl}?action=getResult&studentId=${encodeURIComponent(studentId)}&rollNumber=${encodeURIComponent(rollNumber)}`);
                const data = await response.json();
                if (data.success && data.record) {
                    studentData = data.record;
                }
            } else {
                // Local / Demo check
                const key = `${studentId}_${rollNumber}`;
                if (DEMO_RESULTS[key]) {
                    studentData = DEMO_RESULTS[key];
                }
            }

            if (!studentData) {
                throw new Error("No matching record found. For preview, try Student ID: STU202601 & Roll: 11113.");
            }

            renderMarksheet(studentData);
        } catch (err) {
            errorMsg.textContent = err.message;
            errorMsg.classList.remove("hidden");
        } finally {
            fetchBtn.textContent = "View Marksheet";
            fetchBtn.disabled = false;
        }
    });

    function renderMarksheet(data) {
        document.getElementById("resName").textContent = data.name;
        document.getElementById("resRoll").textContent = data.rollNumber;
        document.getElementById("resId").textContent = data.studentId;
        document.getElementById("resClass").textContent = data.classSection || decodeRollNumber(String(data.rollNumber));
        document.getElementById("resMother").textContent = data.motherName || "-";
        document.getElementById("resFather").textContent = data.fatherName || "-";

        const tbody = document.getElementById("marksTableBody");
        tbody.innerHTML = "";

        let grandTotal = 0;
        const maxTotal = data.subjects.length * 100;
        let isPass = true;

        data.subjects.forEach((sub) => {
            const subTotal = Number(sub.theory) + Number(sub.practical);
            grandTotal += subTotal;
            if (subTotal < 33) isPass = false;

            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${sub.code}</td>
                <td>${sub.name}</td>
                <td>${sub.theory}</td>
                <td>${sub.practical}</td>
                <td><strong>${subTotal}</strong></td>
                <td>${sub.grade}</td>
            `;
            tbody.appendChild(row);
        });

        const percentage = ((grandTotal / maxTotal) * 100).toFixed(2);
        document.getElementById("resTotal").textContent = `${grandTotal} / ${maxTotal}`;
        document.getElementById("resPercent").textContent = `${percentage}%`;

        const statusEl = document.getElementById("resStatus");
        statusEl.textContent = isPass ? "PASS" : "COMPARTMENT";
        statusEl.className = isPass ? "pass-badge" : "fail-badge";

        document.getElementById("resDate").textContent = `Date: ${new Date().toLocaleDateString("en-IN")}`;
        marksheetWrapper.classList.remove("hidden");
        marksheetWrapper.scrollIntoView({ behavior: "smooth" });
    }

    // Print Action
    document.getElementById("printBtn").addEventListener("click", () => {
        window.print();
    });

    // PDF Download Action
    document.getElementById("downloadPdfBtn").addEventListener("click", () => {
        const element = document.getElementById("marksheetDocument");
        const roll = document.getElementById("resRoll").textContent;
        const opt = {
            margin: 0.4,
            filename: `Marksheet_${roll}.pdf`,
            image: { type: "jpeg", quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
        };
        html2pdf().set(opt).from(element).save();
    });
});
