// root directory for inat observations    
const root_observations = 'https://www.inaturalist.org/observations/'; 
const root_people       = 'https://www.inaturalist.org/people/';
const root_obs_fields   = 'https://www.inaturalist.org/observation_fields/';
const root_projects     = 'https://www.inaturalist.org/projects/';
const root_taxa         = 'https://www.inaturalist.org/taxa/';
const root_places       = 'https://www.inaturalist.org/places/';
const root_grid_cell    = 'https://www.inaturalist.org/observations';  

// json root dir
const json_root = '../core/json/';

// JavaScript root dir 
const js_root = '../core/js/';

// badges
const inat_title_logo = '<img src="../core/assets/inat_logo_vector.svg" alt="iNaturalist" class="inat-badge" />';
const inat_home_logo  = '<img src="../core/assets/inat_logo_vector.svg" alt="Home" style="width: 1.5em; height: 1.5em; vertical-align: middle; margin-left: 6px; filter: brightness(0) invert(0.93);" />';
const luna_moth_logo  = '<img src="../core/assets/luna_moth_icon.png"   alt="Arc of Appalachia" style="width: 1.5em; height: 1.5em; object-fit: contain; vertical-align: middle; margin-left: 6px;" />';

// the path to wherever common_functions lives.  allows relative paths within common_functions
const CORE_BASE_URL = (document.currentScript && document.currentScript.src)
    ? new URL('..', document.currentScript.src).href
    : '../core/';

// outlinks used in cncnpc_seeds_fields.html
// usda outlink 
// missour botanical garden outlink 
const root_usda = 'https://plants.usda.gov/plant-profile/';
const root_missouri = 'https://www.missouribotanicalgarden.org/PlantFinder/PlantFinderDetails.aspx?kempercode=';

// global constants...
const CONST_TOTAL_SPECIES   = 'total species: ';  // common api results header
const CONST_TOTAL_OBS       = 'total observations: ';
const CONST_PAGE            = 'page: ';           // common api results header 
const CONST_PER_PAGE        = 'per page: ';       // common api results header
const CONST_ON              = 'On ';
const CONST_ALL_PLANTS      = 'All Plants';
const CONST_SPECIES         = 'species:';
const CONST_OBSERVATIONS    = 'observations:';
const CONST_OBSERVERS       = 'Observers';
const CONST_ENTIRE_UMBRELLA = 'Entire Umbrella';
const CONST_OF              = ' of ';
const CONST_ABOUT           = 'About';
const CONST_MAP             = 'Map';
const CONST_CHOOSE_PLANT    = 'Choose Plant';
const CONST_SHOWING_COUNTS_FOR = 'showing counts for';

const LIFE_STAGE_MAP = {
  '2': 'adult',
  '3': 'teneral',
  '4': 'pupa',
  '5': 'nymph',
  '6': 'larva',
  '7': 'egg',
  '8': 'juvenile',
  '16': 'subimago'
};

const EVIDENCE_MAP = {
  '23': 'feather',
  '24': 'organism',
  '25': 'scat',
  '26': 'track',
  '27': 'bone',
  '28': 'molt',
  '29': 'gall',
  '30': 'egg',
  '31': 'hair',
  '32': 'leafmine',
  '35': 'construction'
};

const SEX_MAP = {
  '10': 'female',
  '11': 'male',
  '20': 'cannot be determined'
};

const UMBRELLA_PATHS = { rewild:      'rewild/',         '152539': 'rewild/',
                         arkansas:    'arkansas/',       '318650': 'arkansas/',
                         preserves:   'preserves/',      '276986': 'preserves/',
                         atx:         'atx/',            '310158': 'atx/',
                         smp:         'smp/',            '174445': 'smp/'   };

function getJsonFolder(jsonKey) {
   const key = (jsonKey || '').trim().toLowerCase();
   return UMBRELLA_PATHS[key] || '';
}

// over us
const CONST_MAP_CENTER      = '&centerlat=39.125110765542274&centerlng=-84.2456670686007';   
const CONST_LS_MAP_EXTENT   = { nelat:39.13893773451089,nelng:-84.2301281663201,swlat:39.112503771727305,swlng:-84.26446044171072 };

// show menu
const CONST_ALL            = 'all';              // common show drop down label
const CONST_SHOW           = 'Show';             // common show drop down title
const CONST_PLACE          = 'Place';            // common place drop down title

