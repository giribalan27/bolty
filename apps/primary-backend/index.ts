import express from "express";
import { prismaClient } from "db/client";
import cors from 'cors'

const app = express();

app.use(express.json());
app.use(cors());


app.post('project', (req, res) => {
    const {prompt} = req.body;
    
    
})