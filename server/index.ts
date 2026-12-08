import dotenv from 'dotenv'
import express from 'express'
import crypto from 'crypto'

dotenv.config();

const client_id: string | undefined = process.env.CLIENT_ID;
const redirect_url: string | undefined = process.env.REDIRECT_URL;
// const client_secret: string | undefined = process.env.CLIENT_SECRET;
const PORT: number = 5000;

const app = express();
app.use(express.json());



app.post("/login", (req, res) => {

});


app.listen(PORT, () => {
    console.log(`Listening to port: ${PORT}`)
})

