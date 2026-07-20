/**
 * Vercel Speed Insights Integration
 * This script loads and initializes Vercel Speed Insights for performance monitoring
 */
import { injectSpeedInsights } from 'https://cdn.jsdelivr.net/npm/@vercel/speed-insights@1/+esm';

// Initialize Speed Insights
// This will automatically track web vitals and performance metrics
injectSpeedInsights();
