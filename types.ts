
// Add React import to provide access to React namespace types like ReactNode
import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface MetricCardProps {
  label: string;
  value: string;
  trend?: string;
}

export enum ApplicationStatus {
  SUBMITTED = 'Submitted',
  UNDER_REVIEW = 'Under Review',
  INSPECTION = 'Inspection',
  APPROVED = 'Approved',
  CERTIFICATE_ISSUED = 'Certificate Issued'
}
