function initMobileMenu() {
  // (mantendo jQuery porque você já usa)
  $('#mobile-btn').on('click', function () {
    $('#mobile-menu').toggleClass('active');
    $('#mobile-btn').find('i').toggleClass('fa-x');
  });
}

function closeMobileMenu() {
  $('#mobile-menu').removeClass('active');
  $('#mobile-btn').find('i').removeClass('fa-x');
}
