import Project from "./project.js";
import Task from "./task.js";

class ProjectManager {
    constructor() {
        this.projects = [new Project('Default Project')];
        this.currentProject = this.projects[0];
    }

    addProject(projectTitle) {
        if (!this.projects.some(project => project.name === projectTitle)) {
            const newProject = new Project(projectTitle);
            this.projects.push(newProject);
            this.currentProject = newProject;
            return newProject;
        }
        return null;
    }

    getProject(projectTitle) {
        return this.projects.find(project => project.title === projectTitle);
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