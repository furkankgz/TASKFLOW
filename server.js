const express = require('express');
const logger = require('./middleware/logger');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);

// Ana sayfa
app.get('/', (req, res) => {
    res.send('TASKFLOW API çalışıyor!');
});

// Görev rotaları
app.use('/api/tasks', taskRoutes);

app.listen(PORT, () => {
    console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor.`);
});