const express = require('express');
const sqlite3 = require('sqlite3');
const app = express();
app.listen(3000, ()=>{
    console.log('Servidor no ar');
});

const connection = new sqlite3.Database('./database.db', (error)=>{
    if(error){
        console.log('Erro na conexão ao SQLite: '+ error.message);
        return;
    }
    console.log('Conexão com SQLite (arquivo local) com sucesso!');
})

connection.serialize(()=>{
    connection.run('CREATE TABLE IF NOT EXISTS produtos (id INTEGER PRIMARY KEY AUTOINCREMENT, lot INTEGRE, preco INTEGRE)');
})

app.get('/', (req,res)=>{
    connection.all('SELECT * FROM produtos', (err,rows)=>{
        if(err){
            console.log(err.message);
            res.send('Erro ao obter a lista de produtos')
        } else{
            let html = `
            <!DOCTYPE html>
                <html lang="pt-br">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <style>
                    *{
                        margin: 0;
                        padding: 0;
                    }

                    body{
                        background-color: rgb(209, 198, 183);
                        font-family: Verdana, Geneva, Tahoma, sans-serif;
                        color: black;
                    }

                    h1{
                        font-size: 50px;
                        text-align: center;
                        margin-top: 10px;
                        margin: 30px;
                        paddin: 20px;
                    }
                    
                    div{
                        text-align: center;
                        text-decoration: none;
                        color: black;
                        border: black;
                        padding: 10px;
                        border-style: solid;
                        border: 10px;   
                    }
                    
                    a{
                        font-size: 25px;
                        text-decoration: none;
                        color: black;
                        padding: 10px;
                        margin: 10px;
                        border:2px solid black;
                        border-radius: 10px;
                    }
                    
                    .botaoM{
                        background-color: rgb(255, 12, 12);
                    }

                    .botãoP{
                        background-color: rgb(0, 128, 0);
                    }

                    p{
                        display: flexbox;
                        margin: 3px;
                        padding: 2px;
                        text-align: center;
                        margin-top: 10px;
                    }
                    .barra{
                        margin-top: 1px;
                        margin-bottom: 5px;
                        margin: 2px;
                        paddin: 1px;
                        font-size: 20px;
                    }
                    </style>
                    <title>Atividade rafael</title>
                </head>
                <body>
                    <h1>Pagina de visualização dos produtos</h1>
                    <div>
                        <a href="/setup-muitos" class="botaoM" >Inserir muitos itens</a>
                        <a href="/setup-poucos" class="botãoP">Inserir poucos itens</a>
                    </div>
                    </body>
                </html>
                `
                rows.forEach((produto)=>{
                    html +=`
                    <h1 class= "barra">_____________</h1>
                    <p>ID: ${produto.id}</p>
                    <p> Lot: ${produto.lot}</p>
                    <p>Preço: R$ ${produto.preco.toFixed(2)}</p>
                        `
            });
            html +=`
            <h1 class= "barra">_____________</h1>
            </body>
            </html>
            ` 
            res.send(html)
        }
    })
    // res.sendFile('./VIEWS/home.html', {root:__dirname});
});

app.get('/setup-poucos', (req, res)=>{
    // res.sendFile('./VIEWS/inserirP.html');

    const query = 'INSERT INTO produtos (lot, preco) VALUES (?,?)';
    
    connection.run(query, [Math.floor(Math.random() * 1000) + 1, Math.random().toFixed(2) * 100]);
    connection.run (query, [Math.floor(Math.random() * 1000) + 1,Math.random().toFixed(2) * 100]);
    connection.run (query, [Math.floor(Math.random() * 1000) + 1,Math.random().toFixed(2) * 100]);
    connection.run (query, [Math.floor(Math.random() * 1000) + 1, Math.random().toFixed(2) * 100]);
    connection.run(query, [Math.floor(Math.random() * 1000) + 1, Math.random().toFixed(2) * 100], (err)=>{
        if (err) {
            res.send(' Erro ao popular dados')
        }else{
                let html = `
                <!DOCTYPE html>
                    <html lang="pt-br">
                    <head>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1.0">
                        <style>
                        *{
                            margin: 0;
                            padding: 0;
                        }

                        body{
                            background-color: rgb(209, 198, 183);
                            font-family: Verdana, Geneva, Tahoma, sans-serif;
                            color: black;
                        }

                        h1{
                            font-size: 50px;
                            text-align: center;
                            margin-top: 10px;
                            margin: 30px;
                            paddin: 20px;
                        }
                        
                        div{
                            text-align: center;
                            text-decoration: none;
                            color: black;
                            border: black;
                            padding: 10px;
                            border-style: solid;
                            border: 10px;   
                        }
                        
                        a{
                            font-size: 25px;
                            text-decoration: none;
                            color: black;
                            padding: 10px;
                            margin: 10px;
                            border:2px solid black;
                            border-radius: 10px;
                        }
                        
                        .botaoV{
                            background-color: rgb(255, 0, 0);
                        }

                        p{
                            font-size: 24px;
                            margin: 10px;
                            padding: 10px;
                            text-align: center;
                            margin-bottom: 60px;
                        }
                        </style>
                        <title>Atividade rafael</title>
                    </head>
                    <body>
                        <h1>Inserindo poucos produtos</h1>
                        <div>
                            <p>Volte para a pagina de visualização para ver os produtos</p>
                            <a href="/" class="botaoV" >Voltar a pagina de visualização</a>
                        </div>
                        </body>
                    </html>
                    ` 
                res.send(html)
        }
    })

});

app.get('/setup-muitos', (req, res) => {
    // res.sendFile('./VIEWS/inserirM.html');

    const query = 'INSERT INTO produtos (lot, preco) VALUES (?,?)';

    let erro = false;
    
    for (let i = 0; i < 200; i++) {
        connection.run(query, [Math.floor(Math.random() * 1000) + 1, Math.random().toFixed(2) * 100], (err) => {
            if (err) {
                console.log(err.message);
                erro = true;
            }
        });
    }
    if (erro) {
        res.send(' Erro ao popular dados')
    } else {
            let html = `
                <!DOCTYPE html>
                    <html lang="pt-br">
                    <head>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1.0">
                        <style>
                        *{
                            margin: 0;
                            padding: 0;
                        }

                        body{
                            background-color: rgb(209, 198, 183);
                            font-family: Verdana, Geneva, Tahoma, sans-serif;
                            color: black;
                        }

                        h1{
                            font-size: 50px;
                            text-align: center;
                            margin-top: 10px;
                            margin: 30px;
                            paddin: 20px;
                        }
                        
                        div{
                            text-align: center;
                            text-decoration: none;
                            color: black;
                            border: black;
                            padding: 10px;
                            border-style: solid;
                            border: 10px;   
                        }
                        
                        a{
                            font-size: 25px;
                            text-decoration: none;
                            color: black;
                            padding: 10px;
                            margin: 10px;
                            border:2px solid black;
                            border-radius: 10px;
                        }
                        
                        .botaoV{
                            background-color: rgb(255, 0, 0);
                        }

                        p{
                            font-size: 24px;
                            margin: 10px;
                            padding: 10px;
                            text-align: center;
                            margin-bottom: 60px;
                        }
                        </style>
                        <title>Atividade rafael</title>
                    </head>
                    <body>
                        <h1>Inserindo muitos dados</h1>
                        <div>
                            <p>Volte para a pagina de visualização para ver os produtos</p>
                            <a href="/" class="botaoV" >Voltar a pagina de visualização</a>
                        </div>
                        </body>
                    </html>
                    ` 
                res.send(html)
        }
    });