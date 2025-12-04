import express from 'express';
const app = express();

// Define the port
const port = 3000;

import { create } from 'express-handlebars';

const hbs = create({
    extname: '.hbs',
    layoutsDir: 'views/layouts/',
    defaultLayout: 'main',
});

app.engine('.hbs', hbs.engine);
app.set('view engine', '.hbs');
app.set('views', './views');

import path from 'path';
import { fileURLToPath } from 'url';
const _filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(_filename);

app.use('/imgs', express.static(_dirname + '/assets/imgs'));

import homeRouter from './routers/home.r.js';
import categoryRouter from './routers/category.r.js';
import productRouter from './routers/product.r.js';

app.use('/', homeRouter);

app.use('/categories', categoryRouter);

app.use('/products', productRouter);

app.listen(port, () => console.log(`Example app listening http://localhost:${port}`));