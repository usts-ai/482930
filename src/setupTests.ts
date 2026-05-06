import '@testing-library/jest-dom';

jest.mock('framer-motion', () => require('./jest-framer-motion-mock'));

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

global.ResizeObserver = ResizeObserverMock;
