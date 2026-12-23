import {render, screen} from '@testing-library/react-native';

import Page from '../../app/details';
import {createTestElement} from '../testUtils';

describe('Details', () => {
  it('renders its title', async () => {
    await render(createTestElement(<Page />));

    expect(screen.getByText('Details')).toBeOnTheScreen();
  });
});
