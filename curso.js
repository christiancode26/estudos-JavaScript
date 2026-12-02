//INTRODUÇÃO A PROGRAMAÇÃO ORIENTADA A OBJETOS
var purchase1 = {
    shoe: 100,
    stateTax: 1.2,
    totalPrice: function() {
        var calculation = this.shoe * this.stateTax;
        console.log("Total Price: ", calculation);
    }
}
purchase1.totalPrice();

var purchase2 = {
    shoe: 50,
    stateTax: 1.2,
    totalPrice: function() {
        var calculation = this.shoe * this.stateTax;
        console.log('Total price: ', calculation);
    }
}
purchase2.totalPrice();

//Classes servem para previnir a criação de código desnecessário, deixando o código mais eficiênte
class Car {
    constructor(color, speed) {
        this.speed = speed;
        this.color = color;
    }
    turbOn() {//Métodos são adicionados a classe sem a palavra function
        console.log('The turbo is on! ');
    }   
}

//HERANÇA EM JS
var bird = {
    CanFly: true,
    HasWings: true,
    Hasfeathers: true
}

var eagle1 = Object.create(bird);
console.log('Eagle 1: ', eagle1);

console.log('Eagle has wings: ', eagle1.HasWings);
console.log('Eagle can fly: ', eagle1.CanFly);
console.log('Eagle has feathers: ', eagle1.Hasfeathers);

var eagle2 = Object.create(bird);
console.log('Eagle 2 can fly: ', eagle2.CanFly);

var pinguin1 = Object.create(bird);
pinguin1.CanFly = false;
console.log('Penguin: ', pinguin1);
console.log('Penguin has feathers: ', pinguin1.Hasfeathers);
console.log('Penguin can fly: ', pinguin1.CanFly);

//CRIAÇÃO DE CLASSES
class Train {
    constructor(color, lightsOn) {//Classe construtor passada como parametro
        this.color = color;
        this.lightsOn = lightsOn;
    }
    toggleLights() {
        this.lightsOn = !this.lightsOn;
    }
    lightsStatus() {
        console.log('Lights on?', this.lightsOn);
    }
    getSelf() {
        console.log(this);
    }
    getPrototype() {
        var proto = Object.getPrototypeOf(this);
        console.log(proto);
    }
}

class HighSpeedTrain extends Train {
    constructor(passengers, highSpeedOn, color, lightsOn) {
        super(color, lightsOn);
        this.passengers = passengers;
        this.highSpeedOn = highSpeedOn;
    }
    toggleHighSpeed() {
        this.highSpeedOn = !this.highSpeedOn;
        console.log('High speed status:', this.highSpeedOn);
    }
    toggleLights() {
        super.toggleLights();
        super.lightsStatus();
        console.log('Lights are 100% operational.');
    }
}

var myFirstTrain = new Train('red', false);
console.log(myFirstTrain); // Train {color: 'red', lightsOn: false}
var mySecondTrain = new Train('blue', false);
var myThirdTrain = new Train('blue', false);

var train4 = new Train('red', false);
train4.toggleLights(); // undefined
train4.lightsStatus(); // Lights on? true
train4.getSelf(); // Train {color: 'red', lightsOn: true}
train4.getPrototype(); // {constructor: f, toggleLights: f, ligthsStatus: f, getSelf: f, getPrototype: f}

var train5 = new Train('blue', false);
var highSpeed1 = new HighSpeedTrain(200, false, 'green', false);

train5.toggleLights(); // undefined
train5.lightsStatus(); // Lights on? true
highSpeed1.toggleLights(); // Lights on? true, Lights are 100% operational

//OUTRO EXEMPLO DE CRIAÇÃO DE CLASSES
class StationaryBike {// Another example of criation of classes
    constructor(position, gears) {
        this.position = position
        this.gears = gears
    }
}

class Treadmill {
    constructor(position, modes) {// Define posições e os modos de uso do aparelho na academia
        this.position = position
        this.modes = modes
    }
}

class Gym {
    constructor(openHrs, stationaryBikePos, treadmillPos) {// Define horas de funcionamento, e posições dos aparelhos.
        this.openHrs = openHrs
        this.stationaryBike = new StationaryBike(stationaryBikePos, 8)
        this.treadmill = new Treadmill(treadmillPos, 5)
    }
}

var boxingGym = new Gym("7-22", "right corner", "left corner")

console.log(boxingGym.openHrs) //
console.log(boxingGym.stationaryBike) //
console.log(boxingGym.treadmill) //

//FUNÇÕES COM PADRÕES DEFINIDOS
function parameter(number = 10){
    return console.log('Result: ', number * number);
}

