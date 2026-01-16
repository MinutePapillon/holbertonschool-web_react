// 1. Définition de l'interface Student
interface Student {
  firstName: string;
  lastName: string;
  age: number;
  location: string;
}

// 2. Création de deux étudiants
const student1: Student = {
  firstName: 'Alice',
  lastName: 'Martin',
  age: 22,
  location: 'Paris',
};

const student2: Student = {
  firstName: 'Bob',
  lastName: 'Dupont',
  age: 24,
  location: 'Lyon',
};

const studentsList: Student[] = [student1, student2];

// 3. Création du tableau HTML
const table = document.createElement('table');
const headerRow = document.createElement('tr');
const th1 = document.createElement('th');
th1.textContent = 'First Name';
const th2 = document.createElement('th');
th2.textContent = 'Location';
headerRow.appendChild(th1);
headerRow.appendChild(th2);
table.appendChild(headerRow);

studentsList.forEach((student) => {
  const row = document.createElement('tr');
  const firstNameCell = document.createElement('td');
  firstNameCell.textContent = student.firstName;
  const locationCell = document.createElement('td');
  locationCell.textContent = student.location;
  row.appendChild(firstNameCell);
  row.appendChild(locationCell);
  table.appendChild(row);
});

document.body.appendChild(table);
