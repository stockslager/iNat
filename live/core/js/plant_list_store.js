// plant_list_store.js (loaded after obs_store.js)

function readPlantListState(params, config = {}) {
   const sp = params || new URLSearchParams(window.location.search);
   const baseState = readAppState(sp);

   return Object.assign({}, baseState, {
      // URL params take priority; fall back to config_manager values if absent
      plant_ids:           (sp.get('plant_ids') ?? config.plant_ids ?? '').toString().trim(),
      default_place:       (sp.get('default_place') ?? config.default_place ?? '').toString().trim(),
      default_taxon_id:    (sp.get('default_taxon_id') ?? config.default_taxon_id ?? '').toString().trim(),
      plant_list_filters:  (sp.get('plant_list_filters') ?? config.plant_list_filters ?? '').toString().trim(),
      counts_list_filters: (sp.get('counts_list_filters') ?? config.counts_list_filters ?? '').toString().trim()
   });
}

// Re-initialize appState with plant list fields (re-run with config after config_manager loads)
appState = readPlantListState();

// --- Getters ---
function getPlantIds(state)          { return state.plant_ids || ''; }
function getDefaultPlace(state)      { return state.default_place || ''; }
function getDefaultTaxonId(state)    { return state.default_taxon_id || ''; }
function getPlantListFilters(state)  { return state.plant_list_filters || ''; }
function getCountsListFilters(state) { return state.counts_list_filters || ''; }

// Helper to return plant_ids as an array of trimmed strings
function getPlantIdList(state) {
   return String(state.plant_ids || '')
      .split(',')
      .map(id => id.trim())
      .filter(Boolean);
}

// --- Setters ---
function setPlantIds(state, val)          { return Object.assign({}, state, { plant_ids: val }); }
function setDefaultPlace(state, val)      { return Object.assign({}, state, { default_place: val }); }
function setDefaultTaxonId(state, val)    { return Object.assign({}, state, { default_taxon_id: val }); }
function setPlantListFilters(state, val)  { return Object.assign({}, state, { plant_list_filters: val }); }
function setCountsListFilters(state, val) { return Object.assign({}, state, { counts_list_filters: val }); }

// --- Extended URL Query String Builder ---
function buildPlantListParameterList(state) {
   const baseQs = buildParameterList(state);
   const out = new URLSearchParams(baseQs.startsWith('?') ? baseQs.slice(1) : baseQs);

   if (state.plant_ids)           out.set('plant_ids', state.plant_ids);
   if (state.default_place)       out.set('default_place', state.default_place);
   if (state.default_taxon_id)    out.set('default_taxon_id', state.default_taxon_id);
   if (state.plant_list_filters)  out.set('plant_list_filters', state.plant_list_filters);
   if (state.counts_list_filters) out.set('counts_list_filters', state.counts_list_filters);

   const qs = out.toString();
   return qs ? ('?' + qs) : '';
}
