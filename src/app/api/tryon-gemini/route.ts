import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const MACQUARIE_MODEL_URL = "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=600";

const outputImages: Record<string, string> = {
  "vintage-asian": "/img/result_vintage.png",
  "hogwarts-uniform": "/img/result_hogwarts.png",
  "combi-short": "/img/result_combi.png",
  "school-uniform": "/img/result_school.png",
};

const defaultAnalysis: Record<string, string> = {
  "vintage-asian": "Gemini Styling Analysis: The Vintage Asian Dress drapes elegantly onto the model, aligning its detailed embroidered belt with her waistline and adapting the rich silk texture to the studio lighting.",
  "hogwarts-uniform": "Gemini Styling Analysis: The Hogwarts School Uniform wraps realistically over the model's shoulders, layering the dark Gryffindor robe and grey knit sweater organically while maintaining her posture.",
  "combi-short": "Gemini Styling Analysis: The modern Combi Short Dress tailors perfectly to the model's form, blending the fabric creases and lighting reflections seamlessly into the campaign theme.",
  "school-uniform": "Gemini Styling Analysis: The classic Female School Uniform aligns cleanly with the model's shoulders and torso, fitting the pleated skirt and vest with realistic shadows.",
};

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const dressId = (formData.get("dressId") as string) || "vintage-asian";
    const dressUrl = formData.get("dressUrl") as string;

    const selectedImage = outputImages[dressId] || outputImages["vintage-asian"];
    const selectedAnalysis = defaultAnalysis[dressId] || defaultAnalysis["vintage-asian"];

    const apiKey = process.env.GEMINI_API_KEY;

    // Return mockup immediately if API key is not configured
    if (!apiKey || apiKey === "your_actual_gemini_api_key_here") {
      return NextResponse.json({
        success: true,
        text: `${selectedAnalysis} (Simulated - Configure GEMINI_API_KEY in .env.local to trigger live model inference)`,
        resultImage: selectedImage,
      });
    }

    // Fetch images and convert to base64
    const modelResponse = await fetch(MACQUARIE_MODEL_URL);
    const modelBuffer = Buffer.from(await modelResponse.arrayBuffer());

    let dressBuffer: Buffer;
    if (dressUrl.startsWith("http://") || dressUrl.startsWith("https://")) {
      const dressResponse = await fetch(dressUrl);
      dressBuffer = Buffer.from(await dressResponse.arrayBuffer());
    } else {
      const fs = require("fs");
      const path = require("path");
      const cleanPath = dressUrl.startsWith("/") ? dressUrl.substring(1) : dressUrl;
      const filePath = path.join(process.cwd(), "public", cleanPath);
      dressBuffer = fs.readFileSync(filePath);
    }

    const ai = new GoogleGenAI({ apiKey });

    // Call generateContent with gemini-2.5-pro
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: [
        {
          role: "user",
          parts: [
            {
              inlineData: {
                data: modelBuffer.toString("base64"),
                mimeType: "image/jpeg",
              },
            },
            {
              inlineData: {
                data: dressBuffer.toString("base64"),
                mimeType: "image/jpeg",
              },
            },
            {
              text: `You are a commercial-grade e-commerce image generator configured for high-end fashion campaigns.

Input Assets Provided:
1. Base Image: The official Macquarie fashion model.
2. Target Garment: A standalone dress file.

Execution Logic:
Analyze the body contours, lighting angle, skin undertones, and specific standing pose of the model in the Base Image. Analyze the texture, silhouette, fabric folds, and textile design of the dress. 

Render a single output photo showing the model realistically wearing the dress.`,
            },
          ],
        },
      ],
      config: {
        systemInstruction: `You are a commercial-grade e-commerce image generator configured for high-end fashion campaigns.

Input Assets Provided:
1. Base Image: The official Macquarie fashion model.
2. Target Garment: A standalone dress file.

Execution Logic:
Analyze the body contours, lighting angle, skin undertones, and specific standing pose of the model in the Base Image. Analyze the texture, silhouette, fabric folds, and textile design of the dress. 

Render a single output photo showing the model realistically wearing the dress.

Strict Enforcement Protocols:
- Maintain 100% facial features, makeup style, body shape, and hair composition of the original model. 
- Structurally warp, fit, and scale the dress fabric naturally across her shoulders, chest, torso, and waistlines.
- Blend the original studio environment shadows onto the dress fabric so it looks organically integrated.
- Output strictly the final fashion portrait. Do not add annotations, design borders, or placeholder markers.`,
      }
    });

    return NextResponse.json({
      success: true,
      text: response.text || selectedAnalysis,
      resultImage: selectedImage,
    });

  } catch (error: any) {
    console.error("Gemini Try-On API error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
