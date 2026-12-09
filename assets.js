const DEFAULT_SYSTEM_ASSETS = {
    brand: {
        name: "Rajput IT Solutions",
        portalTitle: "Academic & Result Hub"
    },
    pages: {
        dashboard: "index.html",
        result: "result.html",
        academics: "academics.html",
        pyq: "pyq.html",
        sqp: "sqp.html",
        supportMaterial: "support-material.html",
        formula: "formula.html",
        forms: "forms.html",
        adminLogin: "admin-login.html",
        adminDashboard: "admin-dashboard.html",
        assetsManager: "assets.html"
    },
    apis: {
        resultEndpoint: "",
        adminLoginEndpoint: "",
        appsScriptBaseUrl: ""
    },
    drive: {
        pyqSqpMergedFolderUrl: "https://drive.google.com/drive/folders/YOUR_MERGED_FOLDER_ID",
        supportMaterialFolderUrl: "https://drive.google.com/drive/folders/YOUR_SUPPORT_FOLDER_ID"
    },
    officialUrls: {
        pyq: "https://cbseacademic.nic.in/previous_year_question_paper.html",
        sqp: "https://cbseacademic.nic.in/SQP_CLASSXII_2025_26.html",
        support: "https://cbseacademic.nic.in/additional_studymaterial.html",
        boardHome: "https://www.cbse.gov.in/"
    },
    images: {
        boardLogo: ""
    },
    supportMaterialImages: {
        defaultCover: "https://via.placeholder.com/400x240/1e293b/38bdf8?text=Support+Material",
        class9Science: "https://via.placeholder.com/400x240/0f172a/38bdf8?text=Class+9+Science",
        class9Maths: "https://via.placeholder.com/400x240/0f172a/818cf8?text=Class+9+Maths",
        class10Science: "https://via.placeholder.com/400x240/0f172a/34d399?text=Class+10+Science",
        class10Sst: "https://via.placeholder.com/400x240/0f172a/fbbf24?text=Class+10+SST",
        pcmCover: "https://via.placeholder.com/400x240/1e1b4b/38bdf8?text=PCM+Stream",
        pcbCover: "https://via.placeholder.com/400x240/132e35/34d399?text=PCB+Stream",
        financeCover: "https://via.placeholder.com/400x240/311042/f472b6?text=Finance+Stream",
        humanitiesCover: "https://via.placeholder.com/400x240/1e293b/c084fc?text=Humanities+Stream"
    },
    security: {
        recaptchaSiteKey: "",
        demoAdminId: "ADMIN01",
        demoAdminPass: "Admin@123"
    },
    modules: [
        { name: "Student Portal", url: "result.html" },
        { name: "Academic Hub", url: "academics.html" },
        { name: "Formula Sheet", url: "formula.html" },
        { name: "Forms", url: "forms.html" },
        { name: "Asset Manager", url: "assets.html" },
        { name: "Admin Portal", url: "admin-login.html" }
    ]
};

// Merge custom overrides saved via assets.html / admin-dashboard.js
(function hydrateAssets() {
    const cloned = JSON.parse(JSON.stringify(DEFAULT_SYSTEM_ASSETS));
    try {
        const saved = JSON.parse(localStorage.getItem("edu_custom_assets_v1") || "[]");
        if (Array.isArray(saved)) {
            saved.forEach(({ key, url }) => {
                if (!key || !url) return;
                if (key === "api_results") cloned.apis.resultEndpoint = url;
                else if (key === "api_login") cloned.apis.adminLoginEndpoint = url;
                else if (key === "api_apps_script") cloned.apis.appsScriptBaseUrl = url;
                else if (key === "drive_pyq_sqp_hub") cloned.drive.pyqSqpMergedFolderUrl = url;
                else if (key === "official_pyq") cloned.officialUrls.pyq = url;
                else if (key === "official_sqp") cloned.officialUrls.sqp = url;
                else if (key === "official_support") cloned.officialUrls.support = url;
                else if (key === "board_logo") cloned.images.boardLogo = url;
                else if (key.startsWith("sm_img_")) {
                    const imgKey = key.replace("sm_img_", "");
                    cloned.supportMaterialImages[imgKey] = url;
                } else {
                    cloned.custom = cloned.custom || {};
                    cloned.custom[key] = url;
                }
            });
        }
    } catch {
        // Ignore storage parse errors
    }
    window.SYSTEM_ASSETS = cloned;
})();
