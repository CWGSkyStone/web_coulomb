import express from 'express';
import routes from './routes.js';

const app = express();
const PORT = 8080;

app.listen(PORT, () => {
    console.log(`Localhost on PORT: ${PORT}`);
});

app.use('/', routes);