class WithDefaultParams {
    constructor(num1 = 1, num2 = 2, num3 = 3, string1 = "Result:", bool1 = true) {//Não precisa se preocupar em alimetnar os parametros dados.
        this.num1 = num1;
        this.num2 = num2;
        this.num3 = num3;
        this.string1 = string1;
        this.bool1 = bool1;
    }
    calculate() {
        if(this.bool1) {
            console.log(this.string1, this.num1 + this.num2 + this.num3);
            return;
        }
        return "The value of bool1 is incorrect"
    }
}
var better = new WithDefaultParams();
better.calculate(); // Result: 6

//PROJETANDO UM CODIGO COMPLETO COM OOP
 class Animal {
    constructor(color = 'yellow', energy = 100) {
        this.color = color
        this.energy = energy;
    }
    isActive() {
        if(this.energy > 0) {
            this.energy -= 20;
            console.log('Energy is decreasing, currently at: ', this.energy);
        } else if(this.energy <= 0) {
            this.energy = 0;
            this.sleep();
        }
    }
    sleep() {
        this.energy += 20;
        console.log('Energy is increasing, currently at: ', this.energy);
    }
    getColor() { 
        console.log(this.color);
    }
 }
 
 class Cat extends Animal {
    constructor(sound = 'purr', canJumpHigh = true, canClimbTrees = true, color, energy) {
        super(color, energy);
        this.sound = sound;
        this.canClimbTrees = canClimbTrees;
        this.canJumpHigh = canJumpHigh;
    }
    makeSound() {
        console.log(this.sound);
    }
 }

 class Bird extends Animal{
    constructor(sound = 'chirp', canFly = true, color, energy) {
        super(color, energy);
        this.sound = sound;
        this.canFly = canFly;
    }
    makeSound(){
        console.log(this.sound);
    }
 }

 class HouseCat extends Cat{
    constructor(houseCatSound = 'meow', sound, canJumpHigh, canClimbTrees, color, energy) {
        super(sound, color, energy, canJumpHigh, canClimbTrees);
        this.houseCatSound = houseCatSound;
    }
    makeSound(option){
        if (option){
            super.makeSound();
        }
        console.log(this.houseCatSound);
    }
 }

 class Tiger extends Cat{
    constructor(tigerSound = 'Roar!', sound, canJumpHigh, canClimbTrees, color, energy) {
        super(color, energy, canJumpHigh, canClimbTrees);
        this.tigerSound = tigerSound;
    }
    makeSound(option) {
        if (option){
            super.makeSound();
        }
        console.log(this.tigerSound);
    }
 }

 class Parrot extends Bird {
    constructor(canTalk = false, sound,canFly, color,energy) {
        super(sound,canFly, color,energy);
        this.canTalk = canTalk;
    }
    makeSound(option){
        if (option){
            super.makeSound();
        }
        if (this.canTalk){
            console.log("i'm a talking parrot!");
        }
    }
 }   
 //AGORA CRIAMOS VARIOS OBJETOS ANIMAIS
var polly = new Parrot(true); // we're passing `true` to the constructor so that polly can talk
var fiji = new Parrot(false); // we're passing `false` to the constructor so that fiji can't talk

polly.makeSound(true); // 'chirp', 'I'm a talking parrot!'
fiji.makeSound(true); // 'chirp'

polly.color; // yellow
polly.energy; // 100

polly.isActive(); // Energy is decreasing, currently at: 80

var penguin = new Bird("shriek", false, "black and white", 200); // setting all the custom properties
penguin; // Bird {color: 'black and white', energy: 200, sound: 'shriek', canFly: false }

penguin.sound; // 'shriek'
penguin.canFly; // false
penguin.color; // 'black and white'
penguin.energy; // 200
penguin.isActive(); // Energy is decreasing, currently at: 180

//EXERCICIO FEITO CORRETAMENTE
// Task 1: Code a Person class
class Person {
    constructor(name = 'Tom', age = 20, energy = 100) {
        this.name = name;
        this.age = age;
        this.energy = energy;
    }
    sleep() {
        this.sleep += 10;
    }
    doSomethingFun() {
        this.energy -= 10;
    }
}

// Task 2: Code a Worker class
class Worker extends Person {
    constructor(name, age, energy, xp = 0, hourlyWage = 10) {
        super(name, age, energy);
        this.xp = xp;
        this.hourlyWage = hourlyWage;
    }
    goToWork() {
        this.xp += 10;
    }
}

