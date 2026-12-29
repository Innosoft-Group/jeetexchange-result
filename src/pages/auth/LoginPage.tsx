import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useLoginMutation } from '@/store/api/authApi';
import type { AuthTokens, LoginResponse } from '@/store/api/authApi';
import { MfaChallenge } from '@/features/mfa/MfaChallenge';
import { useAppDispatch } from '@/hooks/redux';
import { setToken } from '@/store/slices/authSlice';
import toast from 'react-hot-toast';
import { LoginFormData, loginSchema } from '@/utils/validations';
import CustomInput from '@/components/common/CustomInput';
import { Button } from '@/components/ui/button';
import { Icons } from '@/utils/icons';

type MfaLoginResponse = Exclude<LoginResponse, { accessToken: string }>;
const isMfaLoginResponse = (res: LoginResponse): res is MfaLoginResponse =>
  'mfaRequired' in res || 'mfaSetupRequired' in res;

function LoginPage() {
  const [login, { isLoading }] = useLoginMutation();
  const [mfaMode, setMfaMode] = useState<'setup' | 'verify' | null>(null);
  const [mfaCredentials, setMfaCredentials] = useState<{
    username: string;
    password: string;
    userId: string | number;
    userType: string;
  } | null>(null);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { control, handleSubmit, reset } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const payload = {
        username: data.email,
        password: data.password,
      };
      const res = await login(payload).unwrap();
      if (res?.accessToken) {
        dispatch(setToken(res.accessToken));
        reset();
        navigate('/', { replace: true });
        return;
      }

      if (isMfaLoginResponse(res)) {
        setMfaCredentials({
          username: payload.username,
          password: payload.password,
          userId: res.userId,
          userType: res.userType,
        });
        setMfaMode('mfaSetupRequired' in res ? 'setup' : 'verify');
        return;
      }
    } catch (err: any) {
      console.error('Login failed:', err);
      toast.error(err?.data?.message || 'Login failed!');
    }
  };

  const completeMfaLogin = (tokens: AuthTokens) => {
    dispatch(setToken(tokens.accessToken));
    reset();
    navigate('/', { replace: true });
  };

  if (mfaMode && mfaCredentials) {
    return (
      <div className="w-full flex flex-col items-center gap-6">
        <MfaChallenge
          mode={mfaMode}
          username={mfaCredentials.username}
          password={mfaCredentials.password}
          userId={mfaCredentials.userId}
          userType={mfaCredentials.userType}
          onAuthenticated={completeMfaLogin}
          onBack={() => {
            setMfaMode(null);
            setMfaCredentials(null);
          }}
        />
      </div>
    );
  }

  return (
    <div className="w-full rounded-3xl bg-login-gradient shadow-navy-shadow ring-1 ring-win-gold/20 overflow-hidden">
      {/* Gold accent bar */}
      <div className="h-1 w-full bg-golden-gredient" />

      <div className="space-y-7 px-8 py-12 sm:px-10">
        <div className="flex flex-col items-center gap-3">
          <img src="/jeetexchange-logo.png" alt="" className="max-w-[180px]" />
          <div className="text-center">
            <h1 className="font-heading text-2xl font-semibold text-white tracking-wide">
              Welcome Back
            </h1>
            <p className="mt-1 text-sm text-white/60">Sign in to manage bet results</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Username */}
          <CustomInput
            name="email"
            type="email"
            control={control}
            label="Email"
            placeholder="abc@gmail.com"
            autoComplete="email"
            icon={Icons.userTwo}
          />

          {/* Password */}
          <CustomInput
            name="password"
            control={control}
            label="Password"
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            icon={Icons.lock}
            inputRules={{
              noSpace: true,
              maxLength: 20,
            }}
          />
          <div className="pt-2 w-full flex justify-center">
            <Button
              type="submit"
              className="w-full h-12 px-2 bg-btn-gradient hover:bg-primary-brown1 rounded-xl text-base font-semibold uppercase tracking-wide text-primary-foreground shadow-gold-shadow transition-transform hover:scale-[1.01] flex justify-center items-center"
              disabled={isLoading}
            >
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Login'}
            </Button>
          </div>
        </form>

        <p className="text-center text-xs text-white/40">
          Authorized personnel only &middot; Results Panel
        </p>
      </div>
    </div>
  );
}
export default LoginPage;
