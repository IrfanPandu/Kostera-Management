import { Outlet } from 'react-router-dom';

function AuthLayout() {
  return (
    <div className="min-h-screen bg-[var(--kostera-bg)] text-[var(--kostera-text-main)] overflow-x-hidden">
      <Outlet />
    </div>
  );
}

export default AuthLayout;