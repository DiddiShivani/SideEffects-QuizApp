import { useState } from "react";

import QuestionTimer from "./QuestionTimer.jsx"
import Answers from "./Answers.jsx"
import QUESTIONS from '../questions.js'

export default function Question({key,onSelectAnswer, index, onSkipAnswer }) {

    const [answer,setAnswer] = useState({
        selectedAnswer:'',
        isCorrect:null
    })
    const currentQuestion = QUESTIONS[index];

    function handleSelectAnswer(answer){
        setAnswer({
            selectedAnswer:answer,
            isCorrect:null
        })

        setTimeout(()=>{
            setAnswer({
                selectedAnswer: answer,
                isCorrect: QUESTIONS[index].answers[0]===answer
            })

        setTimeout(()=>{
            onSelectAnswer(answer);
        },2000)
        },1000)

    }

    let answerState = ''
    if(answer.selectedAnswer){
        answerState = answer.isCorrect?"correct":"wrong"
    }

    return (
        <div id="question">
            <QuestionTimer timeout={10000} onTimeOut={onSkipAnswer} />
            <h2>{currentQuestion.text}</h2>
            <Answers
                answers={currentQuestion.answers}
                selectedAnswer={answer.selectedAnswer}
                answerState={answer.selectedAnswer && answer.isCorrect !== null
                    ? (answer.isCorrect ? 'correct' : 'wrong')
                    : answer.selectedAnswer ? 'answered' : ''}
                onSelect={handleSelectAnswer}
            />
        </div>
    );
}