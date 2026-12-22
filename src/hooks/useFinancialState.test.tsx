import { describe, expect, it, beforeEach } from 'vitest';
import { render, act, fireEvent, screen } from '@testing-library/react';
import { useFinancialState } from './useFinancialState';
import { demoState } from '../data/demoState';

function HookHarness() {
  const api = useFinancialState();
  const primaryLoan = api.state.mortgages[0];
  const primaryJob = api.state.employment[0];

  return (
    <div>
      <span data-testid="principal">{primaryLoan?.principal ?? 0}</span>
      <span data-testid="offset-topup">{api.state.scenario.monthlyOffsetContribution}</span>
      <span data-testid="rate">{primaryJob?.rate ?? 0}</span>
      <button
        type="button"
        onClick={() => api.updatePrimaryMortgage('principal', -50000)}
      >
        Clamp Principal
      </button>
      <button
        type="button"
        onClick={() => api.updateScenario('monthlyOffsetContribution', -250)}
      >
        Clamp Top-Up
      </button>
      <button
        type="button"
        onClick={() => api.updatePrimaryEmployment('rate', 165000)}
      >
        Update Rate
      </button>
      <button type="button" onClick={api.resetDemoState}>
        Reset
      </button>
    </div>
  );
}

describe('useFinancialState baseline editing and persistence', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('clamps negative baseline principal and scenario offset top-ups to 0', () => {
    render(<HookHarness />);

    fireEvent.click(screen.getByText('Clamp Principal'));
    fireEvent.click(screen.getByText('Clamp Top-Up'));

    expect(screen.getByTestId('principal').textContent).toBe('0');
    expect(screen.getByTestId('offset-topup').textContent).toBe('0');
  });

  it('persists edits to localStorage and clears overrides on resetDemoState', () => {
    const { unmount } = render(<HookHarness />);

    act(() => {
      fireEvent.click(screen.getByText('Update Rate'));
    });
    expect(screen.getByTestId('rate').textContent).toBe('165000');

    unmount();

    render(<HookHarness />);
    expect(screen.getByTestId('rate').textContent).toBe('165000');

    act(() => {
      fireEvent.click(screen.getByText('Reset'));
    });

    const expectedRate = String(demoState.employment[0]?.rate ?? 0);
    expect(screen.getByTestId('rate').textContent).toBe(expectedRate);
    expect(window.localStorage.getItem('mortgage-simulator:financial-state:v1')).toBeNull();
  });
});