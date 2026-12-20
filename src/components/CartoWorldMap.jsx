import React, { useMemo, useEffect, useState } from 'react';
import { MapContainer, TileLayer, useMap, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useData } from '../contexts/DataContext';
import L from 'leaflet';
import '../index.css';
import { CARTO_TILE_URL } from '../config/mapApi';

// Fix Leaflet Icons
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

const AttackLayer = ({ attackers, honeypotLoc }) => {
    const map = useMap();
    const [lines, setLines] = useState([]);

    useEffect(() => {
        if (!map || !honeypotLoc) return;

        const updateLines = () => {
            try {
                const target = map.latLngToContainerPoint(honeypotLoc);

                const newLines = attackers
                    .filter(a => a.latitude && a.longitude && !isNaN(a.latitude))
                    .map((a, i) => {
                        const from = map.latLngToContainerPoint([parseFloat(a.latitude), parseFloat(a.longitude)]);
                        return { id: i, from, to: target, color: '#00ff41', duration: `${(i % 5) * 0.5 + 1.5}s` };
                    });
                setLines(newLines);
            } catch (e) {
                console.warn("Map projection error", e);
            }
        };

        updateLines();
        map.on('move', updateLines);
        map.on('zoom', updateLines);
        return () => {
            map.off('move', updateLines);
            map.off('zoom', updateLines);
        };
    }, [map, attackers, honeypotLoc]);

    if (!honeypotLoc) return null;

    return (
        <svg className="pointer-events-none absolute top-0 left-0 w-full h-full z-[500]">
            {lines.map(line => (
                <React.Fragment key={line.id}>
                    <path
                        d={`M${line.from.x},${line.from.y} Q ${(line.from.x + line.to.x) / 2} ${(line.from.y + line.to.y) / 2 - 100} ${line.to.x},${line.to.y}`}
                        fill="none"
                        stroke={line.color}
                        strokeWidth="1"
                        opacity="0.3"
                    />
                    <circle r="3" fill="#fff">
                        <animateMotion
                            dur={line.duration}
                            repeatCount="indefinite"
                            path={`M${line.from.x},${line.from.y} Q ${(line.from.x + line.to.x) / 2} ${(line.from.y + line.to.y) / 2 - 100} ${line.to.x},${line.to.y}`}
                        />
                    </circle>
                    <circle cx={line.from.x} cy={line.from.y} r="2" fill="#ff003c" opacity="0.8" />
                </React.Fragment>
            ))}
        </svg>
    );
};

const CartoWorldMap = ({ className = "h-[500px]" }) => {
    const { attackers, honeypot, loading } = useData();

    const honeypotLocation = useMemo(() => {
        if (honeypot && honeypot.Latitude && honeypot.Longitude) {
            return [parseFloat(honeypot.Latitude), parseFloat(honeypot.Longitude)];
        }
        return [31.5204, 74.3587]; // Default to Pakistan (Lahore) if missing
    }, [honeypot]);

    if (loading) return <div className="text-neon-dim">Loading Map...</div>;

    return (
        <div className={`border border-neon-green/30 rounded-lg overflow-hidden relative z-0 shadow-[0_0_15px_rgba(0,255,65,0.1)] ${className}`}>
            <h3 className="absolute top-4 right-4 z-[400] bg-black/90 text-neon-green px-3 py-1 rounded border border-neon-green/50 text-xs font-bold tracking-widest uppercase backdrop-blur-sm shadow-neon">
                Global Threat Map
            </h3>

            {/* Legend Overlay */}
            <div className="absolute bottom-4 left-4 z-[400] bg-black/90 border border-neon-green/30 p-2 rounded text-xs font-mono text-white">
                <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-yellow-400 animate-ping"></span>
                    <span>HONEYPOT ({honeypot?.City || 'Unknown'})</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                    <span>ATTACKER</span>
                </div>
            </div>

            <MapContainer
                center={honeypotLocation}
                zoom={3}
                style={{ height: '100%', width: '100%', background: '#050505' }}
                scrollWheelZoom={false}
                zoomControl={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url={CARTO_TILE_URL}
                />

                {/* Attacker Markers */}
                {attackers.map((a, idx) => (
                    (a.latitude && a.longitude) ? (
                        <Marker key={idx} position={[parseFloat(a.latitude), parseFloat(a.longitude)]}>
                            <Popup className="bg-black border border-neon-green text-neon-green">
                                <div className="text-xs font-mono">
                                    <strong className="text-white block mb-1">{a.ip_address}</strong>
                                    <div>Loc: {a.City}, {a.Country}</div>
                                    <div>ISP: {a.ISP}</div>
                                    <div className="text-neon-alert mt-1">{a.attack_type}</div>
                                </div>
                            </Popup>
                        </Marker>
                    ) : null
                ))}

                {/* Honeypot Marker */}
                <Marker position={honeypotLocation}>
                    <Popup>
                        <div className="text-xs font-mono font-bold text-center">
                            TARGET SYSTEM<br />
                            {honeypot?.City}, {honeypot?.Country}
                        </div>
                    </Popup>
                </Marker>

                <AttackLayer attackers={attackers} honeypotLoc={honeypotLocation} />
            </MapContainer>
        </div>
    );
};

export default CartoWorldMap;
