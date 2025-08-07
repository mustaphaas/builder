import React from 'react';
import { NoObjectionCertificate } from '../lib/data-structures';

interface CertificateTemplateProps {
  certificate: NoObjectionCertificate;
  preview?: boolean;
}

export const CertificateTemplate: React.FC<CertificateTemplateProps> = ({ 
  certificate, 
  preview = false 
}) => {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  const formatCurrency = (amount: string, currency: string = 'NGN') => {
    const num = parseFloat(amount);
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2
    }).format(num);
  };

  const formatCurrencyWords = (amount: string) => {
    const num = parseFloat(amount);
    // Simple number to words conversion for common amounts
    const millions = Math.floor(num / 1000000);
    const remainder = num % 1000000;

    if (millions > 0 && remainder === 0) {
      if (millions === 250) return "Two Hundred and Fifty Million Naira";
      if (millions === 850) return "Eight Hundred and Fifty Million Naira";
      // Add more common amounts as needed
      return `${millions} Million Naira`;
    }
    return formatCurrency(amount, certificate.currency);
  };

  return (
    <div className={`bg-white ${preview ? 'max-w-4xl mx-auto' : 'w-full'} min-h-[11in] relative print:shadow-none ${preview ? 'shadow-lg border' : ''}`}>

      {/* Header */}
      <div className="text-center pt-8 pb-6 px-8">
        <h1 className="text-2xl font-bold text-black mb-2">KANO STATE GOVERNMENT</h1>
        <h2 className="text-lg font-bold text-black mb-1">Ministry of Procurement, Project Monitoring & Evaluation</h2>
        <p className="text-sm text-black mb-1">Government House, Kano State, Nigeria</p>
        <p className="text-sm text-black mb-6">Tel: [Insert Phone] Email: [Insert Email] Website: [Insert Website]</p>

        {/* Nigerian Coat of Arms */}
        <div className="flex justify-center mb-6">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2Ff59e1bf358074e8fbb3964d556de8bc8%2F8321ef97431042cfaf34894df55c4480?format=webp&width=800"
            alt="Nigerian Coat of Arms"
            className="w-20 h-20 object-contain"
          />
        </div>

        <h3 className="text-xl font-bold text-black mb-6">NO OBJECTION CERTIFICATE</h3>
      </div>

      {/* Certificate Details Header */}
      <div className="px-8 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-sm font-bold text-black">Certificate No: </span>
            <span className="text-sm text-black">{certificate.certificateNumber}</span>
          </div>
          <div>
            <span className="text-sm font-bold text-black">Date Issued: </span>
            <span className="text-sm text-black">{certificate.issuedDate.toLocaleDateString('en-GB')}</span>
          </div>
        </div>
      </div>

      {/* Main Declaration */}
      <div className="px-8 mb-6">
        <p className="text-sm text-black text-justify leading-relaxed">
          This is to certify that no objection is hereby granted by the Kano State
          Ministry of Procurement, Project Monitoring and Evaluation for procurement
          and award of the following project:
        </p>
      </div>

      {/* Project Details */}
      <div className="px-8 mb-6 space-y-3">
        <div className="grid grid-cols-[200px_1fr] gap-4">
          <span className="text-sm font-bold text-black">Project Title:</span>
          <span className="text-sm text-black">{certificate.projectTitle}</span>
        </div>

        <div className="grid grid-cols-[200px_1fr] gap-4">
          <span className="text-sm font-bold text-black">Project Reference Number:</span>
          <span className="text-sm text-black">{certificate.certificateNumber.replace('NOC-', 'KNH/PROC/')}</span>
        </div>

        <div className="grid grid-cols-[200px_1fr] gap-4">
          <span className="text-sm font-bold text-black">Procuring Entity:</span>
          <span className="text-sm text-black">Ministry of Health</span>
        </div>

        <div className="grid grid-cols-[200px_1fr] gap-4">
          <span className="text-sm font-bold text-black">Project Location:</span>
          <span className="text-sm text-black">{certificate.projectLocation}</span>
        </div>

        <div className="grid grid-cols-[200px_1fr] gap-4">
          <span className="text-sm font-bold text-black">Contractor/Vendor:</span>
          <span className="text-sm text-black">{certificate.companyName}</span>
        </div>

        <div className="grid grid-cols-[200px_1fr] gap-4">
          <span className="text-sm font-bold text-black">Contract Amount:</span>
          <span className="text-sm text-black">
            ₦{parseInt(certificate.projectValue).toLocaleString()}.00 ({formatCurrencyWords(certificate.projectValue)})
          </span>
        </div>

        <div className="grid grid-cols-[200px_1fr] gap-4">
          <span className="text-sm font-bold text-black">Expected Duration:</span>
          <span className="text-sm text-black">{certificate.projectDuration}</span>
        </div>
      </div>

      {/* Justification */}
      <div className="px-8 mb-6">
        <h4 className="text-sm font-bold text-black mb-3">Justification</h4>
        <p className="text-sm text-black text-justify leading-relaxed mb-3">
          The project has met all the relevant due process and procurement
          requirements including:
        </p>
        <ul className="list-disc list-inside space-y-1 text-sm text-black ml-4">
          <li>Budgetary provision</li>
          <li>Technical and financial evaluations</li>
          <li>Approval by the Tenders Board</li>
          <li>Compliance with the Public Procurement Law of Kano State</li>
        </ul>
      </div>

      {/* Final Statement */}
      <div className="px-8 mb-8">
        <p className="text-sm text-black text-justify leading-relaxed">
          This certificate confirms that the Ministry has no objection to proceed
          with the procurement process and award of contract.
        </p>
      </div>

      {/* Signature Section */}
      <div className="px-8 mb-6">
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <div className="h-16 border-b border-black w-64 mb-2"></div>
            <p className="text-sm text-black">(Name of Hon. Commissioner or DG)</p>
            <p className="text-sm text-black">Commissioner / DG</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-bold text-black">Date: {certificate.issuedDate.toLocaleDateString('en-GB')}</p>
          </div>
        </div>
      </div>

      {/* Footer Disclaimer */}
      <div className="px-8 pb-8">
        <p className="text-xs text-black text-justify leading-relaxed">
          This certificate does not in itself constitute a contract award; it only serves as clearance to
          proceed to contract signing as per the State's procurement regulations.
        </p>
      </div>
    </div>
  );
};

export default CertificateTemplate;
