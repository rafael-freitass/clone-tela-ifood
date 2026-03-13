import { Image, Text, TouchableOpacity, View } from "react-native";
import { styles } from "./style";

export default function PromoItem(props:any){
    return(
        <TouchableOpacity style={styles.itemContainer}>

            <Image
                source={props.image}
                style={styles.image}
                resizeMode="cover"
            />

            <View style={styles.info}>

                <Text style={styles.nome} numberOfLines={2}>
                    {props.nome}
                </Text>

                <View style={styles.priceRow}>
                    <Text style={styles.desconto}>
                        {props.desconto}
                    </Text>

                    <Text style={styles.preco}>
                        {props.preco}
                    </Text>
                </View>

                <View style={styles.details}>
                    <Text style={styles.tempo}>
                        {props.tempo}
                    </Text>

                    <Text style={styles.frete}>
                        • {props.frete}
                    </Text>
                </View>

            </View>

        </TouchableOpacity>
    );
}