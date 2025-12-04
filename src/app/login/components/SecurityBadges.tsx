import Icon from '@/components/ui/AppIcon';

const SecurityBadges = () => {
  const badges = [
    {
      icon: 'ShieldCheckIcon',
      label: 'SSL Encrypted',
      description: '256-bit encryption',
    },
    {
      icon: 'LockClosedIcon',
      label: 'PCI-DSS Compliant',
      description: 'Level 1 certified',
    },
    {
      icon: 'CheckBadgeIcon',
      label: 'GDPR Compliant',
      description: 'Data protection',
    },
    {
      icon: 'DocumentCheckIcon',
      label: 'SOX Compliant',
      description: 'Financial controls',
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto mt-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {badges.map((badge, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-2 p-4 bg-card border border-border rounded-md hover:shadow-md transition-smooth"
          >
            <div className="flex items-center justify-center w-10 h-10 bg-success/10 rounded-full">
              <Icon name={badge.icon as any} size={20} className="text-success" variant="solid" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-text-primary">{badge.label}</p>
              <p className="text-xs text-text-secondary">{badge.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SecurityBadges;