import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const handleNumberPress = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleOperationPress = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = performOperation(currentValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const performOperation = (prev, current, op) => {
    switch (op) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '×':
        return prev * current;
      case '÷':
        return prev / current;
      default:
        return current;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = performOperation(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const handleDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const handlePercentage = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  const handleToggleSign = () => {
    const value = parseFloat(display);
    setDisplay(String(value * -1));
  };

  const Button = ({ text, onPress, style, textStyle }) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={[styles.buttonText, textStyle]}>{text}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.displayContainer}>
        <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>
          {display}
        </Text>
      </View>
      
      <View style={styles.buttonContainer}>
        <View style={styles.row}>
          <Button text="C" onPress={handleClear} style={styles.functionButton} />
          <Button text="±" onPress={handleToggleSign} style={styles.functionButton} />
          <Button text="%" onPress={handlePercentage} style={styles.functionButton} />
          <Button text="÷" onPress={() => handleOperationPress('÷')} style={styles.operatorButton} />
        </View>
        
        <View style={styles.row}>
          <Button text="7" onPress={() => handleNumberPress(7)} />
          <Button text="8" onPress={() => handleNumberPress(8)} />
          <Button text="9" onPress={() => handleNumberPress(9)} />
          <Button text="×" onPress={() => handleOperationPress('×')} style={styles.operatorButton} />
        </View>
        
        <View style={styles.row}>
          <Button text="4" onPress={() => handleNumberPress(4)} />
          <Button text="5" onPress={() => handleNumberPress(5)} />
          <Button text="6" onPress={() => handleNumberPress(6)} />
          <Button text="-" onPress={() => handleOperationPress('-')} style={styles.operatorButton} />
        </View>
        
        <View style={styles.row}>
          <Button text="1" onPress={() => handleNumberPress(1)} />
          <Button text="2" onPress={() => handleNumberPress(2)} />
          <Button text="3" onPress={() => handleNumberPress(3)} />
          <Button text="+" onPress={() => handleOperationPress('+')} style={styles.operatorButton} />
        </View>
        
        <View style={styles.row}>
          <Button text="0" onPress={() => handleNumberPress(0)} style={styles.zeroButton} />
          <Button text="." onPress={handleDecimal} />
          <Button text="=" onPress={handleEquals} style={styles.operatorButton} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  displayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
    paddingBottom: 10,
  },
  displayText: {
    fontSize: 70,
    color: '#fff',
    fontWeight: '300',
  },
  buttonContainer: {
    padding: 10,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  button: {
    flex: 1,
    aspectRatio: 1,
    backgroundColor: '#333',
    margin: 5,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  zeroButton: {
    flex: 2,
  },
  buttonText: {
    fontSize: 35,
    color: '#fff',
    fontWeight: '400',
  },
  functionButton: {
    backgroundColor: '#A5A5A5',
  },
  operatorButton: {
    backgroundColor: '#FF9500',
  },
});
