import conexao from '../config/conexao.js'

const Emprestimo = conexao.Schema({
    nome: {type:String, required:true},
    area:{type:String, required:true},
    datadeemprestimo:{type:Number, required:true},
    categoria:{type:String, required:true}
})

export default conexao.model('Emprestimo',Emprestimo)