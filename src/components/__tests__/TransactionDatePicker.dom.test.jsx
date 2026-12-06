// DOM interaction tests run with jest-expo/web, separately from storage mocks.

import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, jest, it, beforeEach, afterEach } from '@jest/globals';
import TransactionDatePicker from '../TransactionDatePicker';

jest.mock('react-native', () => jest.requireActual('react-native-web'));
jest.mock('@react-native-community/datetimepicker', () => () => null);
jest.mock('lucide-react-native', () => ({ CalendarDays: () => null }));
jest.mock('../../context/ThemeContext', () => ({
  useAppTheme: () => ({
    colors: { text: '#111', textSecondary: '#555', primary: '#080', border: '#ddd', surface: '#fff' },
    isDark: false,
  }),
}));

describe('web transaction date input', () => {
  let container;
  let root;
  let input;
  let onChange;

  beforeEach(() => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    onChange = jest.fn();
    act(() => root.render(<TransactionDatePicker value={new Date(2024, 1, 28)} onChange={onChange} />));
    input = container.querySelector('input');
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  function changeDate(value) {
    // Use the native setter so React observes a browser-originated edit.
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, value);
    act(() => input.dispatchEvent(new Event('change', { bubbles: true })));
  }

  it('keeps the real input as the full-size tappable and keyboard-accessible control', () => {
    expect(input.type).toBe('date');
    expect(input.style.width).toBe('100%');
    expect(input.style.height).toBe('100%');
    expect(input.style.pointerEvents).not.toBe('none');
    expect(input.tabIndex).toBe(0);
    expect(input.getAttribute('aria-label')).toBe('Choose transaction date');
    expect(container.querySelector('[role="button"]')).toBeNull();
  });

  it.each(['missing', 'no-op', 'throws'])('preserves native focus when showPicker is %s', (behavior) => {
    Object.defineProperty(input, 'showPicker', {
      value: behavior === 'missing' ? undefined : jest.fn(() => {
        if (behavior === 'throws') throw new DOMException('Unavailable', 'NotAllowedError');
      }),
      configurable: true,
    });
    // jsdom has no native picker. Assert that our handler never cancels
    // the click or steals focus, which iOS needs to present its own picker.
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    act(() => {
      input.focus();
      input.dispatchEvent(click);
    });
    expect(document.activeElement).toBe(input);
    expect(click.defaultPrevented).toBe(false);
  });

  it('returns the chosen calendar day in local time, including leap days', () => {
    changeDate('2024-02-29');
    expect(onChange).toHaveBeenLastCalledWith(new Date(2024, 1, 29));
  });

  it('accepts future calendar days without a maximum date', () => {
    expect(input.hasAttribute('max')).toBe(false);
    changeDate('2099-12-31');
    expect(onChange).toHaveBeenLastCalledWith(new Date(2099, 11, 31));
  });

  it('ignores clearing and invalid days', () => {
    changeDate('');
    changeDate('2024-02-30');
    expect(onChange).not.toHaveBeenCalled();
  });
});
