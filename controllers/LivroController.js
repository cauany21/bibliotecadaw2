//importar o Model
import Livro from '../models/livro.js'

export default class LivroController{

    constructor(caminhoBase='livro/'){
        this.caminhoBase = caminhoBase
    
        this.openAdd = async(req, res)=>{
            res.render(caminhoBase + "add")
        }
        this.add = async(req, res)=>{
            //cria o Livro
           
            await Livro.create({
                nome: req.body.nome,
                nivel:req.body.nivel,
                area:req.body.area,
                anofundacao:req.body.ano
            });
            res.redirect('/'+caminhoBase + 'add');
        }
        this.list = async(req, res)=>{
            const resultado = await Livro.find({})
            res.render(caminhoBase + 'lst', {Livro:resultado})
        }

         this.openEdt = async(req, res)=>{
            //passar quem eu quero editar
            const id = req.params.id
            const categoria = 
            res.render(caminhoBase + "edt")
        }

        

    }
}