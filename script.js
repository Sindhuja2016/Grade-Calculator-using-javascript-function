function calculate(){

/* Get the numbers from input fields */
let inputs =[
     document.getElementById("s1"),
     document.getElementById("s2"),
     document.getElementById("s3"),
     document.getElementById("s4"),
     document.getElementById("s5"),
];



/* Validation */
for(let i=0; i<inputs.length; i++){
     let subjects = inputs[i].value.trim();
     if(subjects===""){
          alert("Field cannot be empty");
          inputs[i].style.border = "2px solid red ";
          return;
     }
     if(isNaN(subjects)){
          alert("Enter valid numbers only");
          return;
     }
     if(subjects <0 || subjects >100){
          alert("Enter a number between 0 and 100");
          return;
     }
     inputs[i].style.border = "";
}
     let s1 = Number(inputs[0].value);
     let s2 = Number(inputs[1].value);
     let s3 = Number(inputs[2].value);
     let s4 = Number(inputs[3].value);
     let s5 = Number(inputs[4].value);

/* Calculate total,average and grade
 */
let total = (s1)+(s2)+(s3)+(s4)+(s5);
document.getElementById("total").value = total;
let average = total/5;
document.getElementById("average").value = average;
let grade;
if (average >90){
    grade = "A";
}
else if(average> 75){
     grade = "B";
}
else if(average> 50){
     grade = "C";
}
else if(average >35){
     grade = "D"
}
else{
     grade="Fail"
}
document.getElementById("grade").innerHTML= grade
}


