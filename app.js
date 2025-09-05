/**
 * Main Application Module
 * Coordinates between TaskManager and UI modules
 */

const App = {
    /**
     * Initialize the application
     */
    init() {
        console.log('Initializing To-Do App...');
        
        // Initialize modules
        UI.init();
        TaskManager.init();
        
        // Set up event listeners
        this.bindEvents();
        
        // Initial render
        this.render();
        
        console.log('To-Do App initialized successfully');
    },
    
    /**
     * Bind event listeners
     */
    bindEvents() {
        const addButton = document.getElementById('addTaskBtn');
        const taskInput = document.getElementById('taskInput');
        const taskList = document.getElementById('taskList');
        
        // Add button click event
        if (addButton) {
            addButton.addEventListener('click', () => {
                this.handleAddTask();
            });
        }
        
        // Enter key press on input field
        if (taskInput) {
            taskInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleAddTask();
                }
            });
        }
        
        // Event delegation for dynamically created task elements
        if (taskList) {
            taskList.addEventListener('click', (e) => {
                const taskElement = e.target.closest('.task-item');
                if (!taskElement) return;
                
                const taskId = taskElement.dataset.taskId;
                
                // Handle checkbox clicks
                if (e.target.classList.contains('task-checkbox')) {
                    this.handleToggleTask(taskId);
                }
                
                // Handle delete button clicks
                if (e.target.classList.contains('delete-btn')) {
                    this.handleDeleteTask(taskId);
                }
            });
        }
        
        console.log('App.bindEvents() - Event listeners bound successfully');
    },
    
    /**
     * Handle adding a new task
     */
    handleAddTask() {
        const taskText = UI.getInputValue();
        
        // Validate input
        if (!this.validateTaskInput(taskText)) {
            return; // Don't add if validation fails
        }
        
        try {
            // Add task using TaskManager
            TaskManager.addTask(taskText);
            
            // Clear input and re-render
            UI.clearInput();
            this.render();
            
            console.log('App.handleAddTask() - Task added successfully:', taskText);
        } catch (error) {
            console.error('App.handleAddTask() - Error adding task:', error);
        }
    },
    
    /**
     * Handle toggling task completion
     * @param {string} taskId - ID of task to toggle
     */
    handleToggleTask(taskId) {
        try {
            TaskManager.toggleTask(taskId);
            this.render();
            console.log('App.handleToggleTask() - Task toggled successfully:', taskId);
        } catch (error) {
            console.error('App.handleToggleTask() - Error toggling task:', error);
        }
    },
    
    /**
     * Handle deleting a task
     * @param {string} taskId - ID of task to delete
     */
    handleDeleteTask(taskId) {
        try {
            TaskManager.deleteTask(taskId);
            this.render();
            console.log('App.handleDeleteTask() - Task deleted successfully:', taskId);
        } catch (error) {
            console.error('App.handleDeleteTask() - Error deleting task:', error);
        }
    },
    
    /**
     * Validate task input
     * @param {string} taskText - Text to validate
     * @returns {boolean} Whether input is valid
     */
    validateTaskInput(taskText) {
        // Check for empty or whitespace-only strings
        if (!taskText || typeof taskText !== 'string') {
            console.log('App.validateTaskInput() - Invalid input: not a string or null/undefined');
            return false;
        }
        
        const trimmed = taskText.trim();
        if (trimmed.length === 0) {
            console.log('App.validateTaskInput() - Invalid input: empty or whitespace-only');
            return false;
        }
        
        // Optional: Check for maximum length
        if (trimmed.length > 500) {
            console.log('App.validateTaskInput() - Invalid input: too long (>500 characters)');
            return false;
        }
        
        console.log('App.validateTaskInput() - Valid input:', trimmed);
        return true;
    },
    
    /**
     * Render the current state
     */
    render() {
        try {
            const tasks = TaskManager.getAllTasks();
            UI.renderTasks(tasks);
            console.log('App.render() - Rendered', tasks.length, 'tasks');
        } catch (error) {
            console.error('App.render() - Error rendering tasks:', error);
        }
    }
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
