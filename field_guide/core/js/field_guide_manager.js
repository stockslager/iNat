class FieldGuideManager {
    constructor(rawJson = {}) {
        this.raw = rawJson;

        this.component       = this.raw.component ?? 'species';
        this.title           = this.raw.title ?? '';
        this.studyTitle      = this.raw.study_title ?? '';
        this.project         = this.raw.project ?? '';
        this.fieldId         = this.raw.field_id ?? '';
        this.obsAPIParams    = this.raw.obs_api_params ?? '';
        this.countsAPIParams = this.raw.counts_api_params ?? '';
        this.filterShow      = this.raw.filter_show ?? '';

        this.subIcons = (Array.isArray(this.raw.sub_icons) ? this.raw.sub_icons : []).map(item => ({
            nm:      item.nm ?? item.name ?? '',
            name:    item.name ?? item.nm ?? '',
            taxonId: item.taxonId ?? item.taxon_id ?? '',
            icon:    item.icon ?? '',
            filter:  item.filter ?? ''
        }));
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
            item => item.taxonId !== '' && String(item.taxonId).trim() === target
        );
        return match ? match.name : '';
    }

    getSubIconNameByFilter(config, filterStr) {
        const target = decodeURIComponent(String(filterStr ?? '')).toLowerCase().trim();
        const match = this.subIcons.find(item => {
            if (!item.filter) return false;
            return decodeURIComponent(String(item.filter)).toLowerCase().trim() === target;
        });
        return match ? match.name : '';
    }

    isWildcardFilter(filterStr) {
        const decoded = decodeURIComponent(String(filterStr ?? '')).trim();
        return decoded.endsWith('=');
    }
}
