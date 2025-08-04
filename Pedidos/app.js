const express = require('express');

const app = express();
const PORT = 8081

app.listen (PORT, ()=>{
    console.log(`Esse aqui é o servidor dos pedidos, que roda na porta ${PORT}`)
    })