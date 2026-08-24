import React from 'react';
import { Text } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { IconProps } from '../types';

/**
 * Icon component with fallback to text
 * Uses Feather icons from react-native-vector-icons
 */
const Icon: React.FC<IconProps> = ({ name, size = 20, color = '#6366f1' }) => {
  try {
    return <Feather name={name as any} size={size} color={color} />;
  } catch (e) {
    return <Text style={{ color, fontSize: size - 4, fontWeight: 'bold' }}>•</Text>;
  }
};

export default Icon;
