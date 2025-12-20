# Honeypot Attack Vector Dashboard

![Dashboard Preview](dashboard-preview.png)

## Overview
This project is a sophisticated Cyber Threat Intelligence dashboard that visualizes real-time attack data captured from a live Honeypot. By deliberately exposing a vulnerable Windows 10 Virtual Machine to the internet, we attract malicious actors and automated bots to study their behavior. The system captures their digital footprints, processes the telemetry data, and visualizes it on an interactive world map, providing insights into global cyber threat patterns.

## 🏗️ Project Architecture & Data Flow

The entire pipeline is custom-built to take raw system noise and convert it into actionable threat intelligence.

```text
Attacker (Internet)
       |
       | RDP/Scan
       v
+-----------------------+
| Windows 10 Honeypot   |
| (Vulnerable VM)       |
+-----------------------+
       |
       | Generates Telemetry
       v
+-----------------------+
| Windows Event Logs    |
| (Sysmon ID 3 & 4625)  |
+-----------------------+
       |
       | Powershell Script
       v
+-----------------------+
|   Log Parser          |
| (Extracts IP & Port)  |
+-----------------------+
       |
       v
+-----------------------+      +------------------+
|    CSV Data Store     | ---> |    GeoIP API     |
+-----------------------+      +------------------+
       |                                |
       | Enriched with                  | Returns Coords
       | Lat/Long                       | & Country
       v                                v
+--------------------------------------------------+
|               React Dashboard                    |
|          (World Map & Live Stats)                |
+--------------------------------------------------+
```

### 1. The Trap: Windows 10 Honeypot
We deployed a **Windows 10 Virtual Machine** and placed it in a specific network zone (DMZ) or exposed it via Port Forwarding.
-   **Target Protocol**: We specifically exposed **RDP (Remote Desktop Protocol)** on Port 3389. RDP is one of the most attacked services on the internet due to ransomware gangs and access brokers.
-   **The Lure**: configuration was intentionally weakened (e.g., standard usernames, weak passwords) to invite brute-force attempts.

### 2. Telemetry Collection (Sysmon & Event Logs)
Standard logging wasn't enough, so we utilized **Sysmon (System Monitor)** from the Windows Sysinternals suite.
-   **Sysmon Event ID 3 (Network Connection)**: This event is critical. It logs every TCP/UDP connection, giving us the exact **Source IP Address** of the attacker even before they manage to log in.
-   **Event ID 4625 (Failed Logon)**: We also monitor the Security Log for failed login attempts to distinguish between simple scanners and active brute-force attacks.

### 3. Log Parsing & Data Transformation (PowerShell)
We created a custom **PowerShell script** that acts as the bridge between raw logs and our dashboard.
-   **Extraction**: The script continuously polls the Windows Event Log API.
-   **Filtering**: It filters out internal traffic (LAN) to ensure only external threats are captured.
-   **Conversion**: It extracts specific fields—`SourceIP`, `DestinationPort`, `Timestamp`—and writes them into a structural **CSV format** in real-time.

### 4. IP Geolocation & Enrichment
Raw IP addresses aren't visual. We integrated a third-party **GeoIP API** (like ipgeolocation.io) to enrich our data.
-   For every new attacker IP captured in the CSV, the system queries the API.
-   The API returns the **Country**, **City**, **ISP**, and crucial **Latitude/Longitude** coordinates.

### 5. The Dashboard (Visualization)
The frontend is built with **React** and **Tailwind CSS**. It reads the enriched data to provide a "Mission Control" view:
-   **Interactive World Map**: Plots every attack using the specific Latitude/Longitude coordinates.
-   **Live Log Stream**: Displays the raw feed of incoming attacks with flags and country names.
-   **Attack Analytics**: Shows which countries are attacking the most and peak attack times.

## 🚀 Key Features
*   **Real-time Monitoring**: As soon as an attacker touches the honeypot, the dashboard updates.
*   **Geospatial Intelligence**: precise mapping of threat origins.
*   **Custom Parser**: No heavy SIEM required—just pure PowerShell and Windows native logs.
*   **Detailed Incident Cards**: specific attribution of attacks to IP addresses and locations.

## 🛠️ Technology Stack
*   **Environment**: Windows 10 VM (Hyper-V / VirtualBox)
*   **Scripting**: PowerShell (Log extraction)
*   **Frontend**: React.js, Vite
*   **Styling**: Tailwind CSS
*   **Mapping**: Leaflet / React-Leaflet
*   **Telemetry**: Windows Event Viewer, Sysinternals Sysmon

## ⚠️ Disclaimer
This project involves handling live malware and real attackers. It was conducted in a strictly controlled, isolated environment. **Do not expose your personal computer to the internet via RDP.** This is for educational and research purposes only.
