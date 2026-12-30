import { getDailyXP, getLevel, getLessonStatus, buyFreeze } from '../lib/progress.js';
import { getCourseMistakes, getNextLesson } from '../lib/curriculum.js';
import { AnimationControl, useLaneMotion } from './Motion.jsx';
import Icon from './Icon.jsx';
import CoursePicker from './CoursePicker.jsx';
import { LessonMark, Lane, LoopNote } from './Notebook.jsx';

function PathNode({ lesson, index, number, status, onStart }) {
  const locked = status === 'locked',
    done = status === 'done';
  return (
    <li className={`path-row row-${index % 2} ${status}`}>
      <Lane done={done} />
      {status === 'current' && (
        <div className="unit-loop">
          <LoopNote index={index} />
        </div>
      )}
      <button
        className="node-cluster"
        disabled={locked}
        aria-current={status === 'current' ? 'step' : undefined}
        onClick={() => onStart(lesson)}
      >
        <span className="lesson-node">
          <LessonMark state={status} number={number} />
        </span>
        <span className="node-copy">
          <span className="margin-index" aria-hidden="true">
            <code className="counter">i = {index}</code>
            {status === 'current' && (
              <span className="scribble">
                <svg
                  viewBox="0 0 48 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M46 4Q24 20 3 8M12 3 3 8 10 16" />
                </svg>
                {number === 0 ? 'start here' : 'next up'}
              </span>
            )}
          </span>
          <strong>{lesson.title}</strong>
          <span>
            <b>{lesson.questions.length}</b> questions ·{' '}
            {done ? (
              `Sticker ${String(number + 1).padStart(2, '0')}`
            ) : (
              <>
                <b>{lesson.xp}</b> XP
              </>
            )}
          </span>
        </span>
        <span className="sr-only">{locked ? 'Locked' : done ? 'Review lesson' : 'Current lesson'}</span>
      </button>
    </li>
  );
}

function Progress({ course, progress, updateProgress, onPractice, onAccount, install }) {
  const daily = getDailyXP(progress),
    level = getLevel(progress.totalXP);
  const mistakes = getCourseMistakes(progress, course).length;
  return (
    <aside className="progress-panel" id="progress" aria-label="Learning progress" tabIndex={-1}>
      <section className="daily-goal">
        <h2>
          <Icon name="target" />
          Daily goal
        </h2>
        <div className="daily-total">
          <strong>{daily}</strong> / {progress.dailyGoal} XP
        </div>
        <progress
          max={progress.dailyGoal}
          value={Math.min(daily, progress.dailyGoal)}
          aria-label={`${daily} of ${progress.dailyGoal} XP today`}
        />
        {daily >= progress.dailyGoal && <p>Daily goal checked off</p>}
        <div className="goal-options" role="group" aria-label="Daily XP goal">
          {[10, 20, 30].map((goal) => (
            <button
              key={goal}
              aria-pressed={progress.dailyGoal === goal}
              onClick={() => updateProgress((p) => ({ ...p, dailyGoal: goal }))}
            >
              {goal} XP
            </button>
          ))}
        </div>
      </section>
      <section>
        <h2>
          <Icon name="trophy" />
          Level <b>{level.level}</b>
        </h2>
        <progress max="50" value={level.progressXP} aria-label="XP progress to next level" />
        <p>
          <b>{50 - level.progressXP}</b> XP to level <b>{level.level + 1}</b>
        </p>
      </section>
      <section>
        <h2>
          <Icon name="refresh" />
          Mistakes
        </h2>
        <p>
          {mistakes
            ? `${mistakes} question${mistakes === 1 ? '' : 's'} to review in ${course.language}.`
            : 'No bugs in the queue.'}{' '}
          Two correct answers clear a miss.
        </p>
        <button className="button secondary" onClick={onPractice} disabled={!mistakes}>
          Review mistakes
          <Icon name="arrow" size={18} />
        </button>
      </section>
      <section>
        <h2>
          <Icon name="snow" />
          Streak freeze
        </h2>
        <p>
          {progress.freezes ? 'One day off won’t break your loop.' : 'Use 50 XP to cover one missed day.'}
        </p>
        {!progress.freezes && (
          <button
            className="text-button"
            disabled={progress.totalXP < 50}
            onClick={() => updateProgress(buyFreeze)}
          >
            Buy freeze · 50 XP
          </button>
        )}
      </section>
      <div className="rail-settings">
        <button className="text-button" onClick={() => updateProgress((p) => ({ ...p, muted: !p.muted }))}>
          <Icon name={progress.muted ? 'mute' : 'sound'} size={18} />
          {progress.muted ? 'Sound off' : 'Sound on'}
        </button>
        {install.canInstall && (
          <button className="text-button" onClick={install.install}>
            <Icon name="download" size={18} />
            Install app
          </button>
        )}
        <button className="text-button" onClick={onAccount}>
          <Icon name="cloud" size={18} />
          Account &amp; sync
        </button>
        <a href="/privacy">Privacy</a>
        <AnimationControl />
      </div>
    </aside>
  );
}

