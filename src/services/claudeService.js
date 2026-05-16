const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';

const FOOD_ANALYSIS_PROMPT = `You are a nutrition expert and food identification AI. Analyze the provided image carefully.

Determine if the image contains food or a food item.

If it IS food, respond with ONLY this JSON (no markdown, no explanation):
{
  "isFood": true,
  "foodName": "specific name of the food",
  "description": "1-2 sentence description of the food",
  "servingSize": "estimated serving size visible in image (e.g., '1 medium apple ~182g')",
  "calories": <number>,
  "macros": {
    "protein": <grams as number>,
    "carbohydrates": <grams as number>,
    "fat": <grams as number>,
    "fiber": <grams as number>,
    "sugar": <grams as number>
  },
  "micronutrients": {
    "sodium": <mg as number>,
    "potassium": <mg as number>,
    "calcium": <mg as number>,
    "iron": <mg as number>,
    "vitaminC": <mg as number>,
    "vitaminA": <IU as number>
  },
  "healthScore": <number 1-10, 10 being most nutritious>,
  "dietaryFlags": {
    "isVegan": <true/false>,
    "isVegetarian": <true/false>,
    "isGlutenFree": <true/false>,
    "isDairyFree": <true/false>
  },
  "confidence": "high"
}

If it is NOT food (could be an object, person, animal, landscape, etc.), respond with ONLY this JSON:
{
  "isFood": false,
  "detectedObject": "brief description of what was actually detected",
  "message": "Not food"
}

Important: Return ONLY valid JSON. No markdown code blocks, no explanations, just the raw JSON object.`;

export async function analyzeFoodImage(base64Image, mimeType = 'image/jpeg') {
  const apiKey = process.env.EXPO_PUBLIC_CLAUDE_API_KEY;

  if (!apiKey || apiKey === 'your_claude_api_key_here') {
    throw new Error('Claude API key not configured. Please set EXPO_PUBLIC_CLAUDE_API_KEY in your .env file.');
  }

  const response = await fetch(CLAUDE_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: mimeType,
                data: base64Image,
              },
            },
            {
              type: 'text',
              text: FOOD_ANALYSIS_PROMPT,
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData?.error?.message || `API request failed with status ${response.status}`
    );
  }

  const data = await response.json();
  const content = data?.content?.[0]?.text;

  if (!content) {
    throw new Error('No response received from Claude API');
  }

  try {
    const cleaned = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    return JSON.parse(cleaned);
  } catch {
    throw new Error('Failed to parse food analysis response');
  }
}

export function getMacroPercentages(macros) {
  const proteinCal = (macros.protein || 0) * 4;
  const carbCal = (macros.carbohydrates || 0) * 4;
  const fatCal = (macros.fat || 0) * 9;
  const total = proteinCal + carbCal + fatCal || 1;

  return {
    protein: Math.round((proteinCal / total) * 100),
    carbs: Math.round((carbCal / total) * 100),
    fat: Math.round((fatCal / total) * 100),
  };
}