// Task 3: Code an intern object, run methods
function intern() {
    var bob = new Worker('Bob', 21, 110, 0, 10);
    bob.goToWork();
return bob;
}

// Task 4: Code a manager object, methods
function manager() {
    var alice = new Worker('Alice', 30, 120, 100, 30);
    alice.doSomethingFun();
return alice;
}

const bob = intern();
const alice = manager();
console.log(bob);
console.log(alice);


//TESTANDO CLASSES
class User {
    constructor(name, age, adrees){
        this.name = name;
        this.age = age;
        this.adrees = adrees;
    } 
}

const chris = new User('Christian Rodrigues dos Santos', 18, 'Rua Antônio Torres Penedo');
console.log(chris.adrees);
const bianca = new User('Bianca Pugas Almeida', 18, 'Rua josé expedito nascimento');
console.log(bianca.name);

//USO DE FOR DE LOOPS E OBJETOS
const car = {
    speed: 100,
    color: 'blue'
}

//for(prop of car) {
    //console.log(prop);
//}//Uncaught TypeError: car is not iterable. *Um for of não pode trabalhar diretamente em um objeto, pois ele não é iteravel.

const colors = ['red', 'orange', 'yellow']
for(var color of colors) {
    console.log(color);
}//Esse funciona corretamente pois uma matriz é iteravel.

//Metodos para conveter um objeto em uma forma iteravel 
const car2 = {//Metodo Object.Keys
    speed: 200,
    color: 'red'
}
console.log(Object.keys(car2));

const car3 = {//Metodo Object.values, retorna a mesma coisa do de cima 
    speed: 300,
    color: 'yellow'
}
console.log(Object.values(car3));

const car4 = {//Metodo Object.entries
    speed: 400,
    color: 'magenta'
}
console.log(Object.entries(car4));// Retorna [['speed', 400], ['color', 'magenta']] ou seja um array de arrays

var clothingItem = {
    price: 50,
    color: 'beige',
    material: 'cotton',
    season: 'autumn'
}
for(const key of Object.keys(clothingItem)) {
    console.log(key, ":", clothingItem[key])//Acessa o item pela notação de colchetes
}

function testBracketsDynamicAcess(){//Acessa qualquer uma das propiedades usando a notação de colchetes
    var dynamicKey;
    if(Math.random() > 0.5) {
        dynamicKey = 'speed';
    }else{
        dynamicKey = 'color';
    }

    var drone = {
        speed: 45,
        color: 'orange'
    }
    console.log(drone[dynamicKey]);
}
testBracketsDynamicAcess();

//Exemplo de uso do loop for in
const carro = {
    speed: 100,
    color: 'blue'
}
for(let key in carro){
    console.log(key);//Mostra: speed, color
}

//DIFERENÇA ENTRE FOR IN E FOR OF LOOPS
const car6 = {
    engine: true,
    steering: true,
    speed: 'slow'
}
const sportsCar = Object.create(car6);
sportsCar.speed = 'fast';
console.log('The sports car object: ', sportsCar);

console.log('--- for in is unreliable---');
for(prop in sportsCar){//Percorre as propiedades chaves/indices de um objeto
    console.log(prop);
}
console.log('Iterating over object and its prototype!');

console.log('--- for of is reliable---');
for(prop of Object.keys(sportsCar)){//Percorre os valores de objetos iteraveis como arrays e strings
    console.log(prop, ': ', sportsCar[prop]);
}
console.log('Iterating over objects own propeties only!');
//Principal diferença é que o for off não percorre elementos não iteráveis ou seja, elementos que não podem ser passados de 1 a 1
//Por exemplo objetos não podem ser passados de 1 a 1, melhor usar for off para arrays e for in para as propiedades dos seus objetos.

//EXEMPLOS DE LITERAIS DE MODELOS.
var greet = "Hello";
var place = "World";
console.log(`${greet} ${place}`);//Um exemplo de literal de modelo
//Ela permite cadeia de caracteres com varias linhas
console.log(`${1 + 1 + 1 + 1 + 1} stars!`);//Ela tambem permite a avaliação de expressões

//Outro exemplo de literal de modelo
let multiline = `
    using ES6
    backticks,
    multi-line
    strings
    are possible!
    `;
console.log(multiline);

//O uso de aspas aqui é permitido usando o literais de modelo sem causar nenhum erro.
let first = `He said, "Don't you know? ES6, it's got some grate features!"`;
let second = `"Wouldn't you want to learn more?", he asked.`;
console.log(`${first} - and i got curios ${second}`);

//ESTRUTURA DE DADOS

