import { useState, useRef, useCallback } from 'react';
import './HeroSection.css';

const ReceiptCancelIcon = () => (
  <svg
    width="80"
    height="80"
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Receipt/Document */}
    <path
      d="M20 10C20 7.79086 21.7909 6 24 6H48L60 18V66C60 68.2091 58.2091 70 56 70H24C21.7909 70 20 68.2091 20 66V10Z"
      fill="#1e3a5f"
      stroke="#3b82f6"
      strokeWidth="2"
    />
    {/* Folded corner */}
    <path
      d="M48 6V18H60"
      stroke="#3b82f6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Receipt lines */}
    <line x1="28" y1="30" x2="52" y2="30" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
    <line x1="28" y1="38" x2="48" y2="38" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
    <line x1="28" y1="46" x2="44" y2="46" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
    {/* Cancel circle */}
    <circle cx="54" cy="56" r="14" fill="#0a0a0f" stroke="#3b82f6" strokeWidth="2" />
    {/* X mark */}
    <line x1="48" y1="50" x2="60" y2="62" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="60" y1="50" x2="48" y2="62" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const CloudUploadIcon = () => (
  <div className="upload-icon-container">
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Rounded square background */}
      <rect x="4" y="4" width="40" height="40" rx="10" fill="#1e3a5f" />
      {/* Cloud */}
      <path
        d="M16 28C13.7909 28 12 26.2091 12 24C12 22.1362 13.2798 20.5701 15.0005 20.1268C15.0002 20.0847 15 20.0424 15 20C15 16.6863 17.6863 14 21 14C23.2208 14 25.1375 15.2066 26.1661 17.0006C26.4371 16.9345 26.7193 16.9 27.0088 16.9C29.2179 16.9 31.0088 18.6909 31.0088 20.9C31.0088 21.0994 30.9947 21.2957 30.9675 21.4879C33.2254 21.9736 35 23.9843 35 26.4C35 29.2719 32.7614 31.6 30 31.6H18"
        stroke="#3b82f6"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Upload arrow */}
      <path
        d="M24 36V26M24 26L20 30M24 26L28 30"
        stroke="#60a5fa"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

const TrustBadge = ({ text }: { text: string }) => (
  <div className="trust-badge">
    <span className="trust-badge-dot"></span>
    <span className="trust-badge-text">{text}</span>
  </div>
);

interface HeroSectionProps {
  onFilesSelected?: (files: File[]) => void;
}

export default function HeroSection({ onFilesSelected }: HeroSectionProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files).filter(
      (file) =>
        file.type === 'text/csv' ||
        file.type === 'application/pdf' ||
        file.name.endsWith('.csv') ||
        file.name.endsWith('.pdf')
    );

    if (files.length > 0 && onFilesSelected) {
      onFilesSelected(files);
    }
  }, [onFilesSelected]);

  const handleClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0 && onFilesSelected) {
      onFilesSelected(files);
    }
  }, [onFilesSelected]);

  return (
    <section className="hero-section">
      <div className="hero-content">
        {/* Logo */}
        <div className="hero-logo">
          <ReceiptCancelIcon />
        </div>

        {/* Eyebrow */}
        <p className="hero-eyebrow">STOP WASTING MONEY</p>

        {/* Headline */}
        <h1 className="hero-headline">
          <span className="text-white">Just </span>
          <span className="text-blue">cancel</span>
        </h1>

        {/* Subheadline */}
        <p className="hero-subheadline">
          Find and cancel forgotten subscriptions in 90 seconds
        </p>

        {/* Upload Card */}
        <div
          className={`upload-card ${isDragOver ? 'drag-over' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleClick()}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".csv,.pdf,text/csv,application/pdf"
            multiple
            hidden
          />

          <CloudUploadIcon />

          <h2 className="upload-title">Drop your last 2-3 months of statements</h2>

          <p className="upload-subtext">
            CSV or PDF from any bank • Takes under 90 seconds
          </p>

          <div className="trust-badges">
            <TrustBadge text="Bank-grade encryption" />
            <TrustBadge text="No data stored" />
            <TrustBadge text="Instant results" />
          </div>
        </div>

        {/* Disclaimer */}
        <p className="hero-disclaimer">
          Your files are analyzed and immediately discarded. Nothing is stored.
        </p>
      </div>
    </section>
  );
}
