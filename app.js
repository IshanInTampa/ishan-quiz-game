// -------------------------
// GAME DATA (copied from your Python, same content)
// -------------------------
const QUESTIONS = {
  1: { year:"1964", question:"Which band helped spark 'Beatlemania' in the U.S. after appearing on The Ed Sullivan Show?",
       options:["The Rolling Stones","The Beatles","The Kinks"], answer:"The Beatles",
       fact:"The Beatles' 1964 Ed Sullivan appearance became a major pop culture moment." },
  2: { year:"1969", question:"Which music festival became a famous symbol of 1960s youth culture and peace?",
       options:["Altamont","Monterey Pop Festival","Woodstock"], answer:"Woodstock",
       fact:"Woodstock (1969) is one of the most iconic music festivals ever." },
  3: { year:"1969", question:"Which guitarist is famous for performing an iconic U.S. national anthem at Woodstock?",
       options:["Jimi Hendrix","Eric Clapton","Carlos Santana"], answer:"Jimi Hendrix",
       fact:"Jimi Hendrix's Woodstock anthem performance is legendary in rock history." },
  4: { year:"1961", question:"Which dance became a huge early-1960s craze?",
       options:["Disco","Breakdancing","The Twist"], answer:"The Twist",
       fact:"The Twist became a major dance craze in the early 1960s." },
  5: { year:"1960", question:"Which animated TV family lived in the Stone Age but acted like a modern family?",
       options:["The Jetsons","Scooby-Doo","The Flintstones"], answer:"The Flintstones",
       fact:"The Flintstones became a classic animated show of the era." },
  6: { year:"1966", question:"Which TV/music group starred in a show about a made-for-TV band?",
       options:["The Beach Boys","The Monkees","The Doors"], answer:"The Monkees",
       fact:"The Monkees were created for TV and became a real hit music group." },
  7: { year:"1968", question:"Which hit song by The Beatles was famously written as a message of encouragement?",
       options:["Hey Jude","Good Vibrations","Light My Fire"], answer:"Hey Jude",
       fact:"'Hey Jude' (1968) became one of The Beatles’ biggest worldwide hits." },
  8: { year:"1964", question:"Which boxer won the heavyweight title in 1964 and later became known as Muhammad Ali?",
       options:["Joe Frazier","Cassius Clay","George Foreman"], answer:"Cassius Clay",
       fact:"Cassius Clay later changed his name to Muhammad Ali." },
  9: { year:"1960s", question:"Which fashion item became a popular youth trend in the late 1960s and early 1970s?",
       options:["Top hats","Powdered wigs","Bell-bottom jeans"], answer:"Bell-bottom jeans",
       fact:"Bell-bottoms became a recognizable style during the era’s pop culture trends." },
  10:{ year:"early 1970s", question:"Which genre grew rapidly from the late 1960s into the 1970s and dominated youth music?",
       options:["Rock","Hip-hop","EDM"], answer:"Rock",
       fact:"Rock music expanded into many styles and became a major force in the 1970s." },

  11:{ year:"1961", question:"Which technology made the first human spaceflight possible?",
       options:["Rocket propulsion","Jet skis","Steam engines"], answer:"Rocket propulsion",
       fact:"Powerful rockets made it possible to launch spacecraft into orbit." },
  12:{ year:"1969", question:"Which mission first landed humans on the Moon?",
       options:["Apollo 8","Apollo 11","Apollo 13"], answer:"Apollo 11",
       fact:"Apollo 11 landed astronauts on the Moon in July 1969." },
  13:{ year:"1969", question:"What early computer network created in 1969 later evolved into the internet?",
       options:["World Wide Web","Bluetooth","ARPANET"], answer:"ARPANET",
       fact:"ARPANET connected early computers and became a foundation for the internet." },
  14:{ year:"1960s", question:"Which invention replaced vacuum tubes and helped computers become smaller and faster?",
       options:["Typewriters","Transistors","Candles"], answer:"Transistors",
       fact:"Transistors were smaller and more efficient than vacuum tubes." },
  15:{ year:"1968", question:"Who famously demonstrated early versions of the computer mouse and modern-style computing in 1968?",
       options:["Douglas Engelbart","Thomas Edison","Henry Ford"], answer:"Douglas Engelbart",
       fact:"Engelbart’s 1968 demo showcased the mouse and new ways to interact with computers." },
  16:{ year:"1962", question:"Which device was used to take high-altitude photos that helped confirm missile sites in Cuba?",
       options:["Hot-air balloon","Submarine camera","U-2 spy plane"], answer:"U-2 spy plane",
       fact:"U-2 aircraft took key reconnaissance photos during the Cold War." },
  17:{ year:"1960s", question:"Which technology allowed phone calls and TV signals to be sent long distances around the world more easily?",
       options:["Horse-drawn wagons","Communication satellites","Smoke signals"], answer:"Communication satellites",
       fact:"Satellites enabled fast long-distance communication and live international broadcasts." },
  18:{ year:"1960s", question:"Which medical technology helped doctors perform complex heart surgeries by circulating blood during operations?",
       options:["Heart-lung machine","Thermometer","Stethoscope"], answer:"Heart-lung machine",
       fact:"Heart-lung machines made many open-heart surgeries possible." },
  19:{ year:"1971", question:"Which invention (introduced in 1971) is often considered the first widely used microprocessor?",
       options:["CD player","GPS receiver","Intel 4004"], answer:"Intel 4004",
       fact:"The Intel 4004 helped start the microprocessor revolution in computing." },
  20:{ year:"1969", question:"Why was the Moon landing considered a major technological achievement?",
       options:["It proved cars could fly","It demonstrated advanced engineering and computing","It made video games instantly popular"],
       answer:"It demonstrated advanced engineering and computing",
       fact:"The Moon landing required breakthroughs in rockets, materials, and onboard computers." }
};

