const toolService = require('../services/tools-services');

/**
 * Controlador para /nmap
 */
async function executeNmap(req, res) {
    const target = req.query.target || 'scanme.nmap.org';
    
    // Você pode usar o req.user aqui para logar quem executou o comando
    console.log(`Usuário ${req.user.username} executando Nmap em ${target}`);

    try {
        const result = await toolService.runNmap(target);
        res.json({ 
            target, 
            status: 'success',
            result: result 
        });
    } catch (error) {
        // 500 Internal Server Error para falhas de execução da ferramenta
        res.status(500).json({ 
            target, 
            status: 'error',
            error: error.message 
        });
    }
}

module.exports = {
    executeNmap,
};
