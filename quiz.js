 
var quizQuestions = [
  { question: "Number of days in week(number)", answer: "7" },
  { question: "Number of months in year(number)", answer: "12" },
  { question: "What is 12464*0?", answer: "0" },
  { question: "Which planet is known as the Red Planet?", answer: "Mars" },
  { question: "What does HTML stand for?", answer: "HyperText Markup Language" },
  { question: "Dwarf planet in our solar system?", answer: "pluto" }
];


function normalize(text) {
  return text.toLowerCase().trim();
}


function runQuiz() {
  var score = 0;

  for (var i = 0; i < quizQuestions.length; i++) {
    var current = quizQuestions[i];
    var response = prompt("Question " + (i + 1) + " of " + quizQuestions.length + ":\n" + current.question);

    if (response === null) {
      response = "";
    }

    if (normalize(response) === normalize(current.answer)) {
      score++;
      alert("Correct!");
    } else {
      alert("Wrong! The correct answer is: " + current.answer);
    }
  }

  alert("Quiz finished! Your score is " + score + " out of " + quizQuestions.length + ".");
}

runQuiz();