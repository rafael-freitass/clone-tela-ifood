import { Image, Text, TouchableOpacity } from "react-native";
import { Style } from "./style";

export default function LojaItem(props:any){
    return(
        <TouchableOpacity style={Style.itemContainer}>

            <Image
                source={props.imagem}
                style={Style.image}
                resizeMode="cover"
            />

            <Text style={Style.nome} numberOfLines={1}>
                {props.nome}
            </Text>

        </TouchableOpacity>
    );
}