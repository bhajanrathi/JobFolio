import express from 'express';
import connectDB from './config/db.js';
import jobRoutes from './routes/jobRoutes.js';
import cors from 'cors';

const PORT = process.env.PORT || 8080;
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/jobs', jobRoutes);

app.get("/", (req, res) => {
    return res.send("API is running...");
})

const startServer = async() => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server running on port: ${PORT}`)
    })
}

startServer();