import express from 'express';
const router = express.Router();
//Busca o EmprestimoController
import EmprestimoController from '../controllers/EmprestimoController.js'
const controle = new EmprestimoController();

const caminhobase = 'emprestimo/'

router.get('/' + caminhobase + 'add', controle.openAdd)
router.post('/' + caminhobase + 'add', controle.add)
router.get('/' + caminhobase + 'lst', controle.list)
export default router