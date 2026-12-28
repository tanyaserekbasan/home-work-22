const employees = [
  {
    id: 1,
    name: "Oliver James",
    age: 29,
    department: "Development",
    isActive: true,
    projects: ["Website", "Mobile App", "API"],
    salary: 3500,
    skills: ["JavaScript", "React", "Node.js"],
    hobbies: ["football", "reading"],
    worksRemotely: true,
    experience: 5,
  },
  {
    id: 2,
    name: "Emma Wilson",
    age: 25,
    department: "Design",
    isActive: true,
    projects: ["Mobile App", "Brand Identity"],
    salary: 2800,
    skills: ["Figma", "Photoshop"],
    hobbies: ["painting", "photography", "traveling"],
    worksRemotely: false,
    experience: 3,
  },
  {
    id: 3,
    name: "Noah Brown",
    age: 34,
    department: "Development",
    isActive: false,
    projects: ["API", "CRM System", "Website"],
    salary: 4200,
    skills: ["Python", "SQL", "Docker"],
    hobbies: ["gaming", "chess"],
    worksRemotely: true,
    experience: 9,
  },
  {
    id: 4,
    name: "Ava Taylor",
    age: 27,
    department: "Marketing",
    isActive: true,
    projects: ["Brand Identity", "Social Media"],
    salary: 3100,
    skills: ["SEO", "Google Ads"],
    hobbies: ["reading", "yoga"],
    worksRemotely: true,
    experience: 4,
  },
  {
    id: 5,
    name: "Liam Martin",
    age: 31,
    department: "Finance",
    isActive: true,
    projects: ["Budget Planning", "CRM System"],
    salary: 3900,
    skills: ["Excel", "Accounting"],
    hobbies: ["cycling", "football"],
    worksRemotely: false,
    experience: 7,
  },
  {
    id: 6,
    name: "Sophia White",
    age: 24,
    department: "Design",
    isActive: false,
    projects: ["Website", "Mobile App"],
    salary: 2500,
    skills: ["Figma", "Illustrator"],
    hobbies: ["photography", "drawing", "reading"],
    worksRemotely: true,
    experience: 2,
  },
  {
    id: 7,
    name: "Lucas Anderson",
    age: 28,
    department: "Marketing",
    isActive: true,
    projects: ["Social Media", "Email Campaign"],
    salary: 3300,
    skills: ["SEO", "Analytics"],
    hobbies: ["gaming", "traveling"],
    worksRemotely: false,
    experience: 5,
  },
  {
    id: 8,
    name: "Mia Thompson",
    age: 32,
    department: "Development",
    isActive: true,
    projects: ["API", "CRM System"],
    salary: 4500,
    skills: ["JavaScript", "TypeScript", "React"],
    hobbies: ["yoga", "reading", "cycling"],
    worksRemotely: true,
    experience: 8,
  },
];

// 1. Перевірка умов (every() та some())
const ageCheck = employees.every(({ age }) => age > 20);
console.log(ageCheck);

const salaryCheck = employees.some(({ salary }) => salary > 4000);
console.log(salaryCheck);

const skillCheck = employees.every(({ skills }) => skills.length > 0);
console.log(skillCheck);

const hasInactive = employees.some(
  ({ isActive, experience }) => !isActive && experience > 5,
);
console.log(hasInactive);

// 2. Робота з масивами (flatMap(), flat(), map() та join())
const allSkills = employees.flatMap(({ skills }) => skills);
console.log(allSkills);

const allProjects = employees.flatMap(({ projects }) => projects);
console.log(allProjects);

const allHobbies = employees.flatMap(({ hobbies }) => hobbies);
console.log(allHobbies);

const uniqueHobbies = allHobbies.filter((hobbies, idx, array) => {
  return array.indexOf(hobbies) === idx;
});
console.log(uniqueHobbies);

const namesWithSkills = employees.map(
  ({ name, skills }) => `${name}: ${skills.join(", ")}`,
);
console.log(namesWithSkills);

const employeeSkills = employees.map(({ skills }) => skills).flat();
console.log(employeeSkills);

// 3. Пошук (findIndex())
const salaryIndex = employees.findIndex(({ salary }) => salary > 3500);
console.log(salaryIndex);

const inactiveIndex = employees.findIndex(({ isActive }) => !isActive);
console.log(inactiveIndex);

const designIndex = employees.findIndex(
  ({ department }) => department === "Design",
);
console.log(designIndex);

const noMatchIndex = employees.findIndex(
  ({ department }) => department === "HR",
);
console.log(noMatchIndex);

// 4. Сортування (toSorted())
const sortByAge = employees.toSorted((a, b) => a.age - b.age);
console.log(sortByAge);

const sortBySalary = employees.toSorted((a, b) => b.salary - a.salary);
console.log(sortBySalary);

const sortByName = employees.toSorted((a, b) => a.name.localeCompare(b.name));
console.log(sortByName);

const sortByExperience = employees.toSorted(
  (a, b) => a.experience - b.experience,
);
console.log(sortByExperience);

// 5. Обчислення та групування (reduce())
const totalSalary = employees.reduce((acc, { salary }) => {
  return acc + salary;
}, 0);
console.log(totalSalary);

const activeNames = employees.reduce((acc, { name, isActive }) => {
  if (isActive) {
    acc.push(name);
  }
  return acc;
}, []);
console.log(activeNames);

const activeSalary = employees.reduce((acc, { isActive, salary }) => {
  if (isActive) {
    return acc + salary;
  }
  return acc;
}, 0);
console.log(activeSalary);

const workPlace = employees.reduce(
  (acc, { name, worksRemotely }) => {
    if (worksRemotely) {
      acc.remote.push(name);
    } else {
      acc.office.push(name);
    }
    return acc;
  },
  { remote: [], office: [] },
);
console.log(workPlace);

const namesByDepartment = employees.reduce((acc, { department, name }) => {
  if (!acc[department]) {
    acc[department] = [];
  }
  acc[department].push(name);
  return acc;
}, {});
console.log(namesByDepartment);

const countByDepartment = employees.reduce((acc, { department }) => {
  acc[department] = (acc[department] || 0) + 1;
  return acc;
}, {});
console.log(countByDepartment);

// 6. Комбінування методів масивів
const inactiveExperiencedNamesSorted = employees
  .filter(({ isActive, experience }) => !isActive && experience > 3)
  .map(({ name }) => name)
  .toSorted((a, b) => a.localeCompare(b));
console.log(inactiveExperiencedNamesSorted);

const developmentName = employees
  .filter(
    ({ department, experience }) =>
      department === "Development" && experience >= 5,
  )
  .map(({ name }) => name)
  .toSorted((a, b) => a.localeCompare(b));
console.log(developmentName);

const developmentSkills = employees
  .filter(({ department }) => department === "Development")
  .flatMap(({ skills }) => skills);
console.log(developmentSkills);

const activeProjects = employees
  .filter(({ isActive }) => isActive)
  .flatMap(({ projects }) => projects)
  .filter((project, idx, array) => {
    return array.indexOf(project) === idx;
  });
console.log(activeProjects);
