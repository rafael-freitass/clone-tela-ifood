import { Text, View } from "react-native";
import LojaList from "./lojaList";
import { Style } from "./style";

export default function LojaSection(){

    const lojas = [ 
            { 
                id: 1, 
                nome: "loja 1", 
                imagem: require("@/assets/images/lojas/lanche1.png") 
            },
            { 
                id: 2, 
                nome: "loja 2", 
                imagem: require("@/assets/images/lojas/lanche2.png") 
            },
            { 
                id: 3, 
                nome: "loja 3", 
                imagem: require("@/assets/images/lojas/lanche3.png") 
            },
            { 
                id: 4, 
                nome: "loja 4", 
                imagem: require("@/assets/images/lojas/lanche4.png")
            },
            { 
                id: 5, 
                nome: "loja 5", 
                imagem: require("@/assets/images/lojas/lanche5.jpeg") 
            },
        ]

    return(
        <View style={Style.section}>

            <View style={Style.header}>
                <Text style={Style.title}>
                    Cupom e entrega grátis
                </Text>

                <Text style={Style.seeMore}>
                    Ver mais
                </Text>
            </View>

            <Text style={Style.subtitle}>
                Use seu cupom aqui!
            </Text>
            
            <LojaList data={lojas}/>
        </View>
    )
}