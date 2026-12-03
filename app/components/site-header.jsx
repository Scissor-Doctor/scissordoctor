import Image from 'next/image';
import Link from 'next/link';
import Icon from './ui-icon';

export default function SiteHeader() {
  return <header className="header">
    <Link className="brand-badge" href="/" aria-label="가위닥터 사사끼 홈"><Image src="/images/scissor-doctor-brand.svg" alt="가위닥터 SINCE 1995" width={240} height={86}/></Link>
    <nav aria-label="주요 메뉴"><Link href="/#services"><Icon name="scissors"/>연마·수리</Link><Link href="/products"><Icon name="package"/>미용 가위</Link><Link href="/#repair-process"><Icon name="clipboard"/>택배 접수</Link><Link href="/#about"><Icon name="user"/>장인 소개</Link><Link href="/#contact">상담 문의</Link>
      <div className="header-phones" role="group" aria-label="전화 상담">
        <a href="tel:01065644992" aria-label="전화 상담 010-6564-4992"><Icon name="phone"/>010-6564-4992</a>
        <a href="tel:01096444689" aria-label="전화 상담 010-9644-4689"><Icon name="phone"/>010-9644-4689</a>
      </div>
    </nav>
  </header>;
}
