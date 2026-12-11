function furlCell(params,txt=url) { return ''+txt+''; }; 

function furlCellBlank(params, txt) { return '' + txt + ''; }

function openImageModal(imgSrc, captionText, obsLink, useBlank) {
  let existing = document.getElementById('imageModalBackdrop');
  if (existing) { existing.remove(); }
  let backdrop = faddelem('div', document.body, { id: 'imageModalBackdrop', classList: 'image-modal-backdrop' });
  let contentBox = faddelem('div', backdrop, { classList: 'image-modal-content-box' });
  let closeBtn = faddelem('div', contentBox, { classList: 'image-modal-close', innerHTML: '×', title: 'Close' });
  let linkAttrs = { href: obsLink, title: 'Open observation page — ' + captionText };
  if (useBlank) {
     linkAttrs.target = '_blank';
     linkAttrs.rel = 'noopener noreferrer';
  }
  let imgLink = faddelem('a', contentBox, linkAttrs);
  let modalImg = faddelem('img', imgLink, { classList: 'image-modal-content', src: imgSrc, style: { cursor: 'pointer' } });
  
  function closeModal() {
    backdrop.remove(); 
    document.removeEventListener('keydown', handleKeyDown);
  }
  function handleKeyDown(e) {
    if (e.key === 'Escape') { closeModal(); }
  }
  
  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', function(e) {
    if (e.target === backdrop) { closeModal(); }
  });
  document.addEventListener('keydown', handleKeyDown);
}

function buildGrid(data, url=null, config=null, outlinks=null) {
  var results = data.results;
  var recsfound = results ? results.length : 0;
  var obsseq = 0;
  var grid = faddelem('div',document.body,{id:'grid',style:{height:cellpx+'px',width:cellpx+'px'}});
  for (r=1;r<=rows;r++) {
      for (c=1;c<=columns;c++) {
          var gcell = faddelem('div',grid,{classList:'gridcell',style:{
                        height:cellpx+'px',
                        width:cellpx+'px',
                        top:((r-1)*cellpx+(r<=1?0:r-1)*spacerpx)+'px',
                        left:((c-1)*cellpx+(c<=1?0:c-1)*spacerpx)+'px' }});
        
          if (recsfound===0&&data.total_results===0) {
             if( config && config.blankTargets === 'yes' ) {
                 gcell.innerHTML = furlCellBlank(famp(url || obsurl), 'nodata');
             } else {
                 gcell.innerHTML = furlCell(famp(url || obsurl), 'nodata');
             }
             break;
          } else if (recsfound===obsseq) {
             if( (fshorten(data.total_results-obsseq)) === 0 ){
                 gcell.innerHTML = '+0 more';
             } else {
                 if( config && config.blankTargets === 'yes' ) {
                     gcell.innerHTML = furlCellBlank(famp(url || obsurl),'+'+(fshorten(data.total_results-obsseq))+'more');
                 } else {
                     gcell.innerHTML = furlCell(famp(url || obsurl),'+'+(fshorten(data.total_results-obsseq))+'more');
                 }
             }
             obsseq = 0;
             if (r===1&&c>1) { grid.style.width = (c*cellpx+(c-1)*spacerpx)+'px'; };
                break;
             } else {
                let obs = results[obsseq];
                let photourl = (obs.photos && obs.photos.length > 0) ? obs.photos[0].url : null;
                let taxon = obs.taxon?(obs.taxon.preferred_common_name?(obs.taxon.preferred_common_name):obs.taxon.name):'(Unknown Taxon)';
                let user = obs.user.login+((obs.user.name&&obs.user.name!='')?(' ('+obs.user.name+')'):'');
                let obsdt = obs.time_observed_at?fdate(obs.time_observed_at,true):(obs.observed_on||'(Unknown Date)');
                let obsLink = famp(root_grid_cell+'/'+obs.id);
                let useBlank = (config && config.blankTargets === 'yes');
                let disableLinks = (outlinks === 'off');
                let container = gcell;

                if (!disableLinks) {
                    if (useBlank) {
                        container = faddelem('a', gcell, { href: obsLink, target: '_blank', rel: 'noopener noreferrer' });
                    } else {
                        container = faddelem('a', gcell, { href: obsLink });
                    }
                }

                if (!photourl) {
                   faddelem('span', container, { innerText: '❎' });
                } else {
                   let caption = taxon + ' observed by ' + user + ' on ' + obsdt;
                   let photo = faddelem('img', container, {
                       style: { width: cellpx + 'px', height: cellpx + 'px' },
                       title: caption,
                       src: ((cellpx <= 75) ? photourl : (cellpx <= 150) ? photourl.replace('square', 'small') : photourl.replace('square', 'medium'))
                   });

                   if (!disableLinks) {
                       container.addEventListener('click', function(e) {
                           e.preventDefault();
                           e.stopPropagation();
                           openImageModal(photourl.replace('square', 'large'), caption, obsLink, useBlank);
                       });
                   }
                }

                if (r===1&&c>1) { grid.style.width = (c*cellpx+(c-1)*spacerpx)+'px'; };
                   obsseq++;
                };
      };
      if (r>1) { grid.style.height = (r*cellpx+(r-1)*spacerpx)+'px'; };
         if (obsseq===0) { break; };
      };
}


