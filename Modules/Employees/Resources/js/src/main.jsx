import React from 'react';
import { createRoot } from 'react-dom/client';
import Week2StudioApp from './pages/Week2StudioApp';
import OffboardingMockApp from './pages/OffboardingMockApp';
import SkillsAiMockApp from './pages/SkillsAiMockApp';
import TrainingAiMockApp from './pages/TrainingAiMockApp';

const REGISTRY = {
  'week2-studio': Week2StudioApp,
  offboarding: OffboardingMockApp,
  skills: SkillsAiMockApp,
  training: TrainingAiMockApp,
};

document.querySelectorAll('[data-react-mock]').forEach((mountNode) => {
  const key = mountNode.getAttribute('data-react-mock');
  const Component = REGISTRY[key];
  if (!Component) return;

  let initialContext = {};
  const rawProps = mountNode.getAttribute('data-props');
  if (rawProps) {
    try {
      initialContext = JSON.parse(rawProps);
    } catch {
      initialContext = {};
    }
  }

  createRoot(mountNode).render(<Component initialContext={initialContext} />);
});
