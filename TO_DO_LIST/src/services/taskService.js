const fs = require('fs');
const path = require('path');
const { createTask } = require('../models/taskModel');

const filePath = path.join(__dirname, '../../tasks.json');

const readTasksFromFile = () => {
    const data = fs.readFileSync(filePath, 'utf-8');
    
    return JSON.parse(data);
};

const saveTasksToFile = (tasks) => {
    fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));
};

const getTasks = () => readTasksFromFile();

const getTaskById = (id) => { 
    const tasks = readTasksFromFile();
    
    return tasks.find(t => t.id === id);
};

const addTask = (title) => {
    const tasks = readTasksFromFile();
    const id = tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1;
    const newTask = createTask(id, title);
    
    tasks.push(newTask);
    
    saveTasksToFile(tasks); 
    
    return newTask;
};

const updateTask = (id, title, completed) => {
    const tasks = readTasksFromFile();
    const index = tasks.findIndex(t => t.id === id);
    
    if (index !== -1) {
        tasks[index].title = title || tasks[index].title;
        
        if (completed !== undefined) tasks[index].completed = completed;
        
        saveTasksToFile(tasks);
        
        return tasks[index];
    }
    
    return null;
};

const deleteTask = (id) => {
    const tasks = readTasksFromFile();
    
    const filtered = tasks.filter(t => t.id !== id);
    
    if (tasks.length !== filtered.length) {
        saveTasksToFile(filtered);
        return true;
    }
    return false;
};

module.exports = { 
    getTasks, 
    getTaskById, 
    addTask, 
    updateTask, 
    deleteTask 
};