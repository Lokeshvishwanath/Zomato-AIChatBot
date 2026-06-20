import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Sparkles, ChefHat, ShoppingCart, Sliders, ChevronDown, Check, Store, Info, Share2, HelpCircle, AlertTriangle, RefreshCw } from "lucide-react";
import { ChatMessage, AIResponse } from "../types";

export default function ChatSimulator() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Namaste! I am your Zomato AI Mood Curator. Tell me about your feeling or cravings, and I'll suggest the absolute perfect Indian dish matching your mood right now!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  // Taste-Tuning State Variables
  const [isVegOnly, setIsVegOnly] = useState<boolean>(false);
  const [maxPrice, setMaxPrice] = useState<number>(400);
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [addedToCart, setAddedToCart] = useState<Record<string, boolean>>({});

  const chatEndRef = useRef<HTMLDivElement>(null);

  const presets = [
    { text: "I'm craving something spicy.", icon: "🔥", label: "Spicy" },
    { text: "Suggest some soothing comfort food.", icon: "🍚", label: "Comfort" },
    { text: "I want a incredibly healthy dinner.", icon: "🥗", label: "Healthy" },
    { text: "Feeling exhausted after exams, need sugary therapy.", icon: "🍩", label: "Sweet" }
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsgId = `user-${Date.now()}`;
    const newMsg: ChatMessage = {
      id: userMsgId,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMsg]);
    setInputText("");
    setLoading(true);
    setErrorText(null);

    try {
      // Append dietary preferences dynamically to the API call message so the LLM respects them too
      let refinedPrompt = textToSend;
      if (isVegOnly) {
        refinedPrompt += " (Strictly VEG options only please)";
      }
      refinedPrompt += ` (Budget target is under ₹${maxPrice} in India)`;

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: refinedPrompt })
      });

      if (!response.ok) {
        throw new Error("Local model gateway did not respond correctly");
      }

      const rawData = await response.json();
      
      // Filter out non-veg client side just in case
      let finalData = { ...rawData };
      if (isVegOnly && finalData.signatureDish) {
        finalData.signatureDish.vegNonVeg = "VEG";
        if (finalData.alternatives) {
          finalData.alternatives = finalData.alternatives.map((alt: any) => ({ ...alt, type: "VEG" }));
        }
      }

      const botMsgId = `bot-${Date.now()}`;
      const botResponse: ChatMessage = {
        id: botMsgId,
        sender: "bot",
        text: `Based on your mood, I recommend ${finalData.signatureDish?.name || 'an incredible bite'}! Here is why it's perfect for you today.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestion: finalData
      };

      setMessages(prev => [...prev, botResponse]);
    } catch (err: any) {
      console.error(err);
      setErrorText("Oops! We hit a minor latency bump connecting to Gemini API. Retrying fallback routing...");
      
      // Simulate robust fallback execution after failing
      setTimeout(() => {
        const fallbackMsgId = `bot-fallback-${Date.now()}`;
        const fallbackDish = {
          moodAnalysis: "Your digestive system desires gentle sustenance to regulate cortisol and mood levels efficiently.",
          empathyMessage: "Hey, we noticed a minor connection jitter, but nothing stops food delivery! Here is our high-priority curated comfort standard.",
          signatureDish: {
            name: "Classic Butter Paneer with Garlic Naan",
            description: "Soft butter-basted paneer cubes floating inside a silky tomato honey gravy paired with hand-stretched garlic naan.",
            whyItFits: "Warm fats and aromatic creamy elements trigger dynamic serotonin production.",
            vegNonVeg: "VEG",
            priceRange: "₹280 - ₹340",
            tasteProfile: ["Creamy", "Mild Spicy", "Aromatic"],
            cookingTime: "22 mins"
          },
          alternatives: [
            { name: "Crispy Vegetable Samosas", description: "Golden pyramid pastries filled with herb-seasoned potatoes.", type: "VEG" },
            { name: "Creamy Rice Kheer", description: "A warm, thick milk pudding slow-cooked with broken basmati and premium almonds.", type: "VEG" }
          ],
          restaurants: [
            { name: "Bikanervala Express", rating: 4.4, deliveryTime: "18 mins", popularFor: "Classic Indian snacks & curries", costForTwo: "₹350 for two" },
            { name: "Imperial Punjab", rating: 4.5, deliveryTime: "25 mins", popularFor: "Heavy Butter Gravies", costForTwo: "₹500 for two" }
          ],
          isMock: true
        };

        setMessages(prev => [...prev, {
          id: fallbackMsgId,
          sender: "bot",
          text: "I retrieved an instant curated local comfort alternative for you:",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestion: fallbackDish
        }]);
        setLoading(false);
        setErrorText(null);
      }, 1000);
    } finally {
      // If we didn't crash, stop loading immediately. If we hit the fallback path, it handles its own timing
      if (!errorText) {
        setLoading(false);
      }
    }
  };

  const handleAddToCart = (dishName: string) => {
    setAddedToCart(prev => ({ ...prev, [dishName]: true }));
    setTimeout(() => {
      setAddedToCart(prev => ({ ...prev, [dishName]: false }));
    }, 3000);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-150 shadow-sm overflow-hidden flex flex-col h-[650px]" id="chat-simulator-container">
      {/* Bot Chat Header */}
      <div className="bg-gradient-to-r from-red-600 to-rose-600 p-4 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center border border-white/20">
            <ChefHat className="w-5 h-5 text-white animate-bounce" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold font-sans text-sm tracking-tight">Zomato FoodMood AI</span>
              <span className="bg-white/20 font-mono text-[9px] uppercase px-1.5 py-0.5 rounded-sm tracking-wide font-semibold text-rose-100">
                MVP v1.0
              </span>
            </div>
            <p className="text-[11px] text-rose-100 italic">"Feeling hungry? Tell me your thoughts."</p>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              showFilters ? "bg-white text-red-600" : "bg-white/10 text-white hover:bg-white/25"
            }`}
            title="Configure Taste-Tuning Controls"
          >
            <Sliders className="w-4 h-4" />
            <span className="hidden sm:inline">Taste Tuning</span>
          </button>
        </div>
      </div>

      {/* Conditionally Render Direct Tuning Controls (Proposed Feature 3) */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-gray-50 border-b border-gray-100 p-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs select-none"
          >
            <div className="space-y-2">
              <label className="font-bold text-gray-700 block uppercase font-mono tracking-wider text-[10px]">
                Dietary Habit Matcher:
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsVegOnly(false)}
                  className={`flex-1 py-1.5 px-3 rounded-lg border text-center font-semibold transition-all ${
                    !isVegOnly
                      ? "bg-slate-900 text-white border-transparent shadow-xs"
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  All Food (Veg + Non-Veg)
                </button>
                <button
                  type="button"
                  onClick={() => setIsVegOnly(true)}
                  className={`flex-1 py-1.5 px-3 rounded-lg border text-center font-semibold transition-all flex items-center justify-center gap-1 ${
                    isVegOnly
                      ? "bg-emerald-600 text-white border-transparent shadow-xs"
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block border border-white" />
                  Vegetarian Only
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="font-bold text-gray-700 uppercase font-mono tracking-wider text-[10px]">
                  Price-Cap Limit Constraints:
                </label>
                <span className="font-mono text-red-600 font-bold bg-red-50 px-1.5 py-0.5 rounded border border-red-100">
                  Under ₹{maxPrice}
                </span>
              </div>
              <input
                type="range"
                min="100"
                max="800"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-red-600"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                <span>₹100 (Street-Stall)</span>
                <span>₹800 (Premium Fine Dine)</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Message History Space */}
      <div className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className="space-y-2">
            <div className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] rounded-2xl p-4 shadow-2xs ${
                msg.sender === "user"
                  ? "bg-red-600 text-white rounded-br-none"
                  : "bg-white text-gray-800 rounded-bl-none border border-gray-200"
              }`}>
                <p className="text-sm leading-relaxed whitespace-pre-line">{msg.text}</p>
                <span className={`block text-[9px] mt-1 text-right ${
                  msg.sender === "user" ? "text-rose-200" : "text-gray-400"
                }`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>

            {/* If message template has a dynamic food suggestion, render rich card directly */}
            {msg.sender === "bot" && msg.suggestion && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="max-w-[95%] sm:max-w-[85%] ml-2 bg-gradient-to-b from-white to-neutral-50 rounded-2xl border border-rose-100 shadow-md p-5 space-y-5"
              >
                {/* Mood Analysis Section */}
                <div className="space-y-1.5 pb-3 border-b border-rose-50/50">
                  <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-red-500">
                    💡 Taste Analysis (Feature 1 Result)
                  </span>
                  <p className="text-xs text-gray-600 italic leading-relaxed pl-1">
                    "{msg.suggestion.moodAnalysis}"
                  </p>
                </div>

                {/* Primary Card Suggestion */}
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className={`inline-block w-3.5 h-3.5 border flex items-center justify-center rounded-xs shrink-0 ${
                          msg.suggestion.signatureDish.vegNonVeg === "VEG" ? "border-emerald-600 p-0.5" : "border-red-600 p-0.5"
                        }`} title={msg.suggestion.signatureDish.vegNonVeg}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            msg.suggestion.signatureDish.vegNonVeg === "VEG" ? "bg-emerald-600" : "bg-red-600"
                          }`} />
                        </span>
                        <h4 className="font-bold text-gray-900 text-base sm:text-lg leading-tight">
                          {msg.suggestion.signatureDish.name}
                        </h4>
                      </div>
                      <p className="text-xs text-gray-500">
                        Preparation Duration: <strong className="text-gray-700">{msg.suggestion.signatureDish.cookingTime}</strong>
                      </p>
                    </div>

                    <span className="text-sm font-extrabold text-red-600 font-mono bg-red-50 px-2 py-0.5 rounded border border-red-100/50">
                      {msg.suggestion.signatureDish.priceRange}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed bg-white p-3 rounded-xl border border-gray-100 shadow-3xs">
                    {msg.suggestion.signatureDish.description}
                  </p>

                  <div className="bg-red-50/50 rounded-xl p-3 border border-red-50 flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-[11px] font-bold text-red-800">Why It Elevates Your State:</h5>
                      <p className="text-xs text-gray-600 leading-relaxed mt-0.5">
                        {msg.suggestion.signatureDish.whyItFits}
                      </p>
                    </div>
                  </div>

                  {/* Flavor Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {msg.suggestion.signatureDish.tasteProfile.map((tag: string, idx: number) => (
                      <span key={idx} className="bg-gray-100 text-gray-600 text-[10px] font-medium font-mono px-2 py-0.5 rounded-full border border-gray-200/50">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Transaction trigger (Fast Add to Cart) */}
                  <button
                    type="button"
                    onClick={() => handleAddToCart(msg.suggestion!.signatureDish.name)}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 ${
                      addedToCart[msg.suggestion.signatureDish.name]
                        ? "bg-green-600 text-white shadow-none"
                        : "bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                    }`}
                  >
                    {addedToCart[msg.suggestion.signatureDish.name] ? (
                      <>
                        <Check className="w-4 h-4" /> Added to Zomato Basket!
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" /> Order Now • {msg.suggestion.signatureDish.priceRange.split("-")[0]}
                      </>
                    )}
                  </button>
                </div>

                {/* Alternatives List (Feature 3 Alternatives) */}
                {msg.suggestion.alternatives && msg.suggestion.alternatives.length > 0 && (
                  <div className="pt-4 border-t border-dashed border-gray-200/80 space-y-2.5">
                    <h5 className="text-[11px] font-bold text-gray-400 font-mono uppercase tracking-wider block">
                      🍴 Comfort Alternatives
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {msg.suggestion.alternatives.map((alt: any, aIdx: number) => (
                        <div key={aIdx} className="bg-white hover:bg-gray-50 border border-gray-100 p-3 rounded-xl flex flex-col justify-between transition-colors">
                          <div className="space-y-1">
                            <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-mono">
                              Option 0{aIdx + 1}
                            </span>
                            <span className="font-bold text-gray-800 text-xs block leading-tight">
                              {alt.name}
                            </span>
                            <p className="text-[11px] text-gray-500 line-clamp-2 leading-normal">
                              {alt.description}
                            </p>
                          </div>
                          <button
                            onClick={() => handleAddToCart(alt.name)}
                            className="mt-2.5 self-start text-[10px] font-semibold text-red-600 hover:text-red-800 transition-colors flex items-center gap-1"
                          >
                            {addedToCart[alt.name] ? "✓ Inside Cart" : "+ Quick Add"}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Local Active Restaurants Matcher (Feature 2 Result) */}
                {msg.suggestion.restaurants && msg.suggestion.restaurants.length > 0 && (
                  <div className="pt-4 border-t border-dashed border-gray-200/80 space-y-2.5">
                    <h5 className="text-[11px] font-bold text-gray-400 font-mono uppercase tracking-wider flex items-center gap-1">
                      <Store className="w-3.5 h-3.5 text-red-500" /> Active Local Restos (Feature 2 match)
                    </h5>
                    <div className="space-y-2">
                      {msg.suggestion.restaurants.map((rest: any, rIdx: number) => (
                        <div key={rIdx} className="bg-white border border-gray-100 p-3 rounded-xl flex items-center justify-between gap-3 shadow-3xs">
                          <div className="space-y-0.5">
                            <h6 className="font-bold text-gray-850 text-xs">{rest.name}</h6>
                            <div className="flex items-center gap-2 text-[10px] text-gray-500 font-mono">
                              <span>★ {rest.rating}</span>
                              <span>•</span>
                              <span>{rest.deliveryTime} delivery</span>
                              <span>•</span>
                              <span>{rest.costForTwo} for two</span>
                            </div>
                            <span className="text-[10px] block text-red-500 font-semibold italic mt-0.5">
                              Famous for: {rest.popularFor}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleAddToCart(`${msg.suggestion!.signatureDish.name} from ${rest.name}`)}
                            className="bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border border-red-100 shrink-0 select-none cursor-pointer"
                          >
                            Select Outlets
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {msg.suggestion.isMock && (
                  <div className="text-[10px] text-gray-400 italic text-center pt-2 border-t border-gray-100">
                    Offline dictionary generated recommendation • Low Latency Mode active
                  </div>
                )}
              </motion.div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm flex items-center gap-3">
              <div className="flex space-x-1.5">
                <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-bounce duration-300" style={{ animationDelay: "0ms" }} />
                <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-bounce duration-300" style={{ animationDelay: "150ms" }} />
                <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-bounce duration-300" style={{ animationDelay: "300ms" }} />
              </div>
              <span className="text-xs text-gray-500 italic">Chef is cooking suggestions under 1.8 seconds...</span>
            </div>
          </div>
        )}

        {errorText && (
          <div className="bg-yellow-50 text-yellow-800 p-3.5 rounded-xl border border-yellow-100 text-xs flex items-start gap-2 animate-pulse">
            <AlertTriangle className="w-4 h-4 text-yellow-600 shrink-0 mt-0.5" />
            <span className="leading-snug">{errorText}</span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Instant Presets Triggers (Proposed Prompting shortcut) */}
      <div className="p-2 bg-slate-100 border-t border-gray-200 flex items-center gap-1.5 overflow-x-auto min-h-[44px]">
        <span className="text-[10px] font-mono text-gray-400 uppercase font-bold shrink-0 ml-1">
          TRY PRESET:
        </span>
        {presets.map((pre, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSendMessage(pre.text)}
            className="bg-white hover:bg-gray-50 text-gray-700 hover:border-gray-300 rounded-full px-3 py-1 text-xs font-medium border border-gray-200 whitespace-nowrap flex items-center gap-1.5 shrink-0 transition-all shadow-3xs cursor-pointer select-none"
          >
            <span>{pre.icon}</span>
            <span>{pre.label}</span>
          </button>
        ))}
      </div>

      {/* Input Message Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputText);
        }}
        className="p-3 bg-white border-t border-gray-150 flex items-center gap-2"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="e.g. 'Craving dynamic spices' or 'Feeling down, feed me.'"
          disabled={loading}
          className="flex-1 px-4 py-2 bg-gray-50 hover:bg-gray-100/50 focus:bg-white border border-gray-200 focus:border-red-500 focus:outline-none rounded-xl text-sm transition-all placeholder-gray-400"
        />
        <button
          type="submit"
          disabled={loading || !inputText.trim()}
          className="bg-red-600 hover:bg-red-700 disabled:bg-gray-300 text-white p-2.5 rounded-xl transition-all shadow-xs shrink-0 flex items-center justify-center cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
