let preguntas=[
{p:"¿Cuánto es 25% de 200?",r:["25","50","75","100"],c:1},
{p:"Si 3x=18 ¿x?",r:["3","6","9","12"],c:1},
{p:"Raíz de 81",r:["7","8","9","10"],c:2},
{p:"500 con 10% desc",r:["450","400","490","350"],c:0},
{p:"Área cuadrado lado 4",r:["8","12","16","20"],c:2},
{p:"Sinónimo rápido",r:["Lento","Veloz","Tarde","Pasivo"],c:1},
{p:"Antónimo abundante",r:["Escaso","Mucho","Grande","Amplio"],c:0},
{p:"Texto noticia",r:["Narrativo","Informativo","Lírico","Dramático"],c:1},
{p:"Metáfora",r:["Comparación directa","Comparación sin como","Exageración","Pregunta"],c:1},
{p:"Verbo correcto",r:["Haber","Aver","Haver","A ver"],c:0},
{p:"Órgano sangre",r:["Pulmón","Hígado","Corazón","Riñón"],c:2},
{p:"Plantas alimento",r:["Respiración","Fotosíntesis","Digestión","Reproducción"],c:1},
{p:"Planeta cercano sol",r:["Venus","Marte","Mercurio","Tierra"],c:2},
{p:"Agua hierve",r:["50","90","100","120"],c:2},
{p:"Unidad vida",r:["Tejido","Órgano","Sistema","Célula"],c:3},
{p:"Gatos mamíferos",r:["Todos negros","Algunos negros","Ninguno negro","Todos negros gatos"],c:1},
{p:"2,4,6,8",r:["9","10","12","14"],c:1},
{p:"Lunes +3 días",r:["Martes","Miércoles","Jueves","Viernes"],c:2},
{p:"Triángulo",r:["2","3","4","5"],c:1},
{p:"15/20",r:["60%","70%","75%","80%"],c:2}
];

let actual=0;
let puntos=0;
let monedas=0;
let jugador="";
let seleccion=null;
let tiempo=1200;

function iniciar(){

jugador=document.getElementById("nombre").value;

if(jugador==""){
alert("Escribe tu nombre");
return;
}

document.getElementById("menu").style.display="none";
document.getElementById("juego").style.display="block";

cargar();
temporizador();

}

function cargar(){

let q=preguntas[actual];

document.getElementById("pregunta").innerText=q.p;

let html="";

q.r.forEach((op,i)=>{
html+=`<div class="opcion" onclick="elegir(${i})">${op}</div>`;
});

document.getElementById("opciones").innerHTML=html;

let progreso=(actual/preguntas.length)*100;

document.getElementById("barra").style.width=progreso+"%";

}

function elegir(i){
seleccion=i;
}

function siguiente(){

if(seleccion==null){
alert("Selecciona respuesta");
return;
}

if(seleccion==preguntas[actual].c){

puntos++;
monedas+=5;

document.getElementById("correcto").play();

}else{

document.getElementById("error").play();

}

document.getElementById("coins").innerText=monedas;

seleccion=null;
actual++;

if(actual<preguntas.length){

cargar();

}else{

final();

}

}

function temporizador(){

let intervalo=setInterval(()=>{

let m=Math.floor(tiempo/60);
let s=tiempo%60;

document.getElementById("timer").innerText=
m+":"+(s<10?"0"+s:s);

tiempo--;

if(tiempo<0){

clearInterval(intervalo);
final();

}

},1000);

}

function final(){

document.getElementById("juego").style.display="none";
document.getElementById("final").style.display="block";

document.getElementById("resultado").innerText=
jugador+" obtuvo "+puntos+" de 20 preguntas";

document.getElementById("monedasFinal").innerText=monedas+" 🪙";

}
