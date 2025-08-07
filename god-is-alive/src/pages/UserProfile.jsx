
import React from 'react';
import EditProfileForm from '../components/EditProfileForm';
import ChatBox from '../components/ChatBox';
import CartPanel from '../components/CartPanel';
import DashboardOverview from '../components/DashboardOverview';
import Header from '../components/Header';
import Footer from '../components/Footer';
import UserStats from '../components/UserStats';
import UserAds from '../components/UserAds';

const UserProfile = () => {
  return (
    <div className="container mx-auto p-4 space-y-6">
      <Header />
      <DashboardOverview />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="col-span-1">
          <EditProfileForm />
          <CartPanel />
        </div>
        <div className="col-span-2 space-y-4">
          <UserStats />
          <UserAds />
          <ChatBox />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default UserProfile;
