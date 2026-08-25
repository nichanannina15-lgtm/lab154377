// =========================================================
// script.js
// Animation น้อย ใช้เฉพาะฟังก์ชันที่จำเป็นต่อ UX
// =========================================================

document.addEventListener('DOMContentLoaded', function () {

    // ---------------------------------------------------------
    // 1) ใส่ปีปัจจุบันใน Footer อัตโนมัติ
    // ---------------------------------------------------------
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // ---------------------------------------------------------
    // 2) เปลี่ยนข้อความปุ่ม "Learn more" เป็น "Show less"
    //    เมื่อกล่องแนะนำตัว (About me more) ถูกเปิด/ปิด
    // ---------------------------------------------------------
    const aboutMore = document.getElementById('aboutMore');
    const learnMoreBtn = document.querySelector('.btn-learn-more');

    if (aboutMore && learnMoreBtn) {
        aboutMore.addEventListener('shown.bs.collapse', function () {
            learnMoreBtn.textContent = 'Show less';
        });
        aboutMore.addEventListener('hidden.bs.collapse', function () {
            learnMoreBtn.textContent = 'Learn more';
        });
    }

    // ---------------------------------------------------------
    // 3) สลับธีม Y2K Punk เฉพาะกล่อง Cruxology Store
    // ---------------------------------------------------------
    const y2kToggle = document.getElementById('y2kToggle');
    const cruxologyBlock = document.getElementById('cruxologyBlock');

    if (y2kToggle && cruxologyBlock) {
        y2kToggle.addEventListener('click', function () {
            cruxologyBlock.classList.toggle('theme-y2k');
            const isOn = cruxologyBlock.classList.contains('theme-y2k');
            y2kToggle.textContent = isOn ? '⚡ Back to Normal' : '⚡ Y2K Punk Mode';
        });
    }

    // ---------------------------------------------------------
    // 4) สลับธีม Art (สีแดงเลือดหมู) เฉพาะกล่อง Art Idea
    // ---------------------------------------------------------
    const artToggle = document.getElementById('artToggle');
    const artBlock = document.getElementById('artBlock');

    if (artToggle && artBlock) {
        artToggle.addEventListener('click', function () {
            artBlock.classList.toggle('theme-art');
            const isOn = artBlock.classList.contains('theme-art');
            artToggle.textContent = isOn ? '🩸 Back to Normal' : '🩸 Art Mode';
        });
    }

    // ---------------------------------------------------------
    // 5) ปิดเมนู Navbar (มือถือ) อัตโนมัติ หลังกดลิงก์เมนู
    // ---------------------------------------------------------
    const navLinks = document.querySelectorAll('#mainNav .nav-link');
    const navCollapseEl = document.getElementById('mainNav');

    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            if (navCollapseEl.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navCollapseEl)
                    || new bootstrap.Collapse(navCollapseEl);
                bsCollapse.hide();
            }
        });
    });

});