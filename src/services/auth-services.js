const dbManager = require('../utils/db-manager');
const { hashPassword, comparePassword } = require('../utils/security-utils');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config');

/**
 * Processa o registro de um novo usuário.
 */
async function registerUser(username, password) {
    if (!username || password.length < 8) {
        throw new Error("Username e senha (min 8 caracteres) são obrigatórios.");
    }
    
    const hashedPassword = await hashPassword(password);
    
    // Adiciona o usuário, o dbManager gerencia a checagem de unicidade
    const newUser = await dbManager.addUser({ 
        username, 
        password: hashedPassword,
        name: username, // Nome padrão igual ao username
        // Outros campos do schema não preenchidos (opcionais)
    });

    // Retorna um objeto limpo para o controller
    const { password: _, ...userWithoutPass } = newUser;
    return userWithoutPass;
}

/**
 * Processa o login e gera um token JWT.
 */
async function loginUser(username, password) {
    const user = await dbManager.findUserByUsername(username);

    if (!user) {
        throw new Error("Credenciais inválidas."); // Não especificar se é usuário ou senha
    }

    const match = await comparePassword(password, user.password);
    
    if (!match) {
        throw new Error("Credenciais inválidas.");
    }

    // Payload JWT deve ser mínimo, mas incluir role para autorização
    const tokenPayload = { 
        id: user.id, 
        username: user.username, 
        role: user.role 
    };

    const token = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: '1h' });
    
    // Retorna token e informações limpas do usuário
    return { token, username: user.username, role: user.role };
}

module.exports = {
    registerUser,
    loginUser,
};
