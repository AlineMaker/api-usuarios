//1° passo - importar o userModel 
const userModel = require ('../model/userModel');

//funcao do controller que lista os usuarios

const getAllUsers = (req, res) => {
    //chamando a funcao findall do model
    const users = userModel.findAll();

    //devolver uma resposta para cliente
    res.status(200).json(users); 
}

module.exports = {
    getAllUsers
}
