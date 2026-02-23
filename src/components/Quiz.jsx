import { useState, useCallback } from 'react';
import QUESTIONS from '../questions.js';
import quizCompleteImg from '../assets/quiz-complete.png';
import Question from './Question.jsx';

export default function Quiz() {
    const [userAnswers, setUserAnswers] = useState([]);

    const activeQuestionIndex = userAnswers.length;
    const isQuizFinished = activeQuestionIndex === QUESTIONS.length;

    const handleSelectAnswer = useCallback(
        function handleSelectAnswer(answer) {
            setUserAnswers((prevUserAnswers)=>{
                return [...prevUserAnswers,answer]
            })
        },

        []
    );

    const handleSkipAnswer = useCallback(
        () => handleSelectAnswer(null),
        [handleSelectAnswer]
    );

    if (isQuizFinished) {
        return (
            <div id="summary">
                <img src={quizCompleteImg} alt="Quiz Complete" />
                <h2>Quiz Finished!</h2>
            </div>
        );
    }

    return (
        <div id="quiz">
            <Question
                key={activeQuestionIndex}   // React uses this to reset the component
                index={activeQuestionIndex} // YOUR CODE uses this to find the question text
                onSelectAnswer={handleSelectAnswer}
                onSkipAnswer={handleSkipAnswer}
            />
        </div>
    );
}