const LEVEL_1_END = 10;
const TOTAL_QUESTIONS = Object.keys(QUESTIONS).length;

// -------------------------
// GAME STATE
// -------------------------
let level = 1;
let qnum = 1;
let score = 0;
let lives = 3;

const app = document.getElementById("app");

function renderStart() {
  app.innerHTML = `
    <div class="center">
      <h1>Time Travel Challenge — 1960s–1970s</h1>
      <div>
        <span class="pill">2 levels</span>
        <span class="pill">20 questions</span>
        <span class="pill">3 lives</span>
      </div>
      <p style="font-size:16px; margin-top:16px;">
        Level 1: Pop Culture (easier)<br/>
        Level 2: Advancing Technology (harder)<br/><br/>
        You have 3 lives. 3 wrong answers → Game Over.
      </p>
      <button class="btn" id="startBtn">Start Game</button>
    </div>
  `;
  document.getElementById("startBtn").onclick = renderQuestion;
}

function renderQuestion() {
  const data = QUESTIONS[qnum];
  level = (qnum <= LEVEL_1_END) ? 1 : 2;

  app.innerHTML = `
    <div class="center">
      <h1>LEVEL ${level} — Question ${qnum} (Year: ${data.year})</h1>
      <div class="status">Lives: <b>${lives}</b> &nbsp; | &nbsp; Score: <b>${score}</b></div>
      <div class="question">${data.question}</div>
    </div>
    <div id="options"></div>
  `;

  const optionsDiv = document.getElementById("options");
  data.options.forEach(opt => {
    const b = document.createElement("button");
    b.className = "btn";
    b.textContent = opt;
    b.onclick = () => checkAnswer(opt);
    optionsDiv.appendChild(b);
  });
}

function checkAnswer(chosen) {
  const data = QUESTIONS[qnum];
  const correct = data.answer;

  if (chosen === correct) {
    score += 10;
    alert(`Correct!\n\n${data.fact}\n\n+10 points`);
  } else {
    lives -= 1;
    alert(`Wrong!\n\nThe correct answer was: ${correct}\n\nLives left: ${lives}`);
    if (lives <= 0) return renderGameOver();
  }

  nextStep();
}

function nextStep() {
  if (qnum === LEVEL_1_END) {
    qnum += 1; // go to Q11
    return renderLevelComplete();
  }

  if (qnum < TOTAL_QUESTIONS) {
    qnum += 1;
    return renderQuestion();
  }

  return renderEnd();
}

function renderLevelComplete() {
  app.innerHTML = `
    <div class="center">
      <h1 class="green">LEVEL 1 COMPLETE!</h1>
      <p style="font-size:18px;">Next up: LEVEL 2 — Advancing Technology<br/>(These questions are harder!)</p>
      <p class="status">Score: <b>${score}</b> &nbsp; | &nbsp; Lives Left: <b>${lives}</b></p>
      <button class="btn" id="lvl2">Start Level 2</button>
    </div>
  `;
  document.getElementById("lvl2").onclick = renderQuestion;
}

function renderGameOver() {
  app.innerHTML = `
    <div class="center">
      <h1 class="red">GAME OVER</h1>
      <p style="font-size:18px;">You lost all 3 lives.<br/>Final score: <b>${score}</b></p>
      <button class="btn" id="restart">Restart</button>
    </div>
  `;
  document.getElementById("restart").onclick = reset;
}

function renderEnd() {
  const win = score >= 140; // 14 correct * 10
  app.innerHTML = `
    <div class="center">
      <h1>Time Travel Complete!</h1>
      <p style="font-size:22px;">Final Score: <b>${score}</b></p>
      <p style="font-size:18px;">
        ${win ? "You win! You mastered pop culture and tech history!" : "Nice try—play again and improve your score!"}
      </p>
      <button class="btn" id="again">Play Again</button>
    </div>
  `;
  document.getElementById("again").onclick = reset;
}

function reset() {
  level = 1; qnum = 1; score = 0; lives = 3;
  renderStart();
}

renderStart();