/**
 * Safely retrieves a config property with a fallback default.
 */
function getConfigValue(config, key, fallback = '') {
    return (config && config[key] !== undefined && config[key] !== null)
        ? config[key]
        : fallback;
}

/**
 * Separates sub_icons into standard taxon items vs. custom observation field filters.
 */
function parseSubIcons(config) {
    const items = Array.isArray(config?.sub_icons) ? config.sub_icons : [];
    return {
        all: items,
        taxa: items.filter(item => Boolean(item.taxon_id)),
        filters: items.filter(item => Boolean(item.filter))
    };
}

/**
 * Finds a specific sub_icon entry by its 'nm' label (case-insensitive).
 */
function findSubIconByName(config, name) {
    const items = Array.isArray(config?.sub_icons) ? config.sub_icons : [];
    const target = String(name).toLowerCase().trim();
    return items.find(item => item.nm?.toLowerCase().trim() === target) || null;
}

/**
 * Builds the base iNaturalist API query string from the config properties.
 * (Preserves raw '&key=val' strings like obs_api_params and counts_api_params)
 */
function buildApiQuery(config, mode = 'obs') {
    const params = new URLSearchParams();
    if (config.project) params.set('project_id', config.project);

    let query = params.toString();

    if (mode === 'obs' && config.obs_api_params) {
        query += config.obs_api_params;
    } else if (mode === 'counts' && config.counts_api_params) {
        query += config.counts_api_params;
    }

    return query;
}

/**
 * Serializes the config object into URL query parameters for passing to another page/embed.
 */
function serializeConfigToUrlParams(config) {
    const params = new URLSearchParams();

    const scalarKeys = [
        'component',
        'title',
        'study_title',
        'project',
        'field_id',
        'obs_api_params',
        'counts_api_params'
    ];

    scalarKeys.forEach(key => {
        if (config[key] !== undefined && config[key] !== '') {
            params.set(key, config[key]);
        }
    });

    if (Array.isArray(config.sub_icons)) {
        params.set('sub_icons', JSON.stringify(config.sub_icons));
    }

    return params.toString();
}
