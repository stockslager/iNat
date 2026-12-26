// plant_list_store.js
const COMPONENT_OBSERVERS           = 'observers';

// --- Core & Plant List Constants ---
const ATTRIBUTE_PARAMS              = 'params';
const ATTRIBUTE_COMPONENT           = 'component';
const ATTRIBUTE_PLACE               = 'place';
const ATTRIBUTE_USER                = 'user';
const ATTRIBUTE_PLANTID             = 'plantid';
const ATTRIBUTE_PLANTNAME           = 'plantname';
const ATTRIBUTE_TITLE               = 'title';
const ATTRIBUTE_STUDY_TITLE         = 'studytitle';
const ATTRIBUTE_TAXONID             = 'taxonid';
const ATTRIBUTE_TAXONNAME           = 'taxonname';
const ATTRIBUTE_MENUID              = 'menuid';
const ATTRIBUTE_MENUNAME            = 'menuname';
const ATTRIBUTE_TAXONDD             = 'taxondd';
const ATTRIBUTE_ACTIVITYFILTER      = 'activityfilter';
const ATTRIBUTE_PAGE                = 'page';
const ATTRIBUTE_PER_PAGE            = 'per_page';

const ATTRIBUTE_PLANT_IDS           = 'plant_ids';
const ATTRIBUTE_PLANT_LIST_FILTERS  = 'plant_list_filters';
const ATTRIBUTE_COUNTS_LIST_FILTERS = 'counts_list_filters';

// --- State Factory ---
function createNewStateInstance(initialValues = {}) {
  const baseState = {
    [ATTRIBUTE_PARAMS]:              '',
    [ATTRIBUTE_COMPONENT]:           '',
    [ATTRIBUTE_PLACE]:               '',
    [ATTRIBUTE_USER]:                '',
    [ATTRIBUTE_PLANTID]:             '',
    [ATTRIBUTE_PLANTNAME]:           '',
    [ATTRIBUTE_TITLE]:               '',
    [ATTRIBUTE_STUDY_TITLE]:         '',
    [ATTRIBUTE_TAXONID]:             '',
    [ATTRIBUTE_TAXONNAME]:           '',
    [ATTRIBUTE_MENUID]:              '',
    [ATTRIBUTE_MENUNAME]:            '',
    [ATTRIBUTE_TAXONDD]:             '',
    [ATTRIBUTE_ACTIVITYFILTER]:      '',
    [ATTRIBUTE_PAGE]:                '',
    [ATTRIBUTE_PER_PAGE]:            '',
    [ATTRIBUTE_PLANT_IDS]:           '',
    [ATTRIBUTE_PLANT_LIST_FILTERS]:  '',
    [ATTRIBUTE_COUNTS_LIST_FILTERS]: ''
  };

  return { ...baseState, ...initialValues };
}

function buildStateFromParams(queryString) {
  const params = new URLSearchParams(queryString);
  const paramsObject = Object.fromEntries(params.entries());
  return createNewStateInstance(paramsObject);
}

// --- Getters ---
function getParams(state)            { return state[ATTRIBUTE_PARAMS] || ''; }
function getComponent(state)         { return state[ATTRIBUTE_COMPONENT] || ''; }
function getPlace(state)             { return state[ATTRIBUTE_PLACE] || ''; }
function getUser(state)              { return state[ATTRIBUTE_USER] || ''; }
function getPlantId(state)           { return state[ATTRIBUTE_PLANTID] || ''; }
function getPlantName(state)         { return state[ATTRIBUTE_PLANTNAME] || ''; }
function getTitle(state)             { return state[ATTRIBUTE_TITLE] || ''; }
function getStudyTitle(state)        { return state[ATTRIBUTE_STUDY_TITLE] || ''; }
function getTaxonId(state)           { return state[ATTRIBUTE_TAXONID] || ''; }
function getTaxonName(state)         { return state[ATTRIBUTE_TAXONNAME] || ''; }
function getMenuId(state)            { return state[ATTRIBUTE_MENUID] || ''; }
function getMenuName(state)          { return state[ATTRIBUTE_MENUNAME] || ''; }
function getTaxonDD(state)           { return state[ATTRIBUTE_TAXONDD] || ''; }
function getActivityFilter(state)    { return state[ATTRIBUTE_ACTIVITYFILTER] || ''; }
function getPage(state)              { return state[ATTRIBUTE_PAGE] || ''; }
function getPerPage(state)           { return state[ATTRIBUTE_PER_PAGE] || ''; }

function getPlantIds(state)          { return state[ATTRIBUTE_PLANT_IDS] || ''; }
function getPlantListFilters(state)  { return state[ATTRIBUTE_PLANT_LIST_FILTERS] || ''; }
function getCountsListFilters(state) { return state[ATTRIBUTE_COUNTS_LIST_FILTERS] || ''; }

function getPlantIdList(state) {
  return String(getPlantIds(state))
    .split(',')
    .map(id => id.trim())
    .filter(Boolean);
}

