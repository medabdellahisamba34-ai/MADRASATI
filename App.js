import React from 'react';
import { View, Text } from 'react-native';

export default function App() {
  return (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#173b68'
    }}>
      <Text style={{
        color: 'white',
        fontSize: 32,
        fontWeight: 'bold'
      }}>
        MADRASATI
      </Text>
      <Text style={{
        color: 'white',
        fontSize: 20,
        marginTop: 15
      }}>
        منصة مدرستي التعليمية
      </Text>
    </View>
  );
}
