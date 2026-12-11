import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { BlockTemplate, Block } from '../types';
import { updateBlockInput } from '../store/blocksSlice';
import { RootState } from '../store';

interface BlockComponentProps {
  template?: BlockTemplate;
  block?: Block;
  isTemplate?: boolean;
}

export default function BlockComponent({ template, block, isTemplate = false }: BlockComponentProps) {
  const dispatch = useDispatch();
  const selectedSpriteId = useSelector((state: RootState) => state.sprites.selectedSpriteId);
  const data = template || block;
  if (!data) return null;

  const handleInputChange = (inputIndex: number, value: string) => {
    if (!block || !selectedSpriteId || isTemplate) return;

    // Convert to number if numeric input
    const input = block.inputs[inputIndex];
    const finalValue = input.type === 'number' ? parseFloat(value) || 0 : value;

    dispatch(updateBlockInput({
      spriteId: selectedSpriteId,
      blockId: block.id,
      inputIndex,
      value: finalValue,
    }));
  };

  const renderInputField = (input: any, index: number) => {
    if (input.type === 'number') {
      return (
        <View key={index} style={styles.inputWrapper}>
          <TextInput
            style={[styles.input, styles.numberInput]}
            value={String(input.value)}
            keyboardType="numeric"
            editable={!isTemplate}
            onChangeText={(text) => handleInputChange(index, text)}
            selectTextOnFocus
          />
        </View>
      );
    }

    if (input.type === 'text') {
      return (
        <View key={index} style={styles.inputWrapper}>
          <TextInput
            style={[styles.input, styles.textInput]}
            value={input.value}
            editable={!isTemplate}
            onChangeText={(text) => handleInputChange(index, text)}
            selectTextOnFocus
          />
        </View>
      );
    }

    return null;
  };

  const renderLabel = () => {
    const { label, type } = data as any;

    // Handle different block types with custom layouts
    if (type === 'MOVE') {
      return (
        <View style={styles.labelRow}>
          <Text style={styles.labelText}>move</Text>
          {renderInputField(data.inputs?.[0] || (data as any).defaultInputs[0], 0)}
          <Text style={styles.labelText}>steps</Text>
        </View>
      );
    }

    if (type === 'TURN_CLOCKWISE' || type === 'TURN_COUNTER_CLOCKWISE') {
      return (
        <View style={styles.labelRow}>
          <Text style={styles.labelText}>{label}</Text>
          {renderInputField(data.inputs?.[0] || (data as any).defaultInputs[0], 0)}
          <Text style={styles.labelText}>degrees</Text>
        </View>
      );
    }

    if (type === 'GOTO_XY') {
      return (
        <View style={styles.labelRow}>
          <Text style={styles.labelText}>go to x:</Text>
          {renderInputField(data.inputs?.[0] || (data as any).defaultInputs[0], 0)}
          <Text style={styles.labelText}>y:</Text>
          {renderInputField(data.inputs?.[1] || (data as any).defaultInputs[1], 1)}
        </View>
      );
    }

    if (type === 'SAY' || type === 'THINK') {
      return (
        <View style={styles.labelRow}>
          <Text style={styles.labelText}>{label}</Text>
          {renderInputField(data.inputs?.[0] || (data as any).defaultInputs[0], 0)}
        </View>
      );
    }

    if (type === 'SAY_FOR_SECONDS' || type === 'THINK_FOR_SECONDS') {
      return (
        <View style={styles.labelRow}>
          <Text style={styles.labelText}>{label}</Text>
          {renderInputField(data.inputs?.[0] || (data as any).defaultInputs[0], 0)}
          <Text style={styles.labelText}>for</Text>
          {renderInputField(data.inputs?.[1] || (data as any).defaultInputs[1], 1)}
          <Text style={styles.labelText}>seconds</Text>
        </View>
      );
    }

    if (type === 'REPEAT') {
      return (
        <View style={styles.labelRow}>
          <Text style={styles.labelText}>repeat</Text>
          {renderInputField(data.inputs?.[0] || (data as any).defaultInputs[0], 0)}
        </View>
      );
    }

    return <Text style={styles.labelText}>{label}</Text>;
  };

  return (
    <View style={[styles.container, { backgroundColor: data.color }]}>
      <View style={styles.block}>
        {renderLabel()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
    minHeight: 36,
    justifyContent: 'center',
  },
  block: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  labelText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '500',
    marginRight: 6,
  },
  inputWrapper: {
    marginHorizontal: 4,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    fontSize: 12,
    color: '#575E75',
    minWidth: 40,
    textAlign: 'center',
  },
  numberInput: {
    minWidth: 40,
  },
  textInput: {
    minWidth: 60,
  },
});
