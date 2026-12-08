const express = require('express');
const router = express.Router();
const validateTask = require('../middleware/validateTask');

const {
    getTasks,
    saveTasks,
    getNextId
} = require('../controllers/taskController');

// Görevlerde başlığa ve açıklamaya göre arama yap
router.get('/search', (req, res) => {
    const tasks = getTasks();
    const keyword = req.query.keyword;

    if (!keyword) {
        return res.status(400).json({
            message: 'Arama için keyword parametresi gereklidir.'
        });
    }

    const results = tasks.filter(task =>
        task.title.toLowerCase().includes(keyword.toLowerCase()) ||
        task.description.toLowerCase().includes(keyword.toLowerCase())
    );

    res.json(results);
});

// Görevleri listele ve duruma göre filtrele
router.get('/', (req, res) => {
    let tasks = getTasks();
    if (req.query.sort === 'createdAt') {
    tasks.sort((a, b) => a.id - b.id);
    }
    const status = req.query.status;
    if (status) {
        tasks = tasks.filter(task => task.status === status);
    }
    const priority = req.query.priority;
    if (priority) {
        tasks = tasks.filter(task => task.priority === priority);
    }
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const startIndex = (page - 1) * limit;
    const paginatedTasks = tasks.slice(
        startIndex,
        startIndex + limit
    );
    res.json({
        totalTasks: tasks.length,
        currentPage: page,
        totalPages: Math.ceil(tasks.length / limit),
        tasks: paginatedTasks
    });
});

// Kullanıcıya atanan görevleri listele
router.get('/assignee/:name', (req, res) => {
    const tasks = getTasks();
    const assigneeName = req.params.name;

    const userTasks = tasks.filter(task =>
        task.assignee.toLowerCase() === assigneeName.toLowerCase()
    );

    res.json(userTasks);
});

// Görevlerin tamamlanma durumlarına göre rapor özeti oluşturma
router.get('/reports/summary', (req, res) => {
    const tasks = getTasks();
    const completedTasks = tasks.filter(
        task => task.status === 'completed'
    ).length;
    const pendingTasks = tasks.filter(
        task => task.status === 'pending'
    ).length;
    res.json({
        totalTasks: tasks.length,
        completedTasks,
        pendingTasks
    });
});

// Tek görevi getir
router.get('/:id', (req, res) => {
    const tasks = getTasks();
    const taskId = Number(req.params.id);
    const task = tasks.find(t => t.id === taskId);
    if (!task) {
        return res.status(404).json({
            message: 'Görev bulunamadı.'
        });
    }
    res.json(task);
});

// Yeni görev ekle
router.post('/', validateTask, (req, res) => {
    const tasks = getTasks();
    const newTask = {
        id: getNextId(),
        title: req.body.title,
        description: req.body.description,
        priority: req.body.priority,
        assignee: req.body.assignee,
        status: 'pending'
    };
    tasks.push(newTask);
    saveTasks(tasks);
    res.status(201).json(newTask);
});

// Görevi güncelle
router.put('/:id', validateTask, (req, res) => {
    const tasks = getTasks();
    const taskId = Number(req.params.id);
    const task = tasks.find(t => t.id === taskId);
    if (!task) {
        return res.status(404).json({
            message: 'Görev bulunamadı.'
        });
    }
    task.title = req.body.title ?? task.title;
    task.description = req.body.description ?? task.description;
    task.priority = req.body.priority ?? task.priority;
    task.assignee = req.body.assignee ?? task.assignee;
    task.status = req.body.status ?? task.status;
    saveTasks(tasks);
    res.json(task);
});

// Görevi sil
router.delete('/:id', (req, res) => {
    const tasks = getTasks();
    const taskId = Number(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex === -1) {
        return res.status(404).json({
            message: 'Görev bulunamadı.'
        });
    }
    const deletedTask = tasks.splice(taskIndex, 1);
    saveTasks(tasks);
    res.json({
        message: 'Görev başarıyla silindi.',
        task: deletedTask[0]
    });
});

module.exports = router;