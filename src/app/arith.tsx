import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

// คุมโทนพาสเทลหวานๆ มินิมอล
const Colors = {
    background: '#FAFBFB',     // พื้นหลังขาวคลีนสบายตา
    displayBg: '#FFF0F5',      // ชมพูพาสเทลอ่อนสำหรับกล่องผลลัพธ์
    activeText: '#555',       // สีเทาเข้มอ่านง่าย
    inputBg: '#FFFBF0',        // เหลืองพาสเทลอ่อนสำหรับช่องกรอก
    inputBorder: '#E1F5FE',    // ฟ้าพาสเทลสำหรับเส้นขอบ
    buttonPlus: '#B3E5FC',     // ฟ้าพาสเทลสำหรับปุ่ม ADD
    buttonMinus: '#FFD1DC',    // ชมพูพาสเทลสำหรับปุ่ม SUB
    buttonReset: '#FFF5CC',    // เหลืองพาสเทลสำหรับปุ่ม Reset
};

const Arith = () => {
    // ใช้สตริงว่างแทนเลข 0 เพื่อให้เวลาพิมพ์แล้วลบออกได้เคลียร์ๆ ครับ
    const [x, setX] = useState("");
    const [y, setY] = useState("");
    const [z, setZ] = useState("0");

    return (
        <View style={styles.container}>
            {/* กล่องแสดงผลลัพธ์ - สีชมพูพาสเทลนุ่มนวล */}
            <View style={styles.resultBox}>
                <Text style={styles.resultTitle}>Result</Text>
                <Text style={styles.resultText}>{z}</Text>
            </View>

            {/* ส่วนกล่องข้อความกรอกตัวเลข */}
            <View style={styles.inputContainer}>
                <Text style={styles.minimalLabel}>Number X:</Text>
                <TextInput
                    style={styles.input}
                    keyboardType="number-pad"
                    placeholder="Enter number (x)"
                    placeholderTextColor="#CCC"
                    value={x}
                    onChangeText={(text) => setX(text)}
                />

                <Text style={styles.minimalLabel}>Number Y:</Text>
                <TextInput
                    style={styles.input}
                    keyboardType="number-pad"
                    placeholder="Enter number (y)"
                    placeholderTextColor="#CCC"
                    value={y}
                    onChangeText={(text) => setY(text)}
                />
            </View>

            {/* แพ็กปุ่มคำนวณและรีเซ็ตสไตล์มินิมอลแบบแนวนอน */}
            <View style={styles.buttonPack}>
                {/* ปุ่มบวกสีฟ้าพาสเทล */}
                <TouchableOpacity
                    style={[styles.button, { backgroundColor: Colors.buttonPlus }]}
                    onPress={() => setZ(String(Number(x) + Number(y)))}
                >
                    <Text style={styles.buttonLabel}>ADD</Text>
                </TouchableOpacity>

                {/* ปุ่มลบสีชมพูพาสเทล */}
                <TouchableOpacity
                    style={[styles.button, { backgroundColor: Colors.buttonMinus }]}
                    onPress={() => setZ(String(Number(x) - Number(y)))}
                >
                    <Text style={styles.buttonLabel}>SUB</Text>
                </TouchableOpacity>

                {/* ปุ่มรีเซ็ตสีเหลืองพาสเทล */}
                <TouchableOpacity
                    style={[styles.button, { backgroundColor: Colors.buttonReset }]}
                    onPress={() => {
                        setX("");
                        setY("");
                        setZ("0");
                    }}
                >
                    <Text style={[styles.buttonLabel, { color: '#666' }]}>Reset</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 25,
        backgroundColor: Colors.background,
    },
    resultBox: {
        backgroundColor: Colors.displayBg,
        padding: 20,
        borderRadius: 15,
        alignItems: 'center',
        marginVertical: 15,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    resultTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.activeText,
        marginBottom: 5,
    },
    resultText: {
        fontSize: 28,
        fontWeight: '600',
        color: Colors.activeText,
    },
    inputContainer: {
        marginVertical: 10,
    },
    minimalLabel: {
        color: '#666',
        fontSize: 14,
        marginBottom: 6,
        fontWeight: '500',
    },
    input: {
        height: 50,
        borderColor: Colors.inputBorder,
        borderWidth: 1,
        marginBottom: 15,
        padding: 12,
        borderRadius: 8,
        backgroundColor: Colors.inputBg,
        fontSize: 15,
        color: Colors.activeText,
    },
    buttonPack: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10,
        marginTop: 10,
    },
    button: {
        flex: 1, // ปรับให้ปุ่มทั้ง 3 กว้างเท่ากันพอดีหน้าจอ
        height: 48,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 2,
        elevation: 1,
    },
    buttonLabel: {
        color: '#FFF',
        fontSize: 15,
        fontWeight: 'bold',
    }
});

export default Arith;