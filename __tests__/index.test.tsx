import { screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

test('shows the app name as a heading', async () => {
  await renderRouter('./app', { initialUrl: '/' });

  expect(screen.getByRole('header', { name: 'My Purposeful Life' })).toBeOnTheScreen();
});
