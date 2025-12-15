const express = require('express');
const toolsController = require('../controllers/tools-controller');
const { auth } = require('../middlewares/auth-middleware');

const router = express.Router();

// A rota exige autenticação antes de chamar o controller
router.get('/nmap', auth, toolsController.executeNmap);

// Exemplo de rota que requer um cargo específico (apenas admins)
// router.get('/admin-tool', auth, checkRole('admin'), toolsController.executeAdminTool);

module.exports = router;
