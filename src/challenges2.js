// Desafio 11 - Crie a função generatePhoneNumber

function generatePhoneNumber(array) {
  if (array.length !== 11) {
    return 'Array com tamanho incorreto.';
  }

  for (let i = 0; i < 11; i++) {
    if (array[i] < 0 || array[i] > 9 || array.filter(num => num === array[i]).length >= 3) {
z  return 'Não é possível gerar um número de telefone com esses valores';
    }
  }

  return '(' + array[0] + array[1] + ') ' + array[2] + array[3] + array[4] + array[5] + '-' + array[6] + array[7] + array[8] + array[9] + array[10];
}

console.log(generatePhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1]))

// Desafio 12 -  Crie a função triangleCheck

function triangleCheck(lineA, lineB, lineC) {
  if (lineA < lineB + lineC && lineB < lineA + lineC && lineC < lineA + lineB) {
    return true;
  }
  return false;
}

console.log(triangleCheck(10, 14, 25));

// Desafio 13 - Crie a função hydrate

function hydrate(drinkString) {
  let total = 0;
  let drinks = drinkString.replace(/\D+/g, ' ').trim().split(' ');
  drinks.forEach(drink => {
      let num = parseInt(drink);
      if (!isNaN(num)) {
      total += num;
      }
  });
  return total + (total > 1 ? ' copos de água' : ' copo de água');
  }
  
console.log(hydrate('1 cachaça, 5 cervejas e 1 copo de vinho'));

/* eslint no-undef: 0 */

// Não modifique essas linhas
module.exports = {
  generatePhoneNumber: typeof generatePhoneNumber === 'function' ? generatePhoneNumber : (() => {}),
  triangleCheck: typeof triangleCheck === 'function' ? triangleCheck : (() => {}),
  hydrate: typeof hydrate === 'function' ? hydrate : (() => {}),
};