//Objetos *Usamos objetos quando precisamos armazenar e acessar um valor por uma chave.
const vehicle = {
    owner: 'john',
    color: 'red',

    engineOn: function(){
        console.log('engine is on');
    }
}

//Arrays *Sempre é necesario usar um loop para acessar todos os dados do array
const grades = [75, 95, 90, 85, 80, 85];
let gradeSum = 0;

for(i = 0; i < grades.length; i++){
    gradeSum += grades[i]
}
console.log(gradeSum / grades.length);

//Map *São parecidos com arrays, neles qualquer valor pode ser usado como uma chave, nos objetos chaves só podem ser strings ou simbolos

//Set *Só pode itens ou valores unicos, caso aja algum valor repetido, ele não sera executado
const house1 = 'red'
const house2 = 'blue'
const house3 = 'red'

const houses = new Set()

houses.add(house1).add(house2).add(house3)

console.log(houses)//Set(2){'red', 'blue'}

//DESESTRUTURAÇÃO DE OBJETOS E MATRIZES PARA ACESSA VALORES ESPECIFICOS DE AMBOS
//Desetruturação de arrays
const products = [
    ["Laptop", 1000],
    ["Phone", 500],
    ["Tablet", 700]
];
//Desestruturação
const [, [secondProductName, secondProductPrice]] = products;// A virgula no começo serve para sinalizar um indice exp: sem nenhum = Laptop ; com , = Phone ; com ,, = Tablet
console.log(`Second product: ${secondProductName}`);
console.log(`Second product price: ${secondProductPrice}`);

//Desestruturação de objetos
const review = {
    title: "Amazing Product",
    description: "This product exceeded my expectations.",
    author: "John Doe",
    timePosted: "2024-11-24"
};
//Desestruturação
const author = review.author;
const title = review.title;
const timePosted = review.timePosted;
//const {author, title, timePosted} = review; *Jeito mais facil 

console.log(`${author} posted a review titled, ${title} at ${timePosted}`);

//ESTRUTURA DE DADOS

//Metodos que exitem em arrays.
//forEach() *Permite fazer um loop sobre cada um de seus membros.
const fruits = ['kiwi', 'mango', 'apple', 'pear'];
function appendIndex(fruit, index) {//O primeiro parametro é o própio item atual da matriz o segundo é o indice(opcional).
    console.log(`${index}. ${fruit}`)
}
fruits.forEach(appendIndex)

//Outra forma de fazer, torna o código mais compacto mas deixa a leitura mais dificil.
const veggies = ['onion', 'garlic', 'potato'];
veggies.forEach(function(veggie, index) {
    console.log(`${index}, ${veggie}`);
});

//filter() *Filtra a matriz com base em um teste especifico, os items que passam no teste são retornados.
const nums = [0, 10, 20, 30, 40, 50];
const result = nums.filter(function(num){//num representa o parâmetro para elementos individuais do array que estão sendo verificados pela função
    return num > 20;//Retorna apenas os maiores que 20
});
console.log(result);

//map *É usado para mapear cada item da matriz para outro item da matriz, com base em qualquer trabalho realizado dentro da função que é passada para o mapa como parâmetro.
[0, 10, 20, 30, 40, 50].map(function(num){
    return num / 10 //Retorna todos os numeros da matriz dividido por 10
});

//A escolha de uma estrutura de dados adequada afeta o própio código que você pode escrever.
//Isso ocorre porque a própia estrutura de dados vem com algumas funcionalidades integradas que facilitam
//a execução de determinadas tarefas ou dificultam ou até impossibilitam a conversão do código em uma estrutura de dados

//Trabalhos com objetos 
const resultado = [];
const drone = {
    speed: 100,
    color: 'yellow'
}
const droneKeys = Object.keys(drone);//Transforma um objeto em uma matriz
droneKeys.forEach(function(key){
    resultado.push(key, drone[key])
});
console.log(resultado);
//Ter de fazer algo assim significa que voce não escolheu a estrutura de dados correta para trabalhar em seu código.
//Ou as vezes você não teve escolha da estruturas de dados com qual esta trabalhando 

//Trabalhos com mapas

//Para criar um novo mapa 
new Map(); //Um mapa pode parecer muito semelhante a um objeto, entretanto ele não tem herança, nem protótipos, isso o torna util para armazenamento de dados

//Exp
let bestBoxers = new Map();
bestBoxers.set(1, "The Champion");
bestBoxers.set(2, "The Runner-up");
bestBoxers.set(3, "The third place");

console.log(bestBoxers);//Mostra todos os indices

//Para obter um valor especifico use o metodo get()
bestBoxers.get(1); //The Champion

