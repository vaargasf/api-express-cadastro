import express from 'express'
import publicRoutes from './routes/public.js'
import privateRoutes from './routes/private.js'

import auth from './middlewares/auth.js'

const  app = express()
app.use(express.json())

app.use('/', publicRoutes)
app.use('/', auth, privateRoutes)

app.listen(3000, () => {
  console.log(`Servidor rodando`)
})

/*
const mysql = require('mysql2');

const connection = mysql.createConnection('mysql://root:teste123@localhost:3006/users');

connection.connect(err => {
  if (err) throw err;
  console.log('Conectado ao MySQL!');
});


*/