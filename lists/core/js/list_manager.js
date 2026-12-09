class ProjectItem {
  constructor(itemData, inheritedCategory) {
    // Use the nullish coalescing operator (??) to ensure properties are never undefined
    const rawCategory = itemData.category ?? '';
    
    this.category = rawCategory.trim() !== '' ? rawCategory.trim() : (inheritedCategory ?? null);
    this.scope = itemData.scope ?? null;
    this.projectName = itemData.project_name ?? null;
    this.projectId = itemData.project_id ?? null;
    
    // Store the original .json item with original field names
    this.originalItem = itemData ?? null;
    
    // Validation: Log warnings and use safe defaults rather than throwing errors
    const isNullOrEmpty = (value) => value === null || typeof value !== 'string' || value.trim().length === 0;
    
    if (isNullOrEmpty(this.projectName)) {
       console.warn('project_name is missing for an entry. Defaulting.');
       this.projectName = 'Unnamed Project';
    }
    if (this.projectId === null) {
       console.warn('project_id is missing for ' + this.projectName);
    }
  }
  
  getFullTitle() {
    return this.projectName + ' (' + (this.scope ?? 'No Scope') + ')';
  }
  
  getInatUrl() {
    if (this.projectId === null) {
       return '';
    }
    return 'inaturalist.org' + this.projectId;
  }
}

class ProjectListManager {
  constructor(jsonData) {
    let lastCategory = 'Uncategorized';
    const rawList = jsonData?.list ?? [];
  
    // Carry forward the category when a JSON entry leaves it blank
    this.list = rawList.map(item => {
      if (item.category && item.category.trim() !== '') {
         lastCategory = item.category.trim();
      }
      return new ProjectItem(item, lastCategory);
    });
    this.originalJson = jsonData ?? null;
  }
   
  // Find a single ProjectItem by its numeric or string ID
  getProjectById(projectId) {
    if (projectId === null || projectId === undefined) return null;
       const targetId = projectId.toString();
       for (let i = 0; i < this.list.length; i++) {
          if (this.list[i].projectId !== null && this.list[i].projectId.toString() === targetId) {
             return this.list[i];
          }
       }
       console.log('Project ID Not Found: ' + targetId);
       return null;
  }
  
  // Return an array of ProjectItems matching a specific category
  getProjectsByCategory(categoryName) {
  if (!categoryName) return [];
     const target = categoryName.toLowerCase().trim();
     return this.list.filter(item => {
       return item.category !== null && item.category.toLowerCase().trim() === target;
     });
  }
  
  // Return a unique list of categories in the order they appear
  getCategories() {
    const categories = [];
    for (let i = 0; i < this.list.length; i++) {
      const cat = this.list[i].category;
      if (cat && categories.indexOf(cat) === -1) {
         categories.push(cat);
      }
    }
    return categories;
  }
}

// Standalone helper functions matching your ConfigurationItem helper style
function getProjectNameById(listManager, projectId) {
  const project = listManager.getProjectById(projectId);
  return project ? project.projectName : '';
}

function getProjectScopeById(listManager, projectId) {
  const project = listManager.getProjectById(projectId);
  return project ? project.scope : '';
}

function getGroupedProjects(listManager) {
  const grouped = {};
  for (let i = 0; i < listManager.list.length; i++) {
     const item = listManager.list[i];
     const cat = item.category ?? 'Uncategorized';
     if (!grouped[cat]) {
        grouped[cat] = [];
     }
     grouped[cat].push(item);
  }
  return grouped;
}
