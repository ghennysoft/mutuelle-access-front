export const getRole = () => JSON.parse(localStorage.getItem('user') || '{}')?.role;

export const can = {
  createDeposit: (role) => ['admin', 'staff', 'manager'].includes(role),
  createPayment: (role) => ['agent', 'admin', 'staff'].includes(role),
  viewAllPayments: (role) => ['admin', 'staff'].includes(role),
  seeClientIdentity: (role) => ['admin', 'staff', 'client'].includes(role),
};

export const defaultDepositSource = (role) =>
  role === 'manager' ? 'manager_to_agent' : 'admin_to_manager';

export const depositTabs = (role) => {
  if (['admin', 'staff'].includes(role))
    return [{ id: 'all', label: 'Tous' }, { id: 'managers', label: 'Managers' },
            { id: 'agents', label: 'Agents' }, { id: 'clients', label: 'Clients' }];
  if (role === 'manager')
    return [{ id: 'all', label: 'Tous' }, { id: 'agents', label: 'Agents (dépôts)' },
            { id: 'clients', label: 'Clients (paiements)' }];
  if (role === 'agent')
    return [{ id: 'all', label: 'Tous' }, { id: 'agents', label: 'Mes dépôts' },
            { id: 'clients', label: 'Clients (mes paiements)' }];
  return [];
};