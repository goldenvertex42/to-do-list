import { projectManager } from "./project-manager.js";
import { format, parseISO } from "date-fns";
import Task from "./task";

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
    const messageInfo = document.getElementById('current-project');
    const viewAllProjectsBtn = document.getElementById('view-projects');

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
        const priority = document.createElement('p');
        priority.textContent = 'Priority: ' + task.priority.toUpperCase();
        
        if (task.priority.toLowerCase() === 'low') {
            priority.style.color = "green";
        } else if (task.priority.toLowerCase() === 'medium') {
            priority.style.color = "orange";
        } else if (task.priority.toLowerCase() === 'high') {
            priority.style.color = "red";
        }

        const editBtn = document.createElement('button');
        editBtn.classList.add('edit-btn');
        editBtn.textContent = 'Edit Task';
        editBtn.addEventListener('click', () => {
            handleEditTask(task)
        });
        taskDescription.appendChild(descriptionPara);
        taskDescription.appendChild(priority);
        taskDescription.appendChild(editBtn);

        const taskActions = document.createElement('div');
        taskActions.classList.add('task-actions');

        const completeBtn = document.createElement('button');
        completeBtn.classList.add('complete-btn');
        completeBtn.textContent = task.isComplete ? 'Uncomplete' : 'Complete';
        completeBtn.addEventListener('click', () => {
            task.isComplete = !task.isComplete;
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
        dueDate.textContent = 'Due: ' + format(parseISO(task.dueDate), 'MM/dd/yyyy');
        console.log(task.dueDate);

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
        const project = projectManager.getCurrentProject();

        if (project) {
            const card = document.createElement('div');
            card.classList.add('solo-project-card');
            card.dataset.projectId = project.title;

            const deleteBtn = document.createElement('span');
            deleteBtn.innerHTML = '&times;';
            deleteBtn.classList.add('project-delete-btn');
            deleteBtn.addEventListener('click', () => {
                if (confirm(`Are you sure you want to delete the project "${project.title}"?`)) {
                    projectManager.removeProject(project.title);
                    renderProjectSelect();
                    renderProjectCard();
                }
            });
            card.appendChild(deleteBtn);

            const headerBox = document.createElement('div');
            headerBox.classList.add('header-box');
            const title = document.createElement('h2');
            title.classList.add('card-title');
            title.textContent = project.title;
            headerBox.appendChild(title);
            const titleEditBtn = document.createElement('button');
            titleEditBtn.classList.add('title-edit-btn');
            titleEditBtn.textContent = 'Edit';
            titleEditBtn.addEventListener('click', () => {
                handleEditProject(project)
            });
            headerBox.appendChild(titleEditBtn);
            card.appendChild(headerBox);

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
            messageInfo.textContent = 'Current Project:';
        } else {
            messageInfo.textContent = 'No projects available. Create a new project to get started!';
        }   
    }

    const renderProjectSelect = () => {
        projectSelect.textContent = '';
        const allProjects = projectManager.getAllProjects();

        if (allProjects.length > 0) {
            allProjects.forEach(project => {
            const option = document.createElement('option');
            option.value = project.title;
            option.textContent = project.title;
            projectSelect.appendChild(option);
        });

        projectSelect.value = projectManager.getCurrentProject().title;
        projectSelect.disabled = false;
        
        } else {
            const option = document.createElement('option');
            option.textContent = 'No projects available';
            option.disabled = true;
            option.selected = true;
            projectSelect.appendChild(option);
            projectSelect.disabled = true;
        }

    }

    const renderAllProjects = () => {
        projectContainer.textContent = '';
        const project = projectManager.getCurrentProject();
        const projects = projectManager.getAllProjects();
        
        if (project) {
            projects.forEach(project => {
            const card = document.createElement('div');
            card.dataset.projectId = project.title;
            card.classList.add('project-card');

            const deleteBtn = document.createElement('span');
            deleteBtn.innerHTML = '&times;';
            deleteBtn.classList.add('project-delete-btn');
            deleteBtn.addEventListener('click', () => {
                if (confirm(`Are you sure you want to delete the project "${project.title}"?`)) {
                    projectManager.removeProject(project.title);
                    renderProjectSelect();
                    renderProjectCard();
                }
            });
            card.appendChild(deleteBtn);

            const headerBox = document.createElement('div');
            headerBox.classList.add('header-box');
            const title = document.createElement('h2');
            title.classList.add('card-title');
            title.textContent = project.title;
            headerBox.appendChild(title);
            const titleEditBtn = document.createElement('button');
            titleEditBtn.classList.add('title-edit-btn');
            titleEditBtn.textContent = 'Edit';
            titleEditBtn.addEventListener('click', () => {
                handleEditProject(project)
            });
            headerBox.appendChild(titleEditBtn);
            card.appendChild(headerBox);
            projectContainer.appendChild(card);
            });
            messageInfo.textContent = 'All Projects:';
            projectContainer.addEventListener('click', (e) => {
                const clickedCard = e.target.closest(`.project-card`);
                if (clickedCard) {
                    console.log(clickedCard.dataset.projectId)
                    projectManager.setCurrentProject(clickedCard.dataset.projectId);
                    renderProjectSelect();
                    renderProjectCard();
                }
            })
        } else {
            messageInfo.textContent = 'No projects available. Create a new project to get started!';
        }   
        
    }

    const handleNewProject = () => {
        newProjectFormTitle.textContent = 'Create New Project';
        newProjectForm.reset();
        projectToEdit = null;
        newProjectDialog.showModal();
    }

    const handleEditProject = (project) => {
        newProjectFormTitle.textContent = "Edit Project Title";
        projectSubmitBtn.textContent = "Edit";
        projectToEdit = project;
        newProjectForm.querySelector('#project-title').value = projectManager.getCurrentProject().title;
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
        newTaskForm.querySelector('#task-due-date').value = task.dueDate;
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

        projectManager.setCurrentProject(newProjectTitle);
        renderProjectSelect();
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

    viewAllProjectsBtn.addEventListener('click', () => {
        renderAllProjects();
    })

    document.addEventListener('DOMContentLoaded', () => {
        renderProjectSelect();
        renderProjectCard();
    });
})();

export default ui;