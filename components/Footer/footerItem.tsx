import { Text, TouchableOpacity, View } from "react-native";
import { Style } from "./style";

export default function FooterItem( props:any ) {
  return (
    <TouchableOpacity>
      <View style={Style.itemContainer}>
        {props.icon}
        <Text style={Style.label}>{props.label}</Text>
      </View>
    </TouchableOpacity>
  );
}