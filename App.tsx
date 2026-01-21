import React, { useEffect } from 'react';
import RootNavigator from './src/navigation/RootNavigator';
import {
  requestNotificationPermissions,
  generateOccurrences,
} from './src/services/scheduler';
import { subscribeToMedicines } from './src/services/medicines';
import { checkMissedDoses } from './src/services/doseEvents';
import { GUEST_USER_ID } from './src/constants/user';

export default function App() {
  useEffect(() => {
    // Request notification permissions on app start
    requestNotificationPermissions().catch((err) =>
      console.error('Failed to request notification permissions:', err),
    );
  }, []);

  useEffect(() => {
    let medicinesCache: any[] = [];

    // Subscribe to medicines to keep cache updated
    const unsubMedicines = subscribeToMedicines(GUEST_USER_ID, (meds) => {
      medicinesCache = meds;
    });

    // Check for missed doses periodically
    const checkMissed = async () => {
      try {
        const activeMedicines = medicinesCache.filter((m) => m.active);
        const allOccurrences = activeMedicines.flatMap((m) =>
          generateOccurrences(m, 1), // Check last 24 hours
        );

        await checkMissedDoses(GUEST_USER_ID, allOccurrences);
      } catch (error) {
        console.error('Error checking missed doses:', error);
      }
    };

    // Check immediately and then every 30 minutes
    // Wait a bit for initial medicines load
    setTimeout(checkMissed, 2000);
    const interval = setInterval(checkMissed, 30 * 60 * 1000);

    return () => {
      unsubMedicines();
      clearInterval(interval);
    };
  }, []);

  return <RootNavigator />;
}
