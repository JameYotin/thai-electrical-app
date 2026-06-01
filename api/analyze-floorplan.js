export const config = { runtime: 'edge' };

export default async function handler(req) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'ANTHROPIC_API_KEY not configured' }), { status: 500 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), { status: 400 });
  }

  const { imageBase64, mediaType = 'image/jpeg' } = body;
  if (!imageBase64) {
    return new Response(JSON.stringify({ error: 'imageBase64 required' }), { status: 400 });
  }

  const prompt = `You are an expert Thai residential electrical engineer analyzing a house floor plan image.

Identify ALL rooms/areas visible in this floor plan. For each room, determine:
1. Room type (bedroom, living room, kitchen, bathroom, garage, etc.)
2. A suitable Thai name
3. Suggested electrical loads appropriate for that room type

Respond ONLY with valid JSON, no markdown, no explanation:
{
  "rooms": [
    {
      "id": "unique_snake_case_id",
      "icon": "single emoji",
      "name": "Thai room name",
      "type": "bedroom|living|kitchen|bathroom|garage|laundry|study|corridor|outdoor|utility|other",
      "defaultLoads": ["load_id1", "load_id2"],
      "notes": "brief note about the room"
    }
  ],
  "summary": "Brief description of the floor plan in Thai"
}

Available load IDs to use in defaultLoads (use only these exact strings):
Lighting: led_dl9, led_dl15, led_panel18, led_panel36, led_bulb9, led_tube18, led_spot7
Receptacles: rec_gen, rec_tv, rec_kitchen, rec_wash, rec_dryer, rec_fridge, rec_pc, rec_outdoor
Air-con: ac_9k, ac_12k, ac_18k, ac_24k, ac_36k
Hot water: hw_instant35, hw_instant55, hw_tank, hw_heatpump
Kitchen: kt_micro, kt_oven, kt_rice, kt_kettle, kt_hood, kt_dishw, kt_induc
Motors: mo_pump05, mo_pump1, mo_pump2, mo_fan, mo_gate
Special: ev_74, ev_33, solar_5k

Rules:
- Every bedroom gets: led_dl9, rec_gen, and appropriate ac_XXk
- Every bathroom gets: led_dl9, hw_instant35, mo_fan
- Kitchen gets: led_panel18, rec_kitchen, kt_rice, kt_kettle, kt_hood
- Living room gets: led_dl15, rec_gen, rec_tv, ac_18k
- Garage gets: led_tube18, rec_gen, mo_gate
- If you cannot clearly identify rooms, return at least 4 typical Thai home rooms.
`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image',
                source: { type: 'base64', media_type: mediaType, data: imageBase64 },
              },
              { type: 'text', text: prompt },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      return new Response(JSON.stringify({ error: `Anthropic API error: ${response.status}`, detail: err }), { status: 502 });
    }

    const data = await response.json();
    const text = data.content?.find(b => b.type === 'text')?.text || '';

    let parsed;
    try {
      const clean = text.replace(/```json|```/g, '').trim();
      parsed = JSON.parse(clean);
    } catch {
      return new Response(JSON.stringify({ error: 'Failed to parse Claude response', raw: text }), { status: 502 });
    }

    return new Response(JSON.stringify(parsed), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
