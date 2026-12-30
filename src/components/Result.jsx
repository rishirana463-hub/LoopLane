import { useEffect, useRef } from 'react';
import { EarnedXP, useStickerAward } from './Motion.jsx';
import Icon from './Icon.jsx';
import { Print } from './Notebook.jsx';

export default function Result({ course, completed, result, onHome, onNext }) {
  const { xpEarned, perfect, leveledUp, levelAfter, lesson, wrong } = result;
  const unit = course.units.find((u) => u.lessons.some((item) => item.id === lesson.id));
  const index = unit?.lessons.findIndex((item) => item.id === lesson.id);
  const unitComplete =
    !!unit && index === unit.lessons.length - 1 && unit.lessons.every((item) => completed[item.id]);
  const number = course.units.flatMap((u) => u.lessons).findIndex((item) => item.id === lesson.id);
  useStickerAward(lesson.id, completed[lesson.id]?.attempts);
  const heading = useRef(null);
  useEffect(() => {
    heading.current?.focus();
  }, []);
  return (
    <main className="result-screen">
      <Print index={index} number={number} unitComplete={unitComplete} practice={lesson.practice} />
      <h1 ref={heading} tabIndex={-1}>
        {lesson.practice ? 'Review complete' : unitComplete ? 'Unit complete' : 'Lesson complete'}
      </h1>
      <p>
        {lesson.title} · <b>{lesson.questions.length - wrong}</b> of <b>{lesson.questions.length}</b> correct
      </p>
      <dl className="result-stats">
        <div>
          <dt>XP earned</dt>
          <dd>
            +<EarnedXP value={xpEarned} />
          </dd>
        </div>
        <div>
          <dt>Accuracy</dt>
          <dd>{Math.round(((lesson.questions.length - wrong) / lesson.questions.length) * 100)}%</dd>
        </div>
      </dl>
      {perfect && (
        <p className="bonus">
          <Icon name="check" />
          No missed checks · <b>5 XP</b> bonus included
        </p>
      )}
      {leveledUp && (
        <div className="level-celebration" role="status">
          <Icon name="trophy" />
          Level {levelAfter} unlocked
        </div>
      )}
      <button className="button" onClick={onNext}>
        Continue
        <Icon name="arrow" />
      </button>
      <button className="text-button" onClick={onHome}>
        Back to lessons
      </button>
    </main>
  );
}
