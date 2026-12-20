import React, { useState } from 'react';
import { DataProvider } from './contexts/DataContext';
import Layout from './components/Layout';
import Overview from './components/Overview';
import AttackTimeline from './components/AttackTimeline';
import AttackDistribution from './components/AttackDistribution';
import CartoWorldMap from './components/CartoWorldMap';
import LogTable from './components/LogTable';

const DashboardContent = ({ activeTab }) => {
  switch (activeTab) {
    case 'overview':
      return (
        <div className="flex flex-col gap-8 pb-8">
          <Overview />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AttackDistribution />
            <AttackTimeline />
          </div>
          <div className="w-full">
            <CartoWorldMap />
          </div>
        </div>
      );
    case 'timeline':
      return <AttackTimeline />;
    case 'map':
      return <CartoWorldMap className="h-[calc(100vh-140px)]" />;
    case 'logs':
      return <LogTable />;
    default:
      return <Overview />;
  }
};

const App = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <DataProvider>
      <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
        <DashboardContent activeTab={activeTab} />
      </Layout>
    </DataProvider>
  );
};

export default App;
