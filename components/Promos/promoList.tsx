import { FlatList } from "react-native";
import PromoItem from "./promoItem";

export default function PromoList(props:any){
  return (
    <FlatList
      data={props.data}
      horizontal
      renderItem={({ item }) => <PromoItem {...item} />}
      keyExtractor={(item) => item.id.toString()}
      showsHorizontalScrollIndicator={false}
    />
  );
}