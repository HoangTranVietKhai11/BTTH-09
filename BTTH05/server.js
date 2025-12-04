import express from 'express';
import { create } from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';
import rootRouter from './routers/root.r.js';

const app = express();
const port = 3000;

// Config view engine
const hbs = create({
  extname: '.hbs',
  layoutsDir: 'views/layouts/',
  defaultLayout: 'main',
});
app.engine('.hbs', hbs.engine);
app.set('view engine', '.hbs');
app.set('views', './views, ./layouts'); // 👈 dòng này cực kỳ quan trọng

// __dirname setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, 'public')));
app.use('/', rootRouter);

app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
