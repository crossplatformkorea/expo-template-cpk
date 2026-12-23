import AsyncStorage from '@react-native-async-storage/async-storage';
import {fireEvent, render, screen} from '@testing-library/react-native';
import {useRouter} from 'expo-router';

import Page from '../../app/index';
import {AsyncStorageKey} from '../../src/utils/constants';
import {createTestElement} from '../testUtils';

describe('Home', () => {
  const push = jest.fn();

  beforeEach(() => {
    push.mockClear();
    jest
      .mocked(useRouter)
      .mockReturnValue({push} as unknown as ReturnType<typeof useRouter>);
  });

  it('opens the details', async () => {
    await render(createTestElement(<Page />, undefined, 'light'));

    await fireEvent.press(screen.getByText('See Details'));

    expect(push).toHaveBeenCalledWith('/details');
  });

  it('switches the theme and stores the choice', async () => {
    await render(createTestElement(<Page />, undefined, 'light'));

    const toggle = screen.getByRole('switch', {name: 'Dark mode'});
    expect(toggle).not.toBeChecked();

    await fireEvent.press(toggle);

    expect(screen.getByRole('switch', {name: 'Dark mode'})).toBeChecked();
    expect(AsyncStorage.setItem).toHaveBeenCalledWith(
      AsyncStorageKey.DarkMode,
      'true',
    );
  });
});
