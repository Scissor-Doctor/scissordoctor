import Link from 'next/link';
import SiteHeader from '../components/site-header';
import SiteFooter from '../components/site-footer';
import ProductList from '../components/product-list';
import { listedProducts, importedAt } from '../../lib/catalog';

export const metadata = { alternates: { canonical: '/products' }, title: '헤어·애견 미용 가위 판매 | 가위닥터 사사끼', description: '헤어 미용과 애견 미용에 쓰는 일자·커브·숱·요술가위와 미용용품을 살펴보세요. 구매는 스마트스토어에서 할 수 있습니다.' };
export default function ProductsPage() {
  return <><SiteHeader/><main className="catalog-main"><ol className="catalog-breadcrumb"><li><Link href="/">홈</Link></li><li aria-current="page">미용 가위</li></ol>
    <div className="catalog-intro"><p className="eyebrow">가위닥터 사사끼</p><h1>헤어·애견 미용 가위</h1><p>일자·커브·숱·요술가위와 미용용품을 살펴보세요.<br/>스마트스토어에서 구매하실 수 있습니다. 가위 선택이 고민되면 전화로 상담하세요.</p></div>
    <ProductList products={listedProducts}/>
    <p className="catalog-source-note">{listedProducts.some(product => product.illustration) && <>상품 일러스트는 실제 사진을 바탕으로 그렸습니다. 각 상품 상세에서 원본 사진을 확인할 수 있습니다.<br/></>}상품 정보 갱신일 {new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(importedAt))} · 최종 가격·옵션·재고·배송 조건은 스마트스토어에서 확인해주세요.</p>
  </main><SiteFooter/></>;
}
