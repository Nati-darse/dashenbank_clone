import Budget from "./_components/budget";
import Chatting from "./_components/chatting";
import DigitalOnboarding from "./_components/digital-onboarding";
import Ecommerce from "./_components/ecommerce";
import FeaturesHero from "./_components/features-hero";
import FeaturesRail from "./_components/features-rail";
import MiniApps from "./_components/mini-apps";
import OfflineBanking from "./_components/offline-banking";
import Theme from "./_components/theme";

export default function FeaturesPage() {
  return (
    <>
      <FeaturesHero />
      <DigitalOnboarding />
      <MiniApps />
      <Budget />
      <Ecommerce />
      <FeaturesRail />
      <Chatting />
      <OfflineBanking />
      <Theme />
    </>
  );
}