//Trabalho com conjuntos 

//Para criar um conjunto 
new Set(); //Um conjunto é uma coleção de valores exclusivos

//Exp *Set pode aceitar uma matriz, por exemplo
const repetitiveFruits = ['apple', 'pear', 'apple', 'pear', 'plum', 'apple'];
const uniqueFruits = new Set(repetitiveFruits);//Filtra rapidamente uma matriz buscando por membros exclusivos
console.log(uniqueFruits);

//OPERADOR SPREAD
//O operador spread é representado por três pontos (...) e permite "espalhar" os elementos de um array ou as propriedades de um objeto.
//Ele é usado para copiar propriedades de objetos ou expandir itens de arrays de forma simples e concisa.
//Exp
const tarefasIniciais = ["Comprar mantimentos", "Enviar e-mails", "Reunião às 15h"];
const novasTarefas = ["Preparar apresentação", "Ligar para o cliente"];

const todasTarefas = [...tarefasIniciais, ...novasTarefas];
console.log(todasTarefas);
// Saída: ["Comprar mantimentos", "Enviar e-mails", "Reunião às 15h", "Preparar apresentação", "Ligar para o cliente"]
//Com o operador spread, é possível passar todos os elementos de um array para uma função de forma direta, sem listar cada elemento.

//OPERADOR REST

//Uso do operador com arrays:
//Permite desestruturar um array, extraindo alguns elementos em variáveis individuais e agrupando o restante em um novo array.
//Exemplo: separar os três primeiros lugares de uma lista de atrações e agrupar o restante em um array para uma segunda visita.

//Uso do operador com funções:
//Pode ser usado como parâmetro para capturar um número indefinido de argumentos em um array.
//Deve ser sempre o último parâmetro na definição da função para evitar erros.

//Exp
const lugares = ["Coliseu", "Fórum Romano", "Vaticano", "Fontana di Trevi", "Panteão", "Piazza Venezia", "Monte Palatino"];

// Aqui usamos a desestruturação com o operador rest
const [primeiro, segundo, terceiro, ...segundaVisita] = lugares;//Pegamos os três primeiros itens da lista e guardamos em variaveis separadas
//O ...segundaVisita pega o que sobrou da lista e coloca em um novo array.

console.log(primeiro); // "Coliseu"
console.log(segundo);  // "Fórum Romano"
console.log(terceiro); // "Vaticano"
console.log(segundaVisita); // ["Fontana di Trevi", "Panteão", "Piazza Venezia", "Monte Palatino"]

//Unir matrizes usando o operador spread *È usado a mesma sintaxe para unir objetos
const frutas = ['apple', 'pear', 'plum'];
const berries = ['blueberry', 'strawberry'];
const fruitsAndBerries = [...frutas, ...berries];
console.log(fruitsAndBerries);

//Adicione novos membros na matriz sem usar o metodo push
let vegetais = ['onion', 'parsley'];
vegetais = [...vegetais, 'carrot', 'beetroot'];
console.log(vegetais);

//Converta uma string em uma matriz
const greeting = 'Hello';
const arrayOfChars = [...greeting];
console.log(arrayOfChars);

//Copie um objeto ou uma matriz em uma matriz separada 
const car1 = {
    speed: 200,
    color: 'yellow'
}
const anotherCar = {...car1};
car1.speed = 201;
console.log(car1.speed, anotherCar.speed);

//MODULOS 

//Histórico e Problemas Antes dos Módulos
//Antes dos módulos, funções definidas no objeto global window causavam conflitos, especialmente com múltiplas bibliotecas ou desenvolvedores.
//Tentativas como CommonJS surgiram para resolver isso no ambiente servidor (Node.js), mas não são compatíveis diretamente com navegadores.

//Conceito e Vantagens dos Módulos ES6
//Módulos são unidades independentes de código que podem ser reutilizadas, adicionadas, removidas ou substituídas sem afetar o restante do programa.
//Eles ajudam a organizar o código e evitar conflitos globais, facilitando o desenvolvimento de aplicações complexas.

//MANIPULÇÃO DOM 
//O DOM funciona como um "controle remoto" para a página web, permitindo alterar partes específicas do conteúdo, como imagens e títulos.
//Ele representa a estrutura HTML da página como um objeto JavaScript em forma de árvore, que o navegador cria automaticamente ao carregar a página.

//Interagindo com o DOM
//É possível interagir com o DOM usando a aba Elements nas ferramentas de desenvolvedor do navegador, que oferece uma interface gráfica.
//Também se pode usar a aba Console para digitar comandos JavaScript que manipulam o DOM diretamente via código.