/**
 * Task Manager Module
 * Handles task data operations and business logic
 */

const TaskManager = {
    tasks: [],
    
    /**
     * Initialize the task manager
     */
    init() {
        this.tasks = Storage.loadTasks();
        console.log(`TaskManager initialized with ${this.tasks.length} tasks`);
    },
    
    /**
     * Add a new task
     * @param {string} taskText - The text content of the task
     * @returns {Object} The created task object
     */
    addTask(taskText) {
        // Generate unique ID using timestamp + random number
        const uniqueId = `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        
        const newTask = {
            id: uniqueId,
            text: taskText.trim(),
            completed: false,
            createdAt: new Date()
        };
        
        // Add to tasks array
        this.tasks.push(newTask);
        
        // Save to storage
        Storage.saveTasks(this.tasks);
        
        console.log(`Task added: "${taskText}" with ID: ${uniqueId}`);
        return newTask;
    },
    
    /**
     * Toggle task completion status
     * @param {string} taskId - The ID of the task to toggle
     */
    toggleTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        
        if (task) {
            task.completed = !task.completed;
            Storage.saveTasks(this.tasks);
            console.log(`Task "${task.text}" toggled to ${task.completed ? 'completed' : 'incomplete'}`);
        } else {
            console.warn(`Task with ID ${taskId} not found`);
        }
    },
    
    /**
     * Delete a task
     * @param {string} taskId - The ID of the task to delete
     */
    deleteTask(taskId) {
        const taskIndex = this.tasks.findIndex(t => t.id === taskId);
        
        if (taskIndex !== -1) {
            const deletedTask = this.tasks.splice(taskIndex, 1)[0];
            Storage.saveTasks(this.tasks);
            console.log(`Task deleted: "${deletedTask.text}"`);
        } else {
            console.warn(`Task with ID ${taskId} not found`);
        }
    },
    
    /**
     * Get all tasks
     * @returns {Array} Array of all tasks
     */
    getAllTasks() {
        return this.tasks;
    },
    
    /**
     * Get task by ID
     * @param {string} taskId - The ID of the task to find
     * @returns {Object|null} Task object or null if not found
     */
    getTaskById(taskId) {
        return this.tasks.find(t => t.id === taskId) || null;
    },
    
    /**
     * Clear all tasks
     */
    clearAllTasks() {
        this.tasks = [];
        Storage.clearAllTasks();
        console.log('All tasks cleared');
    }
};
