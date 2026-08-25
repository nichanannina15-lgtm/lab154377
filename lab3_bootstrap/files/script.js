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
  // 3) ปิดเมนู Navbar (มือถือ) อัตโนมัติ หลังกดลิงก์เมนู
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
