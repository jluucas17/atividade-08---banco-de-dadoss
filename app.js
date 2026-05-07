import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

async function configurarBanco() {
    const db = await open({
        filename: './database.db',
        driver: sqlite3.Database
    });

    await db.run(`
           CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT,
        idade INTEGER
        )
    `);

    await db.run(
         "INSERT INTO usuarios (nome, idade) VALUES (?, ?)",
         ["Maria", 25]
     ); 
    await db.run("INSERT INTO usuarios (nome, idade) VALUES (?, ?)", ["João", 18]);
    await db.run("INSERT INTO usuarios (nome, idade) VALUES (?, ?)", ["Carlos", 30]);

    const adultos = await db.all("SELECT * FROM usuarios WHERE idade > 20");
    console.log(" Usuários com mais de 20 anos:");
    console.log(adultos);
 }
configurarBanco();
