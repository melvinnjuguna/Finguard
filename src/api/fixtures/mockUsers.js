export const MOCK_USERS = {
  // 1. SAFE USER: API returns HTTP 404 (No records found)
  'safe@finguard.io': {
    id: 'usr_101',
    name: 'Amara Kamau',
    email: 'safe@finguard.io',
    lastLogin: '2026-12-01T10:00:00Z',
    status: 404,
    payload: { message: 'No fraud records found' },
  },

  // 2. AT-RISK USER: Has 3 records, but only 1 meets ALL 3 criteria
  'breached@finguard.io': {
    id: 'usr_102',
    name: 'David Ochieng',
    email: 'breached@finguard.io',
    lastLogin: '2026-11-15T08:30:00Z',
    status: 200,
    payload: [
      {
        IncidentName: 'MetroMart POS Skim',
        Domain: 'metromart.co.ke',
        IncidentDate: '2026-11-20',
        DetectedDate: '2026-11-22T14:00:00Z',
        IsResolved: false,
        AffectedSystems: ['Email', 'CardPayments'],
      },
      {
        IncidentName: 'OldShop Leak',
        Domain: 'oldshop.com',
        IncidentDate: '2026-09-28',
        DetectedDate: '2026-10-01T09:00:00Z',
        IsResolved: false,
        AffectedSystems: ['CardPayments'],
      },
      {
        IncidentName: 'QuickPay Resolved Alert',
        Domain: 'quickpay.io',
        IncidentDate: '2026-11-25',
        DetectedDate: '2026-11-26T12:00:00Z',
        IsResolved: true,
        AffectedSystems: ['CardPayments'],
      },
    ],
  },

  // 3. STALE-BREACH USER: Returns HTTP 200, but 0 records survive filtering
  'oldbreach@finguard.io': {
    id: 'usr_103',
    name: 'Grace Wanjiku',
    email: 'oldbreach@finguard.io',
    lastLogin: '2026-12-05T18:00:00Z',
    status: 200,
    payload: [
      {
        IncidentName: 'LegacyStore Breach',
        Domain: 'legacystore.com',
        IncidentDate: '2026-05-10',
        DetectedDate: '2026-05-12T11:00:00Z',
        IsResolved: false,
        AffectedSystems: ['CardPayments'],
      },
    ],
  },

  // 4. MALFORMED DATA USER: Missing `AffectedSystems` array
  'malformed@finguard.io': {
    id: 'usr_104',
    name: 'Brian Mwangi',
    email: 'malformed@finguard.io',
    lastLogin: '2026-11-01T00:00:00Z',
    status: 200,
    payload: [
      {
        IncidentName: 'CorruptPartner Record',
        Domain: 'partner.net',
        IncidentDate: '2026-11-28',
        DetectedDate: '2026-11-29T10:00:00Z',
        IsResolved: false,
        AffectedSystems: null,
      },
    ],
  },

  // 5. OUTAGE USER: External API throws HTTP 500
  'downapi@finguard.io': {
    id: 'usr_105',
    name: 'Faith Njeri',
    email: 'downapi@finguard.io',
    lastLogin: '2026-12-01T12:00:00Z',
    status: 500,
    payload: { error: 'Upstream Watchlist Service Unavailable' },
  },
};
