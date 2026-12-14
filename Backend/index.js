require("dotenv").config();
const express = require('express');
const openAI = require("openai");
const cors=require("cors");
// create a backend instance
const app = express();
app.use(cors())
app.use(express.json())
// openAI configuration
const apikey =process.env.OPENAI_API_KEY;
const client = new openAI({apikey});
//test API 1
// get - http://localhost:3000/
app.get("/", (req,res)=>{
  res.send("APIs is working")
})
// API 2
app.post('/generator',async (req,res)=>{
//  data from frontend
const data = req.body;
//db logic / llm logic
const response = await client.responses.create({
  model: "gpt-6-luna",
  input:`You are a friendly greeting assistant.generate a unique,creative,warm and personalized greeting for the person named ${data.name}.keep the greeting within 2-3 sentences.use simple english and make it engaging.return only the greeting.`,
});
//data to frondend
res.send (response)

});
app.listen(3001);