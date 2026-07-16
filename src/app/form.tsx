import { useState } from "react";
import { ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { Dropdown } from 'react-native-element-dropdown'; // npm i react-native-element-dropdown
import { RadioButton } from 'react-native-paper'; // npm i react-native-paper
import { SafeAreaView } from "react-native-safe-area-context";

// กำหนดพาเลตสีพาสเทลเพื่อให้เรียกใช้ง่าย
const Colors = {
    background: '#FAFBFB',     // ขาวอมเทานิดๆ เพื่อให้สะอาดตา
    displayBg: '#FFF0F5',      // ชมพูพาสเทลอ่อน (Pink)
    inputBg: '#FFFBF0',        // เหลืองพาสเทลอ่อนมาก (Yellow)
    label: '#808080',         // สีเทาอ่อน (Minimal Text)
    activeText: '#555',       // สีเทาเข้ม
    inputBorder: '#E1F5FE',    // ฟ้าพาสเทล (Light Blue) สำหรับขอบ
    switchTrack: '#B3E5FC',   // ฟ้าพาสเทลเข้มข้นขึ้นสำหรับสวิตช์ (Blue)
    switchThumb: '#FFD1DC',    // ชมพูพาสเทลสำหรับปุ่มสวิตช์ (Pink)
};

export default function Form() {
    const depts = [
        { label: 'Please Select Department', value: '', index: 0 },
        { label: 'Civil Engineering', value: 'CE', index: 1 },
        { label: 'Computer Education', value: 'CED', index: 2 },
        { label: 'Electrical Engineering', value: 'EE', index: 3 },
        { label: 'Mechanical Engineering', value: 'ME', index: 4 },
    ];

    const [data, setData] = useState({
        name: "",
        gender: '',
        dept: '',
        comment: '',
        isAgree: false,
    });

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* ส่วนแสดงผลข้อมูล - จัดให้ดูกะทัดรัดลง */}
                <View style={styles.displayArea}>
                    <Text style={styles.fieldText}>Name: {data.name} </Text>
                    <Text style={styles.fieldText}>Gender: {data.gender}</Text>
                    <Text style={styles.fieldText}>Dept: {data.dept}</Text>
                    <Text style={styles.fieldText}>Comment: {data.comment}</Text>
                    <Text style={styles.fieldText}>Agree: {data.isAgree ? 'Yes' : 'No'}</Text>
                </View>

                {/* ส่วนฟอร์มข้อมูล */}
                <ScrollView contentContainerStyle={styles.formContent} showsVerticalScrollIndicator={false}>
                   
                    {/* ข้อมูล Name */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.minimalLabel}>Name:</Text>
                        <TextInput
                            style={styles.input}
                            value={data.name}
                            onChangeText={(text) => setData({ ...data, name: text })}
                            placeholder='Your name...'
                            placeholderTextColor="#CCC"
                        />
                    </View>

                    {/* ข้อมูล Gender */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.minimalLabel}>Gender:</Text>
                        <RadioButton.Group
                            value={data.gender}
                            onValueChange={value => setData({ ...data, gender: value })}>
                            <View style={styles.radioBlock}>
                                <View style={styles.radioOption}>
                                    <RadioButton value="Male" color={Colors.switchTrack} />
                                    <Text style={styles.fieldText}>Male</Text>
                                </View>
                                <View style={styles.radioOption}>
                                    <RadioButton value="Female" color={Colors.switchThumb} />
                                    <Text style={styles.fieldText}>Female</Text>
                                </View>
                            </View>
                        </RadioButton.Group>
                    </View>

                    {/* ข้อมูล Department */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.minimalLabel}>Department:</Text>
                        <Dropdown
                            data={depts}
                            maxHeight={200}
                            labelField="label"
                            valueField="value"
                            placeholder="Pick your passion..."
                            onChange={item => setData({ ...data, dept: item.value })}
                            value={data.dept}
                            style={styles.dropdown}
                            placeholderStyle={styles.dropdownPlaceholder}
                            selectedTextStyle={styles.dropdownSelected}
                            containerStyle={styles.dropdownContainer}
                        />
                    </View>

                    {/* ข้อมูล Comment */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.minimalLabel}>Comment:</Text>
                        <TextInput
                            style={[styles.input, styles.commentInput]}
                            multiline
                            value={data.comment}
                            onChangeText={(text) => setData({ ...data, comment: text })}
                            placeholder='Share your thoughts...'
                            placeholderTextColor="#CCC"
                        />
                    </View>

                    {/* ข้อมูล Agree (Switch) */}
                    <View style={styles.switch_container}>
                        <Text style={styles.minimalLabel}>Do you agree?</Text>
                        <Switch
                            trackColor={{ true: Colors.switchTrack, false: '#EEE' }}
                            thumbColor={data.isAgree ? Colors.switchThumb : '#EEE'}
                            value={data.isAgree}
                            onValueChange={(value) => setData({ ...data, isAgree: value })}
                        />
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    container: {
        flex: 1,
        paddingHorizontal: 25, // เพิ่มช่องว่างด้านข้างให้ดูโล่งขึ้น
    },
    displayArea: {
        backgroundColor: Colors.displayBg,
        padding: 15,
        borderRadius: 15, // ขอบโค้งมนแบบมินิมอล
        marginVertical: 15,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    formContent: {
        paddingBottom: 30, // เว้นพื้นที่ด้านล่างสุด
    },
    inputGroup: {
        marginBottom: 18, // ระยะห่างระหว่างฟิลด์
    },
    minimalLabel: {
    color: '#666',        // ปรับจาก Colors.label (#808080) เป็นสีเทาที่เข้มขึ้นมาอีกนิด (#666)
    fontSize: 14,
    marginBottom: 6,
    fontWeight: '500',    // ปรับความหนาจาก '300' เป็น '500' เพื่อให้อ่านง่ายขึ้น
    letterSpacing: 0.5,
  },
    input: {
        height: 48,
        borderColor: Colors.inputBorder,
        borderWidth: 1,
        padding: 12,
        borderRadius: 8, // โค้งมนกำลังดี
        backgroundColor: Colors.inputBg,
        color: Colors.activeText,
        fontSize: 15,
    },
    commentInput: {
        height: 70, // ลดความสูงลงให้กะทัดรัด
    },
    fieldText: {
        color: Colors.activeText,
        fontSize: 15,
        lineHeight: 22,
        fontWeight: '400',
    },
    radioBlock: {
        flexDirection: 'row',
        marginTop: 4,
    },
    radioOption: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 25,
    },
    dropdown: {
        height: 48,
        borderColor: Colors.inputBorder,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        backgroundColor: Colors.inputBg,
    },
    dropdownPlaceholder: {
        color: '#CCC',
        fontSize: 15,
    },
    dropdownSelected: {
        color: Colors.activeText,
        fontSize: 15,
    },
    dropdownContainer: {
        borderRadius: 8,
        marginTop: 5,
        borderColor: Colors.inputBorder,
        borderWidth: 1,
    },
    switch_container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        backgroundColor: '#FFF', // กล่องสวิตช์แยกออกจากพื้นหลังนิดนึง
        borderRadius: 8,
        paddingHorizontal: 15,
        borderWidth: 1,
        borderColor: Colors.inputBorder,
        marginTop: 10,
    }
});