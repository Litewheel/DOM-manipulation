

const display = document.getElementById("display");
const score = document.getElementById("score");
const button = document.getElementById("analyze");
let count;
button.addEventListener("click", function () {
  if (score.value.trim() === "") {
    display.immerHTML = "Please enter a valid score";
    return;
  }
  const scores = score.value.split(",").map((num) => Number(num.trim()));
  const sortDescending = [...scores].sort((a, b) => b - a);
  const sortAscending = [...scores].sort((a, b) => a - b);
  const totalScore = scores.reduce((sum, score) => sum + score, 0);
  const averageScore = totalScore / scores.length;
  const filteredPassed = scores.filter((score) => score > 45).length;
  const filteredFailed = scores.filter((score) => score <= 45).length;

  display.innerHTML = `Scores Entered : ${scores.join(" , ")} </br>
                Total number of Scores : ${scores.length} </br>
                Highest Score:  ${sortDescending[0]} </br>
                Lowest Score :  ${sortAscending[0]}     </br>
                Average Score:  ${averageScore}         </br>
                Pass Count :    ${filteredPassed}       </br>
                Sum of all scores: ${totalScore}    <br>
                Fail Count:     ${filteredFailed}       </br>
                `;
});

const quotes = [
  "Keep going.",
  "Trust the process.",
  "Code, debug, repeat.",
  "Every expert was once a beginner.",
];
const butTon = document.getElementById("click");
const result = document.getElementById("result");
butTon.addEventListener("click", function () {
  const reSult = quotes[Math.floor(Math.random() * quotes.length)];
  const color = ["blue", "yellow", "lightblue", "orange", "purple"];
  const backgroundColor = color[Math.floor(Math.random() * color.length)];
  document.body.style.backgroundColor = backgroundColor;
  result.innerHTML = reSult;
});

const names = document.getElementById("name-search");
const input = document.getElementById("search-for");
const buTton = document.getElementById("search");
const product = document.getElementById("product");

buTton.addEventListener("click", function () {
  const nameSearch = names.value.split(",");
  const inputSearch = input.value;
  const match = nameSearch.filter((name) =>
    name.trim().toLowerCase().startsWith(inputSearch.toLowerCase()),
  );

  product.innerHTML = `
        MATCHING NAME <br>
    ${match.join("<br>")}<br>
     
    Total match: ${match.length}
    `;
});

const studentData = document.getElementById("students");
const look = document.getElementById("look");
const mark = document.getElementById("mark");
const analyzeBtn = document.getElementById("'analyze-admission");
const output = document.getElementById("admission-output");

analyzeBtn.addEventListener("click", function () {
  if (studentData.value.trim() === "") {
    output.innerHTML = `please input the student data`;
    return;
  }

  const studentResult = studentData.value.split(", ");

  const mapped = studentResult.map((arr) => {
    const together = arr.split(":");

    const nameStr = together[0].trim();
    const scoreNum = parseInt(together[1].trim());
    return {
      name: nameStr,
      score: scoreNum,
    };
  });
  const scoreDescending = [...mapped]
    .sort((a, b) => b.score - a.score)
    .map((arr) => arr.score);
  const totalScore = scoreDescending.reduce((sum, n) => sum + n, 0);
  const averageScore = totalScore / studentResult.length;
  const markValue = mark.value;
  const lookValue = look.value;
  const qualifiedStudents = mapped
    .filter((arr) => arr.score >= markValue)
    .map((arr) => arr.name);
  const rejectedStudents = mapped
    .filter((arr) => arr.score < markValue)
    .map((arr) => arr.name);
  const filteredStudents = mapped
    .filter((arr) =>
      arr.name.trim().toLowerCase().startsWith(lookValue.toLowerCase()),
    )
    .map((arr) => arr.name);

  output.innerHTML = `
                    ADMISSION REPORT
                <p><strong>Total Students</strong>: ${studentResult.length} </p>
                <p><strong>highest score</strong>: ${scoreDescending[0]} </p>
                <p><strong>Lowest score</strong>: ${scoreDescending.at(-1)} </p>
                <p><strong>Average score</strong>: ${averageScore} </p>
                <p><strong>Qualified students</strong>:</br> ${qualifiedStudents.join("<br>")} </p>
                <p><strong>Rejected students</strong>: </br>${rejectedStudents.join("<br>")} </p>
                <p><strong>Total Qualified </strong>: ${qualifiedStudents.length} </p>
                <p><strong>Total Rejected </strong>: ${rejectedStudents.length} </p>
                <p><strong>Filtered Student </strong>: ${filteredStudents} </p>

            `;
});

const search = document.getElementById("seach");
const searchBar = document.getElementById("search-bar");
const disPlay = document.getElementById("output");
const buttOn = document.getElementById("btn");
buttOn.addEventListener("click", function () {

  // To validate if data has been entered
  if (search.value.trim() === " ") {
    display.innerHTML = "please input a valid book to store";
    return;
  }
  // To remove empty strings
  const searchValue = search.value
    .split(",")
    .filter((book) => book.trim() !== "");
    
  const searchBarValue = searchBar.value;
  
  // Restructuring & cleaning of rawData
  const books = searchValue
    .filter((book) => book.includes(":"))
    .map((arr) => {
      const [title, category] = arr.split(":");

      return {
        title: title.trim(),
        category: category.trim(),
      };
    });

  const filteredBooks = books
    .filter((book) =>
      book.category.toLowerCase().includes(searchBarValue.trim().toLowerCase()),
    )
    .map((title) => title.title);
  

    disPlay.innerHTML=`
     <strong>Filtered result :</strong>  </br>
       ${filteredBooks.join('<br>')}
    `
});

