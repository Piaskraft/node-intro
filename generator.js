// 1. Moduł do zapisu plików
const fs = require('fs');

// 2. Nasze „słowniki”
const genders = ['male', 'female'];
const maleNames = ['Jan', 'Piotr', 'Adam', 'Marek', 'Kamil', 'Tomasz', 'Paweł', 'Michał'];
const femaleNames = ['Anna', 'Kasia', 'Monika', 'Agnieszka', 'Ewa', 'Joanna', 'Magda', 'Karolina'];
const lastNames = ['Kowalski', 'Nowak', 'Wiśniewski', 'Wójcik', 'Krawczyk', 'Dąbrowski', 'Lewandowski', 'Zieliński'];

// 3. Funkcja randChoice(arr) -> zwraca losowy element tablicy
function randChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Na razie tyle — zaraz dodamy pętlę, tworzenie obiektów i zapis JSON
// 4. Tablica na ludzi
const people = [];

// 5. Pętla 20 razy
for (let i = 0; i < 20; i++) {
  const gender = randChoice(genders);

  // Imię zależne od płci
  let firstName;
  if (gender === 'male') {
    firstName = randChoice(maleNames);
  } else {
    firstName = randChoice(femaleNames);
  }

  const lastName = randChoice(lastNames);
  const age = Math.floor(Math.random() * 60) + 18; // wiek 18–77 lat

  const person = {
    gender,
    firstName,
    lastName,
    age,
  };

  people.push(person);
}

// Podgląd w konsoli
console.log(people);

// 6. Zapis do pliku JSON
fs.writeFileSync('people.json', JSON.stringify(people, null, 2), 'utf-8');
console.log('Plik people.json został zapisany!');
