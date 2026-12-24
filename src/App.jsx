import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import ListPage from "./pages/ListPage.jsx";
import Article from "./pages/Article.jsx";
import Contact from "./pages/Contact.jsx";
import Services from "./pages/Services.jsx";
import Pricing from "./pages/Pricing.jsx";
import LoBan from "./pages/LoBan.jsx";
import Album from "./pages/Album.jsx";
import { KeywordHub, KeywordPage } from "./pages/Keywords.jsx";
import { MaiNhatList, MaiNhatSample, TanCoList, TanCoSample, TownhouseList, TownhouseSample } from "./pages/Townhouse.jsx";
import AdminApp from "./adminbp/AdminApp.jsx";
import SiteLoader from "./components/SiteLoader.jsx";

export default function App() {
  return (
    <>
      <SiteLoader />
      <Routes>
        <Route path="/adminbp/*" element={<AdminApp />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/gioi-thieu" element={<About />} />
          <Route path="/du-an" element={<Album />} />
          <Route path="/mau-nha" element={<ListPage kind="projects" />} />
          <Route path="/nha-pho" element={<TownhouseList />} />
          <Route path="/nha-pho/:id" element={<TownhouseSample />} />
          <Route path="/mau-nha/nha-pho" element={<Navigate to="/nha-pho" replace />} />
          <Route path="/mau-nha/nha-pho/:id" element={<TownhouseSample />} />
          <Route path="/nha-mai-nhat" element={<MaiNhatList />} />
          <Route path="/nha-mai-nhat/:id" element={<MaiNhatSample />} />
          <Route path="/mau-nha/nha-mai-nhat" element={<Navigate to="/nha-mai-nhat" replace />} />
          <Route path="/mau-nha/nha-mai-nhat/:id" element={<MaiNhatSample />} />
          <Route path="/nha-tan-co-dien" element={<TanCoList />} />
          <Route path="/nha-tan-co-dien/:id" element={<TanCoSample />} />
          <Route path="/mau-nha/nha-tan-co-dien" element={<Navigate to="/nha-tan-co-dien" replace />} />
          <Route path="/mau-nha/nha-tan-co-dien/:id" element={<TanCoSample />} />
          <Route path="/album" element={<Navigate to="/du-an" replace />} />
          <Route path="/san-pham" element={<ListPage kind="products" />} />
          <Route path="/dich-vu" element={<Services />} />
          <Route path="/bao-gia" element={<Pricing />} />
          <Route path="/thuoc-lo-ban" element={<LoBan />} />
          <Route path="/tin-tuc" element={<ListPage kind="news" />} />
          <Route path="/lien-he" element={<Contact />} />
          <Route path="/tu-khoa" element={<KeywordHub />} />
          <Route path="/tu-khoa/:slug" element={<KeywordPage />} />
          <Route path="/xay-nha-mai-nhat-tphcm" element={<Navigate to="/xay-nha-mai-nhat" replace />} />
          <Route path="/gia-xay-nha-mai-nhat-tphcm" element={<Navigate to="/gia-xay-nha-mai-nhat" replace />} />
          <Route path="/xay-nha-hoan-thien-tphcm" element={<Navigate to="/xay-nha-hoan-thien" replace />} />
          <Route path="/xay-nha-mat-tien-tphcm" element={<Navigate to="/xay-nha-mat-tien" replace />} />
          <Route path="/don-gia-xay-nha-tphcm-2026" element={<Navigate to="/don-gia-xay-nha-tphcm" replace />} />
          <Route path="/chong-tham-san-thuong-tphcm" element={<Navigate to="/chong-tham-san-thuong" replace />} />
          <Route path="/gia-co-nha-cu-tphcm" element={<Navigate to="/gia-co-nha-cu" replace />} />
          <Route path="/biet-thu-mai-nhat-tphcm" element={<Navigate to="/biet-thu-mai-nhat" replace />} />
          <Route path="/thiet-ke-nha-cap-4-tphcm" element={<Navigate to="/thiet-ke-nha-cap-4" replace />} />
          <Route path="/thiet-ke-nha-4-tang-tphcm" element={<Navigate to="/thiet-ke-nha-4-tang" replace />} />
          <Route path="/thiet-ke-nha-pho-hien-dai-tphcm" element={<Navigate to="/thiet-ke-nha-pho-hien-dai" replace />} />
          <Route path="/thi-cong-noi-that-can-ho-tphcm" element={<Navigate to="/thi-cong-noi-that-can-ho" replace />} />
          <Route path="/dong-tu-bep-theo-yeu-cau" element={<Navigate to="/dong-tu-bep" replace />} />
          <Route path="/:slug" element={<Article />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
}
