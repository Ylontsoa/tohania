require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const http = require('http');
const { Server } = require('socket.io');

const sessionRoutes = require('./routes/session.routes');
const messageRoutes = require('./routes/message.routes');
const professionnelRoutes = require('./routes/professionnel.routes');
const urgenceRoutes = require('./routes/urgence.routes');
const adminRoutes = require('./routes/admin.routes');
const feedbackRoutes = require('./routes/feedback.routes');
const publicRoutes = require('./routes/public.routes');
const whatsappService = require('./services/whatsapp.service');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: [process.env.FRONTEND_URL, process.env.ADMIN_URL],
    methods: ['GET', 'POST']
  }
});

app.set('io', io);
app.use(helmet());
app.use(cors({ origin: [process.env.FRONTEND_URL, process.env.ADMIN_URL] }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/sessions', sessionRoutes);
app.use('/api/sessions', messageRoutes);
app.use('/api/sessions', feedbackRoutes);
app.use('/api/professionnels', professionnelRoutes);
app.use('/api/urgence', urgenceRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/public', publicRoutes);
app.post('/webhook/whatsapp', whatsappService.handleIncomingWebhook);

io.on('connection', (socket) => {
  socket.on('rejoindre_supervision', () => socket.join('superviseurs'));
});

app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`TohanIA backend démarré sur le port ${PORT}`));