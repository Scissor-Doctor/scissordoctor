import './globals.css';
import { siteOrigin } from '../lib/site';

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();
const naverVerification = process.env.NAVER_SITE_VERIFICATION?.trim();

export const metadata = {
  metadataBase: new URL(siteOrigin),
  verification: {
    google: googleVerification || undefined,
    other: naverVerification ? { 'naver-site-verification': naverVerification } : undefined,
  },
  title: '가위닥터 사사끼 | 헤어·애견 미용 가위 연마·판매',
  description: '가위닥터 사사끼는 헤어 미용 가위와 애견 미용 가위를 판매하고 연마합니다. 사사끼 코리아 A/S, 타사 가위 수리, 전국 택배 접수와 구매 상담을 안내합니다.',
  applicationName: '가위닥터 사사끼',
  openGraph: {
    title: '헤어·애견 미용 가위 연마·판매 | 가위닥터 사사끼',
    description: '헤어 미용 가위와 애견 미용 가위 판매, 정밀 연마와 복원, 전국 택배 접수.',
    siteName: '가위닥터 사사끼',
    locale: 'ko_KR',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return <html lang="ko"><body>{children}</body></html>;
}
