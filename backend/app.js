

const express = require('express');
const cors = require('cors');
const chalk = require('chalk').default;
require('dotenv').config();

const connectDB = require('./config/database');
const applicationRoutes = require('./routes/applications');
const authRoutes = require('./routes/auth');

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/applications', applicationRoutes);
app.use('/api/auth', authRoutes);

app.get('/api/health', (req, res) => {
	res.json({ message: 'Server works!' });
});

app.use((req, res) => {
	res.status(404).json({
		success: false,
		message: `Route ${req.originalUrl} not found`
	});
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
	console.log(chalk.green(`Server running on port ${PORT}`));
});
