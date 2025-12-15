const authService = require('../services/auth-services');

/**
 * Controlador para /register
 */
async function register(req, res) {
    const { username, password } = req.body;
    try {
        const newUser = await authService.registerUser(username, password);
        res.status(201).json({ 
            message: "Usuário registrado com sucesso!",
            user: { username: newUser.username, id: newUser.id }
        });
    } catch (error) {
        // 400 Bad Request para erros de validação ou usuário já existente
        res.status(400).json({ error: error.message });
    }
}

/**
 * Controlador para /login
 */
async function login(req, res) {
    const { username, password } = req.body;
    try {
        const result = await authService.loginUser(username, password);
        res.json({ 
            token: result.token, 
            username: result.username,
            role: result.role,
            message: "Login bem-sucedido"
        });
    } catch (error) {
        // 401 Unauthorized para falha de credenciais
        res.status(401).json({ error: error.message });
    }
}

module.exports = {
    register,
    login,
};
