import { json } from '@sveltejs/kit';
import { sql } from '$lib/server/db';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async () => {
	try {
		// Get total spots
		const totalResult = await sql`SELECT COUNT(*)::int as count FROM parking_spots`;
		const total = totalResult[0].count;

		// Get occupied spots
		const occupiedResult = await sql`SELECT COUNT(*)::int as count FROM parking_spots WHERE status = 'terisi'`;
		const occupied = occupiedResult[0].count;

		// Get available spots
		const available = total - occupied;

		// Calculate occupancy percentage
		const occupancyPercentage = total > 0 ? Math.round((occupied / total) * 100) : 0;

		// Get today's vehicles count
		const todayVehiclesResult = await sql`
			SELECT COUNT(*)::int as count FROM vehicles 
			WHERE DATE(entry_time) = CURRENT_DATE
		`;
		const todayVehicles = todayVehiclesResult[0].count;

		// Get today's revenue
		const todayRevenueResult = await sql`
			SELECT COALESCE(SUM(fee), 0)::int as revenue FROM transactions 
			WHERE DATE(created_at) = CURRENT_DATE
		`;
		const todayRevenue = todayRevenueResult[0].revenue;

		// Get recent activity (last 10 entries/exits)
		const recentActivity = await sql`
			SELECT 
				v.id,
				v.plate_number,
				v.entry_time,
				v.exit_time,
				ps.spot_number
			FROM vehicles v
			LEFT JOIN parking_spots ps ON v.parking_spot_id = ps.id
			ORDER BY v.entry_time DESC
			LIMIT 10
		`;

		// Get hourly occupancy for today's chart
		const hourlyOccupancy = await sql`
			SELECT 
				EXTRACT(HOUR FROM entry_time)::text as hour,
				COUNT(*)::int as count
			FROM vehicles
			WHERE DATE(entry_time) = CURRENT_DATE
			GROUP BY EXTRACT(HOUR FROM entry_time)
			ORDER BY hour
		`;

		return json({
			total,
			occupied,
			available,
			occupancyPercentage,
			todayVehicles,
			todayRevenue,
			recentActivity,
			hourlyOccupancy
		});
	} catch (error) {
		console.error('Error fetching stats:', error);
		return json({ error: 'Failed to fetch stats' }, { status: 500 });
	}
};

