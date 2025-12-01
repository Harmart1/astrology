/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import TrainingPortal from './components/training/TrainingPortal';
import PracticeExam from './components/training/PracticeExam';


const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'training' | 'practice-exam'>('landing');

  const navigateToTraining = () => {
    setView('training');
  };

  const navigateToLanding = () => {
    setView('landing');
  }

  const navigateToPracticeExam = () => {
    setView('practice-exam');
  }

  return (
    <>
      {view === 'landing' && <LandingPage onNavigateToTraining={navigateToTraining} onNavigateToPracticeExam={navigateToPracticeExam} />}
      {view === 'training' && <TrainingPortal onNavigateToLanding={navigateToLanding} />}
      {view === 'practice-exam' && <PracticeExam />}
    </>
  );
};

export default App;
