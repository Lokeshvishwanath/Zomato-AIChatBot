import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Pre-defined fallback recommendations in case the Gemini API key is missing or fails
const fallbackFoods: Record<string, any> = {
  default: {
    moodAnalysis: "Food has a magical way of balancing our system. A balanced meal with aromatic elements will lift your spirits today.",
    empathyMessage: "Always remember: 'Good food is good mood'. Here is a recommendation to brighten up your mealtime!",
    signatureDish: {
      name: "Paneer Tikka Masala with Butter Naan",
      description: "Charcoal-grilled cottage cheese cubes cooked in a rich, buttery, spiced tomato gravy, served with fluffy naan.",
      whyItFits: "The warm, robust blend of garam masala and rich cream triggers comforting serotonin levels while satisfying savory cravings.",
      vegNonVeg: "VEG",
      priceRange: "₹320 - ₹450",
      tasteProfile: ["Spicy", "Creamy", "Smoky"],
      cookingTime: "25 mins"
    },
    alternatives: [
      { name: "Vegetable Hakka Noodles", description: "Wok-tossed noodles with colorful crispy veggies and light soy.", type: "VEG" },
      { name: "Butter Chicken with Jeera Rice", description: "Tender tandoori chicken chunks cooked in silky smooth tomato-butter gravy.", type: "NON-VEG" }
    ],
    restaurants: [
      { name: "The Punjabi Grill", rating: 4.6, deliveryTime: "30 mins", popularFor: "Rich Gravies & Tandoori", costForTwo: "₹800 for two" },
      { name: "Haldiram's", rating: 4.3, deliveryTime: "25 mins", popularFor: "Traditional Quality Eats", costForTwo: "₹400 for two" },
      { name: "Biryani Bistro", rating: 4.5, deliveryTime: "35 mins", popularFor: "Fragrant Slow-Cooked Pots", costForTwo: "₹600 for two" }
    ]
  },
  spicy: {
    moodAnalysis: "Cruising for a hit of hot chili and heat! Capsaicin triggers endorphin release, creating a natural thermodynamic head rush to lift focus.",
    empathyMessage: "Buckle up, spice fan! We have selected the ultimate high-heat plate to test your limits and light up your tastebuds.",
    signatureDish: {
      name: "Fiery Chicken Kolhapuri",
      description: "A super-spiced regional Maharashtrian curry packed with whole roasted cloves, black pepper, and dry red bedgi chilies.",
      whyItFits: "Crisp red heat levels and pungent, therapeutic spices create a powerful, sweating flavor release to kickstart your energy.",
      vegNonVeg: "NON-VEG",
      priceRange: "₹350 - ₹480",
      tasteProfile: ["Extremely Spicy", "Pungently Aromatic", "Bold"],
      cookingTime: "30 mins"
    },
    alternatives: [
      { name: "Spicy Schezwan Momo", description: "Steamed chicken/veg dumplings tossed in intense home-made garlic-chili oil.", type: "VEG" },
      { name: "Paneer Kadai Chili Paneer", description: "Battered paneer cubes wok-fried with fiery green chilies, bell peppers, and crushed spices.", type: "VEG" }
    ],
    restaurants: [
      { name: "Angara Spicy Hub", rating: 4.4, deliveryTime: "22 mins", popularFor: "Kolhapuri & Chettinad Heat", costForTwo: "₹500 for two" },
      { name: "Wow! Momo", rating: 4.2, deliveryTime: "20 mins", popularFor: "Schezwan street food fusion", costForTwo: "₹300 for two" },
      { name: "Chili's Kitchen", rating: 4.1, deliveryTime: "28 mins", popularFor: "Spicy Andhra Fried Plates", costForTwo: "₹450 for two" }
    ]
  },
  comfort: {
    moodAnalysis: "Seeking gentle comfort, warmth, and nostalgia. Heavy proteins and warm carbs slow digestion, promoting a deeply relaxed, grounded sensation.",
    empathyMessage: "Wrap yourself in a culinary blanket. This meal is like a warm hug for your stomach after a long day.",
    signatureDish: {
      name: "Classic Dal Khichdi with Pure Ghee",
      description: "Simmered yellow lentils and basmati rice mashed to perfection, tempered with roasted cumin, golden garlic, asafetida, and rich cow ghee.",
      whyItFits: "Highly digestible, warmly soothing, and packed with gentle proteins to settle your system and ground your anxiety.",
      vegNonVeg: "VEG",
      priceRange: "₹180 - ₹280",
      tasteProfile: ["Mild", "Buttery", "Earthy"],
      cookingTime: "20 mins"
    },
    alternatives: [
      { name: "Rajma Chawal Home-Style", description: "Slow-cooked kidney beans in a warm thick tomato-onion broth with steamed basmati.", type: "VEG" },
      { name: "Warm Gulab Jamun", description: "Two deep-fried milk dumplings soaked in cardamom and rose-water hot syrup.", type: "VEG" }
    ],
    restaurants: [
      { name: "Bikanervala", rating: 4.4, deliveryTime: "25 mins", popularFor: "Authentic Comfort & Sweets", costForTwo: "₹350 for two" },
      { name: "Khichdi Experiment", rating: 4.5, deliveryTime: "18 mins", popularFor: "Assorted Satiating Bowls", costForTwo: "₹300 for two" },
      { name: "Dadi Ka Dhaba", rating: 4.6, deliveryTime: "30 mins", popularFor: "Homely North Indian Platters", costForTwo: "₹400 for two" }
    ]
  },
  healthy: {
    moodAnalysis: "Nourishing your body, boosting dynamic vitamins, and keeping levels clean! High fiber and pure proteins enhance blood sugar stability and cognitive focus.",
    empathyMessage: "Power up with dynamic macro-nutrition. Clean greens and high protein will elevate your physical wellness.",
    signatureDish: {
      name: "Grilled Herb Paneer Budda Bowl",
      description: "Thick charcoal-grilled cottage cheese slices served on a bed of fresh quinoa, roasted chickpeas, organic broccoli, and baby spinach.",
      whyItFits: "A flawless ratio of lean healthy fats, amino-dense proteins, and complex carbohydrates to keep energy steady without heavy bloat.",
      vegNonVeg: "VEG",
      priceRange: "₹280 - ₹380",
      tasteProfile: ["Citrusy", "Fresh", "Herby"],
      cookingTime: "15 mins"
    },
    alternatives: [
      { name: "Oats & Carrot Idli with Sambhar", description: "Steamed high-fiber idlis enriched with fresh carrot shreds, served with hot lentil soup.", type: "VEG" },
      { name: "Classic Sprout Salad", description: "Mixed germinated moong beans with lime juice, sea salt, tomatoes, and active coriander.", type: "VEG" }
    ],
    restaurants: [
      { name: "The Salad Company", rating: 4.5, deliveryTime: "20 mins", popularFor: "Macros-Tracked Fresh Bowls", costForTwo: "₹500 for two" },
      { name: "Eat.Fit", rating: 4.4, deliveryTime: "15 mins", popularFor: "Low Calorie Comfort Classics", costForTwo: "₹450 for two" },
      { name: "Green Goodness", rating: 4.3, deliveryTime: "22 mins", popularFor: "Sugar-Free Drinks & Bowls", costForTwo: "₹400 for two" }
    ]
  }
};

