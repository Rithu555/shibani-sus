document.addEventListener('DOMContentLoaded', () => {
  const homeLink = document.getElementById('home-link');
  const dashboardLink = document.getElementById('dashboard-link');
  const complainLink = document.getElementById('complain-link');
  
  const registerComplainBtn = document.getElementById('register-complain-btn');
  const viewDashboardBtn = document.getElementById('view-dashboard-btn');
  
  const homeSection = document.getElementById('home');
  const complainSection = document.getElementById('complain');
  const dashboardSection = document.getElementById('dashboard');
  
  const allSections = [homeSection, complainSection, dashboardSection];
  const allLinks = [homeLink, dashboardLink, complainLink];

  function showSection(sectionToShow) {
    allSections.forEach(section => section.classList.add('hidden'));
    sectionToShow.classList.remove('hidden');
  }

  function setActiveLink(linkToActivate) {
    allLinks.forEach(link => link.classList.remove('active'));
    linkToActivate.classList.add('active');
  }

  // Navbar events
  homeLink.addEventListener('click', (e) => {
    e.preventDefault();
    showSection(homeSection);
    setActiveLink(homeLink);
  });

  dashboardLink.addEventListener('click', (e) => {
    e.preventDefault();
    showSection(dashboardSection);
    setActiveLink(dashboardLink);
  });

  complainLink.addEventListener('click', (e) => {
    e.preventDefault();
    showSection(complainSection);
    setActiveLink(complainLink);
  });

  // Buttons
  registerComplainBtn.addEventListener('click', () => {
    showSection(complainSection);
    setActiveLink(complainLink);
  });

  viewDashboardBtn.addEventListener('click', () => {
    showSection(dashboardSection);
    setActiveLink(dashboardLink);
  });
});