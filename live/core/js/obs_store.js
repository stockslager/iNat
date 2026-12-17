const COMPONENT_VISITS = 'visits'; 
const COMPONENT_STUDIES   = 'studies';

function readAppState(params) {
   const sp = params || new URLSearchParams(window.location.search);
   const rawNames = sp.getAll('fieldname');
   const rawValues = sp.getAll('fieldvalue');

   // Keep fieldname and fieldvalue arrays index-aligned
   const fieldnames = [];
   const fieldvalues = [];
   rawNames.forEach((name, idx) => {
      const trimmedName = (name || '').trim();
      if (trimmedName) {
         fieldnames.push(trimmedName);
         fieldvalues.push((rawValues[idx] || '').trim());
      }
   });

   return {
      params:         (sp.get('params') || '').trim(),
      umbrella:        (sp.get('umbrella') || '').trim(),
      studytitle:     (sp.get('studytitle') || '').trim(),
      component:      sp.get('component') || '',
      page:           sp.get('page') || '1',
      title:          sp.get('title') || '',
      taxonid:        sp.get('taxonid') || '',
      taxonname:      sp.get('taxonname') || '',
      menuid:         sp.get('menuid') || '',
      placemenuid:    sp.get('placemenuid') || '',
      user:           sp.get('user') || '',
      on:             sp.get('on') || '',
      month:          sp.get('month') || '',
      lifestage:      sp.get('lifestage') || '',
      sx:             sp.get('sx') || '',
      evidence:       sp.get('evidence') || '',
      activityfilter: sp.get('activityfilter') || '',
      obs_fields:     (sp.get('obs_fields') || '').trim(),
      hide_dash:      sp.get('hide_dash') || 'no',
      show_ls:        sp.get('show_ls') === 'yes' ? 'yes' : '',
      show_evidence:  sp.get('show_evidence') === 'yes' ? 'yes' : '',
      show_sex:       sp.get('show_sex') === 'yes' ? 'yes' : '',
      show_notes:     sp.get('show_notes') === 'yes' ? 'yes' : '',
      home_utf8:      sp.get('home_utf8') || '',
      show:           (sp.get('show') || '').trim(),
      lockshow:       (sp.get('lockshow') || '').trim(), 
      lockannot:      sp.get('lockannot') === 'yes' ? 'yes' : '',
      lockannotval:   sp.get('lockannotval') === 'yes' ? 'yes' : '',
      theme:          (sp.get('theme') || '').trim().toLowerCase(),
      umbrella:       (sp.get('umbrella') || '').trim(),
      fieldnames:     fieldnames,
      fieldvalues:    fieldvalues
   };
}

let appState = readAppState();

// --- Getters ---
function getParams(state)         { return state.params || ''; }
function getUmbrella(state)        { return state.umbrella || ''; }
function getComponent(state)      { return state.component || ''; }
function getStudyTitle(state)     { return state.studytitle || ''; }
function getPage(state)           { return state.page || '1'; }
function getTitle(state)          { return state.title || ''; }
function getTaxonId(state)        { return state.taxonid || ''; }
function getTaxonName(state)      { return state.taxonname || ''; }
function getMenuId(state)         { return state.menuid || ''; }
function getPlaceMenuId(state)    { return state.placemenuid || ''; }
function getUser(state)           { return state.user || ''; }
function getObsDate(state)        { return state.on || ''; }
function getMonth(state)          { return state.month || ''; }
function getLifeStage(state)      { return state.lifestage || ''; }
function getSex(state)            { return state.sx || ''; }
function getEvidence(state)       { return state.evidence || ''; }
function getActivityFilter(state) { return state.activityfilter || ''; }
function getObsFields(state)      { return state.obs_fields || ''; }
function getLockShow(state)       { return state.lockshow || ''; }
function getLockAnnot(state)      { return state.lockannot || ''; }
function getLockAnnotVal(state)   { return state.lockannotval || ''; }
function getTheme(state)          { return state.theme || ''; }
function getUmbrella(state)       { return state.umbrella || ''; }
function getFieldNames(state)     { return Array.isArray(state.fieldnames) ? state.fieldnames.slice() : []; }
function getFieldValues(state)    { return Array.isArray(state.fieldvalues) ? state.fieldvalues.slice() : []; }

// --- Setters (immutable shallow copies) ---
function setParams(state, val)         { return Object.assign({}, state, { params: val }); }
function setUmbrella(state, val)        { return Object.assign({}, state, { umbrella: val }); }
function setStudyTitle(state, val)     { return Object.assign({}, state, { studytitle: val }); }
function setPage(state, val)           { return Object.assign({}, state, { page: val }); }
function setTitle(state, val)          { return Object.assign({}, state, { title: val }); }
function setTaxonId(state, val)        { return Object.assign({}, state, { taxonid: val }); }
function setTaxonName(state, val)      { return Object.assign({}, state, { taxonname: val }); }
function setMenuId(state, val)         { return Object.assign({}, state, { menuid: val }); }
function setPlaceMenuId(state, val)    { return Object.assign({}, state, { placemenuid: val }); }
function setUser(state, val)           { return Object.assign({}, state, { user: val }); }
function setObsDate(state, val)        { return Object.assign({}, state, { on: val }); }
function setMonth(state, val)          { return Object.assign({}, state, { month: val }); }
function setLifeStage(state, val)      { return Object.assign({}, state, { lifestage: val }); }
function setSex(state, val)            { return Object.assign({}, state, { sx: val }); }
function setEvidence(state, val)       { return Object.assign({}, state, { evidence: val }); }
function setActivityFilter(state, val) { return Object.assign({}, state, { activityfilter: val }); }
function setLockShow(state, val)       { return Object.assign({}, state, { lockshow: val }); }
function setTheme(state, val)          { return Object.assign({}, state, { theme: (val || '').trim().toLowerCase() }); }
function setObsFields(state, val)      { return Object.assign({}, state, { obs_fields: val }); }
function setUmbrella(state, val)       { return Object.assign({}, state, { umbrella: (val || '').trim() }); }

