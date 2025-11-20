import React, { useState } from 'react';
import { View, Text, TextInput, Button, Pressable, StyleSheet } from 'react-native';

export default function App() {
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');
  const [operation, setOperation] = useState(null);
  const [resultat, setResultat] = useState(null);

  const calculer = () => {
    const a = parseFloat(val1);
    const b = parseFloat(val2);

    if (isNaN(a) || isNaN(b) || !operation) {
      setResultat("Veuillez entrer deux nombres et choisir une opération.");
      return;
    }

    let res = 0;

    if (operation === '+') res = a + b;
    if (operation === '-') res = a - b;
    if (operation === '*') res = a * b;

    setResultat(res);
  };

  const clear = () => {
    setVal1('');
    setVal2('');
    setOperation(null);
    setResultat(null);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Valeur 1"
        keyboardType="numeric"
        value={val1}
        onChangeText={setVal1}
      />

      <TextInput
        style={styles.input}
        placeholder="Valeur 2"
        keyboardType="numeric"
        value={val2}
        onChangeText={setVal2}
      />

      <View style={styles.row}>
        <Pressable style={styles.btnOp} onPress={() => setOperation('+')}>
          <Text style={styles.txtOp}> + </Text>
        </Pressable>

        <Pressable style={styles.btnOp} onPress={() => setOperation('-')}>
          <Text style={styles.txtOp}> - </Text>
        </Pressable>

        <Pressable style={styles.btnOp} onPress={() => setOperation('*')}>
          <Text style={styles.txtOp}> * </Text>
        </Pressable>
      </View>

      <Button title="Calculer" onPress={calculer} />

      {resultat !== null && (
        <Text style={styles.resultat}>Résultat : {resultat}</Text>
      )}

      <Button title="Clear" color="red" onPress={clear} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFF'
  },
  input: {
    width: '80%',
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
    borderRadius: 5
  },
  row: {
    flexDirection: 'row',
    marginVertical: 20,
  },
  btnOp: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 5,
    marginHorizontal: 10,
  },
  txtOp: {
    fontSize: 20,
  },
  resultat: {
    fontSize: 22,
    marginVertical: 20,
    fontWeight: 'bold'
  }
});