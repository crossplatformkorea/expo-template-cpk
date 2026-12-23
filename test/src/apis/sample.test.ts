import type {FetchMock} from 'jest-fetch-mock';

import {ROOT_URL} from '../../../config';
import {sample} from '../../../src/apis/sample';

const fetchMock = fetch as FetchMock;

describe('testing sample api', () => {
  beforeEach(() => {
    fetchMock.resetMocks();
  });

  it('should fetch sample and returns data', async () => {
    const mockedResult = JSON.stringify({data: '12345'});
    fetchMock.mockResponseOnce(mockedResult);

    const res = await sample({cpk: 'cpk'});

    expect(await res.text()).toEqual(mockedResult);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toEqual(`${ROOT_URL}/sample`);
  });

  it('throws an error if error occurs', async () => {
    fetchMock.mockRejectedValue(new Error('error'));

    await expect(sample({})).rejects.toThrow('error');
  });
});
