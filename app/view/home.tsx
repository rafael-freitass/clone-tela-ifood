import BannerCarousel from "@/components/Banner/bannerCarousel"
import CategoryGrid from "@/components/Category/categoryGrid"
import Footer from "@/components/Footer/footer"
import Header from "@/components/Header/header"
import LojaSection from "@/components/Lojas/lojaSection"
import PromoSection from "@/components/Promos/promoSection"
import { ScrollView } from "react-native"

export default function Home(){
    return(
    <ScrollView>
        <Header/>
        <CategoryGrid/>
        <BannerCarousel/>
        <PromoSection/>
        <LojaSection/>
        <Footer/>
    </ScrollView>
    )
}