// 1. We are managing a data structure of students -  representing a student with 'firstName' and 'age' properties.
// 2. The 'updateStudentAge' function is supposed to update the age of a student his/her first name
// 3. However, some students have the same first name !
// 4. To fix this bug, we want to add 2 properties : lastName and batch  (given a firstName + lastName + batch we do not expect duplication)

// TODO:
// - Update the data strucure and the functions to manage those new properties

/**
 * Update 1 student age, given his/her first name
 * @param {string} firstName - the student first name
 * @param {age} newAge  - the student new age
 */

const STUDENTS_DATA = [
  { firstName: "kolboth", age: 20 },
  { firstName: "Sak", age: 22 },
  { firstName: "Vathana", age: 21 },
  { firstName: "Kolboth", age: 19 }, // Duplicate first name !
];

const lastNames = ["heng", "rith", "vong", "sarin"];
const batches = [2024, 2023, 2024, 2025];

for (let i = 0; i < STUDENTS_DATA.length; i++) {
  STUDENTS_DATA[i].lastName = lastNames[i];
  STUDENTS_DATA[i].batch = batches[i];
}

function updateStudentAge(firstName, lastName, batch, newAge) {
  for (let i = 0; i < STUDENTS_DATA.length; i++) {
    if (
      STUDENTS_DATA[i].firstName.toLowerCase() === firstName.toLowerCase() &&
      STUDENTS_DATA[i].lastName.toLowerCase() === lastName.toLowerCase() &&
      STUDENTS_DATA[i].batch === batch
    ) {
      STUDENTS_DATA[i].age = newAge;
      return;
    }
  }
}
updateStudentAge("kolboth", "sarin", 2025, 30);

console.log(STUDENTS_DATA);