const prisma = require("../prisma");

// GET semua Task
exports.getAllTasks = async (req, res) => {
    try {
        const tasks = await prisma.task.findMany();

        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET Task berdasarkan ID
exports.getTaskById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "ID tidak valid"
            });
        }

        const task = await prisma.task.findUnique({
            where: { id }
        });

        if (!task) {
            return res.status(404).json({
                message: "Task tidak ditemukan"
            });
        }

        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// POST membuat Task
exports.createTask = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title || typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Title wajib diisi"
            });
        }

        const task = await prisma.task.create({
            data: {
                title: title.trim(),
                description: description || null
            }
        });

        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// PUT memperbarui Task
exports.updateTask = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { title, description, completed } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "ID tidak valid"
            });
        }

        const task = await prisma.task.update({
            where: { id },
            data: {
                ...(title !== undefined && { title }),
                ...(description !== undefined && { description }),
                ...(completed !== undefined && { completed })
            }
        });

        res.status(200).json(task);
    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Task tidak ditemukan"
            });
        }

        res.status(500).json({ error: error.message });
    }
};

// DELETE menghapus Task
exports.deleteTask = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "ID tidak valid"
            });
        }

        await prisma.task.delete({
            where: { id }
        });

        res.status(200).json({
            message: "Task berhasil dihapus"
        });
    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({
                message: "Task tidak ditemukan"
            });
        }

        res.status(500).json({ error: error.message });
    }
};
