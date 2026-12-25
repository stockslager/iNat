// modals.js (requires common_functions.js for faddelem and root_observations)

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

