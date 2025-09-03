

//simulação de um banco de dados e memoria

let users = [
    {id: 1,name: 'Aline', email: 'alince@gmail.com'},
    {id:2, name: 'Roberto', email: 'roberto@gmail.com'},
    {id:3, name: 'Josué', email: 'josue@gmail.com'}
];

//funcoes que irao simular integracao com o banco de dados

//funcao que lista todos os usuario(comando Select)

const findAll = () => {
    return users;
}

//funcao que busca um usuario por id(comando select * from usuarios where id =1)


const findById= (id) => {
    return users.find(user => user.id === id);

}
//funca para adicionar um novo usuario(comando Insert)
const create = (newUser) =>{
    //gerando o id do proximo item(usuario)
    // const newId = users.length> 0 ? 'sim' : '1';
    const newId = user.length > 0 ? users[users.length -1].id + 1 : 1;

    //criando um novo usuario com id novo 
    const userWithId = {id: newId, ...newUser};
    //adicionar o userwhithId no array users

    users.push(userWithId);
    //retornar o usuario cadastrado
    return userWithId;
}

module.exports = {
    findAll,
    findById,
    create
}