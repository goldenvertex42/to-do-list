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
    const newProjectFormTitle = document.getElementById('new-project-form-title');
    const projectSubmitBtn = document.getElementById('project-submit-btn');
    const newTaskForm = document.getElementById('new-task-form');
    const newTaskFormTitle = document.getElementById('new-task-form-title');
    const taskSubmitBtn = document.getElementById('task-submit-btn');

    let taskToEdit = null;
    let projectToEdit = null;
    
    const createTaskElement = (task, project) => {
        const taskItem = document.createElement('div');
        taskItem.classList.add('task-container')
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
        const editBtn = document.createElement('button');
        editBtn.classList.add('edit-btn');
        editBtn.textContent = 'Edit Task';
        editBtn.addEventListener('click', () => {
            handleEditTask(task)
        });
        taskDescription.appendChild(descriptionPara);
        taskDescription.appendChild(editBtn);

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

        const dueDate = document.createElement('span');
        dueDate.classList.add('due-date');
        dueDate.textContent = 'Due: ' + task.dueDate;

        taskActions.appendChild(completeBtn);
        taskActions.appendChild(deleteBtn);
        taskActions.appendChild(dueDate);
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
        const titleEditBtn = document.createElement('button');
        titleEditBtn.classList.add('title-edit-btn');
        titleEditBtn.textContent = 'Edit';
        titleEditBtn.addEventListener('click', () => {
            handleEditProject(project)
        });
        card.appendChild(titleEditBtn);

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
        newProjectForm.textContent = 'Create New Project';
        newProjectForm.reset();
        projectToEdit = null;
        newProjectDialog.showModal();
    }

    const handleEditProject = (project) => {
        newProjectFormTitle.textContent = "Edit Project Title";
        projectSubmitBtn.textContent = "Edit";
        projectToEdit = project;
        newProjectForm.querySelector('#project-title').value = projectManager.currentProject.title;
        newProjectDialog.showModal();
    }

    const handleNewTask = () => {
        newTaskFormTitle.textContent = "Create New Task";
        newTaskForm.reset();
        taskToEdit = null;
        newTaskDialog.showModal();
    }

    const handleEditTask = (task) => {
        newTaskFormTitle.textContent = "Edit Task";
        taskSubmitBtn.textContent = "Edit";
        taskToEdit = task;
        // Populate the form with the task's existing data
        newTaskForm.querySelector('#task-title').value = task.title;
        newTaskForm.querySelector('#task-description').value = task.description;
        newTaskForm.querySelector('#task-dueDate').value = task.dueDate;
        newTaskForm.querySelector('#task-priority').value = task.priority;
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
        const newProjectTitle = newProjectForm.querySelector('#project-title').value;
        if (projectToEdit) {
            projectToEdit.title = newProjectTitle;
        } else if (newProjectTitle) {
            projectManager.addProject(newProjectTitle);
        }

        renderProjectSelect();
        projectManager.setCurrentProject(newProjectTitle);
        renderProjectCard();

        newProjectDialog.close();
        newProjectForm.reset();
        projectToEdit = null;
    });

    newTaskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const taskTitle = newTaskForm.querySelector('#task-title').value;
        const taskDescription = newTaskForm.querySelector('#task-description').value;
        const taskDueDate = newTaskForm.querySelector('#task-due-date').value;
        const taskPriority = newTaskForm.querySelector('#task-priority').value;

        if (taskToEdit) {
            taskToEdit.title = taskTitle;
            taskToEdit.description = taskDescription;
            taskToEdit.dueDate = taskDueDate;
            taskToEdit.priority = taskPriority;
        } else if (taskTitle) {
            projectManager.addTaskToCurrentProject(taskTitle, taskDescription, taskDueDate, taskPriority);
        }

        renderProjectCard();
        newTaskDialog.close();
        newTaskForm.reset();
        taskToEdit = null;
    });

    
    newProjectDialog.querySelector('.cancel-btn').addEventListener('click', () => {
        newProjectDialog.close();
        newProjectForm.reset();
        projectToEdit = null;
    });

    newTaskDialog.querySelector('.cancel-btn').addEventListener('click', () => {
        newTaskDialog.close();
        newTaskForm.reset();
        taskToEdit = null;
    });

    document.addEventListener('DOMContentLoaded', () => {
        renderProjectSelect();
        renderProjectCard();
    });
})();

export default ui;