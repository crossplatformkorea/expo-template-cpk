import type React from 'react';
import {Button, Text, View} from 'react-native';
import {fireEvent, render, screen} from '@testing-library/react-native';

import {
  ReducerProvider,
  useReducerContext,
} from '../../../../src/components/providers/ReducerProvider';

function FakeChild(): React.ReactElement {
  const {state, setUser} = useReducerContext();

  return (
    <View>
      <Text testID="NAME">{state.user.displayName}</Text>
      <Text testID="AGE">{state.user.age}</Text>
      <Button
        onPress={(): void => setUser({displayName: 'test'})}
        title="Button"
      />
    </View>
  );
}

describe('[ReducerProvider]', () => {
  it('merges the given fields into the user', async () => {
    await render(
      <ReducerProvider>
        <FakeChild />
      </ReducerProvider>,
    );

    expect(screen.getByTestId('NAME')).toHaveTextContent('');

    await fireEvent.press(screen.getByText('Button'));

    expect(screen.getByTestId('NAME')).toHaveTextContent('test');
    expect(screen.getByTestId('AGE')).toHaveTextContent('0');
  });

  it('throws outside of its provider', async () => {
    jest.spyOn(console, 'error').mockImplementationOnce(() => {});

    await expect(render(<FakeChild />)).rejects.toThrow(
      'useCtx must be inside a Provider with a value',
    );
  });
});
