import { projectManager } from "./project-manager.js";
import Task from "./task"

const ui = (() => {
    const projectContainer = document.getElementById('project-container');
    const projectSelect = document.getElementById('project-select');
    const newProjectBtn = document.getElementById('new-project-btn');
    const newTaskBtn = document.getElementById('new-task-btn');
    
    const newProjectDialog = document.getElementById('new-project-dialog');
    const newTaskDialog = document.getElementById('new-task-dialog');
    const newProjectForm = document.getElementById('new-project-form');
    const newTaskForm = document.getElementById('new-task-form');
    
    const createTaskElement = (task, project) => {
        const taskItem = document.createElement('div');
        if (task.isComplete) {
            taskItem.classList.add('completed');
        }

        const taskHeader = document.createElement('div');
        taskHeader.classList.add('task-header');

        const taskTitle = document.createElement('span');
        taskTitle.classList.add('task-title');
        taskTitle.textContent = task.title;

        const toggleArrow = document.createElement('span');
        toggleArrow.classList.add('toggle-arrow');
        toggleArrow.innerHTML = '⌄';

        const taskDescription = document.createElement('div');
        taskDescription.classList.add('task-description', 'hidden');
        const descriptionPara = document.createElement('p');
        descriptionPara.textContent = task.description;
        taskDescription.appendChild(descriptionPara);

        const taskActions = document.createElement('div');
        taskActions.classList.add('task-actions');

        const completeBtn = document.createElement('button');
        completeBtn.classList.add('complete-btn');
        completeBtn.textContent = task.isComplete ? 'Uncomplete' : 'Complete';
        completeBtn.addEventListener('click', () => {
            task.toggleComplete();
            renderProjectCard();
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('delete-btn');
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => {
            project.removeTask(task.title);
            renderProjectCard();
        });

        const dueDate = document.createElement('p');

        taskActions.appendChild(completeBtn);
        taskActions.appendChild(deleteBtn);
        taskItem.appendChild(taskTitle);
        taskItem.appendChild(toggleArrow);
        taskItem.appendChild(taskDescription);
        taskItem.appendChild(taskActions);

        toggleArrow.addEventListener('click', function() {
            taskDescription.classList.toggle('hidden');
            toggleArrow.classList.toggle('rotate-arrow');
        });

        return taskItem;
    }
    
    const renderProjectCard = () => {
        projectContainer.textContent = '';
        const project = projectManager.currentProject;
        if (!project) return;

        const card = document.createElement('div');
        card.classList.add('project-card');
        card.dataset.projectId = project.title;

        const title = document.createElement('h2');
        title.classList.add('card-title');
        title.textContent = project.title;
        card.appendChild(title);

        const taskList = document.createElement('div');
        taskList.classList.add('task-list');

        const fragment = document.createDocumentFragment();
        project.tasks.forEach(task => {
            const taskElement = createTaskElement(task, project);
            fragment.appendChild(taskElement);
        });
        
        taskList.appendChild(fragment);
        card.appendChild(taskList);
        projectContainer.appendChild(card);
    }

    const renderProjectSelect = () => {
        projectSelect.textContent = '';
        projectManager.projects.forEach(project => {
            const option = document.createElement('option');
            option.value = project.title;
            option.textContent = project.title;
            projectSelect.appendChild(option);
        })

        projectSelect.value = projectManager.currentProject.title;
    }

    const handleNewProject = () => {
        newProjectDialog.showModal();
    }

    const handleNewTask = () => {
        newTaskDialog.showModal();
    }

    projectSelect.addEventListener('change', (e) => {
        projectManager.setCurrentProject(e.target.value);
        renderProjectCard();
    });

    newProjectBtn.addEventListener('click', handleNewProject);
    newTaskBtn.addEventListener('click', handleNewTask);
    
    newProjectForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const projectTitle = newProjectForm.querySelector('#project-title').value;
        if (projectTitle) {
            projectManager.addProject(projectTitle);
            renderProjectSelect();
            projectManager.setCurrentProject(projectTitle);
            renderProjectCard();
        }
        newProjectDialog.close();
        newProjectForm.reset();
    });

    newTaskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const taskTitle = newTaskForm.querySelector('#task-title').value;
        const taskDescription = newTaskForm.querySelector('#task-description').value;
        const taskDueDate = newTaskForm.querySelector('#task-due-date').value;
        const taskPriority = newTaskForm.querySelector('#task-priority').value;

        if (taskTitle) {
            projectManager.addTaskToCurrentProject(taskTitle, taskDescription, taskDueDate, taskPriority);
            renderProjectCard();
        }
        newTaskDialog.close();
        newTaskForm.reset();
    });

    
    newProjectDialog.querySelector('.cancel-btn').addEventListener('click', () => {
        newProjectDialog.close();
        newProjectForm.reset();
    });

    newTaskDialog.querySelector('.cancel-btn').addEventListener('click', () => {
        newTaskDialog.close();
        newTaskForm.reset();
    });

    document.addEventListener('DOMContentLoaded', () => {
        renderProjectSelect();
        renderProjectCard();
    });
})();

export default ui;