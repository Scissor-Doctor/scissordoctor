import './home-editorial.css';
import Image from 'next/image';
import Icon from './components/ui-icon';
import HeroCarousel from './components/hero-carousel';
import SiteHeader from './components/site-header';
import SiteFooter from './components/site-footer';
import ProductCard from './components/product-card';
import Link from 'next/link';
import { featuredProducts } from '../lib/catalog';

export const metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return <div className="editorial-home">
    <SiteHeader/>
    <main>
      <HeroCarousel/>
      <section className="craft-intro" aria-labelledby="craft-title">
        <figure className="craft-image">
          <Image src="/images/scissor-doctor-craft.png" alt="가위닥터의 가위 작업" fill sizes="(max-width: 760px) 100vw, 55vw"/>
        </figure>
        <div className="craft-copy">
          <p className="eyebrow">SINCE 1995</p>
          <h2 id="craft-title">쓰던 가위는 연마하고,<br/>새 가위는 손에 맞게.</h2>
          <p>헤어 미용 가위와 애견 미용 가위를 판매합니다. 쓰던 가위의 날이 무뎌지거나 맞물림이 불편하면 연마와 수리를 상담하세요.</p>
          <Link className="text-link" href="#services">연마·수리 살펴보기</Link>
        </div>
      </section>
      <section id="services" className="services">
        <div className="section-heading"><div><p className="eyebrow">연마·복원·수리</p><h2>헤어·애견 미용 가위 연마</h2></div><p>가위 종류와 날 상태에 맞춰 연마하고 수리합니다.</p></div>
        <div className="service-grid">
          <article className="editorial-service">
            <div className="service-art service-photo"><Image src="/images/scissor-sharpening-autumn.png" alt="숫돌 위에 놓인 일자 미용 가위, 정밀 연마 서비스 이미지" fill sizes="(max-width: 700px) calc(100vw - 48px), 360px"/></div>
            <div className="service-copy"><p className="service-type"><Icon name="scissors"/>정밀 연마</p><h3>무뎌진 날을 다듬다</h3><p>헤어·애견 미용 가위의 무뎌진 날을 쓰임에 맞춰 연마합니다.</p></div>
          </article>
          <article className="editorial-service">
            <div className="service-art service-photo"><Image src="/images/scissor-restoration-autumn.png" alt="가을 햇살이 비치는 크림색 린넨 위 커브 가위" fill sizes="(max-width: 700px) calc(100vw - 48px), 360px"/></div>
            <div className="service-copy"><p className="service-type"><Icon name="sparkles"/>날 복원</p><h3>절삭감을 되살리다</h3><p>날 상태를 확인한 뒤 복원 가능 여부를 안내하고, 가위의 절삭감을 되살립니다.</p></div>
          </article>
          <article className="editorial-service">
            <div className="service-art service-photo"><Image src="/images/scissor-repair-autumn.png" alt="나무 작업대 위 숱가위와 정밀 드라이버" fill sizes="(max-width: 700px) calc(100vw - 48px), 360px"/></div>
            <div className="service-copy"><p className="service-type"><Icon name="wrench"/>수리 · A/S</p><h3>불편한 가위를 살피다</h3><p>사사끼 코리아 가위 A/S와 타사 헤어·애견 미용 가위 수리를 상담합니다.</p></div>
          </article>
        </div>
        <div className="service-notes" aria-label="수리 서비스 안내">
          <div><span className="note-icon"><Icon name="package"/></span><h3>택배 접수 가능</h3><p>전국에서 가위 연마·수리를 택배로 맡기실 수 있습니다.<br/>발송 전 전화로 접수 안내를 받아주세요.</p></div>
          <div><span className="note-icon"><Icon name="users"/></span><h3>대량 수리 할인</h3><p>미용학원 등 대량 수리 요청 시 할인 적용.<br/>수량과 가위 종류를 말씀해주세요.</p></div>
          <div><span className="note-icon"><Icon name="shield"/></span><h3>불만족 시 100% 환불</h3><p>수리 결과에 대한 책임을 약속합니다.<br/>불편한 점이 있다면 연락해주세요.</p></div>
        </div>
      </section>
      <section id="repair-process" className="repair-process" aria-labelledby="repair-process-title">
        <div className="section-heading"><div><p className="eyebrow">전국 택배 접수</p><h2 id="repair-process-title">가위 연마·수리 접수 방법</h2></div><p>택배를 보내기 전, 먼저 전화해주세요.</p></div>
        <ol className="repair-steps">
          <li><span className="step-number" aria-hidden="true">01</span><h3><Icon name="phone"/>전화 상담</h3><p>가위 종류와 수량, 불편한 점을 알려주세요. 접수 방법과 발송 안내를 도와드립니다.</p></li>
          <li><span className="step-number" aria-hidden="true">02</span><h3><Icon name="package"/>가위 발송</h3><p>상담 후 안내받은 주소로 보내주세요. 가위날을 보호해 포장하고 연락처를 함께 적어주세요.</p></li>
          <li><span className="step-number" aria-hidden="true">03</span><h3><Icon name="clipboard"/>상태·비용 안내</h3><p>가위 상태를 확인한 뒤 수리 가능 여부와 비용을 안내합니다. 내용을 확인하고 작업을 진행합니다.</p></li>
          <li><span className="step-number" aria-hidden="true">04</span><h3><Icon name="truck"/>수리·반송</h3><p>연마·복원·수리를 마친 가위를 반송합니다. 사용 후 궁금한 점은 전화로 문의해주세요.</p></li>
        </ol>
        <div className="process-contact"><p>작업 기간과 배송비는 접수 상담 시 확인해주세요.</p><a className="text-link" href="tel:01065644992">접수 상담 010-6564-4992</a></div>
      </section>
      <section className="featured-products"><div className="section-heading"><div><p className="eyebrow">미용 가위 판매</p><h2>헤어·애견 미용 가위</h2></div><Link className="text-link" href="/products">미용 가위 전체 보기</Link></div><div className="catalog-grid">{featuredProducts.map(product => <ProductCard product={product} key={product.id}/>)}</div></section>
      <section id="about" className="about"><div className="heritage-image">
        <Image src="/images/scissor-doctor-portrait-autumn.png" alt="가위닥터 사사끼 김태희 대표" fill sizes="(max-width: 760px) 13rem, 18rem"/>
      </div><div className="heritage-copy"><p className="eyebrow">SINCE 1995 · 30년, 가위와 함께한 시간</p><h2>가위날을 다듬어 온<br/>30년의 경험.</h2><p>안녕하세요. 가위닥터 사사끼, 대표 김태희입니다.<br/>30년 동안 쌓아온 경험으로 헤어 미용과 애견 미용에 쓰이는 가위를 연마합니다.<br/>새 가위가 필요하시면 작업 용도에 맞는 가위를 함께 살펴봐 드립니다.</p><span className="brand-sign">가위닥터 사사끼</span><p className="owner">대표 김태희 · 사사끼 코리아 가위 A/S 센터</p></div></section>
      <section id="contact" className="contact"><div><p className="eyebrow">가위닥터 사사끼 상담실</p><h2>가위 연마·구매 상담</h2><p>연마·수리는 가위 종류와 불편한 점을, 구매는 헤어·애견 미용 중 어떤 작업에 쓰실지 알려주세요.</p><p className="secondary-service">전국 택배 접수와 현장 출장 판매도 전화로 안내합니다.</p></div><div className="contact-actions"><a className="phone" href="tel:01065644992" aria-label="가위닥터 사사끼 전화 상담 010-6564-4992"><Icon name="phone"/>010-6564-4992</a><a className="phone" href="tel:01096444689" aria-label="가위닥터 사사끼 전화 상담 010-9644-4689"><Icon name="phone"/>010-9644-4689</a><a className="text-link" href="https://blog.naver.com/kuh4689/222617975844" target="_blank" rel="noopener noreferrer">가위닥터 사사끼 작업 이야기</a></div></section>
    </main>
    <SiteFooter/>
  </div>;
}
