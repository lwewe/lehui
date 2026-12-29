 
import SencIndexView from "@/views/senvic/sencIndexView.vue";
import SencPersonCenter from "@/views/senvic/senic/PersonCenter.vue";
import SencPaymentPage from "@/views/senvic/senic/PaymentPage.vue";
import SencFilmDetail from "@/views/senvic/senic/FilmDetail.vue";
import SencOrderPage from "@/views/senvic/senic/OrderPage.vue";
import SencHotList from "@/views/senvic/senic/HotList.vue";
import SencCityList from "@/views/senvic/senic/CityList.vue";
 



const sencRoutes = [
    { path: '/sencIndexView', component: SencIndexView, meta: { title: '景区首页' } },
    { path: '/sencPersonCenter', component: SencPersonCenter, meta: { title: '景区' } },
    { path: '/sencPaymentPage', component: SencPaymentPage, meta: { title: '景区' } },
    { path: '/sencFilmDetail', component: SencFilmDetail, meta: { title: '景区' } },
    { path: '/sencOrderPage', component: SencOrderPage, meta: { title: '景区' } },
    { path: '/sencHotList', component: SencHotList, meta: { title: '景区' } },
    { path: '/sencCityList', component: SencCityList, meta: { title: '景区' } },
   

];

export default sencRoutes;