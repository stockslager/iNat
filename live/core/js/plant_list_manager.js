class PlantListConfig extends ProjectConfig {
  constructor(raw = {}) {
    super(raw);
    this.plant_ids = raw.plant_ids ?? '';
    this.default_place = raw.default_place ?? '';
    this.default_taxon_id = raw.default_taxon_id ?? '';
    this.fauna_api_params = raw.fauna_api_params ?? '';

    // Bridge for common_functions.js helpers (like buildNavDDFilteredShow)
    this.subIcons = this.default_sub_icons.map(item => ({
      name: item.nm,
      taxonId: item.taxon_id,
      icon: item.icon
    }));
  }

  // Find the taxon name given the taxon_id in the list of default_sub_icons in the configuration
  getSubIconNameByTaxonId(plantsConfig, taxon_id) {
    let sub_icon_name = '';
    const target = String(taxon_id ?? '');

    if (this.default_sub_icons) {
      for (let i = 0; i < this.default_sub_icons.length; i++) {
        if (String(this.default_sub_icons[i].taxon_id) === target) {
          sub_icon_name = this.default_sub_icons[i].nm;
          break;
        }
      }
    }

    if (!sub_icon_name) {
      console.log('Sub Icon Name Not Found');
    }

    return sub_icon_name;
  }

  // Helper to return plant_ids as an array of trimmed strings (whether stored as CSV string or array in JSON)
  getPlantIdList() {
    if (Array.isArray(this.plant_ids)) {
      return this.plant_ids.map(id => String(id).trim()).filter(Boolean);
    }
    return String(this.plant_ids)
      .split(',')
      .map(id => id.trim())
      .filter(Boolean);
  }

  toUrlParams(extraParams = {}) {
    const params = super.toUrlParams(extraParams);

    if (this.plant_ids) {
      const idsValue = Array.isArray(this.plant_ids)
        ? this.plant_ids.join(',')
        : String(this.plant_ids);
      if (idsValue) params.set('plant_ids', idsValue);
    }

    return params;
  }
}

class PlantListConfigManager extends ConfigManager {
  async load(url) {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to load config (${response.status}): ${url}`);
    }
    const data = await response.json();
    this.config = new PlantListConfig(data);
    return this.config;
  }

  loadFromObject(data) {
    this.config = new PlantListConfig(data);
    return this.config;
  }
}
