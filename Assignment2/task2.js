const students = [
  { name: "Aman", marks: 85 },
  { name: "Priya", marks: 45 },
  { name: "Rohit", marks: 72 },
  { name: "Neha", marks: 91 },
  { name: "Karan", marks: 38 }
]

function fetchStudents(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve(students);
        },2000);
    })
}

async function analyseData(){
    let data = await fetchStudents();

    let name  = data.map((el)=>{return el.name});
    let passedStudents = data.filter((el)=>{return el.marks>50});
    let total = data.reduce((acc,el)=>{return acc + el.marks;},0);
    let avg = total/name.length;
    console.log(name);
    console.log(passedStudents);
    console.log(total);
    console.log(avg);
}

analyseData();