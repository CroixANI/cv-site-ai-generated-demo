// projects.js — Client-side filtering for the Projects archive

function initFiltering() {
  const params = new URLSearchParams(window.location.search);
  const tag = params.get('tag');
  
  const filterStatus = document.getElementById('filter-status');
  const activeTagName = document.getElementById('active-tag-name');
  const clearBtn = document.getElementById('clear-filter');
  const projects = document.querySelectorAll('.project-section');
  const sidebarLinks = document.querySelectorAll('.sidebar-nav-link');

  function updateZebraStriping() {
    let visibleIndex = 0;
    projects.forEach(project => {
      if (!project.hidden) {
        project.classList.toggle('section--lift', visibleIndex % 2 === 1);
        visibleIndex++;
      }
    });
  }

  function updateSidebar(visibleProjectIds) {
    sidebarLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#project-')) {
        const id = href.substring(1); // Remove #
        const parentLi = link.closest('li');
        if (parentLi) {
          if (visibleProjectIds === null || visibleProjectIds.has(id)) {
            parentLi.hidden = false;
          } else {
            parentLi.hidden = true;
          }
        }
      }
    });
  }

  function applyFilter(tagName) {
    if (!tagName) {
      // Clear filter
      projects.forEach(p => p.hidden = false);
      filterStatus.hidden = true;
      updateSidebar(null);
      updateZebraStriping();
      return;
    }

    const lowerTag = tagName.toLowerCase();
    let found = 0;
    const visibleIds = new Set();
    
    projects.forEach(project => {
      const techs = project.getAttribute('data-tech') || '';
      // technologies is a comma-separated list
      const techArray = techs.split(',').map(t => t.trim());
      
      if (techArray.includes(lowerTag)) {
        project.hidden = false;
        visibleIds.add(project.id);
        found++;
      } else {
        project.hidden = true;
      }
    });

    if (found > 0) {
      activeTagName.textContent = tagName.toUpperCase();
      filterStatus.hidden = false;
      updateSidebar(visibleIds);
    } else {
      // If no projects match, just clear if no results to avoid empty screen
      projects.forEach(p => p.hidden = false);
      filterStatus.hidden = true;
      updateSidebar(null);
    }
    
    updateZebraStriping();
  }

  if (tag) {
    applyFilter(tag);
  } else {
    updateZebraStriping();
  }

  // Intercept tag clicks for instant filtering
  document.addEventListener('click', (e) => {
    const tagLink = e.target.closest('.proj-tag');
    if (tagLink) {
      e.preventDefault();
      const url = new URL(tagLink.href);
      const newTag = url.searchParams.get('tag');
      
      window.history.pushState({}, '', tagLink.href);
      applyFilter(newTag);
      
      // Scroll to top of projects if we are deep in the list
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      // Update URL without reload
      const newUrl = window.location.pathname;
      window.history.pushState({}, '', newUrl);
      applyFilter(null);
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFiltering);
} else {
  initFiltering();
}
