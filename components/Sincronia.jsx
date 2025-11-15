import { Text, View, Button, TextInput } from 'react-native';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Sincronia() {
    const [value, setValue] = useState('');
    const [storagedValue, setStoragedValue] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        // Controle de exceção normalmente aplicado em função assíncrona
        try {
            const data = await AsyncStorage.getItem('minhaChave');
            setStoragedValue(data || "Nenhum dado armazenado");
            console.log("Dados carregados", data);
        } catch (error) {
            console.error("Erro ao carregar: ", error);
        }
    }

    const saveData = async () => {
        try {
            const data = await AsyncStorage.setItem('minhaChave', value);
            loadData();
            console.log("Dados salvos com sucesso", data);
        } catch (error) {
            console.error("Erro ao salvar: ", error);
        }
    }

    const removeData = async () => {
        try {
            const data = await AsyncStorage.removeItem('minhaChave');
            loadData();
            console.log("Dados removidos com sucesso", data);
        } catch (error) {
            console.error("Erro ao remover: ", error);
        }
    }

    return (
        <View style={{ flex: 1, padding: 50 }}>
            <TextInput
                placeholder='Digite algo'
                value={value}
                onChangeText={setValue}
                style={{ borderWidth: 1, padding: 10, marginVertical: 10 }}
            />

            <Button title='Salvar' onPress={saveData} />
            <Button title='Carregar' onPress={loadData} />
            <Button title='Remover' onPress={removeData} />

            <Text style={{ marginTop: 20 }}>Valor armazenado: {storagedValue}</Text>
        </View>
    );

}