import React from 'react';
import AuthGuard from '../components/layout/auth-guard';
import AssessmentBattery from '../components/assessment/AssessmentBattery';

export default function MezuniyetPage() {
  return (
    <AuthGuard>
      <AssessmentBattery mode="post" />
    </AuthGuard>
  );
}
