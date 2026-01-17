require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Lite Mode: In-memory storage (No Redis/MQTT required for testing)
let devices = [
  { device_id: '1', device_name: 'Premium Lamp', type: 'light', status: 'on', brightness: 80, room: 'Living Room' },
  { device_id: '2', device_name: 'Studio Hub', type: 'switch', status: 'off', room: 'Kitchen' },
  { device_id: '3', device_name: 'Climate Fan', type: 'fan', status: 'on', speed: 3, room: 'Bedroom' }
];

// List devices
app.get('/devices', (req, res) => {
  res.json({ devices });
});

// Control device
app.post('/devices/:id/set', (req, res) => {
  const id = req.params.id;
  const payload = req.body || {};
  
  const index = devices.findIndex(d => d.device_id === id);
  if (index !== -1) {
    devices[index] = { ...devices[index], ...payload, updated_at: new Date().toISOString() };
    console.log(`Device ${id} updated:`, payload);
    res.json({ ok: true });
  } else {
    // If device doesn't exist (e.g. from discovery), add it
    const newDevice = { ...payload, device_id: id, updated_at: new Date().toISOString() };
    devices.push(newDevice);
    res.json({ ok: true });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('-------------------------------------------');
  console.log(`🚀 SERVER RUNNING IN LITE MODE`);
  console.log(`📡 Listening on port: ${PORT}`);
  console.log('❌ No Docker/Redis/MQTT required for now');
  console.log('-------------------------------------------');
});
