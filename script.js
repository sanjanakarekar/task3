const questions =[
     {
          question: "Which planet is known as the Red Planet?",
          answers: [
               { text:"Venus", correct: false},
               { text:"Mars", correct: true},
               { text:"Jupiter", correct: false},
               { text:"Saturn", correct: false},
          ]
     },
      {
          question: "Which is the largest ocean in the world? ",
          answers: [
               { text:"Atlantic Ocean", correct: false},
               { text:"Indian Ocean", correct: false},
               { text:"Pacific Ocean", correct: true},
               { text:"Arctic Ocean", correct: false},
          ]
     },
      {
          question: "Which is the smallest continent in the world? ",
          answers: [
               { text:"Africa", correct: false},
               { text:"Australia", correct: true},
               { text:"Europe", correct: false},
               { text:"Antarctica", correct: false},
          ]
     },
      {
          question: "Which is the longest river in the world? ",
          answers: [
               { text:"Amazon River", correct: false},
               { text:"Nile River", correct: true},
               { text:"Ganga River", correct: false},
               { text:"Mississippi River", correct: false},
          ]
     },
      {
          question: "Who wrote the National Anthem of India? ",
          answers: [
               { text:"Rabindranath Tagore", correct: true},
               { text:"Bankim Chandra Chatterjee", correct: false},
               { text:"Sarojini Naidu", correct: false},
               { text:"Subramania Bharati", correct: false},
          ]
     },
      {
          question: "Which gas is most abundant in the Earth atmosphere? ",
          answers: [
               { text:"Oxygen", correct: false},
               { text:"Carbon dioxide", correct: false},
               { text:"Nitrogen", correct: true},
               { text:"Hydrogen", correct: false},
          ]
     },
      {
          question: "Which is the largest animal in the world?",
          answers: [
               { text:"Elephant", correct: false},
               { text:"Blue Whale", correct: true},
               { text:"Giraffe", correct: false},
               { text:"Shark", correct: false},
          ]
     },
      {
          question: "Which Indian city is called the Pink City? ",
          answers: [
               { text:"Mumbai", correct: false},
               { text:"Jaipur", correct: true},
               { text:"Delhi", correct: false},
               { text:" Udaipur" , correct: false},
          ]
     },
      {
          question: "Who was the first man to step on the Moon? ",
          answers: [
               { text:"Yuri Gagarin", correct: false},
               { text:"Neil Armstrong", correct: true},
               { text:"Rakesh Sharma", correct: false},
               { text:"Buzz Aldrin", correct: false},
          ]
     },
      {
          question: "Which is the national flower of India? ",
          answers: [
               { text:"Rose", correct: false},
               { text:"Sunflower", correct: false},
               { text:"Lotus", correct: true},
               { text:"Jasmine", correct: false},
          ]
     }
];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton= document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;
function startQuiz(){
     currentQuestionIndex = 0;
     score =0;
     nextButton.innerHTML = "Next";
     showQuestion();
}
function showQuestion(){
     resetState();
     let currentQuestion = questions[currentQuestionIndex];
     let questionNo = currentQuestionIndex + 1;
     questionElement.innerHTML = questionNo + " . " + currentQuestion.
     question;

     currentQuestion.answers.forEach(answer => {
          const button = document.createElement("button");
          button.innerHTML = answer.text;
          button.classList.add("btn");
          answerButtons.appendChild(button);
          if(answer.correct){
               button.dataset.correct=answer.correct;
          }
          button.addEventListener("click",selectAnswer);
     });
}

function resetState(){
     nextButton.style.display = "none";
     while(answerButtons.firstChild){
          answerButtons.removeChild(answerButtons.firstChild);
     }
}
function selectAnswer(e){
     const selectedBtn = e.target;
     const isCorrect = selectedBtn.dataset.correct === "true";
     if(isCorrect){
          selectedBtn.classList.add("correct");
          score++;
     }
     else{
          selectedBtn.classList.add("incorrect");
     }
     Array.from(answerButtons.children).forEach(button => {
          if(button.dataset.correct === "true"){
               button.classList.add("correct");
          }
          button.disabled = true;
 });
     nextButton.style.display = "block";
     }
      function showScore(){
          resetState();
          questionElement.innerHTML = ` You scored ${score} out of ${questions.length}!`;
          nextButton.innerHTML = "Play Again";
          nextButton.style.display ="block";
      }
function  handleNextButton(){
     currentQuestionIndex++;
     if(currentQuestionIndex < questions.length){
          showQuestion();
     }else{
          showScore();
     }
}
     nextButton.addEventListener("click", () =>{
          if(currentQuestionIndex < questions.length){
               handleNextButton();
          }else{
               startQuiz();
          }
          
     });

startQuiz();
