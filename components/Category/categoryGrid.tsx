import { View } from "react-native";
import CategoryItem from "./categoryItem";
import { Style } from "./style";

import Bebidas from "@/assets/images/category/bebidas.png";
import Clube from "@/assets/images/category/clube.png";
import Express from "@/assets/images/category/express.png";
import Farmacia from "@/assets/images/category/farmacia.png";
import Mercado from "@/assets/images/category/mercado.png";
import PetShop from "@/assets/images/category/petshop.png";
import Restaurante from "@/assets/images/category/restaurante.png";
import Shopping from "@/assets/images/category/shopping.png";

export default function CategoryGrid(){
    return(
        <View style={Style.itemGrid}>
            <CategoryItem image={Restaurante} label="Restaurantes"/>
            <CategoryItem image={Mercado} label="Mercados"/>
            <CategoryItem image={Clube} label="Clube Ifood"/>
            <CategoryItem image={Farmacia} label="Farmácias"/>
            <CategoryItem image={PetShop} label="Pet shops"/>
            <CategoryItem image={Express} label="Express"/>
            <CategoryItem image={Bebidas} label="Bebidas"/>
            <CategoryItem image={Shopping} label="Shopping"/>
        </View>
    )
}