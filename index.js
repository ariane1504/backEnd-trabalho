import express from 'express';
import pool from './servico/conexao.js'; 
import { retornaMedicos, retornaEspecialidade, retornaNome } from './servico/retornaMedicos_servico.js';  
const app = express();

app.get('/medicos', async (req, res) => {
    try {
        let medicos;
        const { nome, especialidade } = req.query;

        if (!nome && !especialidade) {
            medicos = await retornaMedicos();
        } else if (nome) {
            medicos = await retornaNome(nome);
        } else if (especialidade) {
            medicos = await retornaEspecialidade(especialidade);
        }

        if (medicos && medicos.length > 0) {
            res.json(medicos);
        } else {
            res.status(404).json({ mensagem: 'Nenhum médico encontrado' });
        }
    } catch (error) {
        res.status(500).json({ mensagem: 'Erro interno do servidor', error: error.message });
    }
});



app.listen(3000, async () => {
    const data = new Date();
    console.log("Servidor iniciado em: " + data);
    
    try {
        const conexao = await pool.getConnection();
        console.log(' Conectado ao MySQl  ID:', conexao.threadId);
        conexao.release();
    } catch (error) {
        console.log(' Erro ao conectar no MySQL:', error.message);
    }
});