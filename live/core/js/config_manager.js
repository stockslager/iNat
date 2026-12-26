class SubIconItem {
  constructor(raw = {}) {
    this.nm = raw.nm ?? '';
    this.taxon_id = raw.taxon_id ?? '';
    this.icon = raw.icon ?? '';
  }
}

class ProjectConfig {
  constructor(raw = {}) {
    this.raw = raw;
    this.project = raw.project ?? '';
    this.title = raw.title ?? '';
    this.field_id = raw.field_id ?? '';
    this.obs_fields = raw.obs_fields ?? this.field_id;
    this.field_name = raw.field_name ?? '';
    this.member_projects = raw.member_projects ?? '';
    this.default_map_zoom = raw.default_map_zoom ?? '';
    this.map_center = raw.map_center ?? '';
    this.default_sub_icons = Array.isArray(raw.default_sub_icons)
      ? raw.default_sub_icons.map(item => new SubIconItem(item))
      : [];
  }

  // Find a sub-icon entry by taxon_id (e.g., "47158")
  getSubIconByTaxon(taxonId) {
    const target = String(taxonId ?? '');
    return this.default_sub_icons.find(item => item.taxon_id === target) ?? null;
  }

  // Find a sub-icon entry by name (e.g., "insects")
  getSubIconByName(name) {
    const target = String(name ?? '').toLowerCase();
    return this.default_sub_icons.find(item => item.nm.toLowerCase() === target) ?? null;
  }

  // Build URLSearchParams ready for obs_table.html or API links
  toUrlParams(extraParams = {}) {
    const params = new URLSearchParams();

    if (this.project) params.set('project', this.project);
    if (this.field_id) params.set('field_id', this.field_id);
    if (this.obs_fields) params.set('obs_fields', this.obs_fields);
    if (this.field_name) params.set('field_name', this.field_name);
    if (this.default_map_zoom) params.set('default_map_zoom', this.default_map_zoom);
    if (this.map_center) params.set('map_center', this.map_center);

    if (this.default_sub_icons.length > 0) {
      params.set('sub_icons', JSON.stringify(this.default_sub_icons));
    }

    for (const [key, value] of Object.entries(extraParams)) {
      if (value !== undefined && value !== null && value !== '') {
        params.set(key, String(value));
      }
    }

    return params;
  }
}

class ConfigManager {
  constructor() {
    this.config = null;
  }

  // Fetch and parse a configuration JSON file from a given path
  async load(url) {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to load config (${response.status}): ${url}`);
    }
    const data = await response.json();
    this.config = new ProjectConfig(data);
    return this.config;
  }

  // Load directly from an already-parsed object
  loadFromObject(data) {
    this.config = new ProjectConfig(data);
    return this.config;
  }

  getConfig() {
    return this.config;
  }
}

