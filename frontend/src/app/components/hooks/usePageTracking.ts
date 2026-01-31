import { useEffect } from "react";
import ReactGA from "react-ga4";
import { useLocation } from "react-router-dom";

export default function usePageTracking() {
    const location = useLocation();

    useEffect(() => {
        const gaId = process.env.REACT_APP_G_TAG_ID;
        // Only initialize GA if a valid Measurement ID is provided
        if (gaId && gaId !== 'G-XXXXXXXXXX' && !gaId.includes('X')) {
            ReactGA.initialize(gaId, {});
        }
    }, []);

    useEffect(() => {
        const gaId = process.env.REACT_APP_G_TAG_ID;
        // Only send pageview if GA is initialized with a valid ID
        if (gaId && gaId !== 'G-XXXXXXXXXX' && !gaId.includes('X')) {
            ReactGA.send({
                hitType: "pageview",
                page: window.location.pathname + window.location.search,
            });
        }
    }, [location]);
}
