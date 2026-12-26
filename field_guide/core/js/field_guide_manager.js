class FieldGuideManager {
    constructor(rawJson = {}) {
        this.raw = rawJson;

        this.component       = this.raw.component ?? 'species';
        this.title           = this.raw.title ?? '';
        this.utf8            = this.raw.utf_8 ?? '';
        this.studyTitle      = this.raw.study_title ?? '';
        this.studyDesc       = this.raw.study_desc ?? '';
        this.project         = this.raw.project ?? this.raw.project_id ?? '';
        this.projectId       = this.project;
        this.fieldId         = this.raw.field_id ?? '';
        this.fieldName       = this.raw.field_name ?? '';
        this.fieldValue      = this.raw.field_value ?? '';
        this.userId          = this.raw.user_id ?? '';
        this.defaultPlaceId  = this.raw.default_place_id ?? '';
        this.defaultTaxonId  = this.raw.default_taxon_id ?? '';
        this.obsAPIParams    = this.raw.obs_api_params ?? '';
        this.countsAPIParams = this.raw.counts_api_params ?? '';
        this.subIcons = (Array.isArray(this.raw.sub_icons) ? this.raw.sub_icons : []).map(item => ({
           ...item,
           nm:    item.nm ?? item.name ?? '',
           name:  item.name ?? item.nm ?? '',
           label: item.label ?? item.nm ?? item.name ?? ''
        }));
        this.sub_icons = this.subIcons;
    }

    async load(jsonPath) {
        const response = await fetch(jsonPath);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status} loading ${jsonPath}`);
        }
        const data = await response.json();
        return new FieldGuideManager(data);
    }

    getFullTitle() {
        return this.studyTitle
            ? `${this.title}: ${this.studyTitle}`
            : this.title;
    }

    getSubIconNameByTaxonId(config, taxonId) {
        const target = String(taxonId ?? '').trim();
        const match = this.subIcons.find(
            item => item.taxon_id !== undefined && String(item.taxon_id).trim() === target
        );
        return match ? match.nm : '';
    }

    getSubIconNameByFilter(config, filterStr) {
        const target = decodeURIComponent(String(filterStr ?? '')).toLowerCase().trim();
        const match = this.subIcons.find(item => {
            if (!item.filter) return false;
            return decodeURIComponent(String(item.filter)).toLowerCase().trim() === target;
        });
        return match ? match.nm : '';
    }

    isWildcardFilter(filterStr) {
        const decoded = decodeURIComponent(String(filterStr ?? '')).trim();
        return decoded.endsWith('=');
    }
}


