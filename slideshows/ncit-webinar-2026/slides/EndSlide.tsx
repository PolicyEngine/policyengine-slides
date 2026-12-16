import EndSlideTemplate from '@/components/layout/EndSlide';
import { DASHBOARD_URL, DASHBOARD_DISPLAY_URL } from '@/slideshows/cpid-webinar-2026/dashboardUrl';

export default function EndSlide() {
  return (
    <EndSlideTemplate
      message="Thank you"
      subtitle="Try the dashboard, free:"
      links={[
        { label: DASHBOARD_DISPLAY_URL, url: DASHBOARD_URL },
        { label: 'policyengine.org', url: 'https://policyengine.org' },
        { label: 'hello@policyengine.org', url: 'mailto:hello@policyengine.org' },
      ]}
    />
  );
}
