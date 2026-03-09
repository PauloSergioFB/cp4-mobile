import { Modal, Pressable, StyleSheet, View } from "react-native"

import { DialogProps } from "@/types"

const Dialog = ({ visible, onClose, children }: DialogProps) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable style={styles.backdropPressable} onPressOut={onClose} />

        <View style={styles.contentContainer}>
          <Pressable onPress={() => {}} style={styles.content}>
            {children}
          </Pressable>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.75)",
  },
  backdropPressable: {
    flex: 1,
    margin: 0,
    padding: 0,
    width: "100%",
  },
  contentContainer: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  content: {
    width: "auto",
  },
})

export default Dialog
