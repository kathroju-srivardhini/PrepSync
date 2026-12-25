import {useState} from 'react';
import questionBank from "../Data/QuestionBank";
// Fisher-Yates shuffle
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const randomIdx = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[randomIdx]] =
            [shuffled[randomIdx], shuffled[i]]; //swapping elements
    }
    return shuffled;
}

// Shuffle options without changing the correct answer
function shuffleOptions(question) {
    return {
        ...question,
        options: shuffleArray(question.options)
    };
}

// Generate five random questions and shuffle their options
function generateRandomQuestions(topicData, previousQuestions = []) {
    if (!topicData || !topicData.questions?.length) {
        return [];
    }
    const previousQuestionTexts = new Set(
        previousQuestions.map(question => question.question)
    );

    const unusedQuestions = topicData.questions.filter(
        question => !previousQuestionTexts.has(question.question)
    );

    const availableQuestions =
        unusedQuestions.length >= 5
            ? unusedQuestions
            : topicData.questions;
    return shuffleArray(availableQuestions)
        .slice(0, 5)
        .map(shuffleOptions);
}
function Assessment({career,topic, onPass, onBack}){
    const topicData=questionBank.find(
        (item)=> item.career===career && item.topic===topic
    );
    const [assQuestions,setAssQuestions]=useState(()=>{
        return generateRandomQuestions(topicData);
    });

    const [currentQuestionIndex,setCurrentQuestionIndex]=useState(0);
    const currentQuestion=assQuestions[currentQuestionIndex];
    const [userAnswers,setUserAnswers]=useState(Array(assQuestions.length).fill(null));
    const [result, setResult]=useState(null);
    const handleSubmit=()=>{
        const correctAnswers=assQuestions.filter(
        (question,index)=>question.answer===userAnswers[index]
    );
    const score=correctAnswers.length;
    const percentage=(score/assQuestions.length)*100;
    const passed=percentage>=80;
    setResult({
        score:score,
        percentage:percentage,
        passed:passed,
        review:assQuestions.map((question,index)=>{
            return {
                question:question.question,
                yourAnswer: userAnswers[index],
                correctAnswer: question.answer,
                isCorrect: question.answer===userAnswers[index]
            };
        }
    )
    });
    }
    // Handle missing topics safely
    if (!topicData || assQuestions.length === 0) {
        return (
            <div>
                <h3>Assessment unavailable</h3>
                <p>
                    Questions for this topic are not available yet.
                    Please try another topic.
                </p>
                <button onClick={onBack}>Back</button>
            </div>
        );
    }

    return(
        <div>
            {!result && (
                <>
                <h3> Question {currentQuestionIndex + 1} of {assQuestions.length}
                </h3>
            <h3>{currentQuestion.question}</h3>
            <ul>
                {
                    currentQuestion.options.map((option,index)=>(
                      <li key={index}>
                        <input type="radio" name="option" value={option}
                        checked={userAnswers[currentQuestionIndex]===option}
                        onChange={()=>setUserAnswers(prevAnswers=>{
                           const updatedArray=[...prevAnswers];
                           updatedArray[currentQuestionIndex]=option;
                              return updatedArray;
                        })}
                           />
                           {option}
                      </li>
                    ))
                }
            </ul>
            <button
            disabled={currentQuestionIndex===0}
            onClick={()=>{
                setCurrentQuestionIndex(prevIndex=>{
                    return prevIndex-1;
                });
            }}
            >Previous</button>
            {currentQuestionIndex<assQuestions.length-1 && (
            <button
            disabled={userAnswers[currentQuestionIndex]===null}
            onClick={()=>{
                return (
                setCurrentQuestionIndex(prevIndex=>{
                    if(prevIndex===assQuestions.length-1){
                        return prevIndex;
                    }
                    else{
                        return prevIndex+1;
                    }
                })
            );
            }}
            >Next</button>
            )}
            {currentQuestionIndex===assQuestions.length-1 && (
                <button 
                disabled={userAnswers[currentQuestionIndex]===null}
                onClick={handleSubmit}>Submit</button>
            )}
                </>
            )}
            {result && (
        <div>
            <h3>Assessment Result</h3>
            <h2>{result.percentage}%</h2>
            <p>{result.score}/{assQuestions.length} correct</p>
            <p>{result.passed ? "Passed" : "Failed"}</p>
            <h3>Review Answers</h3>
            <ul>
                {result.review.map((item,index)=>(
                    <li key={index}>
                        <p><strong>Question:</strong> {item.question}</p>
                        <p><strong>Your Answer:</strong> {item.yourAnswer || "Not answered"}</p>
                        <p><strong>Correct Answer:</strong> {item.correctAnswer}</p>
                        <p><strong>Status:</strong> {item.isCorrect ? "Correct" : "Incorrect"}</p>
                    </li>
                ))}
            </ul>
        </div>
         )}
         {result?.passed && (
            <button onClick={onPass}>Proceed</button>
         )
        }
         {result && !result.passed && (
            <>
            <button onClick={()=>{
                const newQuestions = generateRandomQuestions(
                 topicData,
                 assQuestions
           );
                setAssQuestions(newQuestions);
                setCurrentQuestionIndex(0);
                setUserAnswers(Array(newQuestions.length).fill(null));
                setResult(null);
            }}
            >Retake Assessment</button>
            <button onClick={onBack}>Back</button>
            </>
         )}
        </div>
    );
}
export default Assessment;