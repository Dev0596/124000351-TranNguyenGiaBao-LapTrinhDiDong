import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Checkbox, RadioButton } from 'react-native-paper';

const CheckboxRadioImageScreen = () => {
  const [checked, setChecked] = useState(false);
  const [selectedValue, setSelectedValue] = useState('option1');

  const handleImagePress = () => {
    alert('Bạn đã nhấn vào hình ảnh!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Checkbox và RadioButton</Text>

      <View style={styles.checkboxContainer}>
        <Checkbox
          status={checked ? 'checked' : 'unchecked'}
          onPress={() => setChecked(!checked)}
        />
        <Text style={styles.label}>Chọn tùy chọn này</Text>
      </View>

      <View style={styles.radioContainer}>
        <RadioButton
          value="option1"
          status={selectedValue === 'option1' ? 'checked' : 'unchecked'}
          onPress={() => setSelectedValue('option1')}
        />
        <Text style={styles.label}>Tùy chọn 1</Text>
      </View>

      <View style={styles.radioContainer}>
        <RadioButton
          value="option2"
          status={selectedValue === 'option2' ? 'checked' : 'unchecked'}
          onPress={() => setSelectedValue('option2')}
        />
        <Text style={styles.label}>Tùy chọn 2</Text>
      </View>

      <Text style={styles.header}>ImageButton và ImageView</Text>

      <TouchableOpacity onPress={handleImagePress}>
        <Image
          source={{ uri: 'https://cdn3.pixelcut.app/7/20/uncrop_hero_bdf08a8ca6.jpg' }}
          style={styles.image}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 10,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  label: {
    fontSize: 16,
    marginLeft: 8,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginTop: 10,
  },
});

export default CheckboxRadioImageScreen;