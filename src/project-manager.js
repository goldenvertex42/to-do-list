import Project from "./project.js";
import Task from "./task.js";

class ProjectManager {
    #projects = [];
    #currentProject = null;
    #storageKey = 'YourSavedProjects'
    #currentProjectKey = 'YourCurrentProject'
    
    constructor() {
        this.loadProjects();
    }

    loadProjects() {
        const storedProjects = localStorage.getItem(this.#storageKey);

        if (storedProjects) {
            this.#projects = JSON.parse(storedProjects).map(projectData => {
                const project = new Project(projectData.title);
                project.tasks = projectData.tasks;
                return project;
            });

            const storedCurrentProjectTitle = localStorage.getItem(this.#currentProjectKey);
            if (storedCurrentProjectTitle) {
                this.#currentProject = this.#projects.find(project => project.title === storedCurrentProjectTitle);
            } else {
                this.#currentProject = this.#projects[0];
                this.saveCurrentProject();
            }
        } else {
            const defaultProject = new Project('Default Project');
            this.#projects.push(defaultProject);
            this.setCurrentProject(defaultProject);
            this.saveProjects(); 
        }
    }

    saveProjects() {
        localStorage.setItem(this.#storageKey, JSON.stringify(this.#projects));
    }

    saveCurrentProject() {
        if (this.#currentProject) {
            localStorage.setItem(this.#currentProjectKey, this.#currentProject.title);
        }
    }

    addProject(projectTitle) {
        if (!this.#projects.some(project => project.title === projectTitle)) {
            const newProject = new Project(projectTitle);
            this.#projects.push(newProject);
            this.setCurrentProject(newProject);
            this.saveProjects();
            return newProject;
        } else {
            alert("A project with that title already exists");
            return null;
        }
        
    }

    removeProject(projectTitle) {
        const projectIndex = this.#projects.findIndex(project => project.title === projectTitle);
        if (projectIndex !== -1) {
            this.#projects.splice(projectIndex, 1);
            if (this.#projects.length === 0) {
                this.#currentProject = null;
            } else if (this.#currentProject && this.#currentProject.title === projectTitle) {
                this.#currentProject = this.#projects[0]
            }
            this.saveCurrentProject();
            this.saveProjects();
        }
    
    }

    getProject(projectTitle) {
        return this.#projects.find(project => project.title === projectTitle);
    }

    getCurrentProject() {
        return this.#currentProject;
    }

    getAllProjects () {
        return this.#projects;
    }

    setCurrentProject(projectTitle) {
        const project = this.getProject(projectTitle);
        if (project) {
            this.#currentProject = project;
            this.saveCurrentProject();
        }
    }

    addTaskToCurrentProject(title, description, dueDate, priority) {
        const newTask = new Task(title, description, dueDate, priority);
        this.#currentProject.addTask(newTask);
        this.saveProjects();
    }
}

const projectManager = new ProjectManager();
Object.freeze(projectManager);

export { projectManager };