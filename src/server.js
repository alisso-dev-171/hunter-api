const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { PORT } = require('./config');
const { runMessage } = require('./database/message');
const authiRoutes = require('./routes/authRoutes');
const toolsRoutes = require('./routes/toolsRoutes');

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.json({ message: "Hunter API v2.0 rodando!" });
});

app.use('/', authiRoutes); 
app.use('/api/v1', toolsRoutes); 

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        error: "Ocorreu um erro interno no servidor.",
        details: process.env.NODE_ENV === 'development' ? err.message : undefined 
    });
});

app.listen(PORT, () => {
		formated_message = runMessage.replace("@port", PORT)
    console.log(formated_message);
});