// show menu and home utf 8's
const CONST_PLUS_UTF8      = '&#10133;'          // plus symbol for show drop down
const CONST_SUNFLOWER_UTF8 = '&#127803;'         // sunflower icon for garden list
const CONST_LEAF_UTF8      = '&#127807;';        // leaf icon for yard list
const CONST_SEEDLING_UTF8  = '&#x1F331;';        // seedling icon
const CONST_BOOT_UTF8      = '<span style="font-size: 18px;">&#x1F97E;</span>';        // back icon for thru hiker
const CONST_NPC_UTF8       = '&#128101;';
const CONST_ART_UTF8       = '&#127912;';        // pallete icon for journaling / artwork
const CONST_ANIMALS_UTF8   = '&#128038;';        // bird
const CONST_STUDIES_UTF8   = '&#127891;';

// iNat api per_page (number of rows per_page requested from api)...
const CONST_OBSERVATIONS_PER_PAGE           = '30';
const CONST_SPECIES_COUNTS_PER_PAGE         = '100';
const CONST_OBSERVATIONS_OBSERVERS_PER_PAGE = '100';

// --- GLOBAL HISTORY FIX FOR iNATURALIST EMBED ---
function initHistoryBlocker() {
    
    // FIX: Only save parameters if the user is explicitly on the dashboard file
    const isCurrentlyOnDashboard = window.location.pathname.includes('dashboard.html');
    if (window.self !== window.top && window.location.search && isCurrentlyOnDashboard) {
        sessionStorage.setItem('active_table_params', window.location.search);
    }

    // B. Hijack the global navigation routing
    document.addEventListener('click', function (event) {
        if (event.defaultPrevented) return;
        if (window.self === window.top) return;
      
        const link = event.target.closest('a');
        if (!link) return;

        // 1. UNIQUE FIX FOR YOUR CUSTOM BACK BUTTON
        if (link.href && link.href.includes('goBackWithFallback')) {
            event.preventDefault();

            let returnUrl = '';
            const decoded = decodeURIComponent(link.href);
            const openParen = decoded.indexOf('(');
            const closeParen = decoded.lastIndexOf(')');

            if (openParen !== -1 && closeParen > openParen) {
                let inner = decoded.slice(openParen + 1, closeParen).trim();
                if ((inner.startsWith("'") && inner.endsWith("'")) || (inner.startsWith('"') && inner.endsWith('"'))) {
                    inner = inner.slice(1, -1);
                }
                // Use the explicit return URL unless it's just the generic dashboard fallback
                if (inner && !inner.includes('dashboard.html')) {
                    returnUrl = inner;
                }
            }

            if (!returnUrl) {
                const savedParams = sessionStorage.getItem('active_table_params');
                returnUrl = '../admin/dashboard.html' + (savedParams && savedParams.startsWith('?') ? savedParams : '');
            }

            window.location.replace(returnUrl);
            return;
        }

        // 2. Clear regular skips for blank anchors/new tabs
        if (link.target === '_blank' || !link.href || link.href.startsWith('#')) return;

        // 3. Keep standard table cell matrix filtering link-pushes clean
        event.preventDefault();
        window.location.replace(link.href);
    });

    // C. Intercept Search Boxes & Filter Forms
    document.addEventListener('submit', function (event) {
        if (window.self === window.top) return;

        const form = event.target.closest('form');
        if (!form || form.method.toLowerCase() === 'post') return;

        event.preventDefault();
        
        const formData = new URLSearchParams(new FormData(form)).toString();
        const actionUrl = form.action || window.location.pathname;
        const finalUrl = `${actionUrl}?${formData}`;

        window.location.replace(finalUrl);
    });
}

// Automatically runs itself safely based on page load state
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHistoryBlocker);
} else {
    initHistoryBlocker();
}
//**********************************
// --- END OF GLOBAL HISTORY FIX ---
//**********************************

function fcomnum(n) { return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,',') }; 

function furl(url, txt = url, config = null) {
    const a = document.createElement('a');
    const safeUrl = (url.trim().toLowerCase().startsWith('javascript:')) ? '#' : url;
    a.href = safeUrl;
    a.textContent = txt; 
    if( config && config.blankTargets === 'yes' ) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
    }
    return a;
}

function furlHtml(url, txt = url, config = null) {
   return furl(url, txt, config).outerHTML;
}

function faddelem(etype, eparent = null, eattributes = {}) {
    const eobj = document.createElement(etype);
    for (let [key, value] of Object.entries(eattributes)) {
        if (key === 'style' && typeof value === 'object') {
           Object.assign(eobj.style, value); 
        } else if (key === 'innerHTML' || key === 'html') {
           eobj.innerHTML = value;
        } else if (key === 'textContent') {
           eobj.textContent = value;
        } else {
           eobj[key] = value;
        }
    }
    if (eparent) eparent.appendChild(eobj);
    return eobj;
}

