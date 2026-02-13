
import Groq from "groq-sdk";
import type { ResumeData } from "@/context/ResumeContext";

export async function enhanceResumeWithGroq(
    data: ResumeData,
    apiKey: string,
    model: string = "llama-3.3-70b-versatile"
): Promise<ResumeData> {
    const groq = new Groq({ apiKey, dangerouslyAllowBrowser: true });

    const prompt = `
    You are an expert resume writer. Given the following JSON resume data, enhance it to be more professional, action-oriented, and ATS-friendly.
    Additionally, intelligently fill in any obviously missing information with realistic placeholders or generated content based on the context provided.
    Ensure that the output is strictly valid JSON matching the input structure exactly. Do not add any conversational text.
    Resume Data: ${JSON.stringify(data)}
  `;

    try {
        const completion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: "You update JSON resume data to be more professional and complete. Respond only with valid JSON." },
                { role: "user", content: prompt },
            ],
            model,
            temperature: 0.5,
            response_format: { type: "json_object" },
        });

        const content = completion.choices[0]?.message?.content;
        if (!content) {
            throw new Error("No content returned from Groq API");
        }

        return JSON.parse(content) as ResumeData;
    } catch (error) {
        console.error("Error enhancing resume:", error);
        throw error;
    }
}
