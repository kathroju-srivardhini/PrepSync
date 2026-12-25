import learningResources from "../Data/LearningResources.js";
function LearningPage({career, topic, selectedLanguage, onLanguageSelect, onBack}){
    const topicData=learningResources[career]?.[topic]??learningResources[topic];
    console.log("Topic:", topic);
console.log("Career:", career);
console.log("Language data:", topicData?.languageSpecific);
console.log("Java resources:", topicData?.languageSpecific?.Java);
    if(!topicData){
        return (
        <div>
        <p>Topic resources are not available yet!</p>
        <button onClick={onBack}>Back to Roadmap</button>
        </div>
        );
    }
    return(
        <div>
            <button onClick={onBack}>Back to Roadmap</button>
            <h2>{topic}</h2>
            <p>{topicData.description}</p>
            {(topicData.options || topicData.languageSpecific) && (
        <div>
            <h3>{topicData.optionsLabel ?? "Choose a Programming Language"}</h3>
            {selectedLanguage && (
                <p>Selected: <b>{selectedLanguage}</b></p>
            )}
            <ul>
                {(topicData.options?.map(o=>o.name)??Object.keys(topicData.languageSpecific)).map((language, index)=>(
                    <li key={index}>
                        <button onClick={()=>onLanguageSelect(language)}>{language}</button>
                    </li>
                ))}
            </ul>
        </div>
        )}
        {topicData.languageSpecific && topicData.languageSpecific[selectedLanguage] && (
            topicData.languageSpecific[selectedLanguage].map((resource, index)=>(
                <div key={index}>
                    <h4>{resource.title}</h4>
                    <p>{resource.type}</p>
                    <p>{resource.purpose}</p>
                    <a href={resource.url} target="_blank" rel="noopener noreferrer">Open the Resource</a>
                </div>
            ))
       )}
       {topicData.resources && (
        topicData.resources.map((resource, index)=>(
            <div key={index}>
                <h4>{resource.title}</h4>
                    <p>{resource.type}</p>
                    <p>{resource.purpose}</p>
                    <a href={resource.url} target="_blank" rel="noopener noreferrer">Open the Resource</a>
            </div>
        ))
       )}
        {topicData.languageSpecific && !selectedLanguage &&(
        <p>Please select a programming language!</p>
        )}
        </div>
    );
}
export default LearningPage;