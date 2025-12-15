const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config');

/**
 * Middleware para autenticação JWT.
 * Adiciona o payload do usuário a req.user se o token for válido.
 */
function auth(req, res, next) {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.status(401).json({ error: "Acesso negado. Token não fornecido." });
    }
    
    // Espera-se o formato "Bearer TOKEN"
    const [scheme, token] = authHeader.split(' ');
    
    if (scheme !== 'Bearer' || !token) {
        return res.status(401).json({ error: "Formato de token inválido. Use 'Bearer [token]'" });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            // 403 Forbidden para tokens expirados/inválidos
            return res.status(403).json({ error: "Token inválido ou expirado." }); 
        }
        req.user = user; // { username, role, id }
        next();
    });
}

/**
 * Middleware para checar se o usuário tem um cargo específico.
 */
function checkRole(requiredRole) {
    return (req, res, next) => {
        if (!req.user || req.user.role !== requiredRole) {
            return res.status(403).json({ error: `Acesso negado. Requer cargo: ${requiredRole}` });
        }
        next();
    };
}

module.exports = {
    auth,
    checkRole
};
