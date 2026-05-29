import { BottomSheetFlatList } from '@expo/ui/community/bottom-sheet';
import {
  Button,
  Column,
  Host,
  ModalBottomSheet,
  RNHostView,
  Row,
  Text,
} from '@expo/ui/jetpack-compose';
import { fillMaxWidth, height, padding, weight } from '@expo/ui/jetpack-compose/modifiers';
import { useRef, useState } from 'react';
import {  Platform, Text as RNText, View } from 'react-native';

const DATA = Array.from({ length: 50 }, (_, i) => i);

export default function App() {
  const [visible, setVisible] = useState(false);
  const sheetRef = useRef(null);

  const hideSheet = async () => {
    await sheetRef.current?.hide();
    setVisible(false);
  };

  if (Platform.OS !== 'android') {
    return <></>
  }

  return (
    <Host style={{ flex: 1 }}>
      <Column
        verticalArrangement={{ spacedBy: 12 }}
        modifiers={[padding(24, 64, 24, 24), fillMaxWidth()]}>
        <Text style={{ typography: 'titleLarge' }}>FlatList-in-BottomSheet scroll repro</Text>
        <Text style={{ typography: 'bodyMedium' }} color="#666666">
          Open the sheet, then try to scroll the list. On Android the list will not move.
        </Text>
        <Button onClick={() => setVisible(true)} modifiers={[fillMaxWidth()]}>
          <Text>Open Sheet with FlatList</Text>
        </Button>
      </Column>

      {visible && (
        <ModalBottomSheet
          ref={sheetRef}
          onDismissRequest={() => setVisible(false)}
          skipPartiallyExpanded={true}>
          <Column modifiers={[height(500), padding(16, 16, 0, 16)]}>
            <Row horizontalArrangement={{ spacedBy: 12 }} verticalAlignment="center">
              <Button onClick={hideSheet}>
                <Text>✕</Text>
              </Button>
            </Row>
            <RNHostView>
              <BottomSheetFlatList
                style={{ flex: 1 }}
                data={DATA}
                keyExtractor={(item) => String(item)}
                renderItem={({ item }) => (
                  <View
                    style={{
                      padding: 20,
                      borderBottomWidth: 1,
                      borderBottomColor: '#e0e0e0',
                      backgroundColor: item % 2 === 0 ? '#ffffff' : '#f4f4f5',
                    }}>
                    <RNText style={{ fontSize: 16 }}>Row {item}</RNText>
                  </View>
                )}
              />
            </RNHostView>
          </Column>
        </ModalBottomSheet>
      )}
    </Host>
  );
}
