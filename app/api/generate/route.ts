import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { caseType, jurisdiction, parties, legalIssue, factsSummary, argumentStyle } = body;

  if (!caseType || !legalIssue) {
    return NextResponse.json({ error: 'Case type and legal issue are required' }, { status: 400 });
  }

  const apiKey = process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
  }

  const prompt = `You are an experienced appellate litigator and brief writer. Draft a comprehensive legal brief based on the following case parameters:

**Case Type:** ${caseType}
**Jurisdiction:** ${jurisdiction || 'Federal'}
**Parties:** ${parties || 'Not specified'}
**Legal Issue:** ${legalIssue}
**Facts Summary:** ${factsSummary || 'Not provided'}
**Argument Style:** ${argumentStyle || 'Balanced persuasive'}

Please draft a complete legal brief containing:

1. **TABLE OF AUTHORITIES** — A properly formatted table listing all applicable statutes, cases, and regulations referenced, with proper citations.

2. **STATEMENT OF FACTS** — A well-organized, objective叙述 of the relevant facts drawn from the provided summary. Separate facts into background facts and those most relevant to the legal issue.

3. **ARGUMENT STRUCTURE** — A detailed legal argument with:
   - Clear issue statement
   - Standard of review
   - Governing legal standards
   - Point-by-point analysis with supporting authority
   - Counterarguments and responses to anticipated opposing arguments

4. **LEGAL BRIEF** — A full, court-ready brief in the ${argumentStyle || 'balanced persuasive'} style, approximately 15-25 pages equivalent. Use proper legal writing conventions.

5. **CONCLUSION** — A clear and direct conclusion stating the precise relief sought.

Format all citations in Bluebook format. The brief should be persuasive, well-reasoned, and grounded in the facts provided.`;

  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 4500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: `API error: ${response.status}` }, { status: 500 });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || 'No output generated.';

    return NextResponse.json({ result: content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: `Request failed: ${message}` }, { status: 500 });
  }
}
