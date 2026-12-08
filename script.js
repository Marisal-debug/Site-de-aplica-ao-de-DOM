let idade = 0;
const tecnologias = ["Inteligência Artificial", "Robôtica", "C#", "Unity"]


//Exercicio 1

const botao1 = document.querySelector(".botao1");

botao1.addEventListener("click", (event) => {
    event.preventDefault();

    idade = Number(document.querySelector(".input1").value);

    const p = document.querySelector(".texto1");

    p.textContent = idade >= 18
        ? "Maior de idade"
        : "Menor de idade";
});

//Exercicio 2
function UmAteDez() {
    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }
}

const botao2 = document.querySelector(".botao2");

botao2.addEventListener("click", (event) => {
    event.preventDefault();
    const p = document.querySelector(".texto2");
    UmAteDez();
    p.textContent = "";
    for (let i = 1; i <= 10; i++){

        p.textContent += i + " ";

    }
});

//Exercicio 3

tecnologias.forEach((tec) => {
    console.log(tec);
});


//Exercicio 4

const botao4 = document.querySelector(".botao3");

botao4.addEventListener("click", (event) => {
    event.preventDefault();

    const p = document.querySelector("h3");

    p.textContent = "Texto Mudou";
});

//Exercicio 5

const botao5 = document.querySelector(".botao4");

botao5.addEventListener("click", (event) => {
    event.preventDefault();
    const p = document.querySelector(".caixa");
    p.classList.toggle("ativa");
});

//Exercicio 6


const botao6 = document.querySelector(".botao5");

botao6.addEventListener("click", (event) => {
    event.preventDefault();

    const p = document.querySelector(".texto3");
    const input = document.querySelector(".input2");

    p.textContent = input.value;
});

//Exercicio 7

const botao7 = document.querySelector(".botao7");

botao7.addEventListener("click", (event) => {
    event.preventDefault();

    idade = Number(document.querySelector(".input7").value);
    const p = document.querySelector(".texto7");
    p.textContent = idade >= 18 ? "Acesso liberado" : "Acesso negado";
});

//exercicio 8

const botao8 = document.querySelector(".botao8");

botao8.addEventListener("click", (event) => {
    event.preventDefault();

    const li = document.createElement("li");
    const input = document.querySelector(".input8");
    const lu = document.querySelector(".ul1");

    li.textContent = input.value;
    lu.appendChild(li);
});

//Exercicio 9
const botao9 = document.querySelector(".botao9");

botao9.addEventListener("click", (event) => {
    event.preventDefault();

    const li = document.createElement("li");
    const input = document.querySelector(".input9");
    const lu = document.querySelector(".ul2");

    li.textContent = input.value;
    input.value = "";

    li.addEventListener("click", () => {
        li.remove();
    });

    lu.appendChild(li);
});

//Exercicio 10
const form10 = document.querySelector(".form10");

form10.addEventListener("submit", (event) => {
    event.preventDefault();

    const input = document.querySelector(".input10");
    const p = document.querySelector(".texto10");
    p.textContent = input.value;

});