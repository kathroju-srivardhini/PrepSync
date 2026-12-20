import {useState} from 'react';
import questionBank from "../Data/QuestionBank";
function generateRandomQuestions(topicData){
    // const shuffledQuestions=[...topicData.questions].sort(()=>Math.random()-0.5);
    // return shuffledQuestions.slice(0,5);
    //Fisher yates shuffle algorithm
    const shuffledQuestions=[...topicData.questions];
    for(let i=shuffledQuestions.length-1;i>0; i--){
        let randomidx=Math.floor(Math.random()*(i+1));
        let temp=shuffledQuestions[i];
        shuffledQuestions[i]=shuffledQuestions[randomidx];
        shuffledQuestions[randomidx]=temp;
}
return shuffledQuestions.slice(0,5);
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
    const [userAnswers,setUserAnswers]=useState(Array(5).fill(null));
    const [result, setResult]=useState(null);
    const handleSubmit=()=>{
        const correctAnswers=assQuestions.filter(
        (question,index)=>question.answer===userAnswers[index]
    );
    const score=correctAnswers.length;
    const percentage=(score/assQuestions.length)*100;
    const passed=percentage>=70;
    setResult({
        score:score,
        percentage:percentage,
        passed:passed
    });
    }
    return(
        <div>
            {!result && (
                <>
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
        </div>
         )}
         {result?.passed && (
            <button onClick={onPass}>Proceed</button>
         )
        }
         {result && !result.passed && (
            <>
            <button onClick={()=>{
                setAssQuestions(generateRandomQuestions(topicData));
                setCurrentQuestionIndex(0);
                setUserAnswers(Array(5).fill(null));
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