import {render, screen} from '@testing-library/react-native';

import ListEmptyItem from '../../../../src/components/uis/ListEmptyItem';
import {createTestElement} from '../../../testUtils';

describe('ListEmptyItem', () => {
  it('draws its icon and takes a style', async () => {
    await render(createTestElement(<ListEmptyItem style={{marginTop: 12}} />));

    const tree = JSON.stringify(screen.toJSON());

    expect(tree).toContain('"fontFamily":"cpk"');
    expect(tree).toContain('"marginTop":12');
  });
});
