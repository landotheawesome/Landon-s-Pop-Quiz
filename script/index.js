let score = 0;

alert("Using your computer keyboard, answer the following questions!");

function userAnswer(question) {
  return prompt(question);
}

const questionA = "How many humps does a camel have? A. 3 | B. 2 | C. 4";
const answerA = userAnswer(questionA);

const questionB =
  "How many of the letter 'e' are in the word 'seventeen'? A. 1 | B. 3 | C. 4";
const answerB = userAnswer(questionB);

const questionC =
  "What's the only country without universal health care? A. Brazil | B. Botswana | C. United States";
const answerC = userAnswer(questionC);

// alert("Your answers were: " + answerA + " " + answerB + " " + answerC);

function checkQuestion(answer, correctAns) {
  if (answer == correctAns) {
    return score + 1;
  } else answer != correctAns;
  {
    return score;
  }
}

const correctAnsA = "B";
const correctAnsB = "C";
const correctAnsC = "C";

// const resultA = checkQuestion(answerA, correctAnsA);
// alert("The answer is: " + resultA);

const results =
  checkQuestion(answerA, correctAnsA) +
  checkQuestion(answerB, correctAnsB) +
  checkQuestion(answerC, correctAnsC);
// alert(results);

if (results == 3) {
  alert("You got 0 questions wrong!");
} else if (results == 2) {
  alert("You only got 1 question wrong!");
} else if (results == 1) {
  alert("You got 2 questions wrong.");
} else if (results == 0) {
  alert("You got them all wrong...");
}

// still need to check if it's a letter and validate its score
// need logic to validate if answer is true
//For the pop quiz:
// need:
// input - answers
// logic engine - check answers, answr validation, calculate score
// output - give them a msg related to score

// state of score - initial value?
// the idea is to use pure javascript
// prompt () | a function that only works on the front end
