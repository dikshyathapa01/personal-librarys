import express from 'express';
import router from './src/routes/router.js';
import dotenv from 'dotenv';
import cors from 'cors';
import fileUpload from 'express-fileupload';
import path from 'path';
dotenv.config();
const uploadDir=path.join(process.cwd(),'upload'); 
const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(fileUpload());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use('/upload',express.static(uploadDir));
app.use(express.static('frontend'));
app.use('/api', router);

app.get('/', (req, res) => {
    res.send('Hello from express js server!');
});

app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`);
});
