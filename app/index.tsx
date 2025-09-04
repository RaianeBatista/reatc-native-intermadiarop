import { router } from "expo-router";
import { useEffect } from "react";
import { View, StyleSheet, Text, Button } from "react-native";

export default function Screen() {
  const getProducts = async () => {//Toda requisição deve-se pôr dentro de uma função para controlar a execução
    const response = await fetch("https://site.com/products"); // engloba a requisição numa função
    const json = await response.json(); // lista de produtos

    //armazema os produtos em algum lugar
  };

  useEffect(() => {
    // Aqui o useEfecct, com o [] vazio, fica monitorando o state, variavel ou função, e quando modificar ele executa algo, o useEffect, sempre vai ser executado pelo menos uma vez, aqui quando o componente for renderizado pela primeira vez
    getProducts(); // executa somente uma vez
  }, []); // 1º parametro é uma função, 2º parâmetro é um array de dependencias

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Tela Inicial</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  h1: {
    fontSize: 22,
  },
});
