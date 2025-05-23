let currentPage = 1;
const totalPages = 4;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
  showPage(currentPage);
  
  // Form submissions
  document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    goToPage(4); // After login, go to account settings
  });
  
  document.getElementById('createAccountForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    goToPage(4); // After account creation, go to account settings
  });
  
  // Add click handlers for flash indicators
  document.querySelectorAll('.flash').forEach(flash => {
    flash.addEventListener('click', function() {
      const pageNumber = parseInt(this.dataset.page);
      goToPage(pageNumber);
    });
  });
});

// Navigation functions
function goToPage(pageNumber) {
  if (pageNumber >= 1 && pageNumber <= totalPages) {
    currentPage = pageNumber;
    showPage(currentPage);
  }
}

function showPage(pageNumber) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });

  // Show the current page
  document.getElementById(`page${pageNumber}`).classList.add('active');

  // Update page indicator
  document.getElementById('currentPage').textContent = pageNumber;
  
  // Update flash indicators
  document.querySelectorAll('.flash').forEach(flash => {
    flash.classList.remove('active');
    if (parseInt(flash.dataset.page) === pageNumber) {
      flash.classList.add('active');
    }
  });
}