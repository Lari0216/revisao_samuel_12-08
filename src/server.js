import express from "express";

const app = express();

app.use(express.json());

let livros = [                      //array
    {id: 1 , 
        nome: "Razão e Sensibilidade" , 
        autor: "Jane Austen"
    },
    {id: 2 ,
        nome: "Pai Contra Mãe" , 
        autor: "Machado de Assis"
    }, 
]; 
console.log(livros)

app.get("/livro", (req, res) =>{    //GET = Mostra p/ alguém\ Busca a informação 
    res.json(livros);
});

app.listen(3000, () => {
    console.log("TA FUNCIONANDO")
});

app.post("livro", (req, res) =>{
    const livro = {
        id: livros.length +1, //lenght =  Quantidade de itens
        nome: req.body.nome,
        autor: req.body.autor,
    };
    livros.push(livro);
    res.status(201)("Criando co m sucesso")
});

app.get("/livro/:id", (req, res) => {
    const iDdaURL = Number(req.params.id);
    const id = Number (iDdaURL);
    const livro = livros.find((livro) =>{
        return livro.id === id;  //
     });
     res.json(livro)
});