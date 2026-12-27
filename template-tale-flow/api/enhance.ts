import Groq from "groq-sdk";

// Runs on Vercel's servers, so GROQ_API_KEY never reaches the browser.
export const config = { maxDuration: 60 };

const MODEL = "llama-3.3-70b-versatile";
const MAX_BODY_CHARS = 50_000;
const LIST_FIELDS = ["education", "experience", "skills", "projects", "certifications"];

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isResume = (value: unknown): value is Record<string, unknown> =>
  isObject(value) && isObject(value.personal) && LIST_FIELDS.every((field) => Array.isArray(value[field]));

const fail = (status: number, error: string) => Response.json({ error }, { status });

export async function POST(request: Request): Promise<Response> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    console.error("GROQ_API_KEY is not set");
    return fail(503, "AI enhancement is not configured yet.");
  }

  const body = await request.text();
  if (body.length > MAX_BODY_CHARS) return fail(413, "Your resume is too long to enhance.");

  let resume: unknown;
  try {
    resume = JSON.parse(body);
  } catch {
    return fail(400, "Invalid resume data.");
  }
  if (!isResume(resume)) return fail(400, "Invalid resume data.");

  const prompt = `
    You are an expert resume writer. Given the following JSON resume data, enhance it to be more professional, action-oriented, and ATS-friendly.
    Additionally, intelligently fill in any obviously missing information with realistic placeholders or generated content based on the context provided.
    Ensure that the output is strictly valid JSON matching the input structure exactly. Do not add any conversational text.
    Resume Data: ${JSON.stringify(resume)}
  `;

  try {
    const groq = new Groq({ apiKey, timeout: 25_000, maxRetries: 1, fetch: globalThis.fetch });
    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: "You update JSON resume data to be more professional and complete. Respond only with valid JSON." },
        { role: "user", content: prompt },
      ],
      model: MODEL,
      temperature: 0.5,
      response_format: { type: "json_object" },
    });

    const enhanced: unknown = JSON.parse(completion.choices[0]?.message?.content ?? "null");
    if (!isResume(enhanced)) throw new Error("Groq returned data that does not match the resume structure");
    return Response.json(enhanced);
  } catch (error) {
    console.error("Error enhancing resume:", error);
    if (error instanceof Groq.APIError && error.status === 429) {
      return fail(429, "The AI service is busy. Please try again in a minute.");
    }
    return fail(502, "Failed to enhance resume. Please try again.");
  }
}
