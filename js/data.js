/* ==========================================================================
   NEXUS AI - DATA STORES & PRESETS
   ========================================================================== */

const NEXUS_DATA = {
  // Pre-configured Prompt Templates for Text Studio
  templates: {
    blog: {
      title: "Comprehensive Blog Post",
      prompt: "Write a detailed 1,000-word blog post on [Topic]. Include an engaging introduction, 3-4 structured subheadings (H2, H3), key takeaways, and a compelling call-to-action conclusion.",
      tone: "professional",
      length: "medium"
    },
    social: {
      title: "Social Media Campaign & Hashtags",
      prompt: "Draft 3 catchy LinkedIn and Twitter/X posts promoting [Topic]. Include relevant emojis, line breaks for readability, and 5 high-converting hashtags.",
      tone: "witty",
      length: "short"
    },
    email: {
      title: "High-Converting Email Newsletter",
      prompt: "Create a marketing email for [Topic]. Include 3 subject line options (with emojis), a personalized greeting, value proposition body, and a clear call-to-action button text.",
      tone: "persuasive",
      length: "medium"
    },
    youtube: {
      title: "YouTube Video Script Outline",
      prompt: "Create a 10-minute video script outline for [Topic]. Include Hook (0-30s), Intro, 3 core content chapters with visual cues, and Outro/Subscribe pitch.",
      tone: "casual",
      length: "long"
    },
    product: {
      title: "Product Description & Feature List",
      prompt: "Write a persuasive e-commerce product description for [Topic]. Highlight key benefits, technical specs in bullet points, and answer 2 common customer FAQs.",
      tone: "persuasive",
      length: "short"
    }
  },

  // High-Resolution Artwork Presets for Image Generator
  sampleArtworks: [
    {
      id: "art-1",
      title: "Neon Cyberpunk Metropolis 2099",
      style: "Cyberpunk",
      ratio: "16:9",
      seed: "8492041",
      prompt: "Cyberpunk neon-lit street in Tokyo 2099, futuristic flying vehicles, glowing holographic billboards, rain reflections on asphalt, hyper-realistic 8k render",
      url: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "art-2",
      title: "Quantum AI Core Nebula",
      style: "3D Octane",
      ratio: "1:1",
      seed: "3920194",
      prompt: "Futuristic quantum computer core floating inside a cosmic galaxy, glowing purple and cyan particle lights, octane render 3d, volumetric fog, extreme detail",
      url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "art-3",
      title: "Cinematic Astronaut on Emerald Planet",
      style: "Cinematic",
      ratio: "16:9",
      seed: "1059283",
      prompt: "Cinematic wide shot of an astronaut exploring a lush bioluminescent alien forest with emerald waterfalls, anamorphic lens flare, photorealistic 8k",
      url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "art-4",
      title: "Minimalist Solar Eclipse Geometry",
      style: "Vector Minimal",
      ratio: "1:1",
      seed: "9940122",
      prompt: "Vector art of golden solar eclipse with gradient geometric mountains, minimalist flat design, sleek pastel sunset background, wallpaper art",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "art-5",
      title: "Mythical Dragon in Cherry Blossom Sanctuary",
      style: "Anime Art",
      ratio: "9:16",
      seed: "7710382",
      prompt: "Anime style illustration of a majestic white spirit dragon circling a serene mountain shrine surrounded by falling pink cherry blossoms, Makoto Shinkai style",
      url: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80"
    }
  ],

  // Code Snippet Presets
  codeTemplates: {
    react: `import React, { useState, useEffect } from 'react';

// Custom Interactive Theme Switcher Component
export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    document.body.classList.toggle('dark-theme', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <button 
      onClick={() => setIsDark(!isDark)}
      className="px-4 py-2 rounded-full bg-indigo-600 text-white font-medium shadow-lg hover:bg-indigo-700 transition-all flex items-center gap-2"
    >
      <span>{isDark ? '🌙 Dark Mode' : '☀️ Light Mode'}</span>
    </button>
  );
};

export default ThemeToggle;`,

    python: `import time
import requests
from dataclasses import dataclass
from typing import List, Dict

@dataclass
class AIGenerationTask:
    task_id: str
    prompt: str
    model_name: str = "Nexus-v4.5"
    status: str = "pending"

class NexusAIClient:
    def __init__(self, api_key: str):
        self.api_key = api_key
        self.base_url = "https://api.nexusai.studio/v1"
        self.headers = {"Authorization": f"Bearer {api_key}"}

    def generate_text(self, prompt: str, temperature: float = 0.7) -> Dict:
        """Sends a text generation request to the NexusAI API engine."""
        payload = {"prompt": prompt, "temperature": temperature}
        print(f"🚀 [NexusAI] Sending request to {self.base_url}/generate...")
        time.sleep(0.5) # Simulating API latency
        return {
            "status": "success",
            "output": f"AI Response generated for prompt: '{prompt[:30]}...'",
            "tokens_consumed": 350
        }

# Usage Example:
client = NexusAIClient(api_key="nx_live_998410293")
result = client.generate_text("Explain quantum computing in simple terms")
print(result)`,

    sql: `-- NexusAI Database Schema for User Token Transactions
CREATE TABLE IF NOT EXISTS user_credit_logs (
    transaction_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    tool_type VARCHAR(50) NOT NULL CHECK (tool_type IN ('text', 'image', 'code')),
    tokens_consumed INT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Query to retrieve top usage statistics by user for current billing cycle
SELECT 
    user_id,
    tool_type,
    SUM(tokens_consumed) AS total_tokens,
    COUNT(transaction_id) AS total_generations
FROM user_credit_logs
WHERE created_at >= DATE_TRUNC('month', CURRENT_DATE)
GROUP BY user_id, tool_type
ORDER BY total_tokens DESC;`
  },

  // Recent Activity Feed Data
  activities: [
    {
      id: "act-1",
      type: "text",
      icon: "fa-pen-nib",
      iconColor: "icon-indigo",
      title: "Generated Blog Draft",
      detail: "'AI Trends in 2026' - 850 words",
      time: "10 mins ago"
    },
    {
      id: "act-2",
      type: "image",
      icon: "fa-image",
      iconColor: "icon-pink",
      title: "Rendered 8K Artwork",
      detail: "Cyberpunk Metropolis (16:9)",
      time: "45 mins ago"
    },
    {
      id: "act-3",
      type: "code",
      icon: "fa-code",
      iconColor: "icon-emerald",
      title: "Built React Component",
      detail: "ThemeToggle.jsx - 35 lines",
      time: "2 hours ago"
    },
    {
      id: "act-4",
      type: "text",
      icon: "fa-envelope",
      iconColor: "icon-warning",
      title: "Drafted Email Campaign",
      detail: "SaaS Product Launch - 300 words",
      time: "Yesterday"
    }
  ]
};
