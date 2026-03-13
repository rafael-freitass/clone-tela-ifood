import { StyleSheet } from "react-native";

export const Style = StyleSheet.create({

  section:{
    paddingHorizontal:16,
    marginTop:24
  },

  header:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center"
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

  subtitle:{
    color:"#9ca3af",
    marginBottom:14
  },

  list:{
    paddingVertical:4
  },

  itemContainer:{
    alignItems:"center",
    marginRight:16,
    width:100,
  },

  image:{
    width:100,
    height:100,
    borderRadius:50,
    marginBottom:6
  },

  nome:{
    fontSize:12,
    textAlign:"center",
    color:"#333"
  }

});