import { useEffect, useId, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import CoursePicker from './CoursePicker.jsx';
import {SketchBug} from './Notebook.jsx';
export default function Onboarding({goal,onGoal,onDone,onSignIn,course,courses,onCourseChange}) {
  const firstLesson=course.units[0].lessons[0];
  const [step,setStep]=useState(0);
  const backdrop = useRef(null);
  const panel = useRef(null);
  const primary = useRef(null);
  const headingId = useId();
  useEffect(() => {
    const previous = document.activeElement;
    const background = [...backdrop.current.parentElement.children]
      .filter(element => element !== backdrop.current)
      .map(element => ({ element, inert: element.inert }));
    for (const item of background) item.element.inert = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    primary.current?.focus();
    const trapFocus = event => {
      if (event.key !== 'Tab') return;
      const elements = [...panel.current.querySelectorAll('a[href],button,input,select,textarea,[tabindex]')]
        .filter(element => !element.disabled && element.tabIndex >= 0 && element.getClientRects().length);
      const first = elements[0], last = elements.at(-1);
      if (!first) { event.preventDefault(); panel.current.focus(); return; }
      if (!panel.current.contains(document.activeElement)) { event.preventDefault(); first.focus(); return; }
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', trapFocus);
    return () => {
      document.removeEventListener('keydown', trapFocus);
      document.body.style.overflow = previousOverflow;
      for (const item of background) item.element.inert = item.inert;
      if (previous?.isConnected) previous.focus();
    };
  }, []);
  return (
    <div ref={backdrop} className="onboarding-backdrop">
      <section
        ref={panel}
        className="onboarding"
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        tabIndex={-1}
      >
        <div className="setup-header">
          <a className="brand" href="/" aria-label="Looplane">
            <img src="/logo.svg" width="36" height="36" alt="" />
            looplane
          </a>
          <span>
            Step <b>{step + 1} / 3</b>
          </span>
        </div>
        <div key={step} aria-live="polite" aria-atomic="true">
          {step !== 1 && <div className="setup-loop"><SketchBug/></div>}
          <h1 id={headingId}>{['Pick your first language', 'Set a daily goal', firstLesson.title][step]}</h1>
          <p>
            {
              [
                `Switch languages anytime. Each one keeps its own bookmark.`,
                'Finish lessons to earn XP. Adjust this goal from your path.',
                `Your first ${course.language} lesson has ${firstLesson.questions.length} questions. Check each answer to see why it works.`,
              ][step]
            }
          </p>
          {step === 0 && (
            <CoursePicker
              courses={courses}
              course={course}
              onChange={onCourseChange}
              label="Coding language"
              showLabel
            />
          )}
          {step === 1 && (
            <div className="onboarding-goals">
              {[10, 20, 30].map((value, i) => (
                <button key={value} aria-pressed={value === goal} onClick={() => onGoal(value)}>
                  <strong>{value} XP</strong>
                  <span>{['About 2 minutes', 'About 4 minutes', 'About 6 minutes'][i]}</span>
                  {value === goal && <Icon name="check" />}
                </button>
              ))}
            </div>
          )}
        </div>
        <button ref={primary} className="button" onClick={() => (step < 2 ? setStep(step + 1) : onDone())}>
          {['Continue', 'Set goal', 'Start lesson'][step]}
          <Icon name="arrow" size={19} />
        </button>
        <button type="button" className="text-button" onClick={onSignIn}>
          Already have an account? Sign in
        </button>
      </section>
    </div>
  );
}
