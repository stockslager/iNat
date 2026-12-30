(function(global) {
  'use strict';

  function parseIdList(input) {
    if (!input) {
      return [];
    }
    const rawList = Array.isArray(input) ? input : String(input).split(',');
    const seen = new Set();
    const ids = [];

    rawList.forEach(function(item) {
      const num = parseInt(String(item).trim(), 10);
      if (!isNaN(num) && num > 0 && !seen.has(num)) {
        seen.add(num);
        ids.push(num);
      }
    });

    return ids;
  }

  async function fetchMemberExclusions(memberIds) {
    const exclusionMap = new Map();
    if (!Array.isArray(memberIds) || memberIds.length === 0) {
      return exclusionMap;
    }

    try {
      const url = 'https://inaturalist.org' + memberIds.join(',') + '&per_page=200';
      const res = await fetch(url);
      if (!res.ok) {
        return exclusionMap;
      }
      const data = await res.json();

      (data.results || []).forEach(function(proj) {
        const excluded = new Set();

        (proj.search_parameters || []).forEach(function(param) {
          if (param.field === 'not_taxon_id' && Array.isArray(param.value)) {
            param.value.forEach(function(id) {
              excluded.add(Number(id));
            });
          }
        });

        (proj.project_observation_rules || []).forEach(function(rule) {
          if (rule.operator === 'not_in_taxon?' && rule.operand_type === 'Taxon' && rule.operand_id) {
            excluded.add(Number(rule.operand_id));
          }
        });

        exclusionMap.set(Number(proj.id), {
          title: proj.title || ('Project #' + proj.id),
          excluded: excluded
        });
      });
    } catch (err) {
      // Fail open if network lookup fails
    }

    return exclusionMap;
  }

  function getExcludingProjects(taxon, exclusionMap) {
    if (!exclusionMap || exclusionMap.size === 0 || !taxon) {
      return [];
    }
    const lineage = [taxon.id].concat(taxon.ancestor_ids || []).map(Number);
    const blockedIn = [];

    exclusionMap.forEach(function(info, projId) {
      const isBlocked = lineage.some(function(id) {
        return info.excluded.has(id);
      });
      if (isBlocked) {
        blockedIn.push({ id: projId, title: info.title });
      }
    });

    return blockedIn;
  }

  /**
   * Mounts the reusable Plant Taxa Search & Saved List UI into `container`.
   *
   * @param {HTMLElement} container
   * @param {Object} options
   * @param {Array<number>|string} [options.initialPlantIds]
   * @param {Array<number>|string} [options.memberProjectIds]
   * @param {boolean} [options.blockFullyExcluded=false] - Prevent saving if excluded by ALL member projects
   * @param {HTMLElement} [options.headerRightEl] - Optional element (e.g., Theme select) placed right of "Saved Plant Taxa"
   * @param {function(Array<{id: number, label: string}>): void} [options.onChange]
   */
  async function mountPlantListEditor(container, options) {
    const opts = options || {};
    const initialIds = parseIdList(opts.initialPlantIds);
    const memberIds = parseIdList(opts.memberProjectIds);
    const blockFullyExcluded = Boolean(opts.blockFullyExcluded);
    const onChange = typeof opts.onChange === 'function' ? opts.onChange : function() {};

    container.innerHTML = '';

    // 1. Saved Plant Taxa Section
    const savedSection = faddelem('div', container, {
      style: 'margin-bottom: 18px;'
    });

    const savedHeader = faddelem('div', savedSection, {
      style: 'display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 6px;'
    });

    faddelem('span', savedHeader, {
      textContent: 'Saved Plant Taxa',
      style: 'font-size: 13px; font-weight: bold; color: #333;'
    });

    if (opts.headerRightEl) {
      savedHeader.appendChild(opts.headerRightEl);
    }

    const savedPlantsList = faddelem('div', savedSection, {
      textContent: 'None selected yet.',
      style: 'display: flex; flex-wrap: wrap; gap: 6px; min-height: 28px; padding: 8px; border: 1px solid #d0d7de; border-radius: 4px; background-color: #ffffff; font-size: 12px; color: #57606a;'
    });

    // 2. Plant Taxa Search Section
    const searchSection = faddelem('div', container, {});

    faddelem('label', searchSection, {
      textContent: 'Search Plant Taxa',
      style: 'display: block; margin-bottom: 6px; font-size: 13px; font-weight: bold; color: #333;'
    });

    const searchRow = faddelem('div', searchSection, {
      style: 'display: flex; gap: 8px; margin-bottom: 10px;'
    });

    const searchInput = faddelem('input', searchRow, {
      type: 'text',
      placeholder: 'e.g. Asclepias tuberosa or butterfly milkweed',
      style: 'flex: 1; padding: 6px 10px; font-size: 14px; color: #24292f; background-color: #ffffff; border: 1px solid #c0c7ce; border-radius: 4px;'
    });

    const searchBtn = faddelem('button', searchRow, {
      type: 'button',
      textContent: 'Search',
      style: 'cursor: pointer; padding: 6px 14px; font-size: 13px; font-weight: bold; color: #333; background-color: #ffffff; border: 1px solid #c0c7ce; border-radius: 4px;'
    });

    const searchResults = faddelem('div', searchSection, {
      style: 'max-height: 360px; overflow-y: auto; border: 1px solid #d0d7de; border-radius: 4px; background-color: #ffffff; display: none;'
    });

    // State
    const savedPlants = [];
    let memberExclusionMap = new Map();

    function notifyChange() {
      onChange(savedPlants.slice());
    }

    function syncSearchResultRows() {
      const rows = searchResults.querySelectorAll('[data-taxon-id]');
      rows.forEach(function(row) {
        const taxonId = parseInt(row.getAttribute('data-taxon-id'), 10);
        const isLocked = row.getAttribute('data-locked') === 'true';
        if (isLocked) {
          return;
        }
        const isSaved = savedPlants.some(function(p) { return p.id === taxonId; });
        const badge = row.querySelector('.row-status-badge');
        if (badge) {
          badge.textContent = isSaved ? '✓ Saved' : 'Save';
          badge.style.backgroundColor = isSaved ? '#dafbe1' : '#f6f8fa';
          badge.style.borderColor = isSaved ? '#2da44e' : '#c0c7ce';
          badge.style.color = isSaved ? '#1a7f37' : '#24292f';
        }
        row.setAttribute('data-saved', isSaved ? 'true' : 'false');
        row.style.backgroundColor = isSaved ? '#f2fbf4' : '#ffffff';
      });
    }

    function renderSavedPlants() {
      savedPlantsList.innerHTML = '';
      syncSearchResultRows();

      if (savedPlants.length === 0) {
        savedPlantsList.textContent = 'None selected yet.';
        return;
      }

      savedPlants.forEach(function(plant) {
        const hasWarning = plant.blockedIn && plant.blockedIn.length > 0;
        const chip = document.createElement('span');
        chip.style.cssText = 'display: inline-flex; align-items: center; gap: 6px; padding: 3px 8px; border: 1px solid; border-radius: 12px; font-size: 12px; ' +
          (hasWarning
            ? 'background-color: #fff8c5; border-color: #d4a72c; color: #4d2d00;'
            : 'background-color: #eef1f4; border-color: #c0c7ce; color: #24292f;');

        chip.textContent = plant.label + ' (' + plant.id + ')';
        if (hasWarning) {
          chip.title = 'Excluded in: ' + plant.blockedIn.map(function(p) { return p.title; }).join(', ');
        }

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.textContent = '×';
        removeBtn.title = 'Remove';
        removeBtn.style.cssText = 'cursor: pointer; border: none; background: none; font-weight: bold; color: #57606a; padding: 0 2px; font-size: 14px; line-height: 1;';
        removeBtn.addEventListener('click', function() {
          const idx = savedPlants.findIndex(function(p) { return p.id === plant.id; });
          if (idx !== -1) {
            savedPlants.splice(idx, 1);
            renderSavedPlants();
            notifyChange();
          }
        });

        chip.appendChild(removeBtn);
        savedPlantsList.appendChild(chip);
      });
    }

    async function preloadInitialPlants() {
      if (initialIds.length === 0) {
        return;
      }

      initialIds.forEach(function(id) {
        savedPlants.push({ id: id, label: 'Taxon #' + id, blockedIn: [] });
      });
      renderSavedPlants();

      const batchUrl = 'https://inaturalist.org' + initialIds.join(',') +
        '&taxon_id=47126&rank=genus,species&fields=(id:!t,name:!t,preferred_common_name:!t,rank:!t,ancestor_ids:!t)';
      try {
        const response = await fetch(batchUrl);
        if (!response.ok) {
          return;
        }
        const data = await response.json();
        const taxonMap = {};

        (data.results || []).forEach(function(taxon) {
          taxonMap[taxon.id] = taxon;
        });

        savedPlants.forEach(function(plant) {
          const t = taxonMap[plant.id];
          if (t) {
            plant.label = t.preferred_common_name || t.name;
            plant.blockedIn = getExcludingProjects(t, memberExclusionMap);
          }
        });

        renderSavedPlants();
      } catch (err) {
        // Keep fallback labels if network fails
      }
    }

    async function searchPlantTaxa() {
      const query = searchInput.value.trim();
      if (!query) {
        return;
      }

      searchResults.style.display = 'block';
      searchResults.innerHTML = '<div style="padding: 10px; font-size: 13px; color: #57606a;">Searching iNaturalist plants...</div>';

      const apiUrl = 'https://inaturalist.org' + encodeURIComponent(query) +
        '&taxon_id=47126&rank=genus,species&per_page=15&fields=(id:!t,name:!t,preferred_common_name:!t,rank:!t,ancestor_ids:!t,default_photo:(square_url:!t))';

      try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error('HTTP ' + response.status);
        }
        const data = await response.json();
        const results = data.results || [];

        searchResults.innerHTML = '';

        if (results.length === 0) {
          searchResults.innerHTML = '<div style="padding: 10px; font-size: 13px; color: #57606a;">No matching plant taxa found.</div>';
          return;
        }

        results.forEach(function(taxon) {
          const commonName = taxon.preferred_common_name ? taxon.preferred_common_name : taxon.name;
          const alreadySaved = savedPlants.some(function(p) { return p.id === taxon.id; });
          const blockedIn = getExcludingProjects(taxon, memberExclusionMap);
          const fullyExcluded = memberExclusionMap.size > 0 && blockedIn.length === memberExclusionMap.size;
          const isLocked = blockFullyExcluded && fullyExcluded && !alreadySaved;

          const row = document.createElement('div');
          row.setAttribute('data-taxon-id', String(taxon.id));
          row.setAttribute('data-saved', alreadySaved ? 'true' : 'false');
          row.setAttribute('data-locked', isLocked ? 'true' : 'false');
          row.style.cssText = 'display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 10px; border-bottom: 1px solid #eaeef2; user-select: none; transition: background-color 0.12s ease; ' +
            (isLocked
              ? 'cursor: not-allowed; opacity: 0.65; background-color: #f6f8fa;'
              : 'cursor: pointer; background-color: ' + (alreadySaved ? '#f2fbf4' : '#ffffff') + ';');

          if (!isLocked) {
            row.addEventListener('mouseenter', function() {
              const isSaved = row.getAttribute('data-saved') === 'true';
              row.style.backgroundColor = isSaved ? '#c6ebd0' : '#dbe7f5';
            });
            row.addEventListener('mouseleave', function() {
              const isSaved = row.getAttribute('data-saved') === 'true';
              row.style.backgroundColor = isSaved ? '#f2fbf4' : '#ffffff';
            });
          }

          const infoWrap = document.createElement('div');
          infoWrap.style.cssText = 'display: flex; align-items: center; gap: 10px; min-width: 0;';

          if (taxon.default_photo && taxon.default_photo.square_url) {
            const img = document.createElement('img');
            img.src = taxon.default_photo.square_url;
            img.alt = taxon.name;
            img.style.cssText = 'width: 36px; height: 36px; object-fit: cover; border-radius: 4px; flex-shrink: 0;';
            infoWrap.appendChild(img);
          }

          const textCol = document.createElement('div');
          textCol.style.cssText = 'min-width: 0; font-size: 13px; line-height: 1.35;';

          const titleEl = document.createElement('div');
          titleEl.style.cssText = 'font-weight: bold; color: #24292f; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;';
          titleEl.textContent = commonName;

          const subEl = document.createElement('div');
          subEl.style.cssText = 'font-size: 12px; color: #57606a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;';
          subEl.textContent = taxon.name + ' (' + (taxon.rank || 'taxon') + ' · ID: ' + taxon.id + ')';

          textCol.appendChild(titleEl);
          textCol.appendChild(subEl);

          if (blockedIn.length > 0) {
            const warnEl = document.createElement('div');
            warnEl.style.cssText = 'font-size: 11px; color: #9a6700; margin-top: 2px;';
            warnEl.textContent = fullyExcluded
              ? 'Excluded by all member projects'
              : 'Excluded in: ' + blockedIn.map(function(p) { return p.title; }).join(', ');
            textCol.appendChild(warnEl);
          }

          infoWrap.appendChild(textCol);

          const badge = document.createElement('span');
          badge.className = 'row-status-badge';
          if (isLocked) {
            badge.textContent = 'Excluded';
            badge.style.cssText = 'padding: 4px 10px; font-size: 12px; font-weight: bold; border: 1px solid #d0d7de; border-radius: 4px; flex-shrink: 0; background-color: #eaeef2; color: #57606a;';
          } else {
            badge.textContent = alreadySaved ? '✓ Saved' : 'Save';
            badge.style.cssText = 'padding: 4px 10px; font-size: 12px; font-weight: bold; border: 1px solid; border-radius: 4px; flex-shrink: 0; ' +
              (alreadySaved
                ? 'background-color: #dafbe1; border-color: #2da44e; color: #1a7f37;'
                : 'background-color: #f6f8fa; border-color: #c0c7ce; color: #24292f;');
          }

          if (!isLocked) {
            row.addEventListener('click', function() {
              const idx = savedPlants.findIndex(function(p) { return p.id === taxon.id; });
              if (idx === -1) {
                savedPlants.push({ id: taxon.id, label: commonName, blockedIn: blockedIn });
              } else {
                savedPlants.splice(idx, 1);
              }
              renderSavedPlants();
              notifyChange();
            });
          }

          row.appendChild(infoWrap);
          row.appendChild(badge);
          searchResults.appendChild(row);
        });
      } catch (err) {
        searchResults.innerHTML = '<div style="padding: 10px; font-size: 13px; color: #cf222e;">Error querying iNaturalist API.</div>';
      }
    }

    searchBtn.addEventListener('click', searchPlantTaxa);
    searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        searchPlantTaxa();
      }
    });

    // Load member project exclusions first, then preload initial plants
    memberExclusionMap = await fetchMemberExclusions(memberIds);
    await preloadInitialPlants();
    notifyChange();

    return {
      getSavedPlants: function() { return savedPlants.slice(); },
      getSavedIds: function() { return savedPlants.map(function(p) { return p.id; }); }
    };
  }

  global.parsePlantIds = parseIdList;
  global.mountPlantListEditor = mountPlantListEditor;
})(window);
