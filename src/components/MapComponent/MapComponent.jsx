import React from 'react';

/**
 * Keyless Google Maps embed.
 * Uses the public embed endpoint so no API key / billing account is required:
 * the map renders immediately once deployed. Centered on the MGL Consulting
 * head office in Lavello (PZ).
 */
const MGL_ADDRESS = 'MGL Consulting, Via Casalnuovo 4, 85024 Lavello PZ';

function MapComponent() {
    const src = `https://www.google.com/maps?q=${encodeURIComponent(MGL_ADDRESS)}&z=16&output=embed`;

    return (
        <iframe
            title="Sede MGL Consulting — Via Casalnuovo 4, Lavello (PZ)"
            className="mgl-map-frame"
            src={src}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
        />
    );
}

export default MapComponent;
