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
        const processedEvents = eventsData.map(event => ({
          ...event,
          timestamp: new Date(event.Timestamp),
          EventID: event.EventID,
          TargetUserName: event.Username, // Map Username -> TargetUserName
          IpAddress: event.SourceIP,      // Map SourceIP -> IpAddress
          WorkstationName: event.Host,    // Map Host -> WorkstationName
          Status: event.Status,
        }));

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
