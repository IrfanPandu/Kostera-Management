import { Outlet } from 'react-router-dom';

function OwnerLayout() {
  return (
    <div className="bg-green-50 min-h-screen">
      <Outlet />
    </div>
  );
}

export default OwnerLayout;