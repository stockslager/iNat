class PlantListConfig extends ProjectConfig {
  constructor(raw = {}) {
    super(raw);
    this.component = raw.component ?? '';
    this.plant_ids = raw.plant_ids ?? '';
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

    if (this.component) params.set('component', this.component);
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
