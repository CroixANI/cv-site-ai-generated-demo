// pets.js — Client-side filtering for the Pets archive

function initFiltering() {
  const params = new URLSearchParams(window.location.search);
  const tag = params.get('tag');

  const filterStatus = document.getElementById('filter-status');
  const activeTagName = document.getElementById('active-tag-name');
  const clearBtn = document.getElementById('clear-filter');
  const pets = document.querySelectorAll('.pet-section');
  const sidebarLinks = document.querySelectorAll('.sidebar-nav-link');

  function updateZebraStriping() {
    let visibleIndex = 0;
    pets.forEach(pet => {
      if (!pet.hidden) {
        pet.classList.toggle('section--lift', visibleIndex % 2 === 1);
        visibleIndex++;
      }
    });
  }

  function updateSidebar(visiblePetIds) {
    sidebarLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#pet-')) {
        const id = href.substring(1);
        const parentLi = link.closest('li');
        if (parentLi) {
          if (visiblePetIds === null || visiblePetIds.has(id)) {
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
      pets.forEach(p => p.hidden = false);
      filterStatus.hidden = true;
      updateSidebar(null);
      updateZebraStriping();
      return;
    }

    const lowerTag = tagName.toLowerCase();
    let found = 0;
    const visibleIds = new Set();

    pets.forEach(pet => {
      const techs = pet.getAttribute('data-tech') || '';
      const techArray = techs.split(',').map(t => t.trim());

      if (techArray.includes(lowerTag)) {
        pet.hidden = false;
        visibleIds.add(pet.id);
        found++;
      } else {
        pet.hidden = true;
      }
    });

    if (found > 0) {
      activeTagName.textContent = tagName.toUpperCase();
      filterStatus.hidden = false;
      updateSidebar(visibleIds);
    } else {
      pets.forEach(p => p.hidden = false);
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

  document.addEventListener('click', (e) => {
    const tagLink = e.target.closest('.proj-tag');
    if (tagLink) {
      e.preventDefault();
      const url = new URL(tagLink.href);
      const newTag = url.searchParams.get('tag');

      window.history.pushState({}, '', tagLink.href);
      applyFilter(newTag);

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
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
