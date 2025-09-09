//1° passo - importar o userModel 
const userModel = require ('../model/userModel');

//funcao do controller que lista os usuarios

const getAllUsers = (req, res) => {
    //chamando a funcao findall do model
    const users = userModel.findAll();

    //devolver uma resposta para cliente
    res.status(200).json(users); 
}

//dia08/09 criarafuncao do controller que obtem um usuario por id
const getUserById = (req, res) =>{
    //criar varial para pegar id insviado na requisicao
    const id = parseInt(req.params.id);


    //chamar o metodo findbyid do usermodel

    const user= userModel.findById(id);


    if(user){
        //responder com status code 200(sucesso)
        //e devolver os dados do usuario em formato json
        res.status(200).json(user);
    }else{
        res.status(404).json({mensagem: 'Usuario nao encontrado'})
    }
}
//funcao do controlador que cria um novo usuario
const createUser = (req, res) =>{
    //pegando os dados que foram enviados pelo Body da requisição
    const{name, email} = req.body;


// validar se os valores foram enviados
    if(!name || !email){
    return res.status(400).json({mensagem: 'Nome e email sao obrigatorios'})
    }else{
    const newUser = userModel.create({name, email})
    res.status(201).json(newUser);
    }
}

///funcao do controlador que delete um usuario
const deleteUser = (req,res) => {
    const id= parseInt(req.params.id);

    const deletedUser = userModel.deleteUser(id);

    if(deleteUser){
        res.status(200).json(deletedUser);
    }else{
        res.status(400).json({mensagem: 'Informe o id do Usuario corretamente'});
    }
}
module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    deleteUser
}
