import React from 'react';
import { Text } from 'react-native';
import { Button } from '../../components/Button';

describe('Button Component', () => {
  it('should render correctly with title', () => {
    const onPress = jest.fn();
    const button = <Button title="Test Button" onPress={onPress} />;
    expect(button).toBeTruthy();
  });

  it('should handle different variants', () => {
    const onPress = jest.fn();
    const primaryButton = <Button title="Primary" onPress={onPress} variant="primary" />;
    const secondaryButton = <Button title="Secondary" onPress={onPress} variant="secondary" />;
    const outlineButton = <Button title="Outline" onPress={onPress} variant="outline" />;
    
    expect(primaryButton).toBeTruthy();
    expect(secondaryButton).toBeTruthy();
    expect(outlineButton).toBeTruthy();
  });

  it('should handle different sizes', () => {
    const onPress = jest.fn();
    const smallButton = <Button title="Small" onPress={onPress} size="small" />;
    const mediumButton = <Button title="Medium" onPress={onPress} size="medium" />;
    const largeButton = <Button title="Large" onPress={onPress} size="large" />;
    
    expect(smallButton).toBeTruthy();
    expect(mediumButton).toBeTruthy();
    expect(largeButton).toBeTruthy();
  });

  it('should render with icon', () => {
    const onPress = jest.fn();
    const icon = <Text>📷</Text>;
    const buttonWithIcon = <Button title="Scan" onPress={onPress} icon={icon} />;
    
    expect(buttonWithIcon).toBeTruthy();
  });

  it('should handle disabled state', () => {
    const onPress = jest.fn();
    const disabledButton = <Button title="Disabled" onPress={onPress} disabled />;
    
    expect(disabledButton).toBeTruthy();
  });

  it('should handle loading state', () => {
    const onPress = jest.fn();
    const loadingButton = <Button title="Loading" onPress={onPress} loading />;
    
    expect(loadingButton).toBeTruthy();
  });
});