//  Creating a new paragraph on every click
const paraGraph = document.getElementById("paragraph");
const newLine = document.getElementById("create");
let number =1;
newLine.addEventListener('click', function(){
    const paragraph = document.createElement("p");
  paragraph.textContent = `paragraph ${number}`;
   number++;
      paraGraph.appendChild(paragraph);
});


// Creating a new paragraph with a delete button besides it
const bonus= document.getElementById("bonus");
const draw = document.getElementById("draw");
let win = 1;
bonus.addEventListener('click', function(){
  const drawLine = document.createElement("div");
   
    const drawKid = document.createElement('p');
    const lose = document.createElement('button')
    drawKid.textContent = `paragraph ${win}`;
    lose.textContent = 'delete';
    win++;
    lose.addEventListener('click', function(){
      drawLine.remove();
    });
    drawLine.appendChild(drawKid);
    drawLine.appendChild(lose);

     draw.appendChild(drawLine);
});


//  Tod do List App

const add = document.querySelector(".add");
const addMe = document.getElementById("addme");
const inPut = document.getElementById('input');
const counter =document.getElementById('counter');
let run = 0;
 function updateCounter(){
    counter.textContent = `Total Tasks: ${run}`
  };
add.addEventListener('click', function(){
  if( inPut.value.trim() === ''){
    return;
  };

 
  const addVar = document.createElement('div');

const line = document.createElement('p');
line.textContent = inPut.value;

const deleteBtn = document.createElement('button');
deleteBtn.textContent = 'delete';


deleteBtn.addEventListener('click', function(){
  addVar.remove();
  run--;
  updateCounter();
});
const button2 = document.createElement('button');
button2.textContent = 'Complete';
button2.addEventListener('click', function(){
  if(line.style.textDecoration === 'line-through' ){
    line.style.textDecoration ='none';
    button2.textContent= 'complete';
}else{
  line.style.textDecoration = 'line-through';
  button2.textContent = 'undo';
  run++;
  updateCounter();
}
});
addVar.appendChild(line);
addVar.appendChild(deleteBtn);
addVar.appendChild(button2)

addMe.appendChild(addVar);
inPut.value = '';

});
 
// Movie Watch List App
const movie = document.getElementById('movie');
const addUp = document.querySelector('.add-up');
const movieList = document.getElementById('movie-list');
const coUnt = document.getElementById('count');
const lIne = document.getElementById('watched-count');
const moviesRemaining =document.getElementById('movie-count')
let rerun =0;
let watchedMovies = 0;

let movies = JSON.parse (localStorage.getItem('movies')) || [];
storedMovies();

  function storedMovies(){

    movieList.innerHTML= '';
    movies.forEach(movie => {
      const p = document.createElement('p');
      p.textContent = movie;
      const div = document.createElement('div')
      div.append(p)
      movieList.appendChild(div);
    });
  };

function updateCounter(){
  coUnt.textContent = `Total Movies : ${rerun}`;
  lIne.textContent = `Watched   Movies : ${watchedMovies}`
  moviesRemaining.textContent = `Remaining   Movies : ${rerun-watchedMovies}`
};

addUp,addEventListener('click', function(){

  if(movie.value.trim() === ''){
    return;
  };

  movies.push(movie.value.trim());

  // const div = document.createElement('div');
  const div = document.createElement('div');
  div.classList.add('div');
  div.style.display = 'flex'
  const p = document.createElement('p');
  p.textContent = movie.value;

  localStorage.setItem(
      'movies',
      JSON.stringify(movies)
  );
    storedMovies();

  const completeBtn = document.createElement('button');
  completeBtn.textContent = 'watched';
  completeBtn.classList.add('complete');
    
     rerun++;
        updateCounter();  

        
  completeBtn.addEventListener('click', function(){
    if(p.style.textDecoration === 'line-through'){
        p.style.textDecoration = 'none';
        completeBtn.textContent = 'watched';
        
         if(watchedMovies >0){
             watchedMovies--;
         }
         updateCounter();
        
    }else{
      p.style.textDecoration = 'line-through'
      completeBtn.textContent = 'Unwatch';
    watchedMovies++;
      updateCounter();

    };
     storedMovies()  
  });
  const deleteBtn  = document.createElement('button');
  deleteBtn.textContent = 'Remove';
  deleteBtn.classList.add('delete')
  deleteBtn.addEventListener('click',function(){

    div.remove();
    rerun--;
    watchedMovies--;
    updateCounter();
    
    storedMovies()
  });

  
  div.append(p, completeBtn, deleteBtn);
  
  movieList.appendChild(div);

  movie.value ='';
});



// Save Name App -- use of localStorage Method

const username = document.querySelector('.username');
const save = document.getElementById(' save');
const show = document.getElementById(' show');

save.addEventListener('click', function(){
  localStorage.setItem(
    'username',
    JSON.stringify(username.value)
  );
});
show.addEventListener('click', function(){
 const savedUser= JSON.parse(localStorage.getItem('username'));
  username.value= savedUser;
});


