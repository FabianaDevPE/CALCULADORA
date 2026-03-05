function agregar(valor)
{
    document.getElementById("pantalla").value += valor;
}

function limpiar()
{
    document.getElementById("pantalla").value = "";
}

function borrar()
{
    let pantalla = document.getElementById("pantalla");
    pantalla.value = pantalla.value.slice(0,-1);
}

function calcular()
{
    let pantalla = document.getElementById("pantalla");

    try
    {
        pantalla.value = eval(pantalla.value);
    }
    catch
    {
        pantalla.value = "Error";
    }
}

function raiz()
{
    let pantalla = document.getElementById("pantalla");
    pantalla.value = Math.sqrt(pantalla.value);
}

function cuadrado()
{
    let pantalla = document.getElementById("pantalla");
    pantalla.value = Math.pow(pantalla.value,2);
}

function cubo()
{
    let pantalla = document.getElementById("pantalla");
    pantalla.value = Math.pow(pantalla.value,3);
}

function porcentaje()
{
    let pantalla = document.getElementById("pantalla");
    pantalla.value = pantalla.value / 100;
}

function modulo()
{
    let pantalla = document.getElementById("pantalla");
    pantalla.value = Math.abs(pantalla.value);
}