// Helper to resolve sub-icon label from config.default_sub_icons
function getSubIconNameByTaxonId(config, taxonId) {
  const target = String(taxonId ?? '');
  if (config && Array.isArray(config.default_sub_icons)) {
    const match = config.default_sub_icons.find(item => String(item.taxon_id) === target);
    if (match) return match.nm || '';
  }
  return '';
}

// --- Setters ---
function setParams(state, val)            { return { ...state, [ATTRIBUTE_PARAMS]: val }; }
function setComponent(state, val)         { return { ...state, [ATTRIBUTE_COMPONENT]: val }; }
function setPlace(state, val)             { return { ...state, [ATTRIBUTE_PLACE]: val }; }
function setUser(state, val)              { return { ...state, [ATTRIBUTE_USER]: val }; }
function setPlantId(state, val)           { return { ...state, [ATTRIBUTE_PLANTID]: val }; }
function setPlantName(state, val)         { return { ...state, [ATTRIBUTE_PLANTNAME]: val }; }
function setTitle(state, val)             { return { ...state, [ATTRIBUTE_TITLE]: val }; }  
function setStudyTitle(state, val)        { return { ...state, [ATTRIBUTE_STUDY_TITLE]: val }; }
function setTaxonId(state, val)           { return { ...state, [ATTRIBUTE_TAXONID]: val }; }
function setTaxonName(state, val)         { return { ...state, [ATTRIBUTE_TAXONNAME]: val }; }
function setMenuId(state, val)            { return { ...state, [ATTRIBUTE_MENUID]: val }; }
function setMenuName(state, val)          { return { ...state, [ATTRIBUTE_MENUNAME]: val }; }
function setTaxonDD(state, val)           { return { ...state, [ATTRIBUTE_TAXONDD]: val }; }
function setActivityFilter(state, val)    { return { ...state, [ATTRIBUTE_ACTIVITYFILTER]: val }; }
function setPage(state, val)              { return { ...state, [ATTRIBUTE_PAGE]: val }; }
function setPerPage(state, val)           { return { ...state, [ATTRIBUTE_PER_PAGE]: val }; }

function setPlantIds(state, val)          { return { ...state, [ATTRIBUTE_PLANT_IDS]: val }; }
function setPlantListFilters(state, val)  { return { ...state, [ATTRIBUTE_PLANT_LIST_FILTERS]: val }; }
function setCountsListFilters(state, val) { return { ...state, [ATTRIBUTE_COUNTS_LIST_FILTERS]: val }; }

// --- Navigation Reset Helpers ---
function clearForDashParams(state) {
  return {
    ...state,
    [ATTRIBUTE_COMPONENT]:           '',
    [ATTRIBUTE_PLANTID]:             '',
    [ATTRIBUTE_PLANTNAME]:           '',
    [ATTRIBUTE_USER]:                '',
    [ATTRIBUTE_TAXONID]:             '',
    [ATTRIBUTE_TAXONNAME]:           '',
    [ATTRIBUTE_MENUID]:              '',
    [ATTRIBUTE_MENUNAME]:            '',
    [ATTRIBUTE_TAXONDD]:             '',
    [ATTRIBUTE_ACTIVITYFILTER]:      '',
    [ATTRIBUTE_PAGE]:                '',
    [ATTRIBUTE_PER_PAGE]:            '',
    [ATTRIBUTE_PLANT_IDS]:           '',
    [ATTRIBUTE_PLANT_LIST_FILTERS]:  '',
    [ATTRIBUTE_COUNTS_LIST_FILTERS]: ''
  };
}

function clearForListsParams(state) {
  return {
    ...state,
    [ATTRIBUTE_PLANTID]:             '',
    [ATTRIBUTE_PLANTNAME]:           '',
    [ATTRIBUTE_USER]:                '',
    [ATTRIBUTE_TAXONID]:             '',
    [ATTRIBUTE_TAXONNAME]:           '',
    [ATTRIBUTE_MENUID]:              '',
    [ATTRIBUTE_MENUNAME]:            '',
    [ATTRIBUTE_TAXONDD]:             '',
    [ATTRIBUTE_ACTIVITYFILTER]:      '',
    [ATTRIBUTE_PAGE]:                '',
    [ATTRIBUTE_PER_PAGE]:            ''
  };
}

// --- Navigation Reset Helper (for Home link back to garden_activity.html) ---
function clearForSpeciesCountsParams(state) {
  return {
    ...state,
    [ATTRIBUTE_TAXONID]:   '',
    [ATTRIBUTE_TAXONNAME]: '',
    [ATTRIBUTE_PAGE]:      '',
    [ATTRIBUTE_PER_PAGE]:  ''
  };
}

// --- URL Query String Builder ---
function buildParameterList(state) {
  const params = new URLSearchParams();

  for (const key in state) {
    if (state.hasOwnProperty(key) && state[key] !== null && state[key] !== undefined && state[key] !== '') {
      params.append(key, state[key]);
    }
  }

  const queryString = params.toString();
  return queryString ? `?${queryString}` : '';
}
