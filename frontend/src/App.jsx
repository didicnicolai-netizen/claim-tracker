import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ClaimSummary from '@pages/Claim Summary';
import ContractDetail from '@pages/Contract Detail';
import Dashboard from '@pages/Dashboard';
import Suppliers from '@pages/Suppliers';
import ClaimDetail from '@pages/Claim Detail';
import ClaimsList from '@pages/Claims List';
import Contracts from '@pages/Contracts';
import EditClaim from '@pages/Edit Claim';
import NewClaim from '@pages/New Claim';
import Reports from '@pages/Reports';
import Settings from '@pages/Settings';
import SupplierDetail from '@pages/Supplier Detail';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/claims" element={<ClaimsList />} />
      <Route path="/claims/new" element={<NewClaim />} />
      <Route path="/claims/:id" element={<ClaimDetail />} />
      <Route path="/claims/:id/edit" element={<EditClaim />} />
      <Route path="/claims/:id/summary" element={<ClaimSummary />} />
      <Route path="/contracts" element={<Contracts />} />
      <Route path="/contracts/:id" element={<ContractDetail />} />
      <Route path="/suppliers" element={<Suppliers />} />
      <Route path="/suppliers/:id" element={<SupplierDetail />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}