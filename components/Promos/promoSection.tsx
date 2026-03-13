import { Text, View } from "react-native";
import PromoList from "./promoList";
import { styles } from "./style";

export default function PromoSection(){
  const promos = [
    {
      id: 1,
      nome: "50 Uni. Mini Salgados Fritos",
      desconto: "R$ 12,99",
      preco: "R$ 39,99",
      tempo: "42-52 min",
      frete: "Grátis",
      image: require("@/assets/images/produtos/salgadinho.jpg")
    },
    {
      id: 2,
      nome: "X Burguer",
      desconto: "R$ 4,99",
      preco: "R$ 20,99",
      tempo: "41-51 min",
      frete: "Grátis",
      image: require("@/assets/images/produtos/hamburguer.jpg")
    },
    {
      id: 3,
      nome: "100 Uni. Mini Salgados Fritos",
      desconto: "R$ 20.99",
      preco: "R$ 49,99",
      tempo: "41-51 min",
      frete: "Grátis",
      image: require("@/assets/images/produtos/salgadinho.jpg")
    },
    {
      id: 4,
      nome: "Mix Burguer",
      desconto: "R$ 10,99",
      preco: "R$ 25,99",
      tempo: "41-51 min",
      frete: "Grátis",
      image: require("@/assets/images/produtos/hamburguer.jpg")
    }];

  return(
      <View style={styles.section}>

        <View style={styles.header}>
            <Text style={styles.title}>
                Promoções com entrega grátis
            </Text>

            <Text style={styles.seeMore}>
                Ver mais
            </Text>
        </View>

        <PromoList data={promos}/>

      </View>
  );
}