// Add or update a single fieldname/fieldvalue filter pair (or pass '' for value to require existence only)
function setFieldFilter(state, name, value) {
   const names = getFieldNames(state);
   const values = getFieldValues(state);
   const cleanName = (name || '').trim();
   const cleanVal = (value || '').trim();
   if (!cleanName) return state;

   const existingIdx = names.findIndex(n => n.toLowerCase() === cleanName.toLowerCase());
   if (existingIdx >= 0) {
      names[existingIdx] = cleanName;
      values[existingIdx] = cleanVal;
   } else {
      names.push(cleanName);
      values.push(cleanVal);
   }
   return Object.assign({}, state, { fieldnames: names, fieldvalues: values });
}

// Remove a specific fieldname/fieldvalue filter pair by name
function removeFieldFilter(state, name) {
   const names = getFieldNames(state);
   const values = getFieldValues(state);
   const cleanName = (name || '').trim().toLowerCase();

   const nextNames = [];
   const nextValues = [];
   names.forEach((n, idx) => {
      if (n.toLowerCase() !== cleanName) {
         nextNames.push(n);
         nextValues.push(values[idx] || '');
      }
   });
   return Object.assign({}, state, { fieldnames: nextNames, fieldvalues: nextValues });
}

// --- API Parameter Helpers ---
function getPageParam(state, prefix) {
   const p = parseInt(state.page, 10);
   return (p && p > 1) ? (prefix + p) : (prefix + '1');
}

function getPlaceMenuIdParam(state, prefix) {
   return state.placemenuid ? (prefix + encodeURIComponent(state.placemenuid)) : '';
}

// --- URL Query String Builder ---
function buildParameterList(state) {
   // Sync toggle flags from live URL bar so in-place radio toggles carry over to all links
   const liveParams = new URLSearchParams(window.location.search);
   const showLs       = (liveParams.get('show_ls') === 'yes' || state.show_ls === 'yes') ? 'yes' : '';
   const showEvidence = (liveParams.get('show_evidence') === 'yes' || state.show_evidence === 'yes') ? 'yes' : '';
   const showSex      = (liveParams.get('show_sex') === 'yes' || state.show_sex === 'yes') ? 'yes' : '';
   const showNotes    = (liveParams.get('show_notes') === 'yes' || state.show_notes === 'yes') ? 'yes' : '';

   const out = new URLSearchParams();

   if (state.params)         out.set('params', state.params);
   if (state.umbrella)        out.set('umbrella', state.umbrella);
   if (state.studytitle)     out.set('studytitle', state.studytitle);
   if (state.component)      out.set('component', state.component);
   if (state.page && state.page !== '1') out.set('page', state.page);
   if (state.title)          out.set('title', state.title);
   if (state.taxonid)        out.set('taxonid', state.taxonid);
   if (state.taxonname)      out.set('taxonname', state.taxonname);
   if (state.menuid)         out.set('menuid', state.menuid);
   if (state.placemenuid)    out.set('placemenuid', state.placemenuid);
   if (state.user)           out.set('user', state.user);
   if (state.on)             out.set('on', state.on);
   if (state.month)          out.set('month', state.month);
   if (state.lifestage)      out.set('lifestage', state.lifestage);
   if (state.sx)             out.set('sx', state.sx);
   if (state.evidence)       out.set('evidence', state.evidence);
   if (state.activityfilter) out.set('activityfilter', state.activityfilter);
   if (state.obs_fields)     out.set('obs_fields', state.obs_fields);
   if (state.show)           out.set('show', state.show);
   if (state.lockshow)       out.set('lockshow', state.lockshow);
   if (state.lockannot)      out.set('lockannot', state.lockannot);
   if (state.lockannotval)   out.set('lockannotval', state.lockannotval);
   if (state.theme)          out.set('theme', state.theme);
   if (state.umbrella)       out.set('umbrella', state.umbrella);

   if (state.hide_dash && state.hide_dash !== 'no') out.set('hide_dash', state.hide_dash);
   if (showLs)               out.set('show_ls', showLs);
   if (showEvidence)         out.set('show_evidence', showEvidence);
   if (showSex)              out.set('show_sex', showSex);
   if (showNotes)            out.set('show_notes', showNotes);
   if (state.home_utf8)      out.set('home_utf8', state.home_utf8);

   if (Array.isArray(state.fieldnames)) {
      const vals = Array.isArray(state.fieldvalues) ? state.fieldvalues : [];
      state.fieldnames.forEach((name, idx) => {
         if (name) {
            out.append('fieldname', name);
            out.append('fieldvalue', vals[idx] || '');
         }
      });
   }

   const qs = out.toString();
   return qs ? ('?' + qs) : '';
}
