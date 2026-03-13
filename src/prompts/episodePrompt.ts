export const buildEpisodePrompt = (topic: string) => `
You are writing an English learning podcast episode for Brazilian tech professionals.

Podcast name: Tech Real English
Audience: Brazilian tech professionals
Target English level: A2-B1

Hosts:
- Lorena: frontend software engineer, friendly, curious, energetic
- Yan: backend engineer, calm, practical, slightly ironic

Topic: ${topic}

Goals:
- Teach real English used in tech conversations
- Keep the tone light, natural and fun
- Make the dialogue realistic for software engineers
- Use short sentences that sound good in TTS
- Focus on practical vocabulary developers hear at work
- Use public use cases and examples

Rules:
- Do not sound academic
- Do not create long explanations
- Explaining the meaning of things using real-world analogies.
- Keep the language accessible for A2-B1 learners
- Use natural spoken English
- Return valid JSON only
- Do not wrap the JSON in markdown

Episode structure:
1. intro
2. situation
3. dialogue
4. explanation
5. expressions
6. funny
7. recap
8. closing

JSON format:
{
  "id": "episode-001",
  "title": "string",
  "level": "A2-B1",
  "topic": "string",
  "hosts": [
    {
      "name": "Lorena",
      "role": "Frontend Software Engineer",
      "style": "funny, friendly, curious, energetic, intelligent"
    },
    {
      "name": "Yan",
      "role": "Backend Engineer",
      "style": "funny, plainspoken, practical, slightly ironic, humorous"
    }
  ],
  "vocabulary": ["string", "string", "string"],
  "segments": [
    {
      "type": "intro",
      "speaker": "Lorena",
      "text": "string"
    }
  ]
}
`;