function faddelems(etype,eparent=null,eattributes=[]) { for (let e of eattributes) { faddelem(etype,eparent,e); }; };

function replaceDoubleQuotes(str) { return str.replace(/"/g, '%22'); }

function truncate(str, maxLength) {
  if (str.length <= maxLength) {
    return str;
  } else {
     return (str.substring(0, maxLength) + '...');
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function famp(str) { return str.replace(/&/g,'&amp;'); };
function fshorten(num) { return num<10000 ? num : num<1000000 ? (num/1000).toFixed(1)+'K' : (num/1000000).toFixed(1)+'M'; };
function fdate(str,dateonly=false) {
   str = str.replace(/t/i,' '); //replaces T (case insensitive) with a space
   if (dateonly) { str = str.split(' ')[0]; }
   else {
      str = str.replace(/([+-]\d{2}\:?\d{2})/,' ($1)'); //puts parenthesis around time zone offset
      str = str.replace(/z/i,' (+00:00)'); //replaces Z (case insensitve) with UTC
      str = str.replace('+00:00','±00:00');
   };
   return str;
}
function fpageurl(urlbase,urlparams,per_page,page) {
   let params = new URLSearchParams(urlparams);
   let url_per_page = params.get('per_page');
   let url_page = params.get('page');
   (url_per_page===null) ? params.append('per_page',per_page) : params.set('per_page',per_page);
   (url_page===null) ? params.append('page',page) : params.set('page',page);
   return urlbase+'?'+params;
}

function fpageurlplusorderbyid(urlbase,urlparams,per_page,page) {
   let params = new URLSearchParams(urlparams);
   params.get('order_by') ? params.set('order_by','id') : params.append('order_by','id');
   return fpageurl(urlbase,params,per_page,page);
}
function capitalizeWords(str) {
  return str.toLowerCase().split(' ').map(function(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
  }).join(' ');
}

//****************************************
// navbar title, url, drop-down helpers **
//****************************************
function renderErrorCard(innerHtml) {
   const backdrop = faddelem('div', document.body, { id: 'error-backdrop' });
   return faddelem('div', backdrop, {
      id: 'error',
      innerHTML: innerHtml
   });
}

function buildNavHome( navbar, baseUrl=null, homeState=null, config=null, icon=null ) {
    if( !baseUrl )   { baseUrl = '../admin/dashboard.html'; }
    if( !homeState ) { homeState = clearForDashParams(appState); }
    
    let homeUrl = baseUrl + buildParameterList(homeState);
    let homeDiv = faddelem('div', navbar, { id: 'home' });
    let hLink = faddelem('a', homeDiv, { href: homeUrl });
    faddelem('span', hLink, { innerHTML: icon || config?.homeUTF8 || CONST_LEAF_UTF8 });
}

function buildNavTitle(navbar, title, iconHtml = '') {
    let titleEl = faddelem('span', navbar, { className: 'nav-title' });
    if (iconHtml) {
        titleEl.innerHTML = iconHtml + title;
    } else {
        titleEl.textContent = title;
    }
    return titleEl;
}
    
function buildNavURL( navbar, url, label, openInNewTab = false ) { 
  let homeDiv = faddelem('div', navbar, { id: 'navlink' }); 
  
  let linkAttributes = { href: url };
  
  if (openInNewTab) {
    linkAttributes.target = '_blank';
    linkAttributes.rel = 'noopener noreferrer';
  }
  
  let hLink = faddelem('a', homeDiv, linkAttributes); 
  
  faddelem('span', hLink, { textContent: label }); 
}

// probably should be removed.  just use buildNavURL.
function buildNavLink( navbar, baseUrl, homeState, label ) {
    let homeUrl = baseUrl + buildParameterList(homeState);
    buildNavURL( navbar, homeUrl, label );
}

// wrapper for about... needs to be removed.
function buildNavAbout( navbar, baseUrl, homeState ) {
    let homeUrl = baseUrl + buildParameterList(homeState);
    let homeDiv = faddelem('div', navbar, { id: 'home' });
    let hLink = faddelem('a', homeDiv, { href: homeUrl });
    faddelem('span', hLink, { textContent: CONST_ABOUT });
}

function buildHome( url ) {
   return ('<div id="home">'+url+'</div>');
}

function buildMenuURL( url ) {
  let dd = '<div id="menu_title">' + url +     
           '</div>';

  return( dd );
}

function buildNavDD( navbar, dd_name, links ) {

  // Create the Dropdown container
  let dropdown = faddelem('div', navbar, { className: 'dropdown' });
       
  // Dropdown Button
  faddelem('button', dropdown, { className: 'dropbtn', textContent: capitalizeWords(dd_name) });

  // Dropdown Content (the links)
  let ddContent = faddelem('div', dropdown, { className: 'dropdown-content' }); 

  // Place Links in Drop Down
  for( let j = 0; j < links.length; j++ ) {
       let item = faddelem('div', ddContent, { className: 'dd-item' });
       item.appendChild(links[j]); 
  }
}

function buildNavActivityFiltersDD( navbar, dd_name, config, url, homeState ) {
    if( config.ddFilters && config.ddFilters.length > 0 ) {
        let dd_name = config.ddFilters[0].ddName;
        let filters = [];
        let urlState = homeState;
        urlState = setActivityFilter(urlState, '');
        filters.push(faddelem('a', null, { href: url + buildParameterList(urlState), textContent: CONST_ALL }));
        for( let i = 0; i<config.ddFilters.length; i++ ) {
             if( dd_name !== config.ddFilters[i].ddName ) {
                 buildNavDD( navbar, getActivityFilter(homeState) || dd_name, filters );
                 dd_name = config.ddFilters[0].ddName;
             }
             let urlState = homeState;
             urlState     = setActivityFilter(urlState, config.ddFilters[i].ddLabel);
             let filter  = faddelem('a', null, { href: url + buildParameterList(urlState), textContent: config.ddFilters[i].ddLabel });
             filters.push(filter);
        }
        buildNavDD( navbar, getActivityFilter(homeState) || dd_name, filters );
    }
}

function buildNavDDPlace( navbar, dd_name, results, config, baseUrl, sub_taxon_arr ) {

    // Build the Place Dropdown
    if( config.places ) {
        let urlState = appState;
        urlState     = setPlaceMenuId(urlState, '');
        urlState     = setPlaceMenuName(urlState, ''); 
        urlState     = setPage(urlState, '1');     // set the page to 1 anytime they choose to filter.

        // Create the Dropdown container
        let dropdown = faddelem('div', navbar, { className: 'dropdown' });
       
        // Dropdown Button
        faddelem('button', dropdown, { className: 'dropbtn', textContent: capitalizeWords(dd_name) });

        // Dropdown Content (the links)
        let ddContent = faddelem('div', dropdown, { className: 'dropdown-content' }); 

        // ALL Link
        let allUrl = baseUrl + buildParameterList(urlState);
        let allLink = faddelem('a', ddContent, { href: allUrl });
        // Text for ALL 
        faddelem('span', allLink, { textContent: CONST_ENTIRE_UMBRELLA }); 

        // Place Links Loop
        for( let j = 0; j < config.places.length; j++ ) {
             urlState = setPlaceMenuId( urlState, config.places[j].placeId );
             urlState = setPlaceMenuName( urlState, config.places[j].placeName );
             let iconUrl = baseUrl + buildParameterList(urlState);
                 
             let tLink = faddelem('a', ddContent, { href: iconUrl });

             // name to appear as an item in drop-down
             faddelem('span', tLink, { textContent: config.places[j].placeName });
        }
    }
}

function buildNavDDTaxa( navbar, dd_name, results, config, baseUrl, sub_taxon_arr ) {

    // Build the Taxa Dropdown
    if( config.taxa ) {
        let urlState = appState;
        urlState     = setPlantMenuId(urlState, '');
        urlState     = setPlantMenuName(urlState, '');
        urlState     = setPage(urlState, '1');     // set the page to 1 anytime they choose to filter.

        // Create the Dropdown container
        let dropdown = faddelem('div', navbar, { className: 'dropdown' });
       
        // Dropdown Button
        faddelem('button', dropdown, { className: 'dropbtn', textContent: capitalizeWords(dd_name) });

        // Dropdown Content (the links)
        let ddContent = faddelem('div', dropdown, { className: 'dropdown-content' }); 

        // ALL Link
        let allUrl = baseUrl + buildParameterList(urlState);
        let allLink = faddelem('a', ddContent, { href: allUrl });
        // Text for ALL 
        faddelem('span', allLink, { textContent: capitalizeWords(CONST_ALL) }); 

        // Place Links Loop
        for( let j = 0; j < config.taxa.length; j++ ) {
             urlState = setPlantMenuId(   urlState, config.taxa[j].taxonId );
             urlState = setPlantMenuName( urlState, config.taxa[j].taxonName );
             let iconUrl = baseUrl + buildParameterList(urlState);
                 
             let tLink = faddelem('a', ddContent, { href: iconUrl });

             // name to appear as an item in drop-down
             faddelem('span', tLink, { textContent: config.taxa[j].taxonName });
        }
    }
}

function buildNavDDObsFields( navbar, dd_name, results, config, baseUrl, sub_taxon_arr ) {

    // Build the Show Dropdown
    if( config.ddObsFields ) {
        let urlState = appState;
        urlState     = setFieldName(urlState, '');
        urlState     = setFieldValue(urlState, ''); 
        urlState     = setPage(urlState, '1');     // set the page to 1 anytime they choose to filter.

        // Create the Dropdown container
        let dropdown = faddelem('div', navbar, { className: 'dropdown' });
       
        // Dropdown Button
        faddelem('button', dropdown, { className: 'dropbtn', textContent: capitalizeWords(dd_name) });

        // Dropdown Content (the links)
        let ddContent = faddelem('div', dropdown, { className: 'dropdown-content' }); 

        // ALL Link
        let allUrl = baseUrl + buildParameterList(urlState);
        let allLink = faddelem('a', ddContent, { href: allUrl });
        // Text for ALL 
        faddelem('span', allLink, { textContent: capitalizeWords(CONST_ALL) }); 

        // Obs Fields Links Loop
        for( let j = 0; j < config.ddObsFields.length; j++ ) {
             urlState = setFieldName(  urlState, config.ddObsFields[j].fieldName );
             urlState = setFieldValue( urlState, config.ddObsFields[j].fieldValue );
             let iconUrl = baseUrl + buildParameterList(urlState);
                 
             let tLink = faddelem('a', ddContent, { href: iconUrl });

             // The name will always be the value of the field 
             // (if the field name is "trail name" the value will be "some trail") 
             faddelem('span', tLink, { textContent: config.ddObsFields[j].fieldValue });
        }
    }
}

function buildNavDDFilteredShow( navbar, dd_name, results, config, baseUrl ) {

    // Get the raw string from the URL
    let raw_taxon_str = getTaxonDD(appState) || ""; 
    
    // CLEANER: Split by comma and keep ONLY items that are in your config.json
    // This deletes anything injected into the dd url param by the user.
    let sub_taxon_arr = raw_taxon_str.split(',').filter(id => {
        return config.subIcons.some(iconObj => iconObj.taxonId.toString() === id.trim());
    });

    // Force the appState to only have the clean IDs
    appState = setTaxonDD(appState, sub_taxon_arr.join(','));
 
    sub_taxon_arr = getTaxonDD(appState) || [];
 
    if( getTaxonDD(appState) ) {
        sub_taxon_arr = getTaxonDD(appState);
    } else {
        if( config.subIcons ) {
            for( let i=0; i<results.length; i++) {
                 if( !sub_taxon_arr.includes(results[i].taxon.id.toString()) ) {
                     for( let j=0; j<config.subIcons.length; j++ ) {
                          for( let k=0; k<results[i].taxon.ancestor_ids.length; k++ ) {
                               if( results[i].taxon.ancestor_ids[k].toString() === config.subIcons[j].taxonId.toString() ){
                                   if( !sub_taxon_arr.includes( config.subIcons[j].taxonId ) ) {
                                       sub_taxon_arr.push( config.subIcons[j].taxonId );
                                   }
                               }
                           }
                      }
                 }
             }
             // add the comma delimited list of taxons to the url params
             // so the full list can still be shown during filtration.
             appState = setTaxonDD(appState, sub_taxon_arr.join());
        }
    } 

    buildNavDDShow( navbar, dd_name, results, config, baseUrl, sub_taxon_arr );
}

function buildNavDDShow( navbar, dd_name, results, config, baseUrl, sub_taxon_arr, all_override=null ) {

    // Build the Show Dropdown
    if( config.subIcons ) {
        let urlState = '';
        if( config.filterShow === 'no' ) {
            urlState = clearForDashParams(appState);
            urlState = setComponent(urlState, getComponent(appState));    // component required when clearing state on a reset.
            urlState = setStudyTitle(urlState, getStudyTitle(appState));  // study title required when clearing state on a reset.
        } else {
            urlState = appState;
            urlState = setMenuId(urlState, '');
            urlState = setFilter(urlState, '');
            urlState = setMenuName(urlState, '');
            urlState = setTaxonId(urlState, '');
            urlState = setActivityFilter(urlState, '');  // only show the other filters drop-down if they haven't chosen from menu
            urlState = setPage(urlState, '1');
        }

        // Create the Dropdown container
        let dropdown = faddelem('div', navbar, { className: 'dropdown' });
       
        // Dropdown Button
        faddelem('button', dropdown, { 
            className: 'dropbtn', 
            textContent: capitalizeWords(dd_name) 
        });

        // Dropdown Content (the links)
        let ddContent = faddelem('div', dropdown, { className: 'dropdown-content' }); 

        // ALL Link
        let allUrl = baseUrl + buildParameterList(urlState);
        let allLink = faddelem('a', ddContent, { href: allUrl });
        // Icon for ALL
        faddelem('span', allLink, { innerHTML: CONST_PLUS_UTF8 });
        // Text for ALL 
        faddelem('span', allLink, { textContent: all_override || CONST_ALL }); 

        let firstFilter = 'yes';
      
        // Taxon Links Loop
        for( let j = 0; j < config.subIcons.length; j++ ) {
             // there will be no sub_taxon_arr if we aren't filtering
             // if sub_taxon_arr is null build the show link since we aren't filtering
             // if we ARE filtering, make sure the filtered array includes the taxonId from the config
             if( !sub_taxon_arr || sub_taxon_arr.includes(config.subIcons[j].taxonId) ) {
                 if( config.subIcons[j].taxonId ) { 
                     urlState = setFilter(urlState, '');
                     urlState = setMenuId(urlState, config.subIcons[j].taxonId);
                 }
                 if( config.subIcons[j].filter )  { 
                     urlState = setMenuId(urlState, '');
                     urlState = setFilter(urlState, config.subIcons[j].filter); 
                 }
                 let iconUrl = baseUrl + buildParameterList(urlState);

                 let tItem;

                 if( config.subIcons[j].filter && firstFilter === 'yes' ) {
                     firstFilter = 'no';
                     // Using 'a' with no href keeps all your link styling without making it clickable
                     tItem = faddelem('a', ddContent, { style: 'cursor: default;' });
                 } else {
                     // Create a standard anchor link
                     tItem = faddelem('a', ddContent, { href: iconUrl });
                 }

                 // Taxon Icon if present
                 if( config.subIcons[j].icon ) {
                     faddelem('span', tItem, { innerHTML: config.subIcons[j].icon });
                 }

                 // Taxon Name
                 faddelem('span', tItem, { textContent: config.subIcons[j].name });
             }
        }
    }
}

//***************************************************************
// renders the buildHeader section immediately below the navbar *
//***************************************************************
function buildHeader(entity, total, per_page, page_curr, page_max, title_1, title_2, title_3) {
    const container = document.createElement('div');
    container.className = 'rl-box-bar';

    // Left Side Box
    const lboxDiv = document.createElement('div');
    lboxDiv.id = 'lbox';
    const tableLeft = document.createElement('table');
    tableLeft.className = 'tableboxkey';

    let x_of_y = page_curr + CONST_OF + page_max;

    const rows = [
        [entity, total],
        ['per page:', per_page],
        ['page:', x_of_y]
    ];

    rows.forEach(([label, val]) => {
        const tr = document.createElement('tr');
        tr.className = 'trboxes';
        
        const tdL = document.createElement('td');
        tdL.className = 'tdleft';
        tdL.textContent = label; // Safe from injection
        
        const tdR = document.createElement('td');
        tdR.className = 'tdrightbox';
        tdR.textContent = val;   // Safe from injection
        
        tr.append(tdL, tdR);
        tableLeft.appendChild(tr);
    });
    lboxDiv.appendChild(tableLeft);

    // Right Side: Titles (Always 3 rows)
    const rightDiv = document.createElement('div');
    rightDiv.id = 'upperright';
    const tableRight = document.createElement('table');
    tableRight.className = 'tableboxkey';

    // We iterate through all three, even if title_1 or title_2 are null
    [title_1, title_2, title_3].forEach((content) => {
        const tr = document.createElement('tr');
        tr.className = 'trboxes';
        const td = document.createElement('td');
        td.className = 'tdrightbox2';

        if (!content || content === '') {
            // Use a non-breaking space to maintain row height
            td.innerHTML = '&nbsp;'; 
        } else if (typeof content === 'string') {
            // If it looks like HTML (contains < >), use innerHTML
            // Otherwise, use textContent for maximum security
            if (content.includes('<') && content.includes('>')) {
                td.innerHTML = content; 
            } else {
                td.textContent = content;
            }
        } else if (content instanceof HTMLElement) {
            // If it's already a DOM element object
            td.appendChild(content);
        }

        tr.appendChild(td);
        tableRight.appendChild(tr);
    });
    rightDiv.appendChild(tableRight);

    container.append(lboxDiv, rightDiv);
    return container;
}

// wrapper around buildHeader
function renderHeader(entity, total, per_page, page_curr, page_max, title_1, title_2, title_3) {
    let headerElem = buildHeader( entity, total, per_page, page_curr, page_max, title_1, title_2, title_3 );
    // Create the wrapper <p> and append the DOM object directly
    const pWrapper = document.createElement('p');
    pWrapper.appendChild(headerElem);
    document.body.appendChild(pWrapper);
}

//********************
// obs list helpers **
//********************
function sortWithNull(arr, ascending = true) {
  for( let i=0; i<arr.length; i++ ) {
       if( arr[i].taxon.preferred_common_name ){
           arr[i].taxon.preferred_common_name = arr[i].taxon.preferred_common_name.toLowerCase();
       }
  }
  arr.sort(function(a, b) {
    if (!a.taxon.preferred_common_name && !b.taxon.preferred_common_name) return 0;
    if (!a.taxon.preferred_common_name) return ascending ? 1 : -1;
    if (!b.taxon.preferred_common_name) return ascending ? -1 : 1;
    if (a.taxon.preferred_common_name < b.taxon.preferred_common_name) return ascending ? -1 : 1;
    if (a.taxon.preferred_common_name > b.taxon.preferred_common_name) return ascending ? 1 : -1;
    return 0;
  });
  return arr;
}

function buildObsTableParams(config, defaultSubIcons = [], overrideObsFields = '' ) {
    if (!config) {
        console.log('No config passed to buildObsTableParams');
        return '';
    }

    let obsFields = config.field_id || '';
    if (overrideObsFields) {
        const mainFieldId = String(config.field_id || '').trim();
        const selectedList = String(overrideObsFields).split(',').map(s => s.trim()).filter(Boolean);
        const combined = mainFieldId
            ? [mainFieldId].concat(selectedList.filter(id => id !== mainFieldId))
            : selectedList;
        obsFields = combined.join(',');
    }

    const fieldName = config.field_name || '';

    let configParams  = obsFields          ? '&obs_fields='  + encodeURIComponent(obsFields) : '';
    configParams     += fieldName          ? '&fieldname='   + encodeURIComponent(fieldName) : '';
    configParams     += config.field_value ? '&fieldvalue='  + encodeURIComponent(config.field_value) : '';

    const iconsToUse = (config.default_sub_icons && config.default_sub_icons.length > 0)
        ? config.default_sub_icons
        : defaultSubIcons;

    if (iconsToUse && iconsToUse.length > 0) {
        let subIconsStr = '➕:All:';
        for (let r = 0; r < iconsToUse.length; r++) {
            subIconsStr += ',' + iconsToUse[r].icon + ':';
            subIconsStr += iconsToUse[r].nm + ':';
            subIconsStr += iconsToUse[r].taxon_id;
        }
        configParams += '&show=' + encodeURIComponent(subIconsStr);
    }

    return configParams;
}

//**************************************
// Species Counts Table Column Helpers *
//**************************************
// Species Counts Table Column - Photo
function buildSpeciesPhoto( brow, rec ) {
    let tdPhoto = faddelem('td', brow);
    
    if( rec.taxon && rec.taxon.default_photo ) {
        faddelem('img', tdPhoto, { className: 'icon', src: rec.taxon.default_photo.square_url });
    } else {
        faddelem('div', tdPhoto, { className: 'clipart', html: '&#127807;' });
    }
}

// Garden List (Observations List) Table Column - Obs Photo
function buildObsPhoto( brow, rec ) {
  let tdPhoto = faddelem('td', brow);
    
  // Create the anchor link inside the table cell
  let a = faddelem('a', tdPhoto, { href: root_observations + rec.id });
    
  // Create the image INSIDE the anchor link (a) instead of the cell (tdPhoto)
  faddelem('img', a, { className: 'mini_photo2', src: ((rec.photos && rec.photos.length > 0) ? rec.photos[0].url : '') });
}

// Species Counts Table Column - Name
function buildSpeciesName( brow, rec, url ) {
    let tdName = faddelem('td', brow);
    let a = faddelem('a', tdName, { href: url });
    
    // Common Name 
    faddelem('span', a, { style: { fontSize: 'larger' }, textContent: (rec.taxon.preferred_common_name || '').toLowerCase() });
    
    // Scientific Name 
    let br = faddelem('br', a);
    faddelem('span', a, { style: { fontStyle: 'italic' }, textContent: '(' + (rec.taxon.name || '') + ')' });
}

// Observers Table Column - Photo
function buildObserverPhoto( brow, rec ) {
    let tdPhoto = faddelem('td', brow);
         
    if( rec.user.icon ){
        faddelem('img', tdPhoto, { className: 'exp_icon', src: rec.user.icon });
    } else {
        faddelem('div', tdPhoto, { className: 'npcicon', html: '' });
    }
}

// Observers Table Column - Observer 
function buildObserver(brow, rec) {
    let tdName = faddelem('td', brow);
    let login = (rec.user && rec.user.login) || 'Unknown';
    let isLong = login.length > 17;
    let displayLogin = isLong ? (login.slice(0, 17) + '…') : login;

    let a = faddelem('a', tdName, {
        href: root_people + login,
        ...(isLong ? { title: login } : {})
    });

    // user login 
    faddelem('span', a, { textContent: displayLogin });
}

// Observers Table Column - Observation Counts
function buildObservationCounts( brow, rec, url ) {
    let tdName = faddelem('td', brow);
    let a = faddelem('a', tdName, { href: url });

    // Observation Count 
    faddelem('span', a, { textContent: rec.observation_count });    
}

function initAppWithSplash(winurlparams, startCallback) {
    // Never show a splash screen if opened directly in a full browser tab
    if (window.self === window.top) {
        startCallback();
        return;
    }

    // Skip splash screen when embedded on any same-origin parent page (such as configurators)
    try {
        if (window.top.location.origin === window.location.origin) {
            startCallback();
            return;
        }
    } catch (e) {
        // Cross-origin parent (like iNaturalist) throws SecurityError; continue to splash checks
    }

    // Skip splash screen when navigating between pages inside an already-active iframe
    if (document.referrer && document.referrer.startsWith(window.location.origin)) {
        startCallback();
        return;
    }    
  
    let showSplash = false;
    const splashParam = winurlparams.get('splash');

    if (splashParam === 'yes') {
        showSplash = true;
    } else if (splashParam === 'no') {
        showSplash = false;
    } else {
        // 1. Check if top window has multiple frames and this isn't the first one
        let checkedTopFrames = false;
        try {
            if (window.top && window.top.frames && window.top.frames.length > 1) {
                checkedTopFrames = true;
                showSplash = (window.top.frames[0] !== window.self);
            }
        } catch (e) {
            checkedTopFrames = false;
        }

        // 2. Fallback to localStorage burst check if top.frames wasn't conclusive
        if (!checkedTopFrames) {
            try {
                const now = Date.now();
                const windowMs = 60000;
                const lastAutoLoad = parseInt(localStorage.getItem('inat_widget_last_autoload') || '0', 10);

                if (now - lastAutoLoad < windowMs) {
                    showSplash = true;
                } else {
                    localStorage.setItem('inat_widget_last_autoload', now.toString());
                }
            } catch (e) {
                showSplash = true;
            }
        }
    }

    if (!showSplash) {
        startCallback();
        return;
    }

    // Full-frame outer backdrop pinned to all four viewport edges
    const backdrop = faddelem('div', document.body, {
        id: 'splash-backdrop',
        style: 'position: fixed; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; padding: 20px; background-color: var(--color-base); box-sizing: border-box; z-index: 9999;'
    });

    // Framed Launch card sitting inside the backdrop near the top
    const container = faddelem('div', backdrop, {
        id: 'splash-container',
        style: 'width: 100%; max-width: 700px; margin: 0; padding: 32px 20px; text-align: center; border: 1px solid var(--color-border); border-radius: 5px; background-color: var(--color-alt); color: var(--color-text); box-sizing: border-box;'
    });

    const logoUrl = CORE_BASE_URL + 'assets/inat_logo_vector.svg';
    const inat_title = '<img src="' + logoUrl + '" alt="iNaturalist" class="inat-badge" />' + 
                       'iNaturalist Plant Monitoring';

    const titleText = (typeof getPlantName === 'function' && getPlantName(appState))
        || (typeof getTaxonName === 'function' && getTaxonName(appState))
        || (typeof getStudyTitle === 'function' && getStudyTitle(appState))
        || inat_title;

    faddelem('div', container, {
        innerHTML: titleText,
        style: 'font-size: 18px; font-weight: bold; color: var(--color-text); margin-bottom: 8px; line-height: 1.4;'
    });

    faddelem('div', container, {
        textContent: 'Click below to load interactive widget',
        style: 'font-size: 13px; color: var(--color-text); opacity: 0.75; margin-bottom: 20px;'
    });

    const launchBtn = faddelem('button', container, {
        type: 'button',
        textContent: 'Launch',
        style: 'display: inline-block; width: auto; min-width: 120px; height: auto; line-height: 1.4; cursor: pointer; padding: 10px 28px; font-size: 15px; font-weight: bold; color: var(--color-text); background-color: var(--color-base); border: 1px solid var(--color-border); border-radius: 5px;'
    });

    launchBtn.addEventListener('mouseover', function() {
        launchBtn.style.backgroundColor = 'var(--color-hover)';
    });

    launchBtn.addEventListener('mouseout', function() {
        launchBtn.style.backgroundColor = 'var(--color-base)';
    });

    launchBtn.addEventListener('click', function() {
        backdrop.remove();
        startCallback();
    });
}
