import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
} from 'react-native';

import useTodos from './hooks/useTodos';
import TodoItem from './components/TodoItem';

export default function App() {
  const {
    todos,
    input,
    setInput,
    addTodo,
    removeTodo,
    toggleTodo,
  } = useTodos();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Simple Todo</Text>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Add a new task"
          value={input}
          onChangeText={setInput}
        />

        <Pressable style={styles.button} onPress={addTodo}>
          <Text style={styles.buttonText}>Add</Text>
        </Pressable>
      </View>

      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TodoItem
            text={item.text}
            done={item.done}
            onPress={() => toggleTodo(item.id)}
            onRemove={() => removeTodo(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 15,
    backgroundColor: '#f3f4f6',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: '#4f46e5',
    color: 'white',
    padding: 15,
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  input: {
    flex: 1,
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 5,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#10b981',
    padding: 15,
    marginLeft: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
