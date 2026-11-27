// Desafio 1 - Crie a função compareTrue

const girafa = true;
const elefante = true;
/* const macaco = false;
const aranha = false;
 */
function compareTrue(animalUm, animalDois) {
  return animalUm && animalDois;
}
console.log(compareTrue(girafa, elefante));



// Desafio 2 - Crie a função splitSentence

function splitSentence(frase) {
  return frase.split(' ');
}

console.log(splitSentence('Esse é o resultado'));

// Desafio 3 - Crie a função concatName

function concatName() {
  return [...arguments][0].pop() + ", " + [...arguments][0].shift();
} 
console.log(concatName(['Mateus', 'Silva', 'Sousa']));

// Desafio 4 - Crie a função footballPoints

// wins: 'é o número de vitórias e vale 3 pontos';
// ties: 'é o número de empates e vale 1 ponto';

function footballPoints(vitorias, empates) {
  let resultado = (vitorias * 3) + empates;
  return resultado;
}
console.log(footballPoints(3, 1));
// 1 vitoria = 3
// 2 vitoria = 6
// 3 vitoria = 9

// Desafio 5 - Crie a função highestCount

function highestCount(numbersArray) {
  let largestNumber = numbersArray[0];
  let numberOfTimes = 0;

  for (let i = 0; i < numbersArray.length; i++) {
      let currentNumber = numbersArray[i];
      if (currentNumber > largestNumber) {
      largestNumber = currentNumber;
      numberOfTimes = 1;
      } else if (currentNumber === largestNumber) {
      numberOfTimes++;
      }
  }

  return numberOfTimes;
}

console.log(highestCount([9, 1, 2, 3, 9, 5, 7]));

// Desafio 6 - Crie as funções calcTriangleArea, calcRectangleArea e calcAllAreas


function calcTriangleArea(base, height) {
    valorDaAreaDoTriangulo = (base * height) / 2;
}

function calcRectangleArea(base, height) {
    valorDaAreaDoRetangulo = (base * height);
}

function calcAllAreas(base, height, form) {
    calcTriangleArea(base, height);
    calcRectangleArea(base, height);

    if(form === "triângulo") {
        return `O valor da área do triângulo é de: ${valorDaAreaDoTriangulo}.`;
    } else if(form === "retângulo") {
        return `O valor da área do retângulo é de: ${valorDaAreaDoRetangulo}.`;
    } else {
        return "Não foi possível fazer o cálculo, insira uma forma geométrica válida.";
    }

}

console.log(calcAllAreas(10, 50, "triângulo"));

// Desafio 7 - Crie a função catAndMouse


function catAndMouse(mouse, cat1, cat2) {
  const distanceCat1 = Math.abs(mouse - cat1);
  const distanceCat2 = Math.abs(mouse - cat2);
  
  if (distanceCat1 < distanceCat2) {
    return 'cat1';
  } else if (distanceCat2 < distanceCat1) {
    return 'cat2';
  } else {
    return 'os gatos trombam e o rato foge';
  }
}

console.log(catAndMouse(10, 20, 40));


// Desafio 8 - Crie a função fizzBuzz

function fizzBuzz(numbers) {
  let result = [];
  for (let i = 0; i < numbers.length; i++) {
      if (numbers[i] % 3 === 0 && numbers[i] % 5 === 0) {
          result.push("fizzBuzz");
      } else if (numbers[i] % 3 === 0) {
          result.push("fizz");
      } else if (numbers[i] % 5 === 0) {
          result.push("buzz");
      } else {
          result.push("bug!");
      }
  }
  return result;
}

console.log(fizzBuzz([2, 15, 7, 9, 45]));

// Desafio 9 - Crie a função encode e a função decode

function encode(sentence) {
  let result = '';
  for (let i = 0; i < sentence.length; i++) {
      switch (sentence[i]) {
          case 'a':
              result += '1';
              break;
          case 'e':
              result += '2';
              break;
          case 'i':
              result += '3';
              break;
          case 'o':
              result += '4';
              break;
          case 'u':
              result += '5';
              break;
          default:
              result += sentence[i];
              break;
      }
  }
  return result;
}

function decode(sentence) {
  let result = '';
  for (let i = 0; i < sentence.length; i++) {
      switch (sentence[i]) {
          case '1':
              result += 'a';  break;
          case '2':       result += 'e'; break;
          case '3':      result += 'i'; break;
          case '4':  result += 'o';  break;
          case '5':
   result += 'u';break;
          default:    result += sentence[i];
                break;
      }
  }
  return result;
}

console.log(decode('h3 th2r2!'));

// Desafio 10 - Crie a função techList

function techList(techs, name) {
  let result = [];
  if (techs && name) {
      for (let i = 0; i < techs.length; i++) {
      result.push({ tech: techs[i], name: name });
      }
  }
    return result;
  }
  
  console.log(techList(['React', 'Jest', 'HTML', 'CSS', 'JavaScript'], 'Lucas'));


// Não modifique essas linhas
module.exports = {
  calcTriangleArea: typeof calcTriangleArea === 'function' ? calcTriangleArea : (() => {}),
  calcRectangleArea: typeof calcRectangleArea === 'function' ? calcRectangleArea : (() => {}),
  calcAllAreas: typeof calcAllAreas === 'function' ? calcAllAreas : (() => {}),
  catAndMouse: typeof catAndMouse === 'function' ? catAndMouse : (() => {}),
  compareTrue: typeof compareTrue === 'function' ? compareTrue : (() => {}),
  concatName: typeof concatName === 'function' ? concatName : (() => {}),
  decode: typeof decode === 'function' ? decode : (() => {}),
  encode: typeof encode === 'function' ? encode : (() => {}),
  fizzBuzz: typeof fizzBuzz === 'function' ? fizzBuzz : (() => {}),
  footballPoints: typeof footballPoints === 'function' ? footballPoints : (() => {}),
  highestCount: typeof highestCount === 'function' ? highestCount : (() => {}),
  splitSentence: typeof splitSentence === 'function' ? splitSentence : (() => {}),
  techList: typeof techList === 'function' ? techList : (() => {}),
};
