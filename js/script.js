/* =========================================================
   Fieldstone & Co. — shared site behavior
   Mobile nav collapse and the FAQ accordion are handled
   natively by Bootstrap's JS bundle (data-bs-* attributes),
   so this file only covers behavior Bootstrap doesn't provide.
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Highlight current page in nav ---------- */
  var here = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav-links .nav-link').forEach(function (link) {
    var linkPage = link.getAttribute('href');
    if (linkPage === here || (here === '' && linkPage === 'index.html')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  /* ---------- Current date display ---------- */
  document.querySelectorAll('[data-current-date]').forEach(function (el) {
    var now = new Date();
    var options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    el.textContent = now.toLocaleDateString(undefined, options);
  });

  /* ---------- Property filter (Properties page) ---------- */
  var filterBar = document.querySelector('.filter-bar');
  if (filterBar) {
    var buttons = filterBar.querySelectorAll('.filter-btn');
    var cards = document.querySelectorAll('.property-card');

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var filter = btn.getAttribute('data-filter');

        cards.forEach(function (card) {
          var status = card.getAttribute('data-status');
          var show = filter === 'all' || filter === status;
          card.closest('.property-col').classList.toggle('d-none', !show);
        });
      });
    });
  }

  /* ---------- Inquiry form submission (Bootstrap validation styles) ---------- */
  var inquiryForm = document.getElementById('inquiry-form');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();
      e.stopPropagation();

      if (!inquiryForm.checkValidity()) {
        inquiryForm.classList.add('was-validated');
        return;
      }

      var name = inquiryForm.querySelector('#name').value.trim();

      // Show a browser alert confirming submission
      alert('Thank you, ' + name + '! Your inquiry has been received. ' +
            'A Fieldstone & Co. agent will be in touch with you shortly.');

      // Also show an inline success note and reset the form
      var successBox = document.getElementById('form-success');
      if (successBox) {
        successBox.classList.add('show');
        successBox.textContent = 'Message sent \u2014 thanks, ' + name + '! We will reply within one business day.';
      }

      inquiryForm.reset();
      inquiryForm.classList.remove('was-validated');
    });
  }

});
