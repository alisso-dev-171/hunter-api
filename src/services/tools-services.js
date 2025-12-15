const { exec } = require('child_process');

/**
 * Executa o comando Nmap em um alvo.
 */
function runNmap(target) {
    return new Promise((resolve, reject) => {
        // Sanitizar a entrada para evitar Command Injection, essencial para a segurança!
        // Aqui, fazemos uma checagem simples. Em produção, use libs como 'shell-escape'
        const safeTarget = target.replace(/[^a-zA-Z0-9.\-]/g, ''); 
        
        if (!safeTarget) {
            return reject(new Error("Alvo inválido."));
        }

        const command = `nmap ${safeTarget} -Pn`; // -Pn para ignorar o ping

        exec(command, { timeout: 60000 }, (err, stdout, stderr) => { // Timeout de 60s
            if (err) {
                // Erros do nmap que não são falhas de execução
                const nmapError = stderr.trim() || stdout.trim();
                return reject(new Error(`Falha no comando Nmap: ${nmapError}`));
            }
            resolve(stdout);
        });
    });
}

module.exports = {
    runNmap,
};
