let problems = JSON.parse(localStorage.getItem("problems")) || [];
let activity = JSON.parse(localStorage.getItem("activity")) || [];
let achievements = JSON.parse(localStorage.getItem("achievements")) || [];
let streak = localStorage.getItem("streak") || 0;

document.getElementById("streak").innerText = streak;

function addProblem(){

let name = document.getElementById("problemName").value;
let diff = document.getElementById("difficulty").value;

if(name === "") return;

let problem = {
name:name,
difficulty:diff
};

problems.push(problem);

activity.push("Solved "+name+" ("+diff+")");

updateStats();
saveData();

document.getElementById("problemName").value="";

checkAchievements();

}

function updateStats(){

let total = problems.length;
let easy = problems.filter(p=>p.difficulty=="Easy").length;
let medium = problems.filter(p=>p.difficulty=="Medium").length;
let hard = problems.filter(p=>p.difficulty=="Hard").length;

document.getElementById("total").innerText = total;
document.getElementById("easy").innerText = easy;
document.getElementById("medium").innerText = medium;
document.getElementById("hard").innerText = hard;

renderProblems();
renderActivity();

}

function renderProblems(){

let list = document.getElementById("problemList");
list.innerHTML="";

problems.forEach((p,i)=>{

let li = document.createElement("li");

li.innerHTML = p.name+" ("+p.difficulty+") <button onclick='removeProblem("+i+")'>X</button>";

list.appendChild(li);

});

}

function removeProblem(i){

problems.splice(i,1);
updateStats();
saveData();

}

function renderActivity(){

let list = document.getElementById("activityList");
list.innerHTML="";

activity.slice().reverse().forEach(a=>{

let li = document.createElement("li");
li.innerText = a;
list.appendChild(li);

});

}

function checkAchievements(){

let total = problems.length;

if(total >= 1 && !achievements.includes("First Solve")){
achievements.push("First Solve");
}

if(total >= 10 && !achievements.includes("Rising Coder")){
achievements.push("Rising Coder");
}

if(total >= 25 && !achievements.includes("DSA Warrior")){
achievements.push("DSA Warrior");
}

renderAchievements();

}

function renderAchievements(){

let list = document.getElementById("achievementList");
list.innerHTML="";

achievements.forEach(a=>{

let li = document.createElement("li");
li.innerText = a;
list.appendChild(li);

});

}

function saveData(){

localStorage.setItem("problems",JSON.stringify(problems));
localStorage.setItem("activity",JSON.stringify(activity));
localStorage.setItem("achievements",JSON.stringify(achievements));

}

updateStats();
renderAchievements();