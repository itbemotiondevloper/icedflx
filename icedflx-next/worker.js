export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/upload" && request.method === "POST") {
      try {
        const cloudName = env.CLOUDINARY_CLOUD_NAME;
        const apiKey = env.CLOUDINARY_API_KEY;
        const apiSecret = env.CLOUDINARY_API_SECRET;

        if (!cloudName || !apiKey || !apiSecret) {
          return Response.json(
            { error: "Cloudinary environment variables are not configured." },
            { status: 500 }
          );
        }

        const formData = await request.formData();
        const file = formData.get("file");
        const folder = formData.get("folder") || "icedflx";

        if (!file || typeof file === "string") {
          return Response.json({ error: "No file provided." }, { status: 400 });
        }

        const timestamp = Math.floor(Date.now() / 1000).toString();
        const paramsToSign = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
        const msgUint8 = new TextEncoder().encode(paramsToSign);
        const hashBuffer = await crypto.subtle.digest("SHA-1", msgUint8);
        const signature = Array.from(new Uint8Array(hashBuffer))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");

        const uploadData = new FormData();
        uploadData.append("file", file);
        uploadData.append("api_key", apiKey);
        uploadData.append("timestamp", timestamp);
        uploadData.append("folder", folder);
        uploadData.append("signature", signature);

        const res = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
          { method: "POST", body: uploadData }
        );
        const data = await res.json();
        if (!res.ok) {
          return Response.json(
            { error: data.error?.message || "Cloudinary upload failed." },
            { status: res.status }
          );
        }
        return Response.json({ url: data.secure_url, public_id: data.public_id });
      } catch (err) {
        return Response.json({ error: "Internal server error." }, { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
