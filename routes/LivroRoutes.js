import express from 'express';
const router = express.Router();
//Busca o LivroController
import LivroController from '../controllers/LivroController.js'
const controle = new LivroController();

const caminhobase = 'livro/'

router.get('/' + caminhobase + 'add', controle.openAdd)
router.post('/' + caminhobase + 'add', controle.add)
router.get('/' + caminhobase + 'lst', controle.list)
export default router