const express = require('express');
require('dotenv').config();
const app = express();
const cors = require('cors');
const bodyParser = require('body-parser');
const {connectDB} = require('./database/db');
const AuthRouter = require('./routes/AuthRouter.js');
const ProductRouter = require('./routes/ProductRouter.js');
app.use(bodyParser.json());
app.use(cors());


const PORT = process.env.PORT || 8080;

// ✅ Connect to DB
connectDB();

app.get('/', (req, res) => {
  res.send('✅ Server is working at root route');
});

app.get('/ping', (req, res) => {
  res.send('🏓 Pong from /ping');
});


app.use('/auth', AuthRouter);
app.use('/products', ProductRouter);

app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
