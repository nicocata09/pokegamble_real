let sobre = document.getElementById("sobre");
let divCartas = document.getElementById("divCartas");
let guardarbutton = document.getElementById("guardar");
let GuardoCarta;
let random;
let precioSobre = 7;
let balanceuser = 0;
let i = 0;
// lista ordenada de valores guardada en una sola variable dependiendo la carta 
let cartas = [
    {
        nombre: "Bulbasur ",
        rareza: "Basic",
        precio: 1,
        img: "imagenes/bulbasaurbase.webp"
    },
    {
        nombre: "Charmander ",
        rareza: "Basic",
        precio: 1,
        img: "imagenes/charmanderbase.webp"
    },
    {
        nombre: "Eeve",
        rareza: "Basic",
        precio: 1,
        img: "imagenes/eevebase.webp"
    },
    {
        nombre: "energia",
        rareza: "Basic",
        precio: 1,
        img: "imagenes/energia.webp"
    },
    {
        nombre: "entrenador",
        rareza: "Basic",
        precio: 1,
        img: "imagenes/entrenador.webp"
    },
    {
        nombre: "froakie",
        rareza: "Basic",
        precio: 1,
        img: "imagenes/froakiebase.jpg"
    },
    {
        nombre: "objeto",
        rareza: "Basic",
        precio: 1,
        img: "imagenes/objeto.webp"
    },
    {
        nombre: "pikachu base",
        rareza: "Basic",
        precio: 1,
        img: "imagenes/pikachubase.webp"
    },
    {
        nombre: "squirtle",
        rareza: "Basic",
        precio: 1,
        img: "imagenes/squirtlebase.webp"
    },
    {
        nombre: "blastoise",
        rareza: "Epic",
        precio: 2,
        img: "imagenes/blastoiseex.webp"
    },
    {
        nombre: "lucario",
        rareza: "Epic",
        precio: 2,
        img: "imagenes/lucariov.webp"
    },
    {
        nombre: "mew",
        rareza: "Legendary",
        precio: 3,
        img: "imagenes/mewex.webp"
    },
    {
        nombre: "pikachu god",
        rareza: "Legendary",
        precio: 3,
        img: "imagenes/pikachugod.webp"
    },
    {
        nombre: "mega greninja",
        rareza: "Mythic",
        precio: 7,
        img: "imagenes/mgreninjaex.jpg"
    }, {
        nombre: "reshiram & charizard",
        rareza: "Mythic",
        precio: 7,
        img: "imagenes/reshychargx.webp"
    }
]
// la funcion sirve para cuando el usuario clickea el sobre aparezca una carta al azar 
function abrirSobre()
    {
    i = i + 1;
// hay un contador que verifica si el usuario ya abrio los 7 sobres gratuitos, despues de esto cada sobre tiene un valor de $7, si el usuario tiene un balance mayor a 7 le permite abrir otro sobre.
    if (i > 7) {
        if (balanceuser >= precioSobre) 
        {
            balanceuser = balanceuser - 7;
            document.getElementById("balance").innerHTML = "balance = $" + balanceuser;
            sobre.addEventListener("click", abrirSobre);
        }
        else 
        {
            document.getElementById("contadorSobres").innerHTML = "No tiene el dinero suficiente para otro sobre";
            return
        }

    }
// implementar que elija una carta aleatoria del array y la muestre en pantalla

        random = Math.floor(Math.random() * (cartas.length - 1));

        document.getElementById("cartarandom").innerHTML = `
         <img src="${cartas[random].img}" class="cartarand" >
         <p> $${cartas[random].precio} </p>
         <p> ${cartas[random].rareza} </p>
        `;
        console.log(cartas[random].precio)
        balanceuser = balanceuser + cartas[random].precio;
        document.getElementById("balance").innerHTML = "balance = $" + balanceuser;
    
}

            document.getElementById("balance").innerHTML = "balance = $" + balanceuser;

            sobre.addEventListener("click", abrirSobre);
 //La funcion consiste en un boton el cual el usuario puede clickear cuando alla una carta que le guste y se la pueda guardar con sus respectivos datos del array
            function guardarCarta() {
                document.getElementById("CartaGuardada").innerHTML = `
                <img src="${cartas[random].img}" class="cartaguar">
                <p> $${cartas[random].precio} </p>
                <p> ${cartas[random].rareza} </p>
                `;
            }

            guardarbutton.addEventListener("click", guardarCarta);



