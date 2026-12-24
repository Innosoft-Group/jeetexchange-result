import { apiSlice } from './apiSlice';

/** A login can either finish immediately or begin the MFA challenge. */
export type LoginResponse =
  | {
      success?: true;
      accessToken: string;
      user?: any;
      passwordChanged?: boolean;
    }
  | {
      success: true;
      mfaRequired: true;
      mfaMethod?: MfaMethod | null;
      userId: string | number;
      userType: string;
      accessToken: null;
    }
  | {
      success: true;
      mfaSetupRequired: true;
      mfaMethod?: MfaMethod | null;
      userId: string | number;
      userType: string;
      accessToken: null;
    };

export type AuthTokens = { accessToken: string; refreshToken?: string; type: string };
// Google Authenticator (TOTP) is the only MFA method
export type MfaMethod = 'GOOGLE';

type MfaMethodStatus = {
  configured: boolean;
  pending: boolean;
};
export type MfaStatusResponse = {
  isMfaEnabled: boolean;
  activeMethod: MfaMethod | null;
  totp?: MfaMethodStatus | boolean;
};

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Login
    login: builder.mutation<LoginResponse, { username: string; password: string }>({
      query: (body) => ({
        url: '/auth/result/login',
        method: 'POST',
        body,
      }),
    }),

    // MFA (Google Authenticator)
    setupMfa: builder.mutation<
      { qrCode: string; secret: string } | { status: 'ACTIVE' | 'INACTIVE'; message?: string },
      | { usernameOrEmail: string; password: string; status: 'ACTIVE' }
      | { usernameOrEmail?: string; password?: string; status: 'INACTIVE'; token: string }
    >({
      query: (body) => ({ url: '/mfa/setup', method: 'POST', body }),
      invalidatesTags: ['MfaStatus', 'Auth'],
    }),
    confirmMfaSetup: builder.mutation<{ status: 'ACTIVE'; message?: string }, { token: string }>({
      query: (body) => ({ url: '/mfa/setup/confirm', method: 'POST', body }),
      invalidatesTags: ['MfaStatus', 'Auth'],
    }),
    verifyMfa: builder.mutation<
      AuthTokens,
      { username?: string; userId?: string | number; userType?: string; token: string }
    >({
      query: (body) => ({ url: '/auth/mfa/verify', method: 'POST', body }),
      invalidatesTags: ['Auth'],
    }),
    getMfaStatus: builder.query<MfaStatusResponse, void>({
      query: () => ({ url: '/mfa/status', method: 'GET', params: { ts: Date.now() } }),
      providesTags: ['MfaStatus'],
    }),

    //logout
    logout: builder.mutation<any, void>({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
    }),

    // new captcha endpoint
    getCaptcha: builder.query<any, void>({
      query: () => ({
        url: '/captcha',
        method: 'POST',
      }),
    }),
    getUser: builder.query<any, void>({
      query: () => ({ url: '/users/me', method: 'GET', params: { ts: Date.now() } }),
      providesTags: ['Auth'],
    }),
  }),
});

export const {
  useGetCaptchaQuery,
  useLazyGetCaptchaQuery,
  useLoginMutation,
  useLogoutMutation,
  useGetUserQuery,
  useSetupMfaMutation,
  useConfirmMfaSetupMutation,
  useVerifyMfaMutation,
  useGetMfaStatusQuery,
} = authApi;
