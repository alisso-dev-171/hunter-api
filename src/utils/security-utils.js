const bcrypt = require('bcryptjs');

const SALT_ROUNDS = 10;

/**
 * Gera o hash de uma senha.
 */
async function hashPassword(password) {
    return bcrypt.hash(password, SALT_ROUNDS);
}

/**
 * Compara uma senha com seu hash.
 */
async function comparePassword(password, hash) {
    return bcrypt.compare(password, hash);
}

module.exports = {
    hashPassword,
    comparePassword,
};
