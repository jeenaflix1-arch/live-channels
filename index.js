export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const channel = url.searchParams.get("channel");

    let targetPage = "";
    
    // Configure your channels and their respective target pages here
    if (channel === "sony") {
      targetPage = "https://example.com/p/sony-sports.html"; 
    } 
    else if (channel === "ten5") {
      targetPage = "https://example.com/p/ten-sports.html"; 
    } 
    else {
      return new Response("Channel not found", { status: 404 });
    }

    try {
      const response = await fetch(targetPage, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36"
        }
      });
      const html = await response.text();

      // Automatically search for the streaming link inside the page source
      const streamMatch = html.match(/(https:\/\/[^\s"'><]+\.(?:mpd|m3u8)[^\s"'><]*)/i);

      if (streamMatch) {
        // Redirect your app's player directly to the extracted streaming source
        return Response.redirect(streamMatch[1], 302);
      } else {
        return new Response("Stream link not found on the page.", { status: 404 });
      }

    } catch (error) {
      return new Response("Error connecting to the source server.", { status: 500 });
    }
  }
};
