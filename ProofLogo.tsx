interface ProofLogoProps {
  className?: string;
}

const ProofLogo = ({ className }: ProofLogoProps) => {
  return (
    <div className={`flex items-center gap-2 ${className ?? ""}`}>
      <div className="relative h-8 w-8">
        <div className="absolute inset-0 bg-foreground" />
        <div className="absolute inset-1 bg-background" />
        <div className="absolute inset-[10px] bg-lime-brand" />
      </div>
      <span className="text-xl font-bold tracking-tight text-foreground">
        Proof
      </span>
    </div>
  );
};

export default ProofLogo;
