/**
 * Storage Module
 * Handles localStorage operations for task persistence
 */

const Storage = {
    STORAGE_KEY: 'todoApp_tasks',
    
    /**
     * Load tasks from localStorage
     * @returns {Array} Array of task objects
     */
    loadTasks() {
        try {
            const storedTasks = localStorage.getItem(this.STORAGE_KEY);
            if (storedTasks === null) {
                return [];
            }
            const tasks = JSON.parse(storedTasks);
            // Convert createdAt strings back to Date objects
            return tasks.map(task => ({
                ...task,
                createdAt: new Date(task.createdAt)
            }));
        } catch (error) {
            console.error('Error loading tasks from localStorage:', error);
            return [];
        }
    },
    
    /**
     * Save tasks to localStorage
     * @param {Array} tasks - Array of task objects to save
     */
    saveTasks(tasks) {
        try {
            const tasksJson = JSON.stringify(tasks);
            localStorage.setItem(this.STORAGE_KEY, tasksJson);
        } catch (error) {
            console.error('Error saving tasks to localStorage:', error);
        }
    },
    
    /**
     * Clear all tasks from localStorage
     */
    clearAllTasks() {
        try {
            localStorage.removeItem(this.STORAGE_KEY);
        } catch (error) {
            console.error('Error clearing tasks from localStorage:', error);
        }
    }
};
