import React from "react";
import { Modal, View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";

const TermsModal = ({ visible, onAccept, onClose }) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Terms & Conditions – MCT Chit App</Text>
          <ScrollView style={styles.scroll}>
            <Text style={styles.section}>
              <Text style={{ fontWeight: "bold" }}>1. Acceptance of Terms{"\n"}</Text> 
              By downloading, registering, or using the MCT Chit App (“App”), you agree to be bound by these Terms & Conditions. If you do not agree, please do not use the App.{"\n\n"}
            </Text>
            <Text style={styles.section}>
             <Text style={{ fontWeight: "bold" }}>2. App Usage{"\n"}</Text> 
              • The App is designed to manage chit funds, auctions, payments, and member records.{"\n"}
              • Only authorized agents and registered members may access and use the App features.{"\n"}
              • You agree not to misuse the App for fraudulent, illegal, or unauthorized purposes.{"\n\n"}
            </Text>
            <Text style={styles.section}>
             <Text style={{ fontWeight: "bold" }}>3. Membership & Agents{"\n"}</Text> 
              • Agents can add, manage, and verify members under their responsibility.{"\n"}
              • Members must provide accurate personal and payment information.{"\n"}
              • The App is not responsible for disputes between members and agents outside the platform.{"\n\n"}
            </Text>
            <Text style={styles.section}>
            <Text style={{ fontWeight: "bold" }}>4. Auctions & Payments{"\n"}</Text>  
              • Auctions are conducted digitally within the App as per chit rules.{"\n"}
              • Payment records (pending and paid) are tracked based on entries by agents or system integration.{"\n"}
              • The App does not guarantee the accuracy of third-party payment confirmations unless integrated securely.{"\n\n"}
            </Text>
            <Text style={styles.section}>
            <Text style={{ fontWeight: "bold" }}>5. Responsibilities & Limitations{"\n"}</Text> 
              • The App is a digital tool for record-keeping and auction management.{"\n"}
              • Financial transactions are solely between members, agents, and the chit group.{"\n"}
              • The App shall not be liable for losses, fraud, or disputes arising outside its platform.{"\n\n"}
            </Text>
            <Text style={styles.section}>
             <Text style={{ fontWeight: "bold" }}>6. Termination{"\n"}</Text> 
              • We reserve the right to suspend or terminate accounts in case of misuse or violation of these terms.{"\n\n"}
            </Text>
            <Text style={styles.section}>
             <Text style={{ fontWeight: "bold" }}>7. Changes to Terms{"\n"}</Text> 
              • These terms may be updated from time to time. Continued use of the App means acceptance of the updated terms.{"\n"}
            </Text>
          </ScrollView>

          <View style={styles.buttonRow}>
            
            <TouchableOpacity style={[styles.btn, styles.acceptBtn]} onPress={onAccept}>
              <Text style={styles.btnText}>Accept</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default TermsModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  container: {
    width: "100%",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 15,
    maxHeight: "80%",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color:'black',
    textAlign: "center",
  },
  scroll: {
    marginBottom: 15,
  },
  section: {
    fontSize: 12,
    marginBottom: 1,
    lineHeight: 20,
    color:'black'
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  btn: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: "gray",
    alignItems: "center",
    marginHorizontal: 5,
  },
  acceptBtn: {
    backgroundColor: "green",
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
  },
});
