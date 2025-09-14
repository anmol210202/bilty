import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView } from "react-native";
import { Button, RadioButton, Text, TextInput, Divider, Card } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

// Types for goods + form
interface Good {
  description: string;
  actualWt: string;
  chargedWt: string;
  packing?: string;
  rate?: string;
}

export default function FormScreen() {
  const router = useRouter();

  const today = new Date();
  const formatted = `${today.getDate().toString().padStart(2, "0")}/${(
    today.getMonth() + 1
  ).toString().padStart(2, "0")}/${today.getFullYear()}`;

  // --- basic states (pre-filled dummy data)
  const [biltyNo, setBiltyNo] = useState("6047");
  const [date, setDate] = useState(formatted);
  const [from, setFrom] = useState("Kashipur");
  const [to, setTo] = useState("Bhiwadi");

  // Consignor
  const [consignerName, setConsignerName] = useState("Kane Polymers");
  const [consignerAddress, setConsignerAddress] = useState("Nand Nagar Ind. Area, Kashipur (Uttarakhand)");
  const [consignerPhone, setConsignerPhone] = useState("9876543210");

  // Consignee
  const [consigneeName, setConsigneeName] = useState("M/s Regraccant Poles Pvt Ltd");
  const [consigneeAddress, setConsigneeAddress] = useState("Phase-II, Ricco Ind. Area, Bhiwadi (Raj.)");
  const [consigneePhone, setConsigneePhone] = useState("9123456780");

  const [gstPaidBy, setGstPaidBy] = useState("consignee");
  const [lorryNo, setLorryNo] = useState("UP 32 AT 0508");
  const [invoiceNo, setInvoiceNo] = useState("348");
  const [invoiceDate, setInvoiceDate] = useState("01/02/2025");
  const [basis, setBasis] = useState("paid");
  const [packing, setPacking] = useState("PVC Drum");
  const [packages, setPackages] = useState("14");

  // --- goods dynamic list (dummy rows)
  const [goods, setGoods] = useState<Good[]>([
    { description: "KP-201 CODE: 43266", actualWt: "1500", chargedWt: "1500", packing: "PVC Drum", rate: "50" },
    { description: "KP-101 CODE: 11079", actualWt: "1500", chargedWt: "1500", packing: "PVC Drum", rate: "50" },
    { description: "MIC-01", actualWt: "500", chargedWt: "500", packing: "PVC Drum", rate: "20" },
  ]);

  // --- charges (dummy data)
  const [freight, setFreight] = useState("5250");
  const [biltyCharges, setBiltyCharges] = useState("50");
  const [advance, setAdvance] = useState("5300");
  const [labour, setLabour] = useState("0");
  const [gstCharges, setGstCharges] = useState("0");

  const grandTotal =
    (parseFloat(freight) || 0) +
    (parseFloat(biltyCharges) || 0) +
    (parseFloat(labour) || 0) +
    (parseFloat(gstCharges) || 0);

  const balance = grandTotal - (parseFloat(advance) || 0);

  const addRow = () =>
    setGoods([...goods, { description: "", actualWt: "", chargedWt: "", packing: "", rate: "" }]);

  const updateRow = (index: number, field: keyof Good, value: string) => {
    const newGoods = [...goods];
    newGoods[index][field] = value;
    setGoods(newGoods);
  };

  const handleSubmit = () => {
    const data = {
      biltyNo,
      date,
      from,
      to,
      consigner: {
        name: consignerName,
        address: consignerAddress,
        phone: consignerPhone,
      },
      consignee: {
        name: consigneeName,
        address: consigneeAddress,
        phone: consigneePhone,
      },
      gstPaidBy,
      lorryNo,
      invoiceNo,
      invoiceDate,
      basis,
      packing,
      packages,
      goods,
      freight,
      biltyCharges,
      labour,
      gstCharges,
      grandTotal,
      advance,
      balance,
    };
    router.push({
      pathname: "/preview",
      params: { data: JSON.stringify(data) },
    });
  };

  return (
    <SafeAreaView>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {/* Section: Consignment Info */}
        <Text variant="titleMedium">Consignment Info</Text>
        <TextInput mode="outlined" label="Bilty No." value={biltyNo} onChangeText={setBiltyNo} style={{ marginBottom: 10 }} />
        <TextInput mode="outlined" label="Date" value={date} onChangeText={setDate} style={{ marginBottom: 10 }} />

        {/* Section: Transport */}
        <Text variant="titleMedium">Transport</Text>
        <TextInput mode="outlined" label="From" value={from} onChangeText={setFrom} style={{ marginBottom: 10 }} />
        <TextInput mode="outlined" label="To" value={to} onChangeText={setTo} style={{ marginBottom: 10 }} />
        <TextInput mode="outlined" label="Lorry No." value={lorryNo} onChangeText={setLorryNo} style={{ marginBottom: 10 }} />
        <TextInput mode="outlined" label="Invoice No." value={invoiceNo} onChangeText={setInvoiceNo} style={{ marginBottom: 10 }} />
        <TextInput mode="outlined" label="Invoice Date" value={invoiceDate} onChangeText={setInvoiceDate} style={{ marginBottom: 10 }} />

        {/* Section: Parties */}
        <Text variant="titleMedium">Consignor & Consignee</Text>

        <Card style={{ marginBottom: 12, padding: 8 }}>
          <Text variant="titleSmall">Consignor</Text>
          <TextInput mode="outlined" label="Name" value={consignerName} onChangeText={setConsignerName} style={{ marginBottom: 8 }} />
          <TextInput mode="outlined" label="Address" value={consignerAddress} onChangeText={setConsignerAddress} style={{ marginBottom: 8 }} multiline />
          <TextInput mode="outlined" label="Phone" value={consignerPhone} onChangeText={setConsignerPhone} keyboardType="phone-pad" />
        </Card>

        <Card style={{ marginBottom: 12, padding: 8 }}>
          <Text variant="titleSmall">Consignee</Text>
          <TextInput mode="outlined" label="Name" value={consigneeName} onChangeText={setConsigneeName} style={{ marginBottom: 8 }} />
          <TextInput mode="outlined" label="Address" value={consigneeAddress} onChangeText={setConsigneeAddress} style={{ marginBottom: 8 }} multiline />
          <TextInput mode="outlined" label="Phone" value={consigneePhone} onChangeText={setConsigneePhone} keyboardType="phone-pad" />
        </Card>

        {/* GST Paid By */}
        <Text variant="titleMedium">GST Paid By</Text>
        <RadioButton.Group onValueChange={setGstPaidBy} value={gstPaidBy}>
          <RadioButton.Item label="Consignor" value="consignor" />
          <RadioButton.Item label="Consignee" value="consignee" />
          <RadioButton.Item label="Transporter" value="transporter" />
        </RadioButton.Group>

        {/* Goods Section */}
        <Text variant="titleMedium">Goods</Text>
        <TextInput mode="outlined" label="Packing Method" value={packing} onChangeText={setPacking} style={{ marginBottom: 10 }} />
        <TextInput mode="outlined" label="No. of Packages" value={packages} onChangeText={setPackages} keyboardType="numeric" style={{ marginBottom: 10 }} />

        {goods.map((item, index) => (
          <Card key={index} style={{ marginBottom: 10, padding: 8 }}>
            <Text variant="titleSmall">Item {index + 1}</Text>
            <TextInput mode="outlined" label="Description" value={item.description} onChangeText={(t) => updateRow(index, "description", t)} style={{ marginBottom: 5 }} />
            <TextInput mode="outlined" label="Packing" value={item.packing} onChangeText={(t) => updateRow(index, "packing", t)} style={{ marginBottom: 5 }} />
            <TextInput mode="outlined" label="Actual Wt" value={item.actualWt} onChangeText={(t) => updateRow(index, "actualWt", t)} keyboardType="numeric" style={{ marginBottom: 5 }} />
            <TextInput mode="outlined" label="Charged Wt" value={item.chargedWt} onChangeText={(t) => updateRow(index, "chargedWt", t)} keyboardType="numeric" style={{ marginBottom: 5 }} />
            <TextInput mode="outlined" label="Rate" value={item.rate} onChangeText={(t) => updateRow(index, "rate", t)} keyboardType="numeric" style={{ marginBottom: 5 }} />
          </Card>
        ))}
        <Button mode="outlined" onPress={addRow}>+ Add Item</Button>

        {/* Charges */}
        <Divider style={{ marginVertical: 10 }} />
        <Text variant="titleMedium">Charges</Text>
        <TextInput mode="outlined" label="Freight" value={freight} onChangeText={setFreight} keyboardType="numeric" style={{ marginBottom: 10 }} />
        <TextInput mode="outlined" label="Bilty Charges" value={biltyCharges} onChangeText={setBiltyCharges} keyboardType="numeric" style={{ marginBottom: 10 }} />
        <TextInput mode="outlined" label="Labour" value={labour} onChangeText={setLabour} keyboardType="numeric" style={{ marginBottom: 10 }} />
        <TextInput mode="outlined" label="GST Charges" value={gstCharges} onChangeText={setGstCharges} keyboardType="numeric" style={{ marginBottom: 10 }} />
        <TextInput mode="outlined" label="Advance" value={advance} onChangeText={setAdvance} keyboardType="numeric" style={{ marginBottom: 10 }} />
        <TextInput mode="outlined" label="Grand Total" value={grandTotal.toString()} editable={false} style={{ marginBottom: 10 }} />
        <TextInput mode="outlined" label="Balance" value={balance.toString()} editable={false} style={{ marginBottom: 10 }} />

        {/* Basis of Booking */}
        <Text variant="titleMedium">Basis of Booking</Text>
        <RadioButton.Group onValueChange={setBasis} value={basis}>
          <RadioButton.Item label="To Pay" value="to-pay" />
          <RadioButton.Item label="Paid" value="paid" />
          <RadioButton.Item label="T.B.B" value="tbb" />
        </RadioButton.Group>

        {/* Submit */}
        <Button mode="contained" onPress={handleSubmit} style={{ marginTop: 20 }}>Preview</Button>
      </ScrollView>
    </SafeAreaView>
  );
}
