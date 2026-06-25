// load the things we need
var express = require('express');
var app = express();

// set the view engine to ejs
app.set('view engine', 'ejs');

// use res.render to load up an ejs view file

// index page 
    app.get('/', function(req, res) {
        var mascotas = [
            { name: 'Sammy', organization: "DigitalOcean", birth_year: 2012},
            { name: 'Tux', organization: "Linux", birth_year: 1996},
            { name: 'Moby Dock', organization: "Docker", birth_year: 2013}
        ];
        var tagline = "No programming concept is complete without a cute animal mascot.";

        res.render('pages/index', {
            mascotas: mascotas,
            palabra: tagline
        });
    });

// saludar page
app.get('/saludar', function(req,res){
  
   fetch('https://fakestoreapi.com/products')
   .then(response => response.json())
   .then(data => {
	//usaremos el json con los productos que traemos de la API
	//para renderizarlos en una plantilla llamada index2
       res.render('pages/index2',
           {productos:data}
       )
   });
});

app.listen(9090);
console.log('9090 is the magic port');
