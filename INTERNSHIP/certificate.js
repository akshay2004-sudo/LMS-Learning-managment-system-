document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;
    const userMenuBtn = document.getElementById('user-menu-btn');
    const userDropdown = document.getElementById('user-dropdown');
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlElement.classList.add('dark');
        updateThemeIcon(true);
    } else {
        htmlElement.classList.remove('dark');
        updateThemeIcon(false);
    }
    themeToggleBtn.addEventListener('click', () => {
        const isDark = htmlElement.classList.toggle('dark');
        localStorage.theme = isDark ? 'dark' : 'light';
        updateThemeIcon(isDark);
    });
    function updateThemeIcon(isDark) {
        if(isDark) {
            themeIcon.classList.replace('ph-sun', 'ph-moon');
            themeIcon.classList.replace('text-yellow-500', 'text-primary');
        } else {
            themeIcon.classList.replace('ph-moon', 'ph-sun');
            themeIcon.classList.replace('text-primary', 'text-yellow-500');
        }
    }
    userMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        userDropdown.classList.toggle('hidden');
        if (!userDropdown.classList.contains('hidden')) {
            userDropdown.classList.remove('opacity-0', 'scale-95');
            userDropdown.classList.add('opacity-100', 'scale-100');
        } else {
            userDropdown.classList.add('opacity-0', 'scale-95');
            userDropdown.classList.remove('opacity-100', 'scale-100');
        }
    });
    document.addEventListener('click', (e) => {
        if (!userMenuBtn.contains(e.target) && !userDropdown.contains(e.target)) {
            if (!userDropdown.classList.contains('hidden')) {
                userDropdown.classList.add('hidden');
                userDropdown.classList.add('opacity-0', 'scale-95');
                userDropdown.classList.remove('opacity-100', 'scale-100');
            }
        }
    });
    const logoutBtn = document.getElementById('logout-btn');
    if(logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            window.location.href = 'landing.html';
        });
    }
const studentName = localStorage.getItem("studentName");      
const completionDate = localStorage.getItem("completionDate"); 
document.getElementById("cert-name").innerText = studentName || "Student Name";
document.getElementById("cert-date").innerText = completionDate || "Date Not Found";
document.getElementById('cert-id').textContent =
    Math.random().toString(36).substr(2, 4).toUpperCase() + "-" +
    Math.random().toString(36).substr(2, 4).toUpperCase();
    const downloadBtn = document.getElementById('download-btn');
    const certContainer = document.getElementById('certificate-container');
    const btnIcon = document.getElementById('btn-icon');
    const btnText = document.getElementById('btn-text');
    downloadBtn.addEventListener('click', async () => {
        const originalText = btnText.innerText;
        btnText.innerText = "Generating PDF...";
        btnIcon.classList.remove('ph-download-simple');
        btnIcon.classList.add('ph-spinner', 'animate-spin');
        downloadBtn.disabled = true;
        downloadBtn.classList.add('opacity-75', 'cursor-not-allowed');
        try {
            const { jsPDF } = window.jspdf;
            const canvas = await html2canvas(certContainer, {
                scale: 3, 
                useCORS: true, 
                backgroundColor: '#ffffff' 
            });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('l', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save('Congnifly_Certificate.pdf');
        } catch (error) {
            console.error("PDF Generation Error:", error);
            alert("An error occurred while generating the PDF. Please try again.");
        } finally {
            btnText.innerText = originalText;
            btnIcon.classList.remove('ph-spinner', 'animate-spin');
            btnIcon.classList.add('ph-download-simple');
            downloadBtn.disabled = false;
            downloadBtn.classList.remove('opacity-75', 'cursor-not-allowed');
        }
    });

});