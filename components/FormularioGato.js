import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";

import * as ImagePicker from "expo-image-picker";

import { registrarGato } from "../services/gatoService";

export default function FormularioGato() {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [peso, setPeso] = useState("");
  const [raza, setRaza] = useState("");
  const [imagen, setImagen] = useState(null);

  const seleccionarImagen = async () => {
    const permiso =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permiso.granted) {
      Alert.alert(
        "Permiso requerido",
        "Necesitamos permiso para acceder a tus imágenes."
      );
      return;
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!resultado.canceled) {
      setImagen(resultado.assets[0]);
    }
  };

  const enviarFormulario = async () => {
    if (!nombre || !edad || !peso || !raza || !imagen) {
      Alert.alert(
        "Campos incompletos",
        "Completa todos los campos y selecciona una imagen."
      );
      return;
    }

    try {
      const data = await registrarGato({
        nombre,
        edad,
        peso,
        raza,
        imagen,
      });

      Alert.alert(
        "Éxito",
        data.mensaje || "Gato registrado correctamente."
      );

      setNombre("");
      setEdad("");
      setPeso("");
      setRaza("");
      setImagen(null);
    } catch (error) {
      console.error(error);

      Alert.alert(
        "Error",
        error.message || "No se pudo conectar con el servidor."
      );
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>

        <Text style={styles.titulo}>
          Registro de Gato
        </Text>

        <Text style={styles.label}>Nombre</Text>

        <TextInput
          style={styles.input}
          placeholder="Ej: Michi"
          value={nombre}
          onChangeText={setNombre}
        />

        <Text style={styles.label}>Edad (años)</Text>

        <TextInput
          style={styles.input}
          placeholder="Ej: 2.5"
          keyboardType="decimal-pad"
          value={edad}
          onChangeText={setEdad}
        />

        <Text style={styles.label}>Peso (kg)</Text>

        <TextInput
          style={styles.input}
          placeholder="Ej: 4.2"
          keyboardType="decimal-pad"
          value={peso}
          onChangeText={setPeso}
        />

        <Text style={styles.label}>Raza</Text>

        <TextInput
          style={styles.input}
          placeholder="Ej: Siames"
          value={raza}
          onChangeText={setRaza}
        />

        <Text style={styles.label}>Imagen del gato</Text>

        <TouchableOpacity
          style={styles.botonImagen}
          onPress={seleccionarImagen}
        >
          <Text style={styles.textoBoton}>
            Seleccionar imagen
          </Text>
        </TouchableOpacity>

        {imagen && (
          <Image
            source={{ uri: imagen.uri }}
            style={styles.preview}
          />
        )}

        <TouchableOpacity
          style={styles.botonEnviar}
          onPress={enviarFormulario}
        >
          <Text style={styles.textoEnviar}>
            Registrar Gato
          </Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f7fa",
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 20,
    elevation: 5,
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
    marginTop: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fafafa",
  },

  botonImagen: {
    backgroundColor: "#6c757d",
    padding: 14,
    borderRadius: 10,
    marginTop: 5,
  },

  textoBoton: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  preview: {
    width: "100%",
    height: 220,
    marginTop: 15,
    borderRadius: 12,
  },

  botonEnviar: {
    backgroundColor: "#0d6efd",
    padding: 16,
    borderRadius: 10,
    marginTop: 25,
  },

  textoEnviar: {
    color: "#fff",
    textAlign: "center",
    fontSize: 17,
    fontWeight: "bold",
  },
});
