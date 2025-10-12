import { json } from '@sveltejs/kit';
import { sql } from '$lib/server/db';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url }) => {
	try {
		const date = url.searchParams.get('date'); // Format: YYYY-MM-DD
		
		let transactions;
		if (date) {
			transactions = await sql`
				SELECT * FROM transactions 
				WHERE DATE(created_at) = ${date}
				ORDER BY created_at DESC
			`;
		} else {
			transactions = await sql`
				SELECT * FROM transactions 
				ORDER BY created_at DESC
			`;
		}

		// Calculate summary
		let summary;
		if (date) {
			summary = await sql`
				SELECT 
					COUNT(*)::int as total_vehicles, 
					COALESCE(SUM(fee), 0)::int as total_revenue 
				FROM transactions 
				WHERE DATE(created_at) = ${date}
			`;
		} else {
			summary = await sql`
				SELECT 
					COUNT(*)::int as total_vehicles, 
					COALESCE(SUM(fee), 0)::int as total_revenue 
				FROM transactions 
				WHERE DATE(created_at) = CURRENT_DATE
			`;
		}

		return json({
			transactions,
			summary: summary[0]
		});
	} catch (error) {
		console.error('Error fetching transactions:', error);
		return json({ error: 'Failed to fetch transactions' }, { status: 500 });
	}
};
