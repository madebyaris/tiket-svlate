import { json } from '@sveltejs/kit';
import { sql } from '$lib/server/db';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
	try {
		const { plate_number, spot_id } = await request.json();

		if (!plate_number || !spot_id) {
			return json({ error: 'Plate number and parking spot are required' }, { status: 400 });
		}

		// Check if vehicle is already parked (no exit time)
		const existingVehicle = await sql`
			SELECT id FROM vehicles 
			WHERE plate_number = ${plate_number} AND exit_time IS NULL
		`;

		if (existingVehicle.length > 0) {
			return json({ error: 'Vehicle already parked' }, { status: 400 });
		}

		// Check if spot is available
		const spot = await sql`
			SELECT id, status FROM parking_spots WHERE id = ${spot_id}
		`;

		if (spot.length === 0) {
			return json({ error: 'Parking spot not found' }, { status: 404 });
		}

		if (spot[0].status === 'terisi') {
			return json({ error: 'Parking spot is already occupied' }, { status: 400 });
		}

		// Insert vehicle entry
		const entryTime = new Date();
		const vehicleResult = await sql`
			INSERT INTO vehicles (plate_number, entry_time, parking_spot_id) 
			VALUES (${plate_number}, ${entryTime.toISOString()}, ${spot_id})
			RETURNING id
		`;

		const vehicleId = vehicleResult[0].id;

		// Update parking spot status
		await sql`
			UPDATE parking_spots 
			SET status = 'terisi', vehicle_id = ${vehicleId}, updated_at = CURRENT_TIMESTAMP 
			WHERE id = ${spot_id}
		`;

		return json({
			success: true,
			vehicleId,
			message: 'Vehicle entry recorded successfully'
		});
	} catch (error) {
		console.error('Error recording vehicle entry:', error);
		return json({ error: 'Failed to record vehicle entry' }, { status: 500 });
	}
};
