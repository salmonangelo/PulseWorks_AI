const ApiError = require('./ApiError');

describe('ApiError', () => {
  test('preserves the status and message', () => {
    const error = new ApiError(404, 'Task not found');

    expect(error).toBeInstanceOf(Error);
    expect(error.status).toBe(404);
    expect(error.message).toBe('Task not found');
  });
});
