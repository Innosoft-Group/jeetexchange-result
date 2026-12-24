export interface Competition {
    id: number;
    name: string;
}

export interface Event {
    id: string;
    competitionId: number;
    providerId: number | null;
    externalId: string;
    name: string;
    sport: string;
    startTime: string; // ISO date string
    status: 'Active' | 'Inactive';
    isFancy: boolean;
    isBookmaker: boolean;
    isPremiumFancy: boolean;
    isPopular: boolean;
    inplay: boolean;
    isBetSuspended: boolean;
    isSubscribed: boolean;
    createdAt: string;
    updatedAt: string;
    betfairMapping: unknown | null;
    sportsRadarMapping: unknown | null;
    competition: Competition;
    totalBets: number;
    userOnline: number;
}

export interface Pagination {
    currentPage: number;
    limit: number;
    totalItems: number;
    totalPage: number;
}

export interface GetEventsResponse {
    success: boolean;
    message: string;
    events: Event[];
    pagination: Pagination;
}

/**
 * Query params for GET /events
 */
export interface GetEventsParams {
    page?: number;
    limit?: number;
    sport?: string;
    status?: string;
    competitionId?: number;
    search?: string;
    inplay?: boolean | string;
}
