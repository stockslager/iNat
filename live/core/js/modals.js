// modals.js (requires common_functions.js for faddelem and root_observations)

function renderObsGridTiles(gridContainer, results, options = {}) {
   const {
      imageSize  = 'medium',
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
