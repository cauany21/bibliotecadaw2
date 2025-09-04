//importar o Model
import Emprestimo from '../models/emprestimo.js'

export default class EmprestimoController{

    constructor(caminhoBase='emprestimo/'){
        this.caminhoBase = caminhoBase
    
        this.openAdd = async(req, res)=>{
            res.render(caminhoBase + "add")
        }
        this.add = async(req, res)=>{
            //cria a emprestimo
           
            await Emprestimo.create({
                nome: req.body.nome,
            });
            res.redirect('/'+caminhoBase + 'add');
        }
        this.list = async(req, res)=>{
            const resultado = await Emprestimo.find({})
            res.render(caminhoBase + 'lst', {Emprestimo:resultado})
        }
        this.find = async(req, res)=>{
            const filtro = req.body.filtro;
            const resultado = await 
            Emprestimo.find({ nome: { $regex: filtro,
                $options: "i" }})
            res.render(caminhoBase + 'lst', {Emprestimo:resultado})
        }

     

         this.openEdt = async(req, res)=>{
            //passar quem eu quero editar
            const id = req.params.id
            console.log(id)
            const emprestimo = await Emprestimo.findById(id) 
            console.log(emprestimo)
            res.render(caminhoBase + "edt", 
                {Emprestimo:emprestimo})
        }


        this.edt = async(req, res)=>{
        await Emprestimo.findByIdAndUpdate(req.params.id, req.body)
        res.redirect('/'+caminhoBase + 'lst');
        
        }

         this.del = async(req, res)=>{
        await Emprestimo.findByIdAndDelete(req.params.id)
        res.redirect('/'+caminhoBase + 'lst');
        
        }

    } 
}