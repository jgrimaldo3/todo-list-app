/**
 * UI Module
 * Handles DOM manipulation and rendering
 */

const UI = {
    // DOM element references
    taskInput: null,
    addTaskBtn: null,
    taskList: null,
    emptyState: null,
    
    /**
     * Initialize UI elements and cache DOM references
     */
    init() {
        this.taskInput = document.getElementById('taskInput');
        this.addTaskBtn = document.getElementById('addTaskBtn');
        this.taskList = document.getElementById('taskList');
        this.emptyState = document.getElementById('emptyState');
        
        // Verify all elements were found
        if (!this.taskInput || !this.addTaskBtn || !this.taskList || !this.emptyState) {
            console.error('UI.init() - Some DOM elements not found');
            return false;
        }
        
        console.log('UI initialized successfully');
        return true;
    },
    
    /**
     * Render all tasks to the DOM
     * @param {Array} tasks - Array of task objects to render
     */
    renderTasks(tasks) {
        // Clear existing tasks
        this.taskList.innerHTML = '';
        
        // Show/hide empty state
        this.toggleEmptyState(tasks.length === 0);
        
        // Create and append each task element
        tasks.forEach(task => {
            const taskElement = this.createTaskElement(task);
            this.taskList.appendChild(taskElement);
        });
        
        console.log(`Rendered ${tasks.length} tasks`);
    },
    
    /**
     * Create a task element
     * @param {Object} task - Task object
     * @returns {HTMLElement} Task list item element
     */
    createTaskElement(task) {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.dataset.taskId = task.id;
        
        // Build the clean minimalist task structure
        li.innerHTML = `
            <input 
                type="checkbox" 
                class="task-checkbox" 
                ${task.completed ? 'checked' : ''}
                data-task-id="${task.id}"
            >
            <span class="task-text">${this.escapeHtml(task.text)}</span>
            <button 
                type="button" 
                class="delete-btn" 
                data-task-id="${task.id}"
                aria-label="Delete task"
            >
                ❌
            </button>
        `;
        
        return li;
    },
    
    /**
     * Update a specific task element in the DOM
     * @param {string} taskId - ID of the task to update
     * @param {Object} task - Updated task object
     */
    updateTaskElement(taskId, task) {
        const taskElement = this.taskList.querySelector(`[data-task-id="${taskId}"]`);
        
        if (taskElement) {
            // Update completed status
            const checkbox = taskElement.querySelector('.task-checkbox');
            const taskText = taskElement.querySelector('.task-text');
            
            checkbox.checked = task.completed;
            taskText.textContent = task.text;
            
            // Update CSS classes
            if (task.completed) {
                taskElement.classList.add('completed');
            } else {
                taskElement.classList.remove('completed');
            }
            
            console.log(`Updated task: ${taskId}`);
        } else {
            console.warn(`Task element with ID ${taskId} not found for update`);
        }
    },
    
    /**
     * Remove a task element from the DOM
     * @param {string} taskId - ID of the task to remove
     */
    removeTaskElement(taskId) {
        const taskElement = this.taskList.querySelector(`[data-task-id="${taskId}"]`);
        
        if (taskElement) {
            // Add a smooth removal animation
            taskElement.style.opacity = '0';
            taskElement.style.transform = 'translateX(-100%)';
            
            // Remove after animation
            setTimeout(() => {
                taskElement.remove();
                console.log(`Removed task element: ${taskId}`);
            }, 300);
        } else {
            console.warn(`Task element with ID ${taskId} not found for removal`);
        }
    },
    
    /**
     * Clear the task input field
     */
    clearInput() {
        if (this.taskInput) {
            this.taskInput.value = '';
            this.taskInput.focus();
        }
    },
    
    /**
     * Get the current input value
     * @returns {string} Current input value
     */
    getInputValue() {
        return this.taskInput ? this.taskInput.value.trim() : '';
    },
    
    /**
     * Show/hide empty state
     * @param {boolean} show - Whether to show empty state
     */
    toggleEmptyState(show) {
        if (this.emptyState) {
            if (show) {
                this.emptyState.classList.remove('hidden');
            } else {
                this.emptyState.classList.add('hidden');
            }
        }
    },
    
    /**
     * Enable/disable the add button
     * @param {boolean} enabled - Whether button should be enabled
     */
    setAddButtonState(enabled) {
        if (this.addTaskBtn) {
            this.addTaskBtn.disabled = !enabled;
        }
    },
    
    /**
     * Escape HTML to prevent XSS attacks
     * @param {string} text - Text to escape
     * @returns {string} Escaped text
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};
