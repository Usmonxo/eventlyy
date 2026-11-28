import VendorOnboardingWizard from '@/components/VendorOnboardingWizard';

export default function VendorSettingsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <h1 className="text-xl font-extrabold">Tashkilot Sozlamalari & Soliq Ma'lumotlari</h1>
      <VendorOnboardingWizard userId="00000000-0000-0000-0000-000000000002" />
    </div>
  );
}
