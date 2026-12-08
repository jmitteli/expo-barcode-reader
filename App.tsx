import { CameraView, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions()
  // Last scanned barcode. null = nothing scanned yet
  const [scannedBarcode, setScannedBarcode] = useState<string | null>(null)

  if (!permission) {
    // Camera permissions are still loading.
    return <View />
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    )
  }

  // Called by cameraview when a barcode is detected, only digits allowed it rejects everything else
  //Also only EAN codes used 
  function handleScannedBarcode(scanResult: BarcodeScanningResult): void {
    if (/^\d+$/.test(scanResult.data)) {
      setScannedBarcode(scanResult.data)
    }
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        barcodeScannerSettings={{ barcodeTypes: ['ean13', 'ean8'] }}
        // Passing undefined stops scanning, so the same barcode isn't handled on every frame
        onBarcodeScanned={scannedBarcode ? undefined : handleScannedBarcode}
      />
      {scannedBarcode && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>Barcode: {scannedBarcode}</Text>
          <Button title="Scan again" onPress={() => setScannedBarcode(null)} />
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  resultBox: {
    //flex: 1,
    position: 'absolute',
    bottom: 48,
    alignSelf: 'center',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    backgroundColor: 'black',
  },
  resultText: {
    color: 'white',
    fontSize: 18,
    marginBottom: 8,
  }
})
