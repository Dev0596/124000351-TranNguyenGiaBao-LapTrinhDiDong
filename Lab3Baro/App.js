import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CheckboxRadioButton from './CheckboxRadioButton';
import FlatListSectionList from './FlatListSectionList';
import ModalExample from './ModalActivityIndicator';
import { StyleSheet } from 'react-native';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Checkbox & RadioButton" component={CheckboxRadioButton} />
        <Tab.Screen name="FlatList & SectionList" component={FlatListSectionList} />
        <Tab.Screen name="Modal Example" component={ModalExample} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});