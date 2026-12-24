export interface PendingMarketItem {
  eventId: string;
  eventName: string;
  marketId: string;
  marketName: string;
  marketCategory: any | null;
  eventExternalId: string;
  marketType: 'NORMAL' | 'FANCY' | 'PREMIUM' | string;
  placedAt: string;
  selection: string;
  result: string;
}

export interface PendingMarketsPagination {
  currentPage: number;
  limit: number;
  totalItems: number;
  totalPage: number;
}

export interface PendingMarketsResponse {
  success: boolean;
  message: string;
  markets: PendingMarketItem[];
  pagination: PendingMarketsPagination;
}

interface Competition {
  id: number;
  externalId: string;
  name: string;
  sport: string;
  startDate: string | null;
  endDate: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface CompetitionsResponse {
  success: boolean;
  message: string;
  competitions: Competition[];
}

export interface RollbackMarketEvent {
  id: string;
  name: string;
  sport: string;
}

export interface RollbackOutcome {
  market: string;
  result: string | number;
  eventId: string;
  marketId: string;
  selectionId: string | number;
}

export interface RollbackMarketRunner {
  handicap: number;
  runnerName: string;
  selectionId: string;
  sortPriority: string;
}

export interface RollbackMarketDetails {
  id: string;
  externalId: string;
  name: string;
  runner: RollbackMarketRunner[];
  type: string;
}

export interface RollbackMarket {
  id: string;
  eventId: string;
  marketId: string | null;
  marketExternalId: string;
  marketCategory: string | null;
  selectionId: string;
  marketType: string | null;
  result: string;
  isRollbacked: boolean;
  status: 'Proceed' | 'Rollbacked' | string;
  outcome: RollbackOutcome;
  providedBy: string;
  settledAt: string | null;
  createdAt: string;
  selection: string;
  event: RollbackMarketEvent;
  market: RollbackMarketDetails | null;
}

export interface RollbackMarketsResponse {
  success: boolean;
  message: string;
  markets: RollbackMarket[];
  pagination: {
    currentPage: number;
    limit: number;
    totalItems: number;
    totalPage: number;
  };
}

export interface GetRollbackMarketsParams {
  page?: number;
  limit?: number;
  fromDate?: string;
  toDate?: string;
  search?: string;
  eventId?: number;
  sport?: string;
}

interface FancyRunner {
  selectionId: string;
  runnerName: string;
}
export interface FancyRunnerResponse {
  success: boolean;
  message: string;
  runners: FancyRunner[];
}
