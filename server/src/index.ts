import dotenv from 'dotenv';
dotenv.config();

import http from 'http';
import { Server as IOServer } from 'socket.io';
import app from './app';

const PORT = Number(process.env.PORT || 4000);

const server = http.createServer(app);
const io = new IOServer(server, { cors: { origin: '*' } });
app.set('io', io);

io.on('connection', (socket) => {
  console.log('Socket connected', socket.id);
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
