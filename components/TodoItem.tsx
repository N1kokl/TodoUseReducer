import { View, Text, Pressable, StyleSheet } from 'react-native';

type Props = {
  text: string;
  done: boolean;
  onPress: () => void;
  onRemove: () => void;
};

export default function TodoItem({
  text,
  done,
  onPress,
  onRemove,
}: Props) {
  return (
    <View style={[styles.row, done && styles.completed]}>
      <Pressable style={styles.task} onPress={onPress}>
        <Text style={{
          fontSize: 16,
          textDecorationLine: done ? 'line-through' : 'none',
          color: done ? 'gray' : 'black',
        }}>
          {text}
        </Text>
      </Pressable>

      <Pressable onPress={onRemove}>
        <Text style={styles.remove}>Remove</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 5,
  },
  task: {
    flex: 1,
  },
  completed: {
    backgroundColor: '#e8eaf6',
  },
  remove: {
    color: 'red',
    padding: 5,
  },
});
