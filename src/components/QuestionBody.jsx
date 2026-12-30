import { useEffect,useState } from 'react';
import CodeEditor from './CodeEditor.jsx';
import Icon from './Icon.jsx';
import {PencilRing} from './Notebook.jsx';
export default function QuestionBody({question,answer,onAnswer,disabled,feedback}) {
  const [blocks,setBlocks]=useState([]);
  useEffect(()=>{setBlocks([]);},[question.id]);
  const parts=question.prompt.split('\n\n');
  if (question.type === 'code')
    return (
      <>
        <h1 className="question-prompt">{parts[0]}</h1>
        <CodeEditor question={question} disabled={disabled} onPassChange={onAnswer} />
      </>
    );
  return (
    <>
      <h1 className="question-prompt">{parts[0]}</h1>
      {(question.code || parts.slice(1).join('\n\n')) && (
        <pre className="code-block" translate="no" tabIndex={0} role="region" aria-label="Question code">
          <code>{question.code || parts.slice(1).join('\n\n')}</code>
        </pre>
      )}
      {question.type === 'reorder' ? (
        <div className="reorder">
          <p className="question-instruction">Select the lines in order. Select a line again to remove it.</p>
          <div className="ordered-blocks" role="group" aria-label="Your code order">
            {feedback && !feedback.correct && <PencilRing/>}
            {blocks.length ? (
              blocks.map((blockIndex, position) => (
                <button
                  key={blockIndex}
                  className="code-chip"
                  disabled={disabled}
                  onClick={() => {
                    const next = blocks.filter((i) => i !== blockIndex);
                    setBlocks(next);
                    onAnswer(next.map((i) => question.blocks[i]));
                  }}
                >
                  <span>{position + 1}</span>
                  <code translate="no">{question.blocks[blockIndex]}</code>
                  <span className="sr-only">Remove line</span>
                  <Icon name="close" size={16} />
                </button>
              ))
            ) : (
              <span className="empty-code">Select the first line</span>
            )}
          </div>
          <div className="block-bank">
            {question.blocks.map((block, index) => (
              <button
                className="code-chip"
                disabled={disabled || blocks.includes(index)}
                key={index}
                onClick={() => {
                  const next = [...blocks, index];
                  setBlocks(next);
                  onAnswer(next.map((i) => question.blocks[i]));
                }}
              >
                <Icon name="code" size={17} />
                <code translate="no">{block}</code>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div
          className="answer-options"
          role="group"
          aria-label={question.type === 'predict' ? 'Choose the output' : 'Choose your answer'}
        >
          {question.options.map((option, index) => {
            const value = question.type === 'fill' ? option : index;
            return (
              <button
                key={index}
                className={`answer-option ${answer === value ? 'selected' : ''}`}
                disabled={disabled}
                aria-pressed={answer === value}
                onClick={() => onAnswer(value)}
              >
                <span className="answer-key">{String.fromCharCode(65 + index)}</span>
                <code>{option}{answer === value && feedback && !feedback.correct && <PencilRing/>}</code>
                {answer === value && <Icon name={feedback ? feedback.correct ? 'check' : 'close' : 'dot'} size={22} />}
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}
