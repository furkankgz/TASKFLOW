const fs = require('fs');
const path = require('path');

const tasksFile = path.join(__dirname, '../tasks.json');

// Görevleri dosyadan oku
const getTasks = () => {
    const data = fs.readFileSync(tasksFile, 'utf8');
    return JSON.parse(data);
};

// Görevleri dosyaya kaydet
const saveTasks = (tasks) => {
    fs.writeFileSync(tasksFile, JSON.stringify(tasks, null, 2));
};

// Yeni görev için ID oluştur
const getNextId = () => {
    const tasks = getTasks();

    if (tasks.length === 0) {
        return 1;
    }

    return Math.max(...tasks.map(task => task.id)) + 1;
};

module.exports = {
    getTasks,
    saveTasks,
    getNextId
};