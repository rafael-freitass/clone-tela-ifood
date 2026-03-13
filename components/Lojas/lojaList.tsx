import { FlatList } from "react-native";
import LojaItem from "./lojaItem";
import { Style } from "./style";

export default function LojaList(props:any){
  return (
    <FlatList
      data={props.data}
      horizontal
      renderItem={({ item }) => <LojaItem {...item} />}
      keyExtractor={(item) => item.id.toString()}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={Style.list}
    />
  );
}