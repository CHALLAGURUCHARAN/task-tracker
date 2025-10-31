const express=require('express');
const router=express.Router();
const db=require('../db/database');

router.post('/', (req, res) => {


    const { title, description, priority, due_date, status } = req.body;

    
    if (!title || !priority || !due_date) {
        return res.status(400).send({ error: 'Title, Priority, and Due Date are required!' });
    }

    try {
        const stmt = db.prepare(`
        INSERT INTO tasks (title, description, priority, due_date, status)
        VALUES (?, ?, ?, ?, ?)
        `);
        const result = stmt.run(title, description, priority, due_date, status || 'Open');

        res.status(201).send({ message: 'Task added successfully!', taskId: result.lastInsertRowid });
    } catch (error) {
        console.error('Error inserting task:', error);
        res.status(500).send({ error: 'Failed to add task.' });
    }
});

router.get('/', (req, res) => {
  
    const { status, priority, sort } = req.query;
    let query = `SELECT * FROM tasks`;
    const conditions = [];
    const params = [];

    if (status) {
        conditions.push('status = ?');
        params.push(status);
    }

    if (priority) {
        conditions.push('priority = ?');
        params.push(priority);
    }

    if (conditions.length > 0) {
        query += ' WHERE ' + conditions.join(' AND ');
    }

    if (sort === 'due_date') {
        query += ' ORDER BY due_date ASC';
    }

    try {
        const tasks = db.prepare(query).all(...params);
        res.status(200).send(tasks);
    } catch (error) {
        console.error('Error fetching tasks:', error);
        res.status(500).send({ error: 'Failed to fetch tasks.' });
    }
});

router.patch('/:id', (req, res) => {

    const { id } = req.params;
    const { status, priority } = req.body;

    if (!status && !priority) {
        return res.status(400).send({ error: 'Please provide status or priority to update.' });
    }

    try {
        let query = 'UPDATE tasks SET';
        const updates = [];
        const params = [];

        if (status) {
        updates.push(' status = ?');
        params.push(status);
        }

        if (priority) {
        updates.push(' priority = ?');
        params.push(priority);
        }

        query += updates.join(',');
        query += ' WHERE id = ?';
        params.push(id);

        const result = db.prepare(query).run(...params);

        if (result.changes === 0) {
        return res.status(404).send({ error: 'Task not found.' });
        }

        res.send({ message: 'Task updated successfully!' });
    } catch (error) {
        console.error('Error updating task:', error);
        res.status(500).send({ error: 'Failed to update task.' });
    }
});
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    try {
        const stmt = db.prepare('DELETE FROM tasks WHERE id = ?');
        const result = stmt.run(id);

        if (result.changes === 0) {
            return res.status(404).send({ error: 'Task not found.' });
        }

        res.send({ message: 'Task deleted successfully!' });
    } catch (error) {
        console.error('Error deleting task:', error);
        res.status(500).send({ error: 'Failed to delete task.' });
    }
});
router.get('/:id', (req, res) => {
    const { id } = req.params;

    try {
        const stmt = db.prepare('SELECT * FROM tasks WHERE id = ?');
        const task = stmt.get(id);

        if (!task) {
            return res.status(404).send({ error: 'Task not found.' });
        }

        res.status(200).send(task);
    } catch (error) {
        console.error('Error fetching task:', error);
        res.status(500).send({ error: 'Failed to fetch task.' });
    }
});
module.exports=router;