import Icon from '@/components/ui/AppIcon';

const TrustIndicators = () => {
  return (
    <div className="w-full max-w-md mx-auto mt-6">
      <div className="flex items-center justify-center gap-6 p-4 bg-muted/50 rounded-md">
        <div className="flex items-center gap-2">
          <Icon name="ShieldCheckIcon" size={20} className="text-success" variant="solid" />
          <span className="text-sm text-text-primary font-medium">Secure Login</span>
        </div>
        <div className="w-px h-6 bg-border"></div>
        <div className="flex items-center gap-2">
          <Icon name="LockClosedIcon" size={20} className="text-primary" variant="solid" />
          <span className="text-sm text-text-primary font-medium">Encrypted</span>
        </div>
        <div className="w-px h-6 bg-border"></div>
        <div className="flex items-center gap-2">
          <Icon name="CheckBadgeIcon" size={20} className="text-accent" variant="solid" />
          <span className="text-sm text-text-primary font-medium">Verified</span>
        </div>
      </div>
    </div>
  );
};

export default TrustIndicators;