import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

  section:{
    paddingHorizontal:16,
    marginTop:20
  },

  header:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
    marginBottom:12
  },

  title:{
    fontSize:16,
    fontWeight:"600",
    color:"#333"
  },

  seeMore:{
    color:"#ff3b30",
    fontWeight:"500"
  },

  itemContainer:{
    flexDirection:"row",
    alignItems:"center",
    width:260,
    marginRight:16
  },

  image:{
    width:70,
    height:70,
    borderRadius:8,
    marginRight:10
  },

  info:{
    flex:1
  },

  nome:{
    fontSize:14,
    fontWeight:"500",
    color:"#333",
    marginBottom:4
  },

  priceRow:{
    flexDirection:"row",
    alignItems:"center",
    marginBottom:4
  },

  desconto:{
    color:"#16a34a",
    fontWeight:"600",
    marginRight:6
  },

  preco:{
    color:"#9ca3af",
    textDecorationLine:"line-through"
  },

  details:{
    flexDirection:"row"
  },

  tempo:{
    color:"#6b7280",
    fontSize:12,
    marginRight:6
  },

  frete:{
    color:"#16a34a",
    fontSize:12,
    fontWeight:"500"
  }

});