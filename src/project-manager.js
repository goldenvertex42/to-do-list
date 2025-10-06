import Project from "./project.js";
import Task from "./task.js";

class ProjectManager {
    constructor() {
        this.projects = [new Project('Default Project')];
        this.currentProject = this.projects[0];
    }

    addProject(projectTitle) {
        if (!this.projects.some(project => project.title === projectTitle)) {
            const newProject = new Project(projectTitle);
            this.projects.push(newProject);
            this.currentProject = newProject;
            return newProject;
        }
        return null;
    }

    removeProject(projectTitle) {
        const projectIndex = this.projects.findIndex(project => project.title === projectTitle);
        if (projectIndex !== -1) {
            this.projects.splice(projectIndex, 1);
            if (this.projects.length === 0) {
                this.currentProject = null;
            } else if (this.currentProject && this.currentProject.title === projectTitle) {
                this.currentProject = this.projects[0]
            }
        }
    
    }

    getProject(projectTitle) {
        return this.projects.find(project => project.title === projectTitle);
    }

    getAllProjects () {
        return this.projects;
    }

    setCurrentProject(projectTitle) {
        const project = this.getProject(projectTitle);
        if (project) {
            this.currentProject = project;
        }
    }

    addTaskToCurrentProject(title, description, dueDate, priority) {
        const newTask = new Task(title, description, dueDate, priority);
        this.currentProject.addTask(newTask);
    }
}

export const projectManager = new ProjectManager();