export default function Home({
  course,
  courses,
  onCourseChange,
  progress,
  onStart,
  onPractice,
  onAccount,
  updateProgress,
  install,
}) {
  const lessons = course.units.flatMap((u) => u.lessons);
  const next = getNextLesson(progress, course);
  const journey = useLaneMotion(course, next?.id);
  const count = lessons.filter((l) => progress.completed[l.id]).length;

  return (
    <div className="workspace">
      <div className="journey" ref={journey}>
        <div className="path-heading">
          <div>
            <h1 className="sr-only">{course.language} path</h1>
            <div className="course-title">
              <span aria-hidden="true">
                {course.language}
                <Icon name="down" />
              </span>
              <CoursePicker courses={courses} course={course} onChange={onCourseChange} />
            </div>
            <p>
              <b>{count}</b> of <b>{lessons.length}</b> lessons done
            </p>
          </div>
          <button className="button continue-button" onClick={() => onStart(next || lessons[0])}>
            {next ? 'Continue' : 'Review'}
            <Icon name="arrow" />
          </button>
        </div>
        {course.units.map((unit, unitIndex) => {
          const unitDone = unit.lessons.filter((l) => progress.completed[l.id]).length;
          const locked = getLessonStatus(progress, course, unit.lessons[0].id) === 'locked';
          return (
            <section
              className={`unit ${locked ? 'unit-locked' : ''}`}
              key={unit.id}
              aria-labelledby={`unit-title-${unit.id}`}
            >
              <div className="unit-heading">
                <div>
                  <h2 id={`unit-title-${unit.id}`}>
                    <span>
                      Unit <b>{String(unitIndex + 1).padStart(2, '0')}</b>
                    </span>{' '}
                    {unit.title}
                  </h2>
                  <p>{unit.description}</p>
                </div>
                <span className={unitDone === unit.lessons.length ? 'unit-count signed' : 'unit-count'}>
                  <span className="difficulty">{unit.level}</span>
                  {locked && <Icon name="lock" size={16} />}
                  {unitDone === unit.lessons.length && <Icon name="check" size={18} />}
                  <b>
                    {unitDone}/{unit.lessons.length}
                  </b>
                  <span className="sr-only"> lessons completed</span>
                </span>
              </div>
              <div className="path-map">
                <ol className="lesson-path">
                  {unit.lessons.map((lesson, index) => (
                    <PathNode
                      key={lesson.id}
                      lesson={lesson}
                      index={index}
                      number={lessons.indexOf(lesson)}
                      status={getLessonStatus(progress, course, lesson.id)}
                      onStart={onStart}
                    />
                  ))}
                </ol>
              </div>
            </section>
          );
        })}
      </div>
      <Progress {...{ course, progress, updateProgress, onPractice, onAccount, install }} />
    </div>
  );
}
