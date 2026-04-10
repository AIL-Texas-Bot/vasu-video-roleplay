// netlify/functions/agent.js
// =============================================================================
// ElevenLabs Signed URL Proxy — Supports Multiple Agents
// =============================================================================
// Accepts an optional `agentId` query parameter to route to specific agents.
// Falls back to the Mike Vasu drill agent if no ID is provided.
// =============================================================================

exports.handler = async function(event, context) {
  if (event.httpMethod !== 'GET') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  // Allow the client to specify which agent to connect to
  const params = event.queryStringParameters || {};
  const agentId = params.agentId 
    || process.env.ELEVENLABS_AGENT_ID 
    || "agent_8901knqjkwhaf5nremnpr37jvhsv"; // Mike Vasu drill agent (default)
  
  const apiKey = process.env.ELEVENLABS_API_KEY;

  if (!apiKey) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: "Missing ELEVENLABS_API_KEY in environment." })
    };
  }

  try {
    const response = await fetch(
      `https://api.elevenlabs.io/v1/convai/conversation/get_signed_url?agent_id=${agentId}`,
      {
        method: 'GET',
        headers: { 'xi-api-key': apiKey }
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("ElevenLabs Error:", errorText);
      throw new Error(`Failed to fetch signed URL. Status: ${response.status}`);
    }

    const data = await response.json();
    
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({ 
        signedUrl: data.signed_url,
        agentId: agentId 
      })
    };

  } catch (error) {
    console.error("ConvAI signed URL error:", error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: error.message })
    };
  }
};
