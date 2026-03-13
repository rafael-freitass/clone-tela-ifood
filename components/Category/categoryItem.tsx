import { Image, Text, TouchableOpacity, View } from "react-native";
import { Style } from "./style";

export default function CategoryItem(props:any){
    return(
        <TouchableOpacity style= {Style.itemContainer}>
            <View style={Style.card}>
                <Image source={props.image} style={Style.image}/>
            </View>
            <Text style={Style.label}> {props.label} </Text>
        </TouchableOpacity>
    );
}