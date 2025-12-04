import Icon from '@/components/ui/AppIcon';

const SecurityBadges = () => {
  const badges = [
    { icon: 'ShieldCheckIcon', label: 'PCI-DSS Compliant' },
    { icon: 'LockClosedIcon', label: '256-bit Encryption' },
    { icon: 'CheckBadgeIcon', label: 'Verified Secure' }
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 py-6 border-t border-border">
      {badges.map((badge, index) => (
        <div key={index} className="flex items-center gap-2 px-4 py-2 bg-success/10 text-success rounded-md">
          <Icon name={badge.icon as any} size={16} variant="solid" />
          <span className="text-xs font-medium">{badge.label}</span>
        </div>
      ))}
    </div>
  );
};

export default SecurityBadges;