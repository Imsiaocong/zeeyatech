import academyOfForestryLogo from '../../../assets/ACADAMYOFFORESTRY.jpg';
import beijingPolyLogo from '../../../assets/BEIJINGPOLY.png';
import berkeleyLogo from '../../../assets/BERKELEY.png';
import datatangLogo from '../../../assets/DATATANG.jpg';
import fudanLogo from '../../../assets/FUDAN.png';
import hkustLogo from '../../../assets/HKSTU.png';
import petkitLogo from '../../../assets/PETKIT.png';
import shenzhenUniversityLogo from '../../../assets/SHENZHENU.png';
import sunYatSenUniversityLogo from '../../../assets/SYSU.jpg';
import tencentLogo from '../../../assets/TENCENT.png';
import tsinghuaLogo from '../../../assets/TSINGHUA.png';
import zhejiangUniversityLogo from '../../../assets/ZJU.png';
import { LogoCloud } from '@/components/ui/logo-cloud-2';

const partnerLogos = [
  { src: berkeleyLogo, alt: 'University of California, Berkeley' },
  { src: tencentLogo, alt: 'Tencent' },
  { src: petkitLogo, alt: 'PETKIT' },
  { src: datatangLogo, alt: 'Datatang', imageClass: 'scale-110' },
  { src: tsinghuaLogo, alt: 'Tsinghua University' },
  { src: hkustLogo, alt: 'The Hong Kong University of Science and Technology' },
  { src: zhejiangUniversityLogo, alt: 'Zhejiang University' },
  { src: fudanLogo, alt: 'Fudan University' },
  { src: beijingPolyLogo, alt: 'Beijing Polytechnic University', imageClass: 'scale-125' },
  { src: academyOfForestryLogo, alt: 'Chinese Academy of Forestry' },
  { src: shenzhenUniversityLogo, alt: 'Shenzhen University' },
  { src: sunYatSenUniversityLogo, alt: 'Sun Yat-sen University', imageClass: 'scale-150' },
];

export function PartnersSection() {
  return (
    <section id="partners" className="page-width section-space">
      <h2 className="section-title mb-10 text-center">Our partners</h2>
      <LogoCloud logos={partnerLogos} />
    </section>
  );
}
