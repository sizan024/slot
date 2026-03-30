const db = require("../db");

// POST /api/timeline
exports.saveTimeline = async (req, res) => {
  try {
    const { driverId, date, events } = req.body;

    if (!driverId || !date || !events) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Delete old timeline for this driver + date
    await db.execute("DELETE FROM timelines WHERE driver_id = ? AND date = ?", [
      driverId,
      date,
    ]);

    // Insert new events
    const values = events.map((e) => [
      driverId,
      date,
      e.startTime,
      e.eventType,
    ]);

    await db.query(
      `INSERT INTO timelines (driver_id, date, start_time, event_type)
       VALUES ?`,
      [values],
    );

    res.json({ message: "Timeline saved successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/timeline?driverId=123&date=2025-08-12
exports.getTimeline = async (req, res) => {
  try {
    const { driverId, date } = req.query;

    if (!driverId || !date) {
      return res.status(400).json({ message: "Missing query params" });
    }

    const [rows] = await db.execute(
      `SELECT start_time as startTime, event_type as eventType
       FROM timelines
       WHERE driver_id = ? AND date = ?
       ORDER BY start_time ASC`,
      [driverId, date],
    );

    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
