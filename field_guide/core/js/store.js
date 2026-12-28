// Component & UI Constants
const COMPONENT_SPECIES = 'species';

let appState = {};

function buildStateFromParams(urlParams) {
    const getVal = (key) => {
        const val = urlParams.get(key);
        return (val !== null && val !== '') ? val : '';
    };

    return Object.freeze({
        params:          getVal('params'),
        component:       getVal('component') || COMPONENT_SPECIES,
        menu_id:         getVal('menu_id'),
        menu_name:       getVal('menu_name'),
        filter:          getVal('filter'),
        activity_filter: getVal('activity_filter'),
        taxon_id:        getVal('taxon_id'),
        taxon_name:      getVal('taxon_name') || getVal('taxonname'),
        ls_taxon_id:     getVal('ls_taxon_id'),
        study_title:     getVal('study_title'),
        page:            getVal('page') || '1',
        hide_dash:       getVal('hide_dash'),
        theme:           getVal('theme'),
        outlinks:        getVal('outlinks'),
        title:           getVal('title')
    });
}

// ==========================================
// Getters
// ==========================================

function getParams(state) {
    return state?.params || '';
}

function getComponent(state) {
    return state?.component || COMPONENT_SPECIES;
}

function getMenuId(state) {
    return state?.menu_id || '';
}

function getMenuName(state) {
    return state?.menu_name || '';
}

function getMenuIdParam(state, prefix = '&taxon_id=') {
    const id = getMenuId(state);
    return id ? `${prefix}${encodeURIComponent(id)}` : '';
}

function getFilter(state) {
    return state?.filter || '';
}

function getActivityFilter(state) {
    return state?.activity_filter || '';
}

function getTaxonId(state) {
    return state?.taxon_id || '';
}

function getTaxonName(state) {
    return state?.taxon_name || '';
}

function getLSTaxonId(state) {
    return state?.ls_taxon_id || '';
}

function getStudyTitle(state) {
    return state?.study_title || '';
}

function getPage(state) {
    return state?.page || '1';
}

function getPageParam(state, prefix = '&page=') {
    const page = getPage(state);
    return page ? `${prefix}${encodeURIComponent(page)}` : '';
}

function getHideDash(state) {
    return state?.hide_dash || '';
}

function getTheme(state) {
    return state?.theme || '';
}

function getOutlinks(state) {
    return state?.outlinks || '';
}

// ==========================================
// Immutable Setters
// ==========================================

function updateState(state, changes) {
    return Object.freeze({
        ...state,
        ...changes
    });
}

function setParams(state, params) {
    return updateState(state, { params: params ?? '' });
}

function setComponent(state, component) {
    return updateState(state, { component: component ?? COMPONENT_SPECIES });
}

function setMenuId(state, menuId) {
    return updateState(state, { menu_id: menuId ? String(menuId) : '', filter: '' });
}

function setMenuName(state, menuName) {
    return updateState(state, { menu_name: menuName ?? '' });
}

function setFilter(state, filterStr) {
    return updateState(state, { filter: filterStr ?? '', menu_id: '' });
}

function setActivityFilter(state, activityFilter) {
    return updateState(state, { activity_filter: activityFilter ?? '' });
}

function setTaxonId(state, taxonId) {
    return updateState(state, { taxon_id: taxonId ? String(taxonId) : '' });
}

function setTaxonName(state, taxonName) {
    return updateState(state, { taxon_name: taxonName ?? '' });
}

function setLSTaxonId(state, lsTaxonId) {
    return updateState(state, { ls_taxon_id: lsTaxonId ? String(lsTaxonId) : '' });
}

function setStudyTitle(state, studyTitle) {
    return updateState(state, { study_title: studyTitle ?? '' });
}

function setTheme(state, theme) {
    return updateState(state, { theme: theme ? String(theme) : '' });
}

function setPage(state, page) {
    return updateState(state, { page: page ? String(page) : '1' });
}

// ==========================================
// URL & Navigation Helpers
// ==========================================

function buildParameterList(state) {
    if (!state) return '';

    const searchParams = new URLSearchParams();
    const keys = [
        'params',
        'component',
        'menu_id',
        'menu_name',
        'filter',
        'activity_filter',
        'taxon_id',
        'taxon_name',
        'ls_taxon_id',
        'study_title',
        'page',
        'hide_dash',
        'theme',
        'outlinks',
        'title'
    ];

    keys.forEach((key) => {
        const val = state[key];
        if (val !== undefined && val !== null && val !== '') {
            if (key === 'page' && String(val) === '1') return;
            searchParams.set(key, String(val));
        }
    });

    const queryString = searchParams.toString();
    return queryString ? `?${queryString}` : '';
}

function clearForSpeciesCountsParams(state) {
    return Object.freeze({
        params:    state?.params || '',
        hide_dash: state?.hide_dash || '',
        theme:     state?.theme || '',
        outlinks:  state?.outlinks || '',
        filter:    state?.filter || '',
        menu_id:   state?.menu_id || '',
        menu_name: state?.menu_name || ''
    });
}

function clearForDashParams(state) {
    return Object.freeze({
        params:    state?.params || '',
        hide_dash: state?.hide_dash || '',
        theme:     state?.theme || '',
        outlinks:  state?.outlinks || ''
    });
}

