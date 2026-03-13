import { Text, TouchableOpacity, View } from "react-native";
import { Style } from "./style";

import Notificacao from "@/assets/icons/bell.svg";
import MaisInfo from "@/assets/icons/chevron-down.svg";

export default function Header() {
  return (
    <View style={Style.container}>
      <TouchableOpacity>
        <View style={Style.leftContainer}>
          <Text style={Style.title}>
            Endereço, 123
          </Text>

          <MaisInfo width={16} height={16} stroke="red" />
        </View>
      </TouchableOpacity>
      
      <TouchableOpacity>
        <Notificacao width={20} height={20} stroke="red" />
      </TouchableOpacity>
    </View>
  );
}