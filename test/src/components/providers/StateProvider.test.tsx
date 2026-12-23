import type React from 'react';
import {Button, Text, View} from 'react-native';
import {fireEvent, render, screen} from '@testing-library/react-native';

import {
  StateProvider,
  useStateContext,
} from '../../../../src/components/providers/StateProvider';

function FakeChild(): React.ReactElement {
  const {user, setUser} = useStateContext();

  return (
    <View>
      <Text testID="NAME">{user.displayName}</Text>
      <Button
        onPress={(): void =>
          setUser({
            displayName: 'displayName',
            age: 12,
            job: 'dev',
          })
        }
        title="Button"
      />
    </View>
  );
}

describe('[StateProvider]', () => {
  it('replaces the user', () => {
    render(
      <StateProvider>
        <FakeChild />
      </StateProvider>,
    );

    expect(screen.getByTestId('NAME')).toHaveTextContent('');

    fireEvent.press(screen.getByText('Button'));

    expect(screen.getByTestId('NAME')).toHaveTextContent('displayName');
  });
});
