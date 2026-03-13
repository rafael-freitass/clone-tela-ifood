import { View } from "react-native";
import FooterItem from "./footerItem";
import { Style } from "./style";

import HomeIcon from "@/assets/icons/home.svg";
import OrdersIcon from "@/assets/icons/orders.svg";
import ProfileIcon from "@/assets/icons/profile.svg";
import SearchIcon from "@/assets/icons/search.svg";
import StoreIcon from "@/assets/icons/store.svg";

export default function Footer() {
  return (
    <View style={Style.footerContainer}>
      <FooterItem icon={<HomeIcon />} label="Início" />
      <FooterItem icon={<SearchIcon />} label="Busca" />
      <FooterItem icon={<StoreIcon />} label="Loja iFood" />
      <FooterItem icon={<OrdersIcon />} label="Pedidos" />
      <FooterItem icon={<ProfileIcon />} label="Perfil" />
    </View>
  );
}