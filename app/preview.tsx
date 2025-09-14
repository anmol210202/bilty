import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import { useLocalSearchParams } from "expo-router";
import { useRef } from "react";
import { Dimensions, Text, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { Button } from "react-native-paper";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { captureRef } from "react-native-view-shot";

const { width } = Dimensions.get("window");

// Shrink text helper with fallback
const ShrinkText = ({ children }: { children?: string }) => (
  <Text
    numberOfLines={1}
    adjustsFontSizeToFit
    minimumFontScale={0.6}
    className="text-[10px] px-1"
  >
    {children || "--"}
  </Text>
);

export default function PreviewScreen() {
  const { data } = useLocalSearchParams();

  // Parse safely
  let form: any = {};
  try {
    form = data ? JSON.parse(String(data)) : {};
  } catch (e) {
    console.error("❌ Invalid form data:", e);
  }

  const sheetRef = useRef<View>(null);

  // Zoom + pan state
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedX = useSharedValue(0);
  const savedY = useSharedValue(0);

  // Gestures
  const pinch = Gesture.Pinch()
    .onUpdate((e) => {
      scale.value = savedScale.value * e.scale;
    })
    .onEnd(() => {
      savedScale.value = scale.value;
    });

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      translateX.value = savedX.value + e.translationX;
      translateY.value = savedY.value + e.translationY;
    })
    .onEnd(() => {
      savedX.value = translateX.value;
      savedY.value = translateY.value;
    });

  const composed = Gesture.Simultaneous(pan, pinch);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  // PDF generation
  const handleDownload = async () => {
    try {
      if (!sheetRef.current) throw new Error("No ref to capture");

      const base64 = await captureRef(sheetRef.current, {
        format: "png",
        quality: 1,
        result: "base64",
      });

      const html = `
        <html>
          <head>
            <style>
              @page { size: A4; margin: 0; }
              body { margin: 0; padding: 0; }
              .page {
                width: 210mm;
                height: 297mm;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow: hidden;
              }
              img {
                width: 100%;
                height: auto;
                object-fit: contain;
              }
            </style>
          </head>
          <body>
            <div class="page">
              <img src="data:image/png;base64,${base64}" />
            </div>
          </body>
        </html>
      `;

      const { uri: pdfUri } = await Print.printToFileAsync({ html });

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(pdfUri);
      } else {
        console.warn("Sharing not available on this device");
      }
    } catch (e) {
      console.error("❌ PDF generation failed:", e);
    }
  };

  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-neutral-200">
      <GestureDetector gesture={composed}>
        <Animated.View style={animatedStyle}>
          <View
            ref={sheetRef}
            collapsable={false}
            style={{
              width: width - 16,
              aspectRatio: 210 / 297,
              backgroundColor: "white",
              borderWidth: 1,
              borderColor: "black",
            }}
          >
            {/* Header */}
            <View className="border-b border-black p-1">
              <Text className="text-center font-bold text-sm uppercase">
                AHM TRANSPORT SERVICE
              </Text>
              <Text className="text-center text-[9px]">
                Rampur-Bilaspur Road, Vill. & Post Bhot - 244901 (U.P)
              </Text>
              <Text className="text-center text-[9px]">
                GSTIN: 09CPGPS1323P1ZD
              </Text>
            </View>

            {/* AT OWNER’S RISK / BROKER */}
            <View className="flex-row border-b border-black">
              <Text className="flex-1 text-center font-bold text-[9px] border-r border-black">
                AT OWNER’S RISK
              </Text>
              <Text className="flex-1 text-center font-bold text-[9px]">
                FREIGHT BROKER
              </Text>
            </View>

            {/* Invoice / Insurance / Lorry / Bilty */}
            <View className="flex-row border-b border-black">
              <View className="w-[90px] border-r border-black">
                <Text className="text-[9px] px-1 font-bold border-b border-black">
                  Invoice No. & Date
                </Text>
                <ShrinkText>
                  {(form.invoiceNo ? form.invoiceNo : "--") +
                    " / " +
                    (form.invoiceDate ? form.invoiceDate : "--")}
                </ShrinkText>
              </View>
              <View className="flex-1 border-r border-black">
                <Text className="text-[9px] px-1 font-bold border-b border-black">
                  Insurance
                </Text>
                <Text className="text-[8px] px-1 leading-3">
                  The customer has stated that he has insured/not insured the
                  consignment
                </Text>
              </View>
              <View className="w-[70px] border-r border-black">
                <Text className="text-[9px] px-1 font-bold border-b border-black">
                  Lorry No.
                </Text>
                <ShrinkText>{form.lorryNo}</ShrinkText>
              </View>
              <View className="w-[70px]">
                <Text className="text-[9px] px-1 font-bold border-b border-black">
                  Consignment No.
                </Text>
                <ShrinkText>{form.biltyNo}</ShrinkText>
              </View>
            </View>

            {/* PAN / Delivery / Phone / GST Paid */}
            <View className="flex-row border-b border-black">
              <View className="flex-1 border-r border-black">
                <Text className="text-[9px] px-1 font-bold border-b border-black">
                  PAN No.
                </Text>
                <Text className="text-[10px] px-1">CPGPS1323P</Text>
              </View>
              <View className="flex-1 border-r border-black">
                <Text className="text-[9px] px-1 font-bold border-b border-black">
                  Delivery Address
                </Text>
                <ShrinkText>{form.to}</ShrinkText>
              </View>
              <View className="w-[70px] border-r border-black">
                <Text className="text-[9px] px-1 font-bold border-b border-black">
                  Phone No.
                </Text>
                <ShrinkText>{form.consignee?.phone}</ShrinkText>
              </View>
              <View className="w-[80px]">
                <Text className="text-[9px] px-1 font-bold border-b border-black">
                  GST Paid By
                </Text>
                <ShrinkText>{form.gstPaidBy}</ShrinkText>
              </View>
            </View>

            {/* Consignor */}
            <View className="border-b border-black">
              <Text className="text-[9px] px-1 font-bold border-b border-black">
                Consignor’s Name & Address
              </Text>
              <ShrinkText>{form.consigner?.name}</ShrinkText>
              <ShrinkText>{form.consigner?.address}</ShrinkText>
            </View>

            {/* Consignee */}
            <View className="border-b border-black">
              <Text className="text-[9px] px-1 font-bold border-b border-black">
                Consignee’s Name & Address
              </Text>
              <ShrinkText>{form.consignee?.name}</ShrinkText>
              <ShrinkText>{form.consignee?.address}</ShrinkText>
            </View>

            {/* Date / From / To */}
            <View className="flex-row border-b border-black">
              <View className="w-[80px] border-r border-black">
                <Text className="text-[9px] px-1 font-bold border-b border-black">
                  Date
                </Text>
                <ShrinkText>{form.date}</ShrinkText>
              </View>
              <View className="flex-1 border-r border-black">
                <Text className="text-[9px] px-1 font-bold border-b border-black">
                  From
                </Text>
                <ShrinkText>{form.from}</ShrinkText>
              </View>
              <View className="flex-1">
                <Text className="text-[9px] px-1 font-bold border-b border-black">
                  To
                </Text>
                <ShrinkText>{form.to}</ShrinkText>
              </View>
            </View>

            {/* Goods Table */}
            <View className="border-b border-black flex-1">
              <View className="flex-row border-b border-black">
                <Text className="w-[70px] text-[9px] font-bold p-1 border-r border-black">
                  Packing
                </Text>
                <Text className="flex-1 text-[9px] font-bold p-1 border-r border-black">
                  Description
                </Text>
                <Text className="w-[50px] text-[9px] font-bold p-1 border-r border-black">
                  Act Wt
                </Text>
                <Text className="w-[50px] text-[9px] font-bold p-1 border-r border-black">
                  Chg Wt
                </Text>
                <Text className="w-[50px] text-[9px] font-bold p-1">Rate</Text>
              </View>
              {form.goods?.map((item: any, idx: number) => (
                <View key={idx} className="flex-row border-b border-black">
                  <Text className="w-[70px] text-[9px] p-1 border-r border-black">
                    {item.packing || "--"}
                  </Text>
                  <Text className="flex-1 text-[9px] p-1 border-r border-black">
                    {item.description || "--"}
                  </Text>
                  <Text className="w-[50px] text-[9px] p-1 border-r border-black">
                    {item.actualWt || "--"}
                  </Text>
                  <Text className="w-[50px] text-[9px] p-1 border-r border-black">
                    {item.chargedWt || "--"}
                  </Text>
                  <Text className="w-[50px] text-[9px] p-1">{item.rate || "--"}</Text>
                </View>
              ))}
            </View>

            {/* Charges */}
            <View className="flex-row border-b border-black">
              <View className="flex-1 border-r border-black p-1">
                <Text className="text-[9px]">Freight: {form.freight || "--"}</Text>
                <Text className="text-[9px]">Labour: {form.labour || "--"}</Text>
                <Text className="text-[9px]">GST: {form.gstCharges || "--"}</Text>
                <Text className="text-[9px]">Bilty: {form.biltyCharges || "--"}</Text>
              </View>
              <View className="w-[120px] p-1">
                <Text className="text-[9px]">Grand Total: {form.grandTotal || "--"}</Text>
                <Text className="text-[9px]">Advance: {form.advance || "--"}</Text>
                <Text className="text-[9px]">Balance: {form.balance || "--"}</Text>
              </View>
            </View>

            {/* Footer */}
            <View className="flex-row">
              <View className="flex-1 border-r border-black">
                <Text className="text-[9px] px-1 font-bold border-b border-black">
                  Declared Value
                </Text>
                <Text className="text-[10px] px-1">--</Text>
              </View>
              <View className="flex-1 border-r border-black">
                <Text className="text-[9px] px-1 font-bold border-b border-black">
                  Driver
                </Text>
              </View>
              <View className="flex-1">
                <Text className="text-[9px] px-1 font-bold border-b border-black">
                  Booking Clerk
                </Text>
              </View>
            </View>
          </View>
        </Animated.View>
      </GestureDetector>

      <View className="absolute bottom-5">
        <Button
          mode="contained"
          icon="file-pdf-box"
          onPress={handleDownload}
          style={{ marginTop: 16 }}
        >
          Download / Share PDF
        </Button>
      </View>
    </SafeAreaView>
  );
}
