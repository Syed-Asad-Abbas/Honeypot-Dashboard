import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { useData } from '../contexts/DataContext';

const AttackDistribution = () => {
  const { events, loading } = useData();

  const data = useMemo(() => {
    if (!events.length) return [];

    // Map Event IDs to readable names
    const typeMap = {
      '4625': 'RDP Brute Force',
      '4624': 'Success Logon',
      '4688': 'Process Execution',
      '4672': 'Privilege Escalation'
    };

    const counts = {};
    events.forEach(e => {
      const id = e.EventID;
      const name = typeMap[id] || `Other (${id})`;
      counts[name] = (counts[name] || 0) + 1;
    });

    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [events]);

  const COLORS = ['#ff003c', '#00ff41', '#00f0ff', '#fcee0a', '#a855f7'];

  if (loading) return <div className="text-neon-dim">Loading...</div>;

  return (
    <div className="cyber-card h-[400px]">
      <h3 className="text-lg font-bold mb-4 text-white tracking-wider flex items-center gap-2">
        <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></span>
        ATTACK VECTORS
      </h3>
      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              fill="#8884d8"
              paddingAngle={5}
              dataKey="value"
              stroke="#000"
              strokeWidth={2}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#050505',
                borderColor: '#00ff41',
                color: '#00ff41',
                fontFamily: 'monospace'
              }}
              itemStyle={{ color: '#fff' }}
            />
            <Legend verticalAlign="bottom" height={36} iconType="square" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AttackDistribution;