// Lazy initialization of Gemini API standard client
let googleGenAIClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  if (!googleGenAIClient) {
    googleGenAIClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return googleGenAIClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Endpoint for generating chatbot responses based on mood
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      if (!message || typeof message !== "string" || message.trim() === "") {
        res.status(400).json({ error: "Message is required." });
        return;
      }

      const client = getGeminiClient();
      if (!client) {
        // Return matching fallback category depending on user content
        const text = message.toLowerCase();
        let fallbackKey = "default";
        if (text.includes("spicy") || text.includes("chili") || text.includes("hot") || text.includes("teekha")) {
          fallbackKey = "spicy";
        } else if (text.includes("comfort") || text.includes("sweet") || text.includes("warm") || text.includes("rain") || text.includes("sad") || text.includes("tired")) {
          fallbackKey = "comfort";
        } else if (text.includes("healthy") || text.includes("diet") || text.includes("low-carb") || text.includes("salad") || text.includes("clean")) {
          fallbackKey = "healthy";
        }
        
        // Add artificial delay to simulate live model thinking network cost
        await new Promise(resolve => setTimeout(resolve, 1500));
        res.json({ ...fallbackFoods[fallbackKey], isMock: true });
        return;
      }

      // Generate structured content using Gemini 3.5-flash
      const prompt = `You are the executive food curator of Zomato's newly launched experimental 'AI Mood Food Bot'.
        Based on the user's detailed emotional/craving description: "${message}", suggest customized delicious Indian food.
        Be comforting, witty, highly energetic, and descriptive about Indian cuisines.`;

      const schema = {
        type: Type.OBJECT,
        properties: {
          moodAnalysis: { type: Type.STRING, description: "Scientific or emotional analysis of their mood and how the selected foods act as a bio-functional booster" },
          empathyMessage: { type: Type.STRING, description: "A heartwarming, witty, and personalized opening line addressing their state directly" },
          signatureDish: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Name of the single perfect signature Indian dish matching the mood" },
              description: { type: Type.STRING, description: "Mouth-watering, dynamic 2-sentence sensory description of components" },
              whyItFits: { type: Type.STRING, description: "Detailed structural rationale of why these flavors specifically comfort or elevate this exact mood" },
              vegNonVeg: { type: Type.STRING, description: "Must be 'VEG' or 'NON-VEG'" },
              priceRange: { type: Type.STRING, description: "Simulated retail price range in India, e.g., '₹180 - ₹240'" },
              tasteProfile: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Array of exactly 3 taste descriptors, e.g., ['Tangy', 'Fiery', 'Velvety']"
              },
              cookingTime: { type: Type.STRING, description: "Cooking and preparation duration, e.g., '20 mins'" }
            },
            required: ["name", "description", "whyItFits", "vegNonVeg", "priceRange", "tasteProfile", "cookingTime"]
          },
          alternatives: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING, description: "Brief description of the alternative item" },
                type: { type: Type.STRING, description: "Must be 'VEG' or 'NON-VEG'" }
              },
              required: ["name", "description", "type"]
            },
            description: "Provide exactly two secondary food items that serve as robust cravings alternative options."
          },
          restaurants: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Catchy authentic Indian restaurant name" },
                rating: { type: Type.NUMBER, description: "Decimal rating out of 5 stars, e.g., 4.5" },
                deliveryTime: { type: Type.STRING, description: "Estimated delivery duration, e.g., '25 mins'" },
                popularFor: { type: Type.STRING, description: "Highly rated signature menu specialty of this restaurant" },
                costForTwo: { type: Type.STRING, description: "Cost estimation, e.g., '₹500 for two'" }
              },
              required: ["name", "rating", "deliveryTime", "popularFor", "costForTwo"]
            },
            description: "Provide exactly 3 realistic simulated local Indian restaurant profiles."
          }
        },
        required: ["moodAnalysis", "empathyMessage", "signatureDish", "alternatives", "restaurants"]
      };

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are a professional Michelin-starred food critic and culinary curator integrated inside Zomato's experimental AI division. Follow the JSON output constraints absolutely, ensuring all dish recommendations evoke extreme hunger and map therapeutically to emotional keywords. Always suggest highly authentic and recognizable Indian street food, classic snacks, comforting mains, dynamic fusion items, or grand desserts.",
          responseMimeType: "application/json",
          responseSchema: schema,
          temperature: 0.95,
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response from AI engine");
      }

      const cleanJson = responseText.trim();
      const parsedData = JSON.parse(cleanJson);
      res.json({ ...parsedData, isMock: false });

    } catch (error: any) {
      console.error("AI Generation Error: ", error);
      // Fail safely to our robust fallback logic
      const text = (req.body.message || "").toLowerCase();
      let fallbackKey = "default";
      if (text.includes("spicy") || text.includes("chili") || text.includes("hot") || text.includes("teekha")) {
        fallbackKey = "spicy";
      } else if (text.includes("comfort") || text.includes("sweet") || text.includes("warm") || text.includes("rain") || text.includes("sad") || text.includes("tired")) {
        fallbackKey = "comfort";
      } else if (text.includes("healthy") || text.includes("diet") || text.includes("low-carb") || text.includes("salad") || text.includes("clean")) {
        fallbackKey = "healthy";
      }

      res.status(200).json({
        ...fallbackFoods[fallbackKey],
        isMock: true,
        notice: "Gemini client failed or returned corrupt content, using local semantic fallback."
      });
    }
  });

  // Serve static UI assets and handle single-page routing or Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Zomato AI Strategy app running on http://localhost:${PORT}`);
  });
}

startServer();
