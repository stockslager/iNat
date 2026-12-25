// modals.js (requires common_functions.js for faddelem and root_observations)

//**************************************************
// image grid shared by obs_table and garden_grid
//**************************************************
function renderObsGridTiles(gridContainer, results, options = {}) {
   const {
      imageSize  = 'small',
      showLabels = true
   } = options;

   gridContainer.innerHTML = '';

   const photoResults = (results || []).filter(
      obs => Array.isArray(obs.photos) && obs.photos.length > 0
   );

   photoResults.forEach(obs => {
      const obsUri = obs.uri || (root_observations + obs.id);
      const photo = obs.photos[0];
      const thumbUrl = photo.url.replace('square', imageSize);
      const label = (obs.taxon && (obs.taxon.preferred_common_name || obs.taxon.name)) || 'Unknown';
      const credit = photo.attribution ? `${label} — ${photo.attribution}` : label;

      const tile = faddelem('a', gridContainer, {
         className: 'obs-grid-tile',
         href: obsUri,
         target: '_blank',
         rel: 'noopener noreferrer'
      });

      faddelem('img', tile, {
         className: 'obs-grid-img',
         src: thumbUrl,
         alt: credit,
         loading: 'lazy'
      });

      if (showLabels) {
         faddelem('span', tile, {
            className: 'obs-grid-caption',
            textContent: label
         });
      }
   });

   return photoResults.length;
}

function populateObsGridModal(results, options = {}) {
   let modal = document.getElementById('obs-grid-modal');

   if (!modal) {
      modal = faddelem('div', document.body, {
         id: 'obs-grid-modal',
         className: 'obs-grid-modal'
      });

      faddelem('a', modal, {
         href: '#_',
         className: 'obs-grid-backdrop-close',
         ariaLabel: 'Close modal'
      });

      const content = faddelem('div', modal, { className: 'obs-grid-modal-content' });
      const header = faddelem('div', content, { className: 'obs-grid-modal-header' });

      faddelem('h3', header, {
         id: 'obs-grid-modal-title',
         className: 'obs-grid-modal-title'
      });

      faddelem('a', header, {
         href: '#_',
         className: 'obs-grid-close',
         innerHTML: '&times;',
         title: 'Close'
      });

      faddelem('div', content, {
         id: 'obs-grid-container',
         className: 'obs-grid-container'
      });
   }

   const titleEl = document.getElementById('obs-grid-modal-title');
   const gridContainer = document.getElementById('obs-grid-container');

   const count = renderObsGridTiles(gridContainer, results, options);
   titleEl.textContent = 'Observation Photos (' + count + ')';
}
// end image grid 

//**************************************************
// Observers Modal (shared by obs_table.html and garden_activity.html)
//**************************************************
// Shared table renderer for Observers (used by both the modal and inline garden_observers.html)
function renderObserversTable(container, items) {
   container.innerHTML = '';

   if (!items || items.length === 0) {
      faddelem('p', container, { innerText: 'No observers returned.' });
      return;
   }

   const table = faddelem('table', container, { id: 'observers-table' });
   const thead = faddelem('thead', table);
   const hrow = faddelem('tr', thead);
   faddelems('th', hrow, [
      { innerText: 'Avatar' },
      { innerText: 'Observer' },
      { innerText: 'Obs' },
      { innerText: 'Species' }
   ]);

   const tbody = faddelem('tbody', table);

   items.forEach(item => {
      const user = item.user || {};
      const login = user.login || 'Unknown';
      const avatarUrl = user.icon || '';

      let nextState = setUser(appState, login);
      nextState = setPage(nextState, '1');
      // On garden_observers.html, clicking an observer filters garden_activity.html by that user
      const targetPage = window.location.pathname.endsWith('garden_observers.html')
         ? './garden_activity.html'
         : window.location.pathname;
      const filterHref = targetPage + buildParameterList(nextState);

      const row = faddelem('tr', tbody);
      faddelems('td', row, [
         {
            innerHTML: avatarUrl
               ? '<img class="icon" src="' + avatarUrl + '" alt="" loading="lazy" />'
               : '-'
         },
         {
            innerHTML: '<a href="' + filterHref + '">' + login + '</a>'
         },
         {
            innerHTML: Number(item.observation_count || 0).toLocaleString()
         },
         {
            innerHTML: Number(item.species_count || 0).toLocaleString()
         }
      ]);
   });
}

