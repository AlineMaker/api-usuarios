// // importar modulo do Express
// const express = require('express');
// // criar uma aplicacao express
// const app = express();


// //definir a porta em qie o servidor ira funcionar(escutar)
// const porta = 8000;

// //rota de teste da api rota de teste http
// app.get('/api', (req, res)=> {
//     res.send("Api de USUARIOS ESTA FUNCIONANDO");
// });

// //rota para listar ususarios
// app.get('/api/listar', (req,res) =>{
//     //aqui irei devolver a logica para listar os usuarios
// })

// //rota para cadastrar um usuario
// app.post('/api/cadastrar',(req,res) =>{
//     //cadastro um usuario
// })
// //iniciar o servidor precisa passar dois parametros a porta e funcao 
// app.listen(porta, ()=> {
//     console.log(`Servidor rodando em http:localhost:${porta}`);
// })

//1°passo - importar o express
const express = require('express')

// //2°passo - criar um router
// const rounter = express.Router();
// const userController = require('../controller/userController');

//3° 

//criar uam aplicacao express
const app = express();
//definir para que o express analise json no corpo das requisiçoes
app.use(express.json());
W

const userRoutes = require('./src/routes/userRoutes');

const porta = 8000;

app.get('/api',(req,res)=>{
    res.send("API de usuarios esta funcionando")
});



app.use('/api/users', userRoutes);

app.listen(porta, ()=> {
    console.log(`servidor rodando em http://localhost:${porta}`);
})