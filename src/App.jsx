import { useState,useEffect,useCallback } from 'react';
import { useProgress } from './lib/useProgress.js';
import { useInstall } from './lib/useInstall.js';
import { refreshProgress } from './lib/progress.js';
import { assembleCourses,getCourse,getCourseMistakes,getNextLesson } from './lib/curriculum.js';
import Home from './components/Home.jsx';
import TopBar from './components/TopBar.jsx';
import LessonScreen from './components/LessonScreen.jsx';
import Result from './components/Result.jsx';
import Onboarding from './components/Onboarding.jsx';
import AccountDialog from './components/AccountDialog.jsx';
import Icon from './components/Icon.jsx';
import PasswordRecovery from './components/PasswordRecovery.jsx';
import DeleteAccount from './components/DeleteAccount.jsx';

export default function App() {
  if(location.pathname==='/reset-password') return <PasswordRecovery/>;
  if(location.pathname==='/delete-account') return <DeleteAccount/>;
  return <LearningApp/>;
}

function LearningApp() {
  const requestedAccountMode=new URLSearchParams(location.search).get('account');
  const store=useProgress(), install=useInstall();
  const {progress,updateProgress}=store;
  const [courses,setCourses]=useState([]),[dataError,setDataError]=useState(false),[screen,setScreen]=useState('home'),[lesson,setLesson]=useState(null),[result,setResult]=useState(null),[account,setAccount]=useState(()=>['signin','reset'].includes(requestedAccountMode)),[message,setMessage]=useState('');
  useEffect(() => {
    if (install.needRefresh && screen === 'home' && !account && progress.onboarded) {
      location.reload();
    }
  }, [install.needRefresh, screen, account, progress.onboarded]);
  const course=getCourse(courses,progress.activeCourseId);
  const closeAccount=useCallback(()=>{const url=new URL(location.href);url.searchParams.delete('account');history.replaceState(null,'',url.pathname+url.search+url.hash);setAccount(false);},[]);
  useEffect(()=>{
    let live=true;
    const modules=import.meta.glob('./data/*.json', {import:'default'});
    Promise.all(Object.values(modules).map(load=>load())).then(assembleCourses).then(data=>{if(live)setCourses(data);}).catch(()=>{if(live)setDataError(true);});
    return()=>{live=false;};
  },[]);
  useEffect(()=>{window.scrollTo({top:0,behavior:'instant'});},[screen,course?.id]);
  function start(item) {
    const current=updateProgress(p=>refreshProgress(p));
    setLesson(item);setScreen(current.hearts?'lesson':'out');setMessage('');
  }
  function practice() {
    const questions=getCourseMistakes(progress,course);
    if(!questions.length){setMessage('No mistakes to review.');return;}
    const batch=Array.from({length:5},(_,i)=>questions[i%questions.length]);
    start({id:course.practice.id,title:'Mistake review',xp:course.practice.xp,questions:batch,practice:true});
  }
  function complete(item,wrong) {
    const earned=store.complete({lessonId:item.id,xp:item.xp,wrongAnswers:wrong,totalQuestions:item.questions.length,practice:!!item.practice});
    setResult({...earned,lesson:item,wrong});setScreen('result');
  }
  function nextLesson() {const next=getNextLesson(progress,course);if(next)start(next);else setScreen('home');}
  function changeCourse(activeCourseId) {
    if(!courses.some(item=>item.id===activeCourseId)) return;
    updateProgress(p=>({...p,activeCourseId}));setMessage('');
  }
  if(location.pathname==='/privacy') return <main className="privacy-page"><a className="brand" href="/"><img src="/logo.svg" alt=""/>looplane</a><h1>Privacy and progress</h1><p>Guest progress, daily goals, sound preferences, and missed-question IDs stay in your browser’s local storage. Clearing site data removes them.</p><p>If you choose an account, Supabase processes your email, authentication details, and learning progress so you can sign in and sync across devices. Google sign-in shares your Google identity with Supabase. Your password is handled by Supabase Auth.</p><p>Your coding exercise text runs only in an isolated browser worker. Looplane does not send that text to Supabase or another server. Cloud progress contains lesson IDs, scores, settings, and dates, never your code.</p><p>Vercel hosts the app and may process connection information in its hosting logs. Vercel Web Analytics collects aggregated page-view, device, browser, and referrer statistics without analytics cookies. Our integration removes URL query strings and fragments and sends no exercise code, answers, email addresses, account IDs, or learning progress. Analytics stays off when your browser signals Do Not Track or Global Privacy Control. Looplane uses no advertising trackers. Offline app files are cached on your device.</p><p>“Report a problem” opens your email app with the lesson and question identifiers. You can review and edit the draft before sending it; Looplane does not send it automatically.</p><p>You can sign out through Account. To request removal of your account and cloud progress, visit <a className="privacy-contact" href="/delete-account">Request account deletion</a>. For support, email <a className="privacy-contact" href="mailto:rishirana463@gmail.com">rishirana463@gmail.com</a>. Cloud progress is retained until account deletion. The project operator can delete your user in Supabase Auth; its linked progress row is deleted automatically.</p><a className="button" href="/">Back to learning</a></main>;
  if(dataError) return <main className="error-page"><h1>Couldn’t load the lessons.</h1><p>Please reconnect and try again. Your progress is saved locally.</p><button className="button" onClick={()=>location.reload()}>Try again</button></main>;
  if(!course) return <main className="loading-page" role="status"><img src="/logo.svg" alt=""/><p>Loading lessons…</p></main>;
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {screen === 'lesson' ? (
        <main id="main" key="lesson">
          <LessonScreen
            key={lesson.id}
            lesson={lesson}
            progress={progress}
            updateProgress={updateProgress}
            onComplete={complete}
            onExit={() => setScreen('home')}
            onOut={() => setScreen('out')}
          />
        </main>
      ) : screen === 'result' ? (
        <div id="main" key="result">
          <Result course={course} completed={progress.completed} result={result} onHome={() => setScreen('home')} onNext={nextLesson} />
        </div>
      ) : screen === 'out' ? (
        <main id="main" className="result-screen">
          <div className="out-art">
            <Icon name="heart" size={62} />
          </div>
          <h1>Out of hearts</h1>
          <p>One heart returns every 30 minutes.</p>
          <span className="refill-note">
            {progress.hearts
              ? `${progress.hearts} heart${progress.hearts > 1 ? 's' : ''} ready`
              : `Next heart in ${Math.max(1, Math.ceil(((progress.heartRefillAt || Date.now()) - Date.now()) / 60000))} min`}
          </span>
          <button className="button" onClick={() => start(lesson)}>
            Retry
            <Icon name="refresh" />
          </button>
          <button className="text-button" onClick={() => setScreen('home')}>
            Back to your path
          </button>
        </main>
      ) : (
        <div className="app-shell" key="home">
          <div className="main-shell">
            <TopBar
              onHome={() => setScreen('home')}
              onPractice={practice}
              progress={progress}
              onAccount={() => setAccount(true)}
              syncStatus={store.syncStatus}
            />
            <main id="main">
              <div className="status-messages" role="status">
                {store.storageError && <p className="notice">{store.storageError}</p>}
                {store.authError && <p className="notice">{store.authError}</p>}
                {store.syncStatus === 'pending' && (
                  <p className="notice">Saved on this device. Cloud sync will retry when you’re online.</p>
                )}
                {message && <p className="notice">{message}</p>}
                {install.error && <p className="notice">{install.error}</p>}
              </div>
              <Home
                courses={courses}
                onCourseChange={changeCourse}
                course={course}
                progress={progress}
                onStart={start}
                onPractice={practice}
                onAccount={() => setAccount(true)}
                updateProgress={updateProgress}
                install={install}
              />
            </main>
            <nav className="bottom-nav" aria-label="Mobile navigation">
              <a href="#main" aria-current="page">
                <Icon name="book" />
                Learn
              </a>
              <button onClick={practice}>
                <Icon name="refresh" />
                Practice
              </button>
              <a href="#progress">
                <Icon name="target" />
                Progress
              </a>
              <button onClick={() => setAccount(true)}>
                <Icon name="user" />
                Account
              </button>
              <button
                aria-label={progress.muted ? 'Turn sound on' : 'Mute sound'}
                onClick={() => updateProgress((p) => ({ ...p, muted: !p.muted }))}
              >
                <Icon name={progress.muted ? 'mute' : 'sound'} />
                {progress.muted ? 'Muted' : 'Sound'}
              </button>
              {install.canInstall && (
                <button onClick={install.install}>
                  <Icon name="download" />
                  Install
                </button>
              )}
            </nav>
          </div>
        </div>
      )}
      {!progress.onboarded && !account && (
        <Onboarding
          courses={courses}
          course={course}
          onCourseChange={changeCourse}
          onSignIn={() => setAccount(true)}
          goal={progress.dailyGoal}
          onGoal={(dailyGoal) => updateProgress((p) => ({ ...p, dailyGoal }))}
          onDone={() => {
            updateProgress((p) => ({ ...p, onboarded: true }));
            start(course.units[0].lessons[0]);
          }}
        />
      )}
      {account && (
        <AccountDialog
          initialMode={
            ['signin', 'reset'].includes(requestedAccountMode)
              ? requestedAccountMode
              : progress.onboarded
                ? 'signup'
                : 'signin'
          }
          onClose={closeAccount}
          session={store.session}
          syncStatus={store.syncStatus}
          signOut={store.signOut}
          offlineReady={install.offlineReady}
        />
      )}
    </>
  );
}
