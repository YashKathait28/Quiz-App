import quizData from "./Component/questions";
import React, { useState } from "react";
import './App.css';

const App = () =>{
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const handleAnswerClick = (selectoption) => {
    const isCorrect = quizData[currentQuestion].correctAnswer === selectoption;
    setUserAnswers([...userAnswers, { question: currentQuestion,answer: selectoption}]);
    if (isCorrect) {
      setScore(score + 1);
    }

    setCurrentQuestion(currentQuestion + 1);
  }

  const restQuiz = () => {
    setCurrentQuestion(0);
    setUserAnswers([]);
    setScore(0);
  }


  return (
    <div className="quiz">
      {
        currentQuestion < quizData.length ? (
          <div>
            <h2>{quizData[currentQuestion].question}</h2>
            <ul>
              {quizData[currentQuestion].options.map((option, index) => (
                <li key= {index} onClick={() => {handleAnswerClick(option)}}>{option}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="complete">
            <h2>Quiz Completed!</h2>
            <p>Your Score:{score}/{quizData.length}</p>
            <button onClick={restQuiz}>Reset</button>
          </div>
        )
      }
    </div>
  );
}

export default App;