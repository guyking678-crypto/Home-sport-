
import React, { useState, useEffect } from 'react';
import { Goal, Difficulty, UserProfile, Category, Workout } from './types';
import { EXERCISES } from './data/exercises';
import { WORKOUTS, PROGRAM_7_DAYS } from './data/workouts';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { getDailyMotivation } from './services/motivation';

// Types for navigation
type Screen = 'onboarding' | 'dashboard' | 'workout_list' | 'workout_detail' | 'workout_active' | 'profile' | 'program';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);
  const [motivation, setMotivation] = useState("Prêt à brûler des calories ?");
  const [activeStep, setActiveStep] = useState(0); // For onboarding or workout steps

  // Load motivation
  useEffect(() => {
    if (user && currentScreen === 'dashboard') {
      getDailyMotivation(user).then(setMotivation);
    }
  }, [user, currentScreen]);

  // Screens rendering logic
  const renderOnboarding = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 space-y-8 bg-gradient-to-b from-indigo-950/20 to-slate-950">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight text-indigo-500">BodyHome Workout</h1>
        <p className="text-slate-400 text-lg">Votre transformation commence ici, sans matériel.</p>
      </div>
      
      <Card className="w-full max-w-md space-y-6">
        <h2 className="text-xl font-bold text-center">Quel est votre objectif ?</h2>
        <div className="grid grid-cols-1 gap-3">
          {Object.values(Goal).map((g) => (
            <Button 
              key={g} 
              variant="outline" 
              fullWidth 
              onClick={() => {
                setUser({
                  name: 'Champion',
                  gender: 'O',
                  age: 25,
                  weight: 70,
                  fitnessLevel: Difficulty.Beginner,
                  goal: g,
                  completedWorkouts: [],
                  streak: 0
                });
                setCurrentScreen('dashboard');
              }}
            >
              {g}
            </Button>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderDashboard = () => (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Header */}
      <div className="p-6 pt-12 space-y-2">
        <h2 className="text-3xl font-bold">Salut {user?.name} ! 👋</h2>
        <p className="text-indigo-400 font-medium italic">"{motivation}"</p>
      </div>

      <div className="px-6 space-y-8 overflow-y-auto flex-1">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-indigo-900/20 border-indigo-500/30">
            <p className="text-xs text-indigo-300 font-bold uppercase tracking-wider">Séances</p>
            <p className="text-2xl font-extrabold">{user?.completedWorkouts.length || 0}</p>
          </Card>
          <Card className="bg-emerald-900/20 border-emerald-500/30">
            <p className="text-xs text-emerald-300 font-bold uppercase tracking-wider">Calories</p>
            <p className="text-2xl font-extrabold">{(user?.completedWorkouts.length || 0) * 150} kcal</p>
          </Card>
        </div>

        {/* Categories */}
        <section className="space-y-4">
          <div className="flex justify-between items-end">
            <h3 className="text-xl font-bold">Programmes recommandés</h3>
          </div>
          <Card 
            className="relative overflow-hidden group cursor-pointer"
            onClick={() => setCurrentScreen('program')}
          >
            <div className="absolute inset-0 bg-indigo-600 opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative z-10 space-y-2">
              <span className="bg-indigo-500 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">7 JOURS</span>
              <h4 className="text-2xl font-bold">{PROGRAM_7_DAYS.title}</h4>
              <p className="text-slate-400 text-sm">Le meilleur départ pour une routine solide.</p>
            </div>
          </Card>
        </section>

        {/* Workouts */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">Séances rapides</h3>
            <button className="text-indigo-400 text-sm font-semibold" onClick={() => setCurrentScreen('workout_list')}>Voir tout</button>
          </div>
          <div className="space-y-3">
            {WORKOUTS.map(w => (
              <Card 
                key={w.id} 
                className="flex items-center justify-between p-4"
                onClick={() => {
                  setSelectedWorkout(w);
                  setCurrentScreen('workout_detail');
                }}
              >
                <div>
                  <h4 className="font-bold">{w.title}</h4>
                  <p className="text-xs text-slate-500">{w.category} • {w.estimatedDuration} min</p>
                </div>
                <div className="bg-slate-800 p-2 rounded-lg">
                   <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                   </svg>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/80 backdrop-blur-lg border-t border-slate-800 h-20 flex items-center justify-around px-6 z-50">
        <button onClick={() => setCurrentScreen('dashboard')} className={`flex flex-col items-center gap-1 ${currentScreen === 'dashboard' ? 'text-indigo-500' : 'text-slate-500'}`}>
           <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg>
           <span className="text-[10px] font-bold">ACCUEIL</span>
        </button>
        <button onClick={() => setCurrentScreen('workout_list')} className={`flex flex-col items-center gap-1 ${currentScreen === 'workout_list' ? 'text-indigo-500' : 'text-slate-500'}`}>
           <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" /></svg>
           <span className="text-[10px] font-bold">ENTRAÎNER</span>
        </button>
        <button onClick={() => setCurrentScreen('profile')} className={`flex flex-col items-center gap-1 ${currentScreen === 'profile' ? 'text-indigo-500' : 'text-slate-500'}`}>
           <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
           <span className="text-[10px] font-bold">PROFIL</span>
        </button>
      </nav>
    </div>
  );

  const renderWorkoutDetail = () => {
    if (!selectedWorkout) return null;
    return (
      <div className="flex flex-col min-h-screen bg-slate-950">
        <div className="relative h-64 bg-indigo-900 flex items-center justify-center overflow-hidden">
          <img src={`https://picsum.photos/seed/${selectedWorkout.id}/800/600`} className="absolute inset-0 w-full h-full object-cover opacity-40" />
          <button 
            className="absolute top-10 left-6 p-3 bg-black/30 rounded-full"
            onClick={() => setCurrentScreen('dashboard')}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <div className="relative z-10 text-center space-y-2 p-6">
            <span className="bg-indigo-500 text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest">{selectedWorkout.difficulty}</span>
            <h1 className="text-3xl font-black text-white">{selectedWorkout.title}</h1>
          </div>
        </div>

        <div className="flex-1 p-6 space-y-8 -mt-10 bg-slate-950 rounded-t-[40px] relative z-20">
          <div className="flex justify-around items-center border-b border-slate-800 pb-6">
            <div className="text-center">
              <p className="text-slate-400 text-xs font-bold uppercase">Durée</p>
              <p className="text-xl font-bold">{selectedWorkout.estimatedDuration} min</p>
            </div>
            <div className="w-px h-8 bg-slate-800"></div>
            <div className="text-center">
              <p className="text-slate-400 text-xs font-bold uppercase">Exercices</p>
              <p className="text-xl font-bold">{selectedWorkout.exercises.length}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold">Liste des exercices</h3>
            <div className="space-y-3">
              {selectedWorkout.exercises.map((exId, idx) => {
                const ex = EXERCISES.find(e => e.id === exId);
                return (
                  <div key={exId} className="flex items-center gap-4 bg-slate-900/50 p-3 rounded-2xl border border-slate-800">
                    <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center font-bold text-indigo-400">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold">{ex?.name}</h4>
                      <p className="text-xs text-slate-500">{ex?.duration} {ex?.isReps ? 'Reps' : 'Sec'}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="p-6 sticky bottom-0 bg-gradient-to-t from-slate-950 via-slate-950 to-transparent">
          <Button fullWidth size="lg" onClick={() => {
            setActiveStep(0);
            setCurrentScreen('workout_active');
          }}>
            COMMENCER LA SÉANCE
          </Button>
        </div>
      </div>
    );
  };

  const renderWorkoutActive = () => {
    if (!selectedWorkout) return null;
    const currentExId = selectedWorkout.exercises[activeStep];
    const currentEx = EXERCISES.find(e => e.id === currentExId);
    
    if (!currentEx) {
      // Completed!
      return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center space-y-8">
           <div className="w-32 h-32 bg-emerald-500 rounded-full flex items-center justify-center shadow-2xl shadow-emerald-500/40">
              <svg className="w-16 h-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>
           </div>
           <div className="space-y-2">
             <h2 className="text-3xl font-black">SÉANCE TERMINÉE !</h2>
             <p className="text-slate-400">Excellent travail. Votre corps vous remercie !</p>
           </div>
           <Card className="w-full bg-slate-900/50 border-emerald-500/20">
             <div className="grid grid-cols-2 gap-4 py-4">
               <div>
                 <p className="text-xs font-bold text-slate-500 uppercase">Durée réelle</p>
                 <p className="text-xl font-bold">{selectedWorkout.estimatedDuration}:00</p>
               </div>
               <div>
                 <p className="text-xs font-bold text-slate-500 uppercase">Kcal brûlées</p>
                 <p className="text-xl font-bold">~120</p>
               </div>
             </div>
           </Card>
           <Button fullWidth size="lg" onClick={() => {
             if (user) {
               setUser({ ...user, completedWorkouts: [...user.completedWorkouts, selectedWorkout.id] });
             }
             setCurrentScreen('dashboard');
           }}>
             RETOURNER À L'ACCUEIL
           </Button>
        </div>
      );
    }

    return (
      <div className="flex flex-col min-h-screen p-6 pt-12 space-y-8">
        <div className="flex justify-between items-center">
          <span className="text-slate-500 font-bold">EXERCICE {activeStep + 1} / {selectedWorkout.exercises.length}</span>
          <button className="text-rose-500 font-bold" onClick={() => setCurrentScreen('workout_detail')}>QUITTER</button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center space-y-12">
           <div className="text-center space-y-2">
              <h2 className="text-4xl font-black text-white uppercase">{currentEx.name}</h2>
              <p className="text-indigo-400 font-bold tracking-widest">{currentEx.muscleGroup}</p>
           </div>

           <div className="w-64 h-64 bg-slate-900 rounded-full flex items-center justify-center border-4 border-indigo-600 shadow-2xl shadow-indigo-600/20 relative">
              <span className="text-6xl font-black">{currentEx.duration}</span>
              <span className="absolute bottom-16 text-xs font-bold text-slate-500 uppercase">{currentEx.isReps ? 'RÉPÉTITIONS' : 'SECONDES'}</span>
           </div>

           <Card className="w-full bg-slate-900/40 border-slate-800">
             <div className="p-2 space-y-3">
               <h4 className="text-sm font-bold text-indigo-400">Conseil du coach:</h4>
               <p className="text-sm text-slate-300 leading-relaxed italic">"{currentEx.postureTips}"</p>
             </div>
           </Card>
        </div>

        <div className="space-y-4">
           <Button 
            fullWidth 
            size="lg" 
            onClick={() => setActiveStep(activeStep + 1)}
            className="bg-indigo-500 py-6"
           >
             C'EST FAIT !
           </Button>
           <div className="grid grid-cols-2 gap-4">
             <Button variant="outline" size="md" onClick={() => setActiveStep(Math.max(0, activeStep - 1))}>PRÉCÉDENT</Button>
             <Button variant="secondary" size="md" onClick={() => setActiveStep(activeStep + 1)}>PASSER</Button>
           </div>
        </div>
      </div>
    );
  };

  const renderScreen = () => {
    if (!user) return renderOnboarding();
    switch (currentScreen) {
      case 'onboarding': return renderOnboarding();
      case 'dashboard': return renderDashboard();
      case 'workout_detail': return renderWorkoutDetail();
      case 'workout_active': return renderWorkoutActive();
      default: return renderDashboard();
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen shadow-2xl overflow-hidden relative">
      {renderScreen()}
    </div>
  );
};

export default App;
