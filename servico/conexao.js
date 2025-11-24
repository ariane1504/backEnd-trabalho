import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    host: 'localhost',
    user: 'app_clinica',
    password: '',  
    database: 'clinicas'
});

export default pool;