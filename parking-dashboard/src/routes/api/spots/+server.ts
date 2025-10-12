import { json } from '@sveltejs/kit';
import { sql } from '$lib/server/db';
import type { RequestHandler } from './$types';

// GET all parking spots
export const GET: RequestHandler = async () => {
	try {
		const spots = await sql`
			SELECT 
				ps.*,
				v.plate_number
			FROM parking_spots ps
			LEFT JOIN vehicles v ON ps.vehicle_id = v.id AND v.exit_time IS NULL
			ORDER BY ps.spot_number
		`;

		return json(spots);
	} catch (error) {
		console.error('Error fetching spots:', error);
		return json({ error: 'Failed to fetch parking spots' }, { status: 500 });
	}
};

// POST create new parking spot
export const POST: RequestHandler = async ({ request }) => {
	try {
		const { spot_number } = await request.json();

		if (!spot_number) {
			return json({ error: 'Spot number is required' }, { status: 400 });
		}

		// Check if spot already exists
		const existing = await sql`SELECT id FROM parking_spots WHERE spot_number = ${spot_number}`;
		if (existing.length > 0) {
			return json({ error: 'Spot number already exists' }, { status: 400 });
		}

		const result = await sql`
			INSERT INTO parking_spots (spot_number, status) 
			VALUES (${spot_number}, 'tersedia')
			RETURNING *
		`;

		return json({ success: true, spot: result[0] });
	} catch (error) {
		console.error('Error creating parking spot:', error);
		return json({ error: 'Failed to create parking spot' }, { status: 500 });
	}
};

// DELETE parking spot
export const DELETE: RequestHandler = async ({ request }) => {
	try {
		const { id } = await request.json();

		if (!id) {
			return json({ error: 'Spot ID is required' }, { status: 400 });
		}

		// Check if spot is occupied
		const spot = await sql`SELECT status FROM parking_spots WHERE id = ${id}`;
		if (spot.length === 0) {
			return json({ error: 'Parking spot not found' }, { status: 404 });
		}

		if (spot[0].status === 'terisi') {
			return json({ error: 'Cannot delete occupied parking spot' }, { status: 400 });
		}

		await sql`DELETE FROM parking_spots WHERE id = ${id}`;

		return json({ success: true });
	} catch (error) {
		console.error('Error deleting parking spot:', error);
		return json({ error: 'Failed to delete parking spot' }, { status: 500 });
	}
};