function ensureObserversModal() {
   if (document.getElementById('observers-modal')) return;

   const modal = faddelem('div', document.body, {
      id: 'observers-modal',
      className: 'obs-grid-modal'
   });

   const content = faddelem('div', modal, { className: 'obs-grid-modal-content' });

   const closeBtn = faddelem('button', content, {
      type: 'button',
      className: 'image-modal-close',
      innerHTML: '&times;',
      title: 'Close'
   });

   const header = faddelem('div', content, { className: 'obs-grid-modal-header' });
   const headerLeft = faddelem('div', header, {
      style: { display: 'flex', alignItems: 'center', gap: '12px' }
   });

   faddelem('img', headerLeft, {
      id: 'observers-plant-icon',
      style: {
         width: '38px',
         height: '38px',
         borderRadius: '50%',
         objectFit: 'cover',
         display: 'none',
         flexShrink: '0'
      }
   });

   const titleStack = faddelem('div', headerLeft);
   faddelem('h3', titleStack, {
      id: 'observers-modal-title',
      className: 'obs-grid-modal-title',
      textContent: 'Observers'
   });
   faddelem('div', titleStack, {
      id: 'observers-description',
      style: { fontSize: '12px', opacity: '0.85', marginTop: '2px' }
   });

   faddelem('div', content, { id: 'observers-container' });

   const closeModal = () => {
      modal.style.display = 'none';
   };

   closeBtn.addEventListener('click', closeModal);
   modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
   });
}

async function populateObserversModal(config, results) {
   ensureObserversModal();

   const modal = document.getElementById('observers-modal');
   const titleEl = document.getElementById('observers-modal-title');
   const descEl = document.getElementById('observers-description');
   const iconEl = document.getElementById('observers-plant-icon');
   const gridContainer = document.getElementById('observers-container');

   modal.style.display = 'flex';
   titleEl.textContent = 'Observers (Loading...)';
   descEl.textContent = '';
   gridContainer.innerHTML = '';
   gridContainer.style.display = 'block';

   const rawParams = setupAPIParams(config);
   const params = new URLSearchParams(rawParams.replace(/^[?&]/, ''));

   params.delete('page');
   params.delete('fields');
   params.set('per_page', '500');

   const apiUrl = 'https://api.inaturalist.org/v2/observations/observers?'
      + params.toString()
      + '&fields=(observation_count:!t,species_count:!t,user:(id:!t,login:!t,name:!t,icon:!t))';

   try {
      const resp = await fetch(apiUrl);
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      const data = await resp.json();
      const items = data.results || [];

      let rawPlantVal = '';
      const fieldNames = typeof getFieldNames === 'function' ? getFieldNames(appState) : [];
      const fieldValues = typeof getFieldValues === 'function' ? getFieldValues(appState) : [];
      const plantIdx = fieldNames.findIndex(n => /plant/i.test(n));
      if (plantIdx >= 0 && fieldValues[plantIdx]) {
         rawPlantVal = fieldValues[plantIdx].trim();
      } else if (fieldValues.length > 0 && fieldValues[0]) {
         rawPlantVal = fieldValues[0].trim();
      }

      const plantInfo = rawPlantVal
         ? resolvePlantTaxonInfo(rawPlantVal, results)
         : { label: 'All Plants', photoUrl: '' };

      titleEl.textContent = 'Observers (' + items.length + ')';
      descEl.textContent = rawPlantVal ? ('Top observers on ' + plantInfo.label + '.') : 'Top observers across all plants.';

      if (plantInfo.photoUrl) {
         iconEl.src = plantInfo.photoUrl;
         iconEl.style.display = 'block';
      } else {
         iconEl.removeAttribute('src');
         iconEl.style.display = 'none';
      }

      renderObserversTable(gridContainer, items);
   } catch (err) {
      titleEl.textContent = 'Observers';
      faddelem('div', gridContainer, {
         textContent: 'Could not load observers: ' + err.message
      });
   }
}
// end observers modal
