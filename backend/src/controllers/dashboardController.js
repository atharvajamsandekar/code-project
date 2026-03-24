import { query } from '../config/db.js';

export const getDashboardSummary = async (req, res, next) => {
  try {
    const [taskStats, complaintHotspots, workersLive, doctorAvailability, schoolIssues] = await Promise.all([
      query('SELECT status, COUNT(*)::int AS count FROM tasks GROUP BY status'),
      query(`SELECT category, COUNT(*)::int AS count, AVG(location_lat) AS lat, AVG(location_lng) AS lng FROM complaints GROUP BY category`),
      query('SELECT id, name, role, current_lat, current_lng, last_location_at FROM users WHERE role IN (\'worker\', \'supervisor\')'),
      query('SELECT hospital_name, doctor_name, specialty, is_available FROM hospital_doctors ORDER BY hospital_name'),
      query('SELECT school_name, issue_title, issue_status, updated_at FROM school_updates ORDER BY updated_at DESC LIMIT 20'),
    ]);

    return res.json({
      taskStats: taskStats.rows,
      complaintHotspots: complaintHotspots.rows,
      workersLive: workersLive.rows,
      doctorAvailability: doctorAvailability.rows,
      schoolIssues: schoolIssues.rows,
      predictive: {
        serviceDemandNextWeek: 'High in central ward and riverside zone',
        projectedFuelUsageLiters: 3820,
      },
    });
  } catch (error) {
    return next(error);
  }
};
