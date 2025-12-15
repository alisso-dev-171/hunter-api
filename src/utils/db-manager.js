const fs = require('fs').promises;
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'database/db.json');

// Função utilitária para ler o DB
async function readDB() {
    try {
        const data = await fs.readFile(DB_PATH, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Erro ao ler db.json:", error);
        // Retorna uma estrutura padrão em caso de erro de leitura
        return { users: [] }; 
    }
}

// Função utilitária para escrever no DB
async function writeDB(data) {
    try {
        await fs.writeFile(DB_PATH, JSON.stringify(data, null, 4), 'utf8');
    } catch (error) {
        console.error("Erro ao escrever em db.json:", error);
        throw new Error("Falha ao salvar dados.");
    }
}

/**
 * Encontra um usuário pelo username.
 */
async function findUserByUsername(username) {
    const db = await readDB();
    return db.users.find(u => u.username === username);
}

/**
 * Adiciona um novo usuário ao DB.
 */
async function addUser(newUser) {
    const db = await readDB();
    const isTaken = db.users.some(u => u.username === newUser.username);
    if (isTaken) {
        throw new Error("Nome de usuário já existe.");
    }
    // Adiciona ID simples (em um DB real, ele seria gerado)
    newUser.id = (db.users.length + 1).toString(); 
    newUser.role = 'user'; // Garante o cargo padrão
    newUser.createdAt = new Date().toISOString();
    
    db.users.push(newUser);
    await writeDB(db);
    return newUser;
}

module.exports = {
    readDB,
    writeDB,
    findUserByUsername,
    addUser,
};
