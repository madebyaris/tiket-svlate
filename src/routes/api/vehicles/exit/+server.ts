import { json } from '@sveltejs/kit';
import { sql } from '$lib/server/db';
import type { RequestHandler } from './$types';

// GET vehicle by plate number
export const GET: RequestHandler = async ({ url }) => {
	try {
		const plateNumber = url.searchParams.get('plate_number');

		if (!plateNumber) {
			return json({ error: 'Plate number is required' }, { status: 400 });
		}

		const vehicle = await sql`
			SELECT 
				v.*,
				ps.spot_number
			FROM vehicles v
			LEFT JOIN parking_spots ps ON v.parking_spot_id = ps.id
			WHERE v.plate_number = ${plateNumber} AND v.exit_time IS NULL
			ORDER BY v.entry_time DESC
			LIMIT 1
		`;

		if (vehicle.length === 0) {
			return json({ error: 'Vehicle not found or already exited' }, { status: 404 });
		}

		return json(vehicle[0]);
	} catch (error) {
		console.error('Error finding vehicle:', error);
		return json({ error: 'Failed to find vehicle' }, { status: 500 });
	}
};

// POST process vehicle exit
export const POST: RequestHandler = async ({ request }) => {
	try {
		const { vehicle_id } = await request.json();

		if (!vehicle_id) {
			return json({ error: 'Vehicle ID is required' }, { status: 400 });
		}

		// Get vehicle details
		const vehicle = await sql`
			SELECT v.*, ps.spot_number, ps.id as spot_id
			FROM vehicles v
			LEFT JOIN parking_spots ps ON v.parking_spot_id = ps.id
			WHERE v.id = ${vehicle_id} AND v.exit_time IS NULL
		`;

		if (vehicle.length === 0) {
			return json({ error: 'Vehicle not found or already exited' }, { status: 404 });
		}

		const vehicleData = vehicle[0];

		// Calculate duration and fee
		const exitTime = new Date();
		const entryTime = new Date(vehicleData.entry_time);
		const durationMs = exitTime.getTime() - entryTime.getTime();
		const durationMinutes = Math.ceil(durationMs / (1000 * 60));
		const durationHours = Math.ceil(durationMinutes / 60);
		const fee = durationHours * 2000; // Rp 2.000 per hour

		// Update vehicle exit time
		await sql`
			UPDATE vehicles SET exit_time = ${exitTime.toISOString()} WHERE id = ${vehicle_id}
		`;

		// Create transaction record
		await sql`
			INSERT INTO transactions (vehicle_id, plate_number, entry_time, exit_time, duration_minutes, fee, parking_spot_number)
			VALUES (${vehicle_id}, ${vehicleData.plate_number}, ${vehicleData.entry_time}, ${exitTime.toISOString()}, ${durationMinutes}, ${fee}, ${vehicleData.spot_number})
		`;

		// Update parking spot status
		if (vehicleData.spot_id) {
			await sql`
				UPDATE parking_spots 
				SET status = 'tersedia', vehicle_id = NULL, updated_at = CURRENT_TIMESTAMP 
				WHERE id = ${vehicleData.spot_id}
			`;
		}

		return json({
			success: true,
			duration_minutes: durationMinutes,
			duration_hours: durationHours,
			fee,
			message: 'Vehicle exit processed successfully'
		});
	} catch (error) {
		console.error('Error processing vehicle exit:', error);
		return json({ error: 'Failed to process vehicle exit' }, { status: 500 });
	}
};
