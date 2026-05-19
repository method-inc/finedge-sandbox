// TRAINING EXERCISE — DO NOT MERGE
// This component has intentional issues for the refactoring exercise.

import { JSX } from 'react';
import { useAccountSummary } from "../hooks/useAccountSummary";
import { formatCurrency } from "../utils/formatCurrency";

interface AccountSummaryProps {
  accountId: string;
}

export const AccountSummary = ({ accountId }: AccountSummaryProps): JSX.Element => {
  const { account, isLoading, error } = useAccountSummary(accountId);

  if (isLoading) return <div>Loading...</div>;

  if (error) return <p className="error-message">Error: {error}</p>;

  return (
    <div>
      <h2>{account?.accountId}</h2>
      <p>Balance: {formatCurrency(account?.balance ?? 0, account?.currency ?? "GBP")}</p>
    </div>
  );
};