/*function buildGrid(data, url=null, config=null, outlinks=null) {
  var results = data.results;
  var recsfound = results ? results.length : 0;
  var obsseq = 0;
  var grid = faddelem('div',document.body,{id:'grid',style:{height:cellpx+'px',width:cellpx+'px'}});
  for (r=1;r<=rows;r++) {
      for (c=1;c<=columns;c++) {
          var gcell = faddelem('div',grid,{classList:'gridcell',style:{
                        height:cellpx+'px',
                        width:cellpx+'px',
                        top:((r-1)*cellpx+(r<=1?0:r-1)*spacerpx)+'px',
                        left:((c-1)*cellpx+(c<=1?0:c-1)*spacerpx)+'px' }});
        
          if (recsfound===0&&data.total_results===0) {
             if( config && config.blankTargets === 'yes' ) {
                 gcell.innerHTML = furlCellBlank(famp(url || obsurl), 'nodata');
             } else {
                 gcell.innerHTML = furlCell(famp(url || obsurl), 'nodata');
             }
             break;
          } else if (recsfound===obsseq) {
             if( (fshorten(data.total_results-obsseq)) === 0 ){
                 gcell.innerHTML = '+0 more';
             } else {
                 if( config && config.blankTargets === 'yes' ) {
                     gcell.innerHTML = furlCellBlank(famp(url || obsurl),'+'+(fshorten(data.total_results-obsseq))+'more');
                 } else {
                     gcell.innerHTML = furlCell(famp(url || obsurl),'+'+(fshorten(data.total_results-obsseq))+'more');
                 }
             }
             obsseq = 0;
             if (r===1&&c>1) { grid.style.width = (c*cellpx+(c-1)*spacerpx)+'px'; };
                break;
             } else {
                let obs = results[obsseq];
                //let photourl = (obs.photos.length>0) ? obs.photos[0].url : null;
                let photourl = (obs.photos && obs.photos.length > 0) ? obs.photos[0].url : null;
                let taxon = obs.taxon?(obs.taxon.preferred_common_name?(obs.taxon.preferred_common_name):obs.taxon.name):'(Unknown Taxon)';
                let user = obs.user.login+((obs.user.name&&obs.user.name!='')?(' ('+obs.user.name+')'):'');
                let obsdt = obs.time_observed_at?fdate(obs.time_observed_at,true):(obs.observed_on||'(Unknown Date)');
                let obsLink = famp(root_grid_cell+'/'+obs.id);
                let useBlank = (config && config.blankTargets === 'yes');
                let anchor = '';
                if( useBlank ) {
                    anchor = faddelem('a', gcell, { href: obsLink, target: '_blank', rel: 'noopener noreferrer' });
                } else {
                    anchor = faddelem('a',gcell,{href:obsLink});
                }
                if (!photourl) {
                   faddelem('span',anchor,{innerText:'❎'});
                } else {
                   let caption = taxon + ' observed by ' + user + ' on ' + obsdt;
                   let photo = faddelem('img',anchor,{style:{width:cellpx+'px',height:cellpx+'px'}, title: caption, src: ((cellpx<=75) ? photourl : (cellpx<=150) ? photourl.replace('square','small') : photourl.replace('square','medium')) });
                   anchor.addEventListener('click', function(e) {
                           e.preventDefault();
                           e.stopPropagation();
                           openImageModal(photourl.replace('square','large'), caption, obsLink, useBlank);
                   });
                }
                if (r===1&&c>1) { grid.style.width = (c*cellpx+(c-1)*spacerpx)+'px'; };
                   obsseq++;
                };
      };
      if (r>1) { grid.style.height = (r*cellpx+(r-1)*spacerpx)+'px'; };
         if (obsseq===0) { break; };
      };
}*/
