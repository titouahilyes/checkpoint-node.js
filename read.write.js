const fs = require('fs')

fs.writeFile("welcome.txt", "Hello Node",(err) => {err ? 
    console.error("erreur d'ecriture", err): console.log('Fichier welcome bien creer')
} )
fs.readFile("welcome.txt", "utf-8",(err, data)=>{err? console.log("Erreur de lecture", err): console.log(data)}) 