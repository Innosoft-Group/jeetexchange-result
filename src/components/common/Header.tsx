import { logout as clearAuth } from '@/store';
import apiSlice from '@/store/api/apiSlice';
import { useGetMfaStatusQuery, useGetUserQuery, useLogoutMutation } from '@/store/api/authApi';
import { MfaSettingsModal } from '@/features/mfa/MfaSettingsModal';
import { useIsAuthenticated } from '@/hooks/redux';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';

const Header: React.FC = () => {
  const [logout] = useLogoutMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useIsAuthenticated();
  const [mfaModalOpen, setMfaModalOpen] = useState(false);
  const [mfaAction, setMfaAction] = useState<'enable' | 'disable'>('enable');
  const {
    data: mfaStatus,
    isFetching: isFetchingMfaStatus,
    refetch: refetchMfaStatus,
  } = useGetMfaStatusQuery(undefined, { skip: !isAuthenticated });

  const handleLogout = async () => {
    try {
      await logout().unwrap();
      dispatch(clearAuth());
      toast.success('You have been logged out successfully.');
      navigate('/login');
    } catch (err: any) {
      console.error('Logout failed:', err);
      toast.error(err?.data?.message || 'Failed to logout. Please try again.');
    }
  };
  const { data: userData } = useGetUserQuery(undefined, { pollingInterval: 5000 });

  const finishMfaSetup = async () => {
    try {
      await logout().unwrap();
    } catch {
      // The local session still needs to end after MFA setup, even if logout is already invalid.
    } finally {
      dispatch(clearAuth());
      dispatch(apiSlice.util.resetApiState());
      setMfaModalOpen(false);
      navigate('/login', { replace: true });
    }
  };

  const finishMfaDisable = () => {
    refetchMfaStatus();
    setMfaModalOpen(false);
  };

  const openMfaModal = (action: 'enable' | 'disable') => {
    setMfaAction(action);
    setMfaModalOpen(true);
  };

  return (
    <header className="fixed top-0 right-0 z-[99] w-full bg-[#072C50] text-white flex justify-between items-center pl-0.5 pr-2 sm:px-2 xl:px-4 py-2 border-b border-primary-golden">
      {/* Left Nav */}
      <div className="flex items-center justify-center gap-x-4">
        <Link to="/">
          <img src="/jeetexchange-logo.png" alt="" className="h-auto max-w-[100px]" />
        </Link>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 sm:gap-4 text-base">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="max-md:hidden text-sm font-medium">Multi-Factor Authentication</span>
          <span className="md:hidden text-sm font-medium">MFA</span>
          <Switch
            aria-label="Toggle MFA"
            className="data-[state=checked]:bg-emerald-600 data-[state=unchecked]:bg-slate-500 [&>span]:!bg-white"
            checked={Boolean(mfaStatus?.isMfaEnabled)}
            disabled={isFetchingMfaStatus}
            onCheckedChange={(checked) => openMfaModal(checked ? 'enable' : 'disable')}
          />
        </div>
        <Button onClick={handleLogout} className="bg-btn-gradient">
          Logout
        </Button>
      </div>

      <MfaSettingsModal
        open={mfaModalOpen}
        action={mfaAction}
        defaultUsername={userData?.email ?? userData?.username}
        onOpenChange={setMfaModalOpen}
        onConfigured={finishMfaSetup}
        onDisabled={finishMfaDisable}
      />
    </header>
  );
};

export default Header;
