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

export function CasesSection() {
  return (
    <section id="cases" className="relative z-10 py-24 px-4 sm:px-8 max-w-[1200px] mx-auto">
      <h2 className="text-center mb-4 text-[2rem] font-extrabold tracking-tight reveal">Our partners</h2>
      <p className="text-center text-slate-600 dark:text-slate-300 max-w-[640px] mx-auto mb-14 text-base reveal">
        We work with universities, research institutes and technology companies on long-term data projects.
      </p>
      <LogoCloud logos={partnerLogos} className="reveal" />
    </section>
  );
}
