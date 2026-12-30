import { useState,useEffect,useCallback } from 'react';
import { loseHeart,recordMistake,markMistakeCorrect } from '../lib/progress.js';
import { playFeedback } from '../lib/feedback.js';
import {LoopNote,Registers,PeekingBug} from './Notebook.jsx';
import QuestionBody from './QuestionBody.jsx';
import QuestionReport from './QuestionReport.jsx';
import Modal from './Modal.jsx';
import Icon from './Icon.jsx';
export default function LessonScreen({lesson,progress,updateProgress,onComplete,onExit,onOut}) {
  const [index,setIndex]=useState(0),[answer,setAnswer]=useState(null),[feedback,setFeedback]=useState(null),[wrong,setWrong]=useState(0),[exit,setExit]=useState(false);
  const question=lesson.questions[index];
  const closeExit=useCallback(()=>setExit(false),[]);
  useEffect(()=>{document.getElementById('question-heading')?.focus();},[index]);
  const isReady=question.type==='code'?answer===true:question.type==='reorder'?Array.isArray(answer)&&answer.length===question.blocks.length:answer!==null;
  function check() {
    if(!isReady||feedback) return;
    const correct=question.type==='code'?answer===true:question.type==='reorder'?JSON.stringify(answer)===JSON.stringify(question.answer):answer===question.answer;
    playFeedback(correct,progress.muted);
    if(correct) updateProgress(p=>markMistakeCorrect(p,question.id));
    else {
      setWrong(w=>w+1);
      const afterLoss=recordMistake(loseHeart(progress),question.id);
      updateProgress(afterLoss);
      if(afterLoss.hearts===0){onOut(lesson);return;}
    }
    setFeedback({correct,explanation:question.explanation});
  }
  function next() {
    if(index===lesson.questions.length-1){onComplete(lesson,wrong);return;}
    setIndex(i=>i+1);setAnswer(null);setFeedback(null);
  }
  return (
    <div className="lesson-screen">
      <div className="lesson-loop"><LoopNote variable="q" index={index + 1}/></div>
      <div className="lesson-top">
        <button className="icon-button" aria-label="Exit lesson" onClick={() => setExit(true)}>
          <Icon name="close" />
        </button>
        <Registers questions={lesson.questions} index={index} checked={!!feedback} />
        <span className="lesson-hearts" aria-label={`${progress.hearts} hearts remaining`}>
          <Icon name="heart" />
          {progress.hearts}
        </span>
      </div>
      <div className="lesson-content">
        <div className="question-meta">
          <span>{lesson.title}</span>
          <PeekingBug/>
          <span>
            Question{' '}
            <b>
              {index + 1} / {lesson.questions.length}
            </b>
          </span>
        </div>
        {lesson.concept && (
          <details className="lesson-concept">
            <summary>Open notes and examples</summary>
            <p>{lesson.concept}</p>
            {lesson.examples?.map((example, i) => (
              <pre
                className="code-block"
                translate="no"
                tabIndex={0}
                role="region"
                aria-label="Code example"
                key={i}
              >
                <code>{example}</code>
              </pre>
            ))}
          </details>
        )}
        <div className="question-type" id="question-heading" tabIndex={-1}>
          <Icon name="lines" size={20} />
          {question.type === 'predict'
            ? 'Predict the output'
            : question.type === 'fill'
              ? 'Fill in the blank'
              : question.type === 'reorder'
                ? 'Order the lines'
                : question.type === 'code'
                  ? 'Write a function'
                  : 'Choose one answer'}
        </div>
        <div className={index ? "question-page turning" : "question-page"} key={`${question.id}:${index}`}>
          <QuestionBody feedback={feedback} question={question} answer={answer} onAnswer={setAnswer} disabled={!!feedback} />
        </div>
        <QuestionReport lesson={lesson} question={question} questionNumber={index + 1} />
      </div>
      <div className={`lesson-footer ${feedback ? (feedback.correct ? 'correct' : 'wrong') : ''}`}>
        <div className="lesson-footer-inner">
          {feedback ? (
            <div className="feedback" role="status">
              <span className="feedback-icon">
                <Icon name={feedback.correct ? "check" : "close"} />
              </span>
              <div>
                <strong>{feedback.correct ? 'Correct' : <><span className="sr-only">Incorrect. </span>The fix</>}</strong>
                {!feedback.correct && (
                  <code className={question.type === "reorder" ? "fix multi" : "fix"} translate="no">
                    {question.type === 'reorder' ? question.answer.join('\n') : question.type === 'fill' ? question.answer : question.options?.[question.answer]}
                  </code>
                )}
                <p>{feedback.explanation}</p>
              </div>
            </div>
          ) : (
            <p className="check-hint">
              {question.type === 'code'
                ? isReady
                  ? 'All tests passed.'
                  : 'Run your code to test it.'
                : question.type === 'reorder'
                  ? 'Place every line before checking.'
                  : isReady
                    ? 'Answer pencilled in.'
                    : 'Choose an answer to continue.'}
            </p>
          )}
          <button
            className="button check-button"
            disabled={!feedback && !isReady}
            onClick={feedback ? next : check}
          >
            {feedback ? (index === lesson.questions.length - 1 ? 'Finish lesson' : 'Continue') : 'Check answer'}
            <Icon name="arrow" size={19} />
          </button>
        </div>
      </div>
      {exit && (
        <Modal title="Leave this lesson?" onClose={closeExit}>
          <h2>Leave this lesson?</h2>
          <p>You won’t earn XP for this lesson. Completed lessons stay saved.</p>
          <button className="button" onClick={closeExit}>
            Resume lesson
          </button>
          <button className="button secondary" onClick={onExit}>
            Leave lesson
          </button>
        </Modal>
      )}
    </div>
  );
}
