# Honeypot Dashboard

![Dashboard Preview](dashboard-preview.png)


## Overview
This project is a cybersecurity dashboard designed to visualize real-time attack data captured from a honeypot. It provides a geographical representation of attacker origins and detailed metrics, allowing for the analysis of threats and patterns.

## How It Works

The data pipeline for this dashboard follows these steps:

1.  **Honeypot Setup**: We configured a **Windows 10 Virtual Machine** to act as a honeypot, intentionally exposing it to the internet to attract potential attackers.
2.  **Log Collection**: We monitor and capture **Windows Event Logs** and system telemetry directly from the VM to track unauthorized access attempts and other suspicious activities.
3.  **Data Processing**: Using **PowerShell scripting**, we parse the raw event logs to extract relevant information (such as source IP addresses, timestamps, and event IDs) and convert this data into a structured **CSV file**.
4.  **Geolocation**: The extracted IP addresses are processed through **GeoIP APIs** to retrieve geographical coordinates (latitude and longitude) and country information.
5.  **Visualization**:
    *   **World Map**: The dashboard plots the attacks on an interactive world map using the geolocation coordinates.
    *   **Attack Details**: It displays specific details for each attack, correlating them with the attacker's IP address.
    *   **Metrics**: Various charts and tables show attack distribution, timelines, and top attacker statistics.

## Features
*   Interactive World Map for attack visualization.
*   Real-time processing of CSV log data.
*   Detailed breakdown of attacks by IP address.
*   Visual analytics of attack trends and geographic distribution.

## Tech Stack
*   **Frontend**: React, Tailwind CSS
*   **Data Source**: Windows Event Logs (processed via PowerShell)
*   **Geolocation**: GeoIP APIs
