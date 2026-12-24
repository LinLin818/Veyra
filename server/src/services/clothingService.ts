import pool from "../db";

export async function saveClothingItem(item: any) {
    const query = `
        INSERT INTO clothing_items (
            category,
            clothing_type,
            primary_color,
            secondary_color,
            pattern,
            material,
            style,
            fit,
            occasions,
            seasons
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        RETURNING *;
    `;

    const values = [
        item.category,
        item.clothing_type,
        item.primary_color,
        item.secondary_color,
        item.pattern,
        item.material,
        item.style,
        item.fit,
        item.occasions,
        item.seasons
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
}