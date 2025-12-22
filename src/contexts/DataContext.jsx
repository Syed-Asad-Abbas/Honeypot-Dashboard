import React, { createContext, useContext, useEffect, useState } from 'react';
import Papa from 'papaparse';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [data, setData] = useState({
    events: [],
    attackers: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const loadCSV = (file) => {
          return new Promise((resolve, reject) => {
            Papa.parse(file, {
              download: true,
              header: true,
              skipEmptyLines: true,
              complete: (results) => resolve(results.data),
              error: (err) => reject(err),
            });
          });
        };

        const [eventsData, attackersData, honeypotData] = await Promise.all([
          loadCSV('/data/honeypot_security_events_2days_pakistan.csv'),
          loadCSV('/data/global_attackers_50_with_usernames.csv'),
          loadCSV('/data/honeypot_location_pakistan.csv'),
        ]);

        // Process Events
        // Calculate offset to make the latest data appear as "Yesterday"
        const parseDate = (dStr) => {
          if (!dStr) return new Date();
          // Replace space with T for ISO format compatibility
          return new Date(dStr.replace(' ', 'T'));
        };

        let latestInCSV = new Date(0);
        eventsData.forEach(e => {
          const d = parseDate(e.Timestamp);
          if (d > latestInCSV) latestInCSV = d;
        });

        // Target: latest date in CSV becomes Yesterday
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);

        const sourceBase = new Date(latestInCSV);
        sourceBase.setHours(0, 0, 0, 0);
        const targetBase = new Date(yesterday);
        targetBase.setHours(0, 0, 0, 0);

        const offsetMs = targetBase.getTime() - sourceBase.getTime();

        const processedEvents = eventsData.map(event => {
          const original = parseDate(event.Timestamp);
          const adjusted = new Date(original.getTime() + offsetMs);

          return {
            ...event,
            timestamp: adjusted,
            EventID: event.EventID,
            TargetUserName: event.Username, // Map Username -> TargetUserName
            IpAddress: event.SourceIP,      // Map SourceIP -> IpAddress
            WorkstationName: event.Host,    // Map Host -> WorkstationName
            Status: event.Status,
          };
        });

        // Process Attackers
        const processedAttackers = attackersData.map(attacker => ({
          ...attacker,
          ip_address: attacker.SourceIP,
          latitude: attacker.Latitude,
          longitude: attacker.Longitude,
          attack_type: attacker.AttackType,
          username: attacker.MostCommonUsername
        }));

        // Process Honeypot Location
        const honeypotLoc = honeypotData[0] || { Latitude: 31.5204, Longitude: 74.3587 };

        setData({
          events: processedEvents,
          attackers: processedAttackers,
          honeypot: honeypotLoc,
          loading: false,
          error: null,
        });
      } catch (err) {
        console.error("Error loading CSV data:", err);
        setData(prev => ({ ...prev, loading: false, error: err.message }));
      }
    };

    fetchData();
  }, []);

  return (
    <DataContext.Provider value={data}>
      {children}
    </DataContext.Provider>
  );
};
