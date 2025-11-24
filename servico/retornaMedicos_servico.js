import pool from './conexao.js';

export async function retornaMedicos() {
    const conexao = await pool.getConnection();
    try {
        const query = `
            SELECT m.id, m.nome, m.telefone, m.email, e.especialidade 
            FROM medicos m
            INNER JOIN especialidades e ON m.especialidade = e.id
            ORDER BY m.nome
        `;
        const [medicos] = await conexao.execute(query); 
        return medicos;   
    } finally {
        conexao.release();
    }
}

export async function retornaNome(nome) {
    const conexao = await pool.getConnection();
    try {
        const query = `
            SELECT m.id, m.nome, m.telefone, m.email, e.especialidade 
            FROM medicos m
            INNER JOIN especialidades e ON m.especialidade = e.id
            WHERE m.nome LIKE ? 
            ORDER BY m.nome
        `;
        const [medicos] = await conexao.execute(query, [`%${nome}%`]); 
        return medicos;
    } finally {
        conexao.release();
    }
}
export async function retornaEspecialidade(especialidadeNome) {
    const conexao = await pool.getConnection();
    try {
        const query = `
            SELECT m.nome, m.telefone, m.email, e.especialidade 
            FROM medicos m
            INNER JOIN especialidades e ON m.especialidade = e.id
            WHERE e.especialidade LIKE ? 
            ORDER BY m.nome
        `;
        const [medicos] = await conexao.execute(query, [`%${especialidadeNome}%`]); 
        return medicos;
    } finally {
        conexao.release();
    }
}