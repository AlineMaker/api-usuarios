// //1°passo - importar o express
// const express = require('express')

// // //2°passo - criar um router
// // const rounter = express.Router();
// // const userController = require('../controller/userController');

// //3° 

// //criar uam aplicacao express
// const app = express();

// const userRoutes = require('./src/routes/userRoutes');

// const porta = 8000;

// app.get('/api',(req,res)=>{
//     res.send("API de usuarios esta funcionando")
// });



// app.use('/api/users', userRoutes);

// app.listen(porta, ()=> {
//     console.log(`servidor rodando em http://localhost:${porta}`);
// })

const express = require('express');

const router = express.Router();
const userController = require('../controller/userController');


router.get('/list', userController.getAllUsers);


module.exports =router;