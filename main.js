let persona = {
    'nome':'Emanuele',
    'cognome':'Amoruso',
     'età':25,
     presentazione: function(){
        console.log(`Ciao, sono ${this.nome} ${this.cognome} ed ho ${this.età} anni`)
     }
}


//Output: "Ciao, sono nome cognome ed ho età anni"

persona.presentazione();