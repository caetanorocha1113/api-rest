import "dotenv/config";
import express from "express";
import { prisma } from "./lib/prisma.ts";
const app = express();
const PORT = 3000;
app.use(express.json())



app.post("/POST", async (req,res) =>{
    const {id, titulo, autor, anoPublicacao, disponivel} = req.body;
    const anoAtual = new Date().getFullYear();
    if (anoPublicacao>anoAtual) 

    try{  const livro = await prisma.livros.create({
            data: {
                id,
                titulo,
                autor,
                anoPublicacao,
                disponivel
            }
        }); 
        res.status(201).json("Criado",livro);
    } catch (error) {
        console.log(error);
        res.status(400).json({ error: "Erro ao criar post."});
    }
});

app.get("/ALL", async (req,res) =>{
    try{
        const livro = await prisma.livros.findMany()

        res.json(livro);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Erro get all."})
    }
});

app.get("/UM/:id", async (req, res) =>{
    const { id } = req.params;
    try {
        const livro = await prisma.livros.findUnique({
            where: {id: Number(id)}
        });
        if (!livro) {
            return res.status(404).json({error: "Livro não encontrado. ID não existe."})
        }
        res.status(200).json(livro);
    } catch (error){
        console.log(error);
        res.status(500).json({error: "Erro get um."})
    }
});


app.delete("/DEL/:id", async (req, res) => {
    const { id } = req.params;
    try{
        const livroDel = await prisma.livros.delete({
            where: {id: Number(id)}
        });
        res.json("deletado post", id, livroDel);
    } catch (error){
        res.status(400).json({error: "Erro deletar del."})
    }
});

app.listen(3000, () => {
  console.log('Servidor rodando http://localhost:3000');
});