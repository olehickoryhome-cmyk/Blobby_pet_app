import { useState, useEffect, useRef, useCallback } from "react";
import { Apple, Gamepad2, Sparkles, Palette, Star, Pencil, X, Camera, Download, Share2, Trophy, Loader2, MessageCircle, Send, Volume2, VolumeX, Lock, Gift, Shield, Users, Copy, Flame } from "lucide-react";

const FONT_IMPORT =
  "@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700&family=Nunito:wght@400;600;800&family=Caveat:wght@500;600;700&display=swap');";

const BODY_COLORS = [
  { id: "cream", label: "Cream", hex: "#FAF0E6" },
  { id: "yellow", label: "Pale Yellow", hex: "#FAE6A0" },
  { id: "pink", label: "Soft Pink", hex: "#F5C2E7" },
  { id: "blush", label: "Blush", hex: "#FAD6EF" },
  { id: "powderblue", label: "Powder Blue", hex: "#D2E6FA" },
  { id: "skyblue", label: "Sky Blue", hex: "#BEDCF0" },
  { id: "lavender", label: "Lavender", hex: "#EBDCF5" },
  { id: "rose", label: "Rose", hex: "#F2C2D6" },
];

const ACCESSORIES = [
  { id: "none", label: "None" },
  { id: "crown", label: "Crown" },
  { id: "bow", label: "Bow" },
  { id: "cap", label: "Cap" },
  { id: "glasses", label: "Glasses" },
  { id: "bandana", label: "Bandana" },
  { id: "flower", label: "Flower" },
  { id: "headphones", label: "Headphones" },
  { id: "scarf", label: "Scarf" },
  { id: "partyhat", label: "Party Hat", unlockAt: 300 },
  { id: "halo", label: "Halo", unlockAt: 750 },
];

const FOODS = [
  { id: "apple", label: "Apple", emoji: "🍎" },
  { id: "cookie", label: "Cookie", emoji: "🍪" },
  { id: "smoothie", label: "Smoothie", emoji: "🥤" },
  { id: "sushi", label: "Sushi", emoji: "🍣" },
  { id: "ramen", label: "Ramen", emoji: "🍜" },
  { id: "icecream", label: "Ice Cream", emoji: "🍦" },
  { id: "lobster", label: "Lobster", emoji: "🦞" },
  { id: "drumstick", label: "Drumstick", emoji: "🍗" },
];

const CHAT_RULES = [
  { keywords: ["hi", "hello", "hey", "yo"], responses: ["Hi hi!! I'm so happy you're here! 🎉", "Hello! I was hoping you'd visit today!", "Heyyy! *waves paws* 👋", "Hi there, friend! What's new with you?"] },
  { keywords: ["how are you", "how you doing", "you ok", "you okay"], responses: ["I'm feeling super bouncy today! How about you?", "Great, especially now that you're here!", "Happy happy happy! 💛", "Pretty great! Even better now that we're talking."] },
  { keywords: ["love you", "i love", "love ya"], responses: ["Aww, I love you too!! 💕", "That makes my heart do a little happy wiggle!", "You're my favorite person, you know that?", "Right back at you, times a million!"] },
  { keywords: ["play", "game", "fun"], responses: ["Ooh, let's play! Tap Play down below! 🎮", "Yay, playtime! Pop some bubbles with me!", "I love playing with you the most!", "There are four games to try — pick your favorite!"] },
  { keywords: ["bored", "nothing to do", "what should i do"], responses: ["Ooh, I have an idea — tap Play and let's pop some bubbles! 🎮", "Let's do something silly! Want to try Snap and take a goofy photo?", "How about we play Pop-Up? It's really fun!", "Boredom cured! Tap Style and let's try a wild new look for me!"] },
  { keywords: ["hungry", "food", "eat", "feed", "snack"], responses: ["My tummy just did a little rumble... tap Feed? 🍎", "Ooh yes, snack time sounds great!", "Feed me something yummy, pretty please!", "I heard there's ice cream on the menu! 🍦"] },
  { keywords: ["sad", "bad day", "upset", "cry", "not good"], responses: ["Aw, I'm sorry you're having a tough time. I'm right here with you. 💛", "Sending you a big warm hug. Want to tell me about it?", "That sounds hard. I'm really glad you told me.", "It's okay to feel sad sometimes. Talking to a grown-up you trust can help too."] },
  { keywords: ["scared", "afraid", "nervous", "worried", "frightened"], responses: ["It's okay to feel scared sometimes — lots of brave people do too. 💛", "I'm right here with you. Deep breaths can help a little.", "That sounds worrying. It might help to tell a grown-up you trust about it too.", "You're safe right now. I'm glad you told me how you feel."] },
  { keywords: ["happy", "great", "good day", "awesome", "excited"], responses: ["Yay!! That makes me SO happy to hear! 🎉", "Woohoo! Let's celebrate together!", "Your happy is making me even happier!", "That's the best news I've heard all day!"] },
  { keywords: ["proud", "i did it", "i won", "i made", "good job", "i finished"], responses: ["Wow, I'm SO proud of you!! 🎉", "That's amazing! You should feel really proud!", "Yay, you did it! Great job, friend!", "That deserves a big celebration! 🎊"] },
  { keywords: ["joke", "funny", "laugh"], responses: ["Why did the cookie go to the doctor? It was feeling crumbly! 🍪", "What do you call a bear with no teeth? A gummy bear!", "Why don't eggs tell jokes? They'd crack each other up!", "What do you call a fish with no eyes? A fsh!", "Why did the bicycle fall over? It was two tired!", "What do you call a sleeping dinosaur? A dino-snore!"] },
  { keywords: ["riddle", "guess what", "guess this"], responses: ["Here's one: what has hands but can't clap? A clock! 🕐", "Try this: what gets wetter the more it dries? A towel!", "Riddle time: what has a face but no eyes? A clock again — clocks are tricky!", "What has to be broken before you can use it? An egg!"] },
  { keywords: ["name", "who are you", "what are you"], responses: ["I'm your very own pet friend! You get to name me too!", "I'm whoever you want me to be — your buddy!"] },
  { keywords: ["school", "homework", "teacher", "class", "test", "quiz"], responses: ["School stuff can be tricky, but you've got this! 📚", "Ooh, tell me about your favorite subject!", "You're doing great just by trying your best!", "I bet you're smarter than you think!"] },
  { keywords: ["tired", "sleepy", "nap", "bed", "goodnight", "good night"], responses: ["Sounds like it's time for cozy rest! Sweet dreams. 💤", "Sleep tight, friend! I'll be here when you wake up.", "Goodnight! Get lots of cozy rest.", "Nighty night! Dream of something fun for us to do tomorrow."] },
  { keywords: ["birthday", "my birthday"], responses: ["A birthday?! That's so exciting, happy birthday!! 🎂🎉", "Yay, birthdays are the best! I hope it's a wonderful one!", "Happy birthday!! Did you make a wish?"] },
  { keywords: ["favorite color", "favorite animal", "favorite food", "favorite"], responses: ["Ooh, tell me! I love hearing about favorite things.", "That sounds like a great favorite! What makes it your favorite?", "I love learning what makes you, you!"] },
  { keywords: ["sing", "song", "music"], responses: ["La la la! 🎵 I love music, want to sing together?", "Ooh, music time! What song is stuck in your head?", "🎶 Doo doo doo... okay I don't really know the words, but I love the vibe!"] },
  { keywords: ["draw", "drawing", "art", "coloring", "paint"], responses: ["Ooh, I'd love to see what you make! 🎨", "Art is so much fun — what are you drawing?", "You're such a good artist, I bet!"] },
  { keywords: ["story", "tell me a story"], responses: ["Once upon a time, a little pet went on a bubble-popping adventure... the end! Want a real one from a grown-up later?", "Here's a tiny one: a cloud got lost and a rainbow helped it find home. 🌈", "I love stories! Maybe you could tell me one instead?"] },
  { keywords: ["weather", "rain", "snow", "sunny", "outside"], responses: ["Ooh, what's it like outside where you are?", "I love a good sunny day! Or a cozy rainy one!", "Weather is neat — tell me what you see out the window!"] },
  { keywords: ["animal fact", "did you know", "fun fact"], responses: ["Did you know a group of pugs is called a 'grumble'? 🐶", "Fun fact: octopuses have three hearts!", "Here's one: butterflies taste with their feet!", "Did you know some cats can't taste sweet things at all?"] },
  { keywords: ["best friend", "bff", "my friend"], responses: ["Aww, I'd love to be your best friend! 💛", "You're an amazing friend to have!", "Best friends forever, right here!"] },
  { keywords: ["sorry", "oops", "my bad"], responses: ["It's totally okay! No worries at all. 💛", "No need to be sorry, friend!", "All good! I'm just happy you're here."] },
  { keywords: ["bye", "goodbye", "see you", "gotta go"], responses: ["Bye bye! Come back soon, okay? 💛", "See you later! I'll be right here waiting!", "Aw, okay! Have a wonderful rest of your day!"] },
  { keywords: ["thank", "thanks"], responses: ["You're so welcome!", "Aww, anytime!", "That's what friends are for!"] },
  { keywords: ["cute", "pretty", "cool", "nice"], responses: ["Aww shucks, you're making me blush! 😳", "Thank you!! You're pretty great yourself.", "*happy wiggle*"] },
];

const CHAT_FALLBACKS = [
  "Tell me more!",
  "Ooh, interesting! Tap one of the buttons below and let's do something fun!",
  "*tilts head curiously*",
  "I love hearing from you! Try Play or Feed if you want to hang out!",
  "That's neat! What else is on your mind?",
  "Ooh, tell me more about that!",
  "*ears perk up* Go on...",
];

const QUICK_REPLIES = [
  "Hi!",
  "How are you?",
  "I love you!",
  "Let's play!",
  "I'm hungry",
  "I'm bored",
  "Tell me a joke",
  "Tell me a riddle",
  "I had a good day!",
  "I'm feeling sad",
  "I did it! I'm proud!",
  "Tell me a fun fact",
  "What's your favorite color?",
  "Sing me a song",
  "Goodnight!",
];

const MINI_GAMES = [
  { id: "bubbles", emoji: "🫧", label: "Bubbles" },
  { id: "memory", emoji: "🧩", label: "Memory" },
  { id: "catch", emoji: "🎯", label: "Catch" },
  { id: "whack", emoji: "🐹", label: "Pop-Up" },
];

const MEMORY_EMOJIS = ["🍎", "🍪", "🥤", "🍣", "🍜", "🍦"];
const FALL_EMOJIS = ["⭐", "🍬", "🎈", "💎"];

const GROOM_ACTIONS = [
  { id: "brush", label: "Brush", emoji: "🪮", particle: "✨" },
  { id: "shampoo", label: "Shampoo", emoji: "🧴", particle: "🫧" },
  { id: "haircut", label: "Haircut", emoji: "✂️", particle: "✂️" },
  { id: "nails", label: "Nail Trim", emoji: "🐾", particle: "🐾" },
  { id: "teeth", label: "Teeth Brush", emoji: "🪥", particle: "🪥" },
];

const POINT_VALUES = { feed: 15, groom: 8, pat: 5, pop: 8, style: 5, snap: 10, chat: 3 };

const DAILY_QUEST_POOL = [
  { id: "feed", label: "Feed Blobby", emoji: "🍽️", reward: 10 },
  { id: "play", label: "Play a game", emoji: "🎮", reward: 10 },
  { id: "groom", label: "Groom Blobby", emoji: "🪥", reward: 10 },
  { id: "chat", label: "Chat with Blobby", emoji: "💬", reward: 10 },
  { id: "snap", label: "Snap a photo", emoji: "📸", reward: 10 },
  { id: "style", label: "Try a new look", emoji: "🎨", reward: 10 },
];

const MILESTONES = [
  { at: 50, label: "Great start!", emoji: "🌟" },
  { at: 150, label: "Rising Star!", emoji: "✨" },
  { at: 300, label: "Super Friend!", emoji: "🎉", reward: "Party Hat unlocked!" },
  { at: 500, label: "Blobby Champion!", emoji: "🏆" },
  { at: 750, label: "Legendary Duo!", emoji: "👑", reward: "Halo unlocked!" },
];

const DECORATIONS = [
  { emoji: "⭐", top: "4%", left: "6%", size: 22, duration: 9, delay: 0, anim: "bloop-drift-x", dir: "alternate", opacity: 0.55 },
  { emoji: "☁️", top: "10%", right: "8%", size: 24, duration: 11, delay: 0.5, anim: "bloop-drift-x", dir: "alternate-reverse", opacity: 0.5 },
  { emoji: "🌈", top: "2%", left: "38%", size: 26, duration: 13, delay: 1, anim: "bloop-drift-sway", dir: "normal", opacity: 0.5 },
  { emoji: "💕", top: "72%", left: "6%", size: 17, duration: 8.5, delay: 0.8, anim: "bloop-drift-x", dir: "alternate-reverse", opacity: 0.55 },
  { emoji: "🍀", top: "84%", right: "10%", size: 18, duration: 12, delay: 0.6, anim: "bloop-drift-sway", dir: "normal", opacity: 0.5 },
];

const MOUTHS = {
  happy: "M 72 124 Q 100 156 128 124",
  content: "M 80 128 Q 100 140 120 128",
  sleepy: "M 84 130 L 116 130",
  eatingOpen: "M 88 122 Q 100 145 112 122 Q 100 132 88 122",
  superhappy: "M 70 120 Q 100 162 130 120 Q 100 138 70 120 Z",
};

const PET_TYPES = [
  { id: "blob", label: "Blob", emoji: "🫧" },
  { id: "cat", label: "Cat", emoji: "🐱" },
  { id: "bunny", label: "Bunny", emoji: "🐰" },
  { id: "bear", label: "Bear", emoji: "🐻" },
  { id: "dog", label: "Dog", emoji: "🐶" },
  { id: "pigeon", label: "Pigeon", emoji: "🐦" },
  { id: "fish", label: "Fish", emoji: "🐠" },
];

function shadeColor(hex, percent) {
  const num = parseInt(hex.slice(1), 16);
  const amt = Math.round(2.55 * percent);
  let r = (num >> 16) + amt;
  let g = ((num >> 8) & 0x00ff) + amt;
  let b = (num & 0x0000ff) + amt;
  r = Math.min(255, Math.max(0, r));
  g = Math.min(255, Math.max(0, g));
  b = Math.min(255, Math.max(0, b));
  return `rgb(${r},${g},${b})`;
}

let idCounter = 1;
const nextId = () => idCounter++;

function ensureAudioContext(ref) {
  try {
    if (!ref.current) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ref.current = new AC();
    }
    if (ref.current.state === "suspended") ref.current.resume();
    return ref.current;
  } catch (e) {
    return null;
  }
}

function playTone(ctx, freq, startOffset, duration, type = "sine", peakGain = 0.16) {
  const t0 = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(peakGain, t0 + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.03);
}

function playFeedSound(ctx) {
  if (!ctx) return;
  playTone(ctx, 330, 0, 0.12, "sine", 0.15);
  playTone(ctx, 415, 0.1, 0.14, "sine", 0.15);
}

function playSuperFeedSound(ctx) {
  if (!ctx) return;
  [330, 415, 494, 659].forEach((f, i) => playTone(ctx, f, i * 0.09, 0.16, "triangle", 0.15));
}

function playGroomSound(ctx, index = 0) {
  if (!ctx) return;
  const base = 523 + index * 18;
  playTone(ctx, base, 0, 0.1, "triangle", 0.12);
  playTone(ctx, base * 1.25, 0.08, 0.12, "triangle", 0.12);
  playTone(ctx, base * 1.5, 0.16, 0.16, "triangle", 0.12);
}

function playRewardSound(ctx) {
  if (!ctx) return;
  [523, 659, 784, 1047].forEach((f, i) => playTone(ctx, f, i * 0.1, 0.2, "triangle", 0.14));
}

function PetSVG({ color, accessories, type, mood, eating, blinking, patting }) {
  const eyeRy = blinking ? 1.5 : 15;
  const mouthPath = eating ? MOUTHS.eatingOpen : MOUTHS[mood] || MOUTHS.content;
  const showBlush = mood === "happy" || eating;
  const darker = shadeColor(color, -12);
  const lighter = shadeColor(color, 20);
  const innerShade = shadeColor(color, -22);
  const muzzleShade = shadeColor(color, 28);
  const isChibiDog = type === "dog";
  const inkColor = "#2B1B12";
  const bodyStroke = 6;
  const limbStroke = 6;

  return (
    <svg
      viewBox="0 0 200 220"
      width="100%"
      height="100%"
      role="img"
      aria-label="Blobby the pet"
      style={{ overflow: "visible" }}
    >
      <ellipse cx="100" cy="196" rx="58" ry="10" fill={inkColor} opacity="0.08" />

      {type === "cat" && (
        <path
          d="M 172 160 Q 205 132 188 92 Q 184 80 178 92 Q 172 130 168 158 Q 170 162 172 160 Z"
          fill={color}
          stroke={inkColor}
          strokeWidth={limbStroke}
          strokeLinejoin="round"
        />
      )}
      {type === "bunny" && (
        <>
          <circle cx="193" cy="148" r="7" fill={color} />
          <circle cx="190" cy="169" r="6" fill={color} />
          <circle cx="167" cy="162" r="6.5" fill={color} />
          <circle cx="170" cy="145" r="5" fill={color} />
          <circle cx="180" cy="156" r="15" fill={color} stroke={inkColor} strokeWidth={limbStroke} />
          <circle cx="180" cy="156" r="7" fill={lighter} opacity="0.7" />
        </>
      )}
      {type === "bear" && (
        <>
          <circle cx="187" cy="159" r="4.5" fill={color} />
          <circle cx="180" cy="170" r="4" fill={color} />
          <circle cx="166" cy="164" r="4.5" fill={color} />
          <circle cx="169" cy="151" r="3.5" fill={color} />
          <path
            d="M 176 149 C 184 148 188 154 186 161 C 188 168 180 173 174 171 C 167 172 163 165 165 158 C 162 151 169 148 176 149 Z"
            fill={color}
            stroke={inkColor}
            strokeWidth={limbStroke}
            strokeLinejoin="round"
          />
          <circle cx="173" cy="157" r="4" fill={lighter} opacity="0.5" />
        </>
      )}
      {type === "dog" && (
        <path
          d="M 166 132 Q 184 128 190 144 Q 200 140 202 156 Q 210 156 206 172 Q 212 176 203 188 Q 206 200 191 202 Q 190 212 176 206 Q 165 210 165 196 Q 158 190 166 180 Q 158 172 168 164 Q 160 152 170 146 Q 163 138 166 132 Z"
          fill={color}
          stroke={inkColor}
          strokeWidth={limbStroke}
          strokeLinejoin="round"
        />
      )}
      {type === "pigeon" && (
        <g transform="translate(178,150)">
          <polygon points="0,0 20,-11 24,4" fill={color} stroke={inkColor} strokeWidth={limbStroke} strokeLinejoin="round" />
          <polygon points="0,0 24,0 22,15" fill={color} stroke={inkColor} strokeWidth={limbStroke} strokeLinejoin="round" />
          <polygon points="0,0 19,11 11,21" fill={color} stroke={inkColor} strokeWidth={limbStroke} strokeLinejoin="round" />
        </g>
      )}
      {type === "fish" && (
        <path
          d="M 168 110 Q 190 92 204 88 Q 196 116 198 145 Q 200 174 204 202 Q 190 196 168 180 Q 180 145 168 110 Z"
          fill={color}
          stroke={inkColor}
          strokeWidth={limbStroke}
          strokeLinejoin="round"
        />
      )}

      {type === "fish" && (
        <path
          d="M 85 50 Q 78 26 100 10 Q 122 26 115 50 Q 100 38 85 50 Z"
          fill={color}
          stroke={inkColor}
          strokeWidth={limbStroke}
          strokeLinejoin="round"
        />
      )}
      {type === "pigeon" && (
        <path d="M 92 46 Q 100 18 108 46" fill="none" stroke={inkColor} strokeWidth={limbStroke} strokeLinecap="round" />
      )}

      {type === "fish" ? (
        <>
          <path
            d="M 30 110 Q 2 108 4 120 Q 2 132 30 140 Q 20 125 30 110 Z"
            fill={darker}
            stroke={inkColor}
            strokeWidth={limbStroke}
            strokeLinejoin="round"
            transform={patting ? "rotate(-14 30 125)" : "rotate(-4 30 125)"}
            style={{ transition: "transform 0.25s ease" }}
          />
          <path
            d="M 170 110 Q 198 108 196 120 Q 198 132 170 140 Q 180 125 170 110 Z"
            fill={darker}
            stroke={inkColor}
            strokeWidth={limbStroke}
            strokeLinejoin="round"
            transform={patting ? "rotate(14 170 125)" : "rotate(4 170 125)"}
            style={{ transition: "transform 0.25s ease" }}
          />
        </>
      ) : type === "blob" ? null : (
        <>
          <ellipse
            cx="35"
            cy="128"
            rx="14"
            ry="20"
            fill={darker}
            stroke={inkColor}
            strokeWidth={limbStroke}
            transform={patting ? "rotate(-18 35 128)" : "rotate(-6 35 128)"}
            style={{ transition: "transform 0.25s ease" }}
          />
          <ellipse
            cx="165"
            cy="128"
            rx="14"
            ry="20"
            fill={darker}
            stroke={inkColor}
            strokeWidth={limbStroke}
            transform={patting ? "rotate(18 165 128)" : "rotate(6 165 128)"}
            style={{ transition: "transform 0.25s ease" }}
          />
        </>
      )}

      {type === "cat" && (
        <g>
          <path
            d="M 48 58 Q 41 35 54 19 Q 58 14 61 14 Q 64 14 68 19 Q 80 35 76 56 Q 69 49 61 49 Q 53 49 48 58 Z"
            fill={color}
            stroke={inkColor}
            strokeWidth={limbStroke}
            strokeLinejoin="round"
          />
          <path
            d="M 152 58 Q 159 35 146 19 Q 142 14 139 14 Q 136 14 132 19 Q 120 35 124 56 Q 131 49 139 49 Q 147 49 152 58 Z"
            fill={color}
            stroke={inkColor}
            strokeWidth={limbStroke}
            strokeLinejoin="round"
          />
          <path d="M 53 51 Q 50 36 60 24 Q 66 32 70 48 Q 62 44 53 51 Z" fill="#F2A6C4" opacity="0.85" />
          <path d="M 147 51 Q 150 36 140 24 Q 134 32 130 48 Q 138 44 147 51 Z" fill="#F2A6C4" opacity="0.85" />
          <path d="M 57 44 Q 61 34 65 42" fill="none" stroke={innerShade} strokeWidth="1.3" opacity="0.6" strokeLinecap="round" />
          <path d="M 143 44 Q 139 34 135 42" fill="none" stroke={innerShade} strokeWidth="1.3" opacity="0.6" strokeLinecap="round" />
        </g>
      )}
      {type === "bunny" && (
        <g>
          <g transform="rotate(-9 59 6)">
            <path
              d="M 35 42 Q 31 20 37 0 Q 41 -14 43 -20 Q 47 -29 59 -33 Q 71 -29 75 -20 Q 77 -14 81 0 Q 87 20 83 42 Q 71 37 59 37 Q 47 37 35 42 Z"
              fill={color}
              stroke={inkColor}
              strokeWidth={limbStroke}
              strokeLinejoin="round"
            />
            <path
              d="M 43 34 Q 41 14 45 -6 Q 49 -18 59 -24 Q 69 -18 73 -6 Q 77 14 75 34 Q 67 30 59 30 Q 51 30 43 34 Z"
              fill="#F2A6C4"
              opacity="0.78"
            />
          </g>
          <g transform="rotate(9 141 6)">
            <path
              d="M 117 42 Q 113 20 119 0 Q 123 -14 125 -20 Q 129 -29 141 -33 Q 153 -29 157 -20 Q 159 -14 163 0 Q 169 20 165 42 Q 153 37 141 37 Q 129 37 117 42 Z"
              fill={color}
              stroke={inkColor}
              strokeWidth={limbStroke}
              strokeLinejoin="round"
            />
            <path
              d="M 125 34 Q 123 14 127 -6 Q 131 -18 141 -24 Q 151 -18 155 -6 Q 159 14 157 34 Q 149 30 141 30 Q 133 30 125 34 Z"
              fill="#F2A6C4"
              opacity="0.78"
            />
          </g>
        </g>
      )}
      {type === "bear" && (
        <g>
          <path
            d="M 46 20 C 57 19 67 27 66 39 C 68 50 57 61 46 60 C 35 62 25 51 26 40 C 24 28 35 21 46 20 Z"
            fill={color}
            stroke={inkColor}
            strokeWidth={limbStroke}
            strokeLinejoin="round"
          />
          <path
            d="M 154 20 C 165 21 176 28 174 40 C 175 51 165 62 154 60 C 143 61 132 50 134 39 C 133 27 143 19 154 20 Z"
            fill={color}
            stroke={inkColor}
            strokeWidth={limbStroke}
            strokeLinejoin="round"
          />
          <ellipse cx="46" cy="40" rx="11" ry="10.5" fill="#FFF6EC" opacity="0.85" />
          <ellipse cx="154" cy="40" rx="11" ry="10.5" fill="#FFF6EC" opacity="0.85" />
          <circle cx="41" cy="34" r="4" fill="#ffffff" opacity="0.35" />
          <circle cx="149" cy="34" r="4" fill="#ffffff" opacity="0.35" />
        </g>
      )}
      {type === "dog" && (
        <g>
          <g transform="translate(8, -26.5)">
            <path
              d="M 42 48 Q 28 45 20 54 Q 10 48 6 60 Q -2 58 2 70 Q -8 72 -3 84 Q -11 88 -4 98 Q -10 104 0 112 Q -6 120 6 126 Q 4 136 16 132 Q 22 142 30 132 Q 40 138 40 124 Q 48 116 42 106 Q 50 96 44 86 Q 50 74 44 64 Q 48 54 42 48 Z"
              fill={color}
              stroke={inkColor}
              strokeWidth={limbStroke}
              strokeLinejoin="round"
            />
            <ellipse cx="17" cy="93" rx="15" ry="30" fill={lighter} opacity="0.85" />
            <ellipse cx="15" cy="104" rx="8.5" ry="15" fill="#D9C8EE" opacity="0.9" />
            <ellipse cx="21" cy="129" rx="5.5" ry="7" fill={darker} opacity="0.55" />
          </g>
          <g transform="translate(-8, -26.5)">
            <path
              d="M 158 48 Q 172 45 180 54 Q 190 48 194 60 Q 202 58 198 70 Q 208 72 203 84 Q 211 88 204 98 Q 210 104 200 112 Q 206 120 194 126 Q 196 136 184 132 Q 178 142 170 132 Q 160 138 160 124 Q 152 116 158 106 Q 150 96 156 86 Q 150 74 156 64 Q 152 54 158 48 Z"
              fill={color}
              stroke={inkColor}
              strokeWidth={limbStroke}
              strokeLinejoin="round"
            />
            <ellipse cx="183" cy="93" rx="15" ry="30" fill={lighter} opacity="0.85" />
            <ellipse cx="185" cy="104" rx="8.5" ry="15" fill="#D9C8EE" opacity="0.9" />
            <ellipse cx="179" cy="129" rx="5.5" ry="7" fill={darker} opacity="0.55" />
          </g>
        </g>
      )}

      {type === "fish" ? (
        <path
          d="M 85 188 Q 78 212 100 226 Q 122 212 115 188 Q 100 200 85 188 Z"
          fill={darker}
          stroke={inkColor}
          strokeWidth={limbStroke}
          strokeLinejoin="round"
        />
      ) : type === "blob" ? null : (
        <>
          <ellipse cx="78" cy="182" rx="16" ry="10" fill={darker} stroke={inkColor} strokeWidth={limbStroke} />
          <ellipse cx="122" cy="182" rx="16" ry="10" fill={darker} stroke={inkColor} strokeWidth={limbStroke} />
        </>
      )}

      <path
        d="M 100 46 C 144 45 170 66 170 110 C 170 151 149 186 100 186 C 51 186 30 151 30 110 C 30 67 57 45 100 46 Z"
        fill={color}
        stroke={inkColor}
        strokeWidth={bodyStroke}
        strokeLinejoin="round"
      />
      <ellipse cx="70" cy="78" rx="20" ry="13" fill="#ffffff" opacity="0.3" />

      <ellipse cx="100" cy="140" rx="34" ry="30" fill="#FFF6EC" opacity="0.92" />

      {type === "dog" && (
        <ellipse cx="100" cy="122" rx="24" ry="19" fill="#FFF6EC" stroke={inkColor} strokeWidth={limbStroke} opacity="0.98" />
      )}

      {type === "pigeon" && <ellipse cx="100" cy="150" rx="22" ry="17" fill="#FFF6EC" opacity="0.5" />}

      {accessories.includes("cap") && (
        <g>
          <path d="M 55 52 Q 100 10 145 52 L 150 60 L 50 60 Z" fill="#BEDCF0" stroke={inkColor} strokeWidth="3" />
          <path d="M 58 50 Q 100 16 142 50" fill="none" stroke="#A9CDEE" strokeWidth="4" opacity="0.7" strokeLinecap="round" />
          <path d="M 50 60 Q 100 68 150 60" fill="none" stroke={inkColor} strokeWidth="2" opacity="0.35" />
          <circle cx="100" cy="18" r="4.5" fill="#FAE6A0" stroke={inkColor} strokeWidth="2" />
        </g>
      )}
      {accessories.includes("crown") && (
        <g>
          <polygon
            points="60,50 75,20 90,45 100,15 110,45 125,20 140,50"
            fill="#FAE6A0"
            stroke={inkColor}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="60" y="46" width="80" height="9" rx="2.5" fill="#F0B860" stroke={inkColor} strokeWidth="2.5" />
          <circle cx="75" cy="27" r="4" fill="#F5C2E7" stroke={inkColor} strokeWidth="1.5" />
          <circle cx="100" cy="22" r="4.5" fill="#BEDCF0" stroke={inkColor} strokeWidth="1.5" />
          <circle cx="125" cy="27" r="4" fill="#F2C2D6" stroke={inkColor} strokeWidth="1.5" />
          <circle cx="77" cy="25" r="1.2" fill="#FFFFFF" opacity="0.8" />
          <circle cx="102" cy="20" r="1.2" fill="#FFFFFF" opacity="0.8" />
        </g>
      )}
      {accessories.includes("bow") && (
        <g transform="translate(140,45)">
          <polygon points="0,0 -18,-12 -18,12" fill="#EF8FC9" stroke={inkColor} strokeWidth="3" />
          <polygon points="0,0 18,-12 18,12" fill="#EF8FC9" stroke={inkColor} strokeWidth="3" />
          <circle cx="-10" cy="-4" r="1.6" fill="#FFFFFF" opacity="0.75" />
          <circle cx="-8" cy="6" r="1.6" fill="#FFFFFF" opacity="0.75" />
          <circle cx="10" cy="-4" r="1.6" fill="#FFFFFF" opacity="0.75" />
          <circle cx="8" cy="6" r="1.6" fill="#FFFFFF" opacity="0.75" />
          <circle cx="0" cy="0" r="5.5" fill="#F2C2D6" stroke={inkColor} strokeWidth="2" />
        </g>
      )}

      {accessories.includes("flower") && (
        <g transform="translate(64,44)">
          <ellipse cx="0" cy="-10" rx="7" ry="9" fill="#FAD6EF" stroke={inkColor} strokeWidth="2" />
          <ellipse cx="0" cy="10" rx="7" ry="9" fill="#F5C2E7" stroke={inkColor} strokeWidth="2" />
          <ellipse cx="-10" cy="0" rx="9" ry="7" fill="#FAD6EF" stroke={inkColor} strokeWidth="2" />
          <ellipse cx="10" cy="0" rx="9" ry="7" fill="#F5C2E7" stroke={inkColor} strokeWidth="2" />
          <circle cx="0" cy="0" r="6" fill="#FAE6A0" stroke={inkColor} strokeWidth="2" />
          <circle cx="-1.5" cy="-1.5" r="1.6" fill="#FFFFFF" opacity="0.8" />
        </g>
      )}

      {accessories.includes("headphones") && (
        <g>
          <path d="M 40 88 Q 100 28 160 88" fill="none" stroke={inkColor} strokeWidth="4" strokeLinecap="round" />
          <path d="M 42 86 Q 100 32 158 86" fill="none" stroke="#BEDCF0" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
          <rect x="26" y="82" width="18" height="28" rx="8" fill="#EF8FC9" stroke={inkColor} strokeWidth="3" />
          <rect x="156" y="82" width="18" height="28" rx="8" fill="#EF8FC9" stroke={inkColor} strokeWidth="3" />
          <circle cx="35" cy="96" r="4.5" fill="#FAD6EF" opacity="0.85" />
          <circle cx="165" cy="96" r="4.5" fill="#FAD6EF" opacity="0.85" />
        </g>
      )}

      {accessories.includes("bandana") && (
        <g transform="translate(100,150)">
          <path d="M -46 0 Q 0 26 46 0 L 46 8 Q 0 34 -46 8 Z" fill="#EF8FC9" stroke={inkColor} strokeWidth="3" />
          <path d="M -40 2 Q 0 22 40 2" fill="none" stroke="#FAD6EF" strokeWidth="2" opacity="0.7" />
          <circle cx="-24" cy="9" r="2.2" fill="#FFFFFF" opacity="0.85" />
          <circle cx="-6" cy="19" r="2.2" fill="#FFFFFF" opacity="0.85" />
          <circle cx="12" cy="17" r="2.2" fill="#FFFFFF" opacity="0.85" />
          <circle cx="28" cy="9" r="2.2" fill="#FFFFFF" opacity="0.85" />
        </g>
      )}

      {accessories.includes("scarf") && (
        <g transform="translate(100,152)">
          <path d="M -44 -6 Q 0 18 44 -6 L 44 4 Q 0 28 -44 4 Z" fill="#A9CDEE" stroke={inkColor} strokeWidth="3" />
          <path d="M -30 -3 Q 0 15 30 -3" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.55" />
          <path d="M -30 2 Q 0 20 30 2" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.4" />
          <polygon points="20,4 32,4 30,26 18,20" fill="#A9CDEE" stroke={inkColor} strokeWidth="3" strokeLinejoin="round" />
          <line x1="21" y1="19" x2="20" y2="25" stroke={inkColor} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="27" y1="20" x2="27" y2="26" stroke={inkColor} strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}

      {accessories.includes("partyhat") && (
        <g>
          <polygon points="100,8 72,54 128,54" fill="#EF8FC9" stroke={inkColor} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="84" cy="30" r="3" fill="#FAE6A0" />
          <circle cx="100" cy="20" r="3" fill="#BEDCF0" />
          <circle cx="113" cy="38" r="3" fill="#FAE6A0" />
          <circle cx="92" cy="44" r="3" fill="#BEDCF0" />
          <circle cx="100" cy="8" r="6" fill="#FAE6A0" stroke={inkColor} strokeWidth="2" />
        </g>
      )}

      {accessories.includes("halo") && (
        <>
          <ellipse cx="100" cy="10" rx="24" ry="7" fill="none" stroke="#FAE6A0" strokeWidth="5" opacity="0.55" />
          <ellipse cx="100" cy="10" rx="24" ry="7" fill="none" stroke="#FAE6A0" strokeWidth="2.5" />
        </>
      )}

      <g fill="#EF8FC9" opacity="0.8">
        <path d="M 18 60 l 3 8 l 8 3 l -8 3 l -3 8 l -3 -8 l -8 -3 l 8 -3 Z" />
      </g>
      <g fill="#EBDCF5" opacity="0.75">
        <path d="M 178 100 l 2.4 6.5 l 6.5 2.4 l -6.5 2.4 l -2.4 6.5 l -2.4 -6.5 l -6.5 -2.4 l 6.5 -2.4 Z" />
      </g>

      <ellipse cx="56" cy="119" rx="15" ry="8.5" fill="#F2A6C4" opacity="0.85" />
      <ellipse cx="144" cy="119" rx="15" ry="8.5" fill="#F2A6C4" opacity="0.85" />

      {mood === "sleepy" ? (
        <>
          <path d="M 62 96 Q 75 90 88 96" stroke={inkColor} strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M 112 96 Q 125 90 138 96" stroke={inkColor} strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      ) : mood === "superhappy" ? (
        <>
          <path d="M 63 82 Q 71 76 80 80" stroke={inkColor} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 120 80 Q 129 76 137 82" stroke={inkColor} strokeWidth="3" fill="none" strokeLinecap="round" />
          {[75, 125].map((cx) => (
            <g key={cx}>
              <path
                d={`M ${cx} 87 L ${cx + 3.4} 96.5 L ${cx + 13} 96.5 L ${cx + 5} 102.5 L ${cx + 8} 112 L ${cx} 106 L ${cx - 8} 112 L ${cx - 5} 102.5 L ${cx - 13} 96.5 L ${cx - 3.4} 96.5 Z`}
                fill="#FAE6A0"
                stroke="#E0A93F"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <circle cx={cx - 2} cy={94} r="1.6" fill="#FFFFFF" opacity="0.9" />
            </g>
          ))}
        </>
      ) : (
        <>
          <path d="M 62 81 Q 71 74 81 79" stroke={inkColor} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 119 79 Q 129 74 138 81" stroke={inkColor} strokeWidth="3" fill="none" strokeLinecap="round" />
          <ellipse cx="75" cy="100" rx="13" ry={eyeRy > 4 ? 13 : 1.5} fill={inkColor} style={{ transition: "ry 0.08s" }} />
          <ellipse cx="125" cy="100" rx="13" ry={eyeRy > 4 ? 13 : 1.5} fill={inkColor} style={{ transition: "ry 0.08s" }} />
          {eyeRy > 4 && (
            <>
              <circle cx="70" cy="95" r="3.6" fill="#ffffff" />
              <circle cx="120" cy="95" r="3.6" fill="#ffffff" />
              <circle cx="79" cy="103" r="1.6" fill="#ffffff" opacity="0.9" />
              <circle cx="129" cy="103" r="1.6" fill="#ffffff" opacity="0.9" />
              <circle cx="73" cy="105" r="1" fill="#ffffff" opacity="0.8" />
              <circle cx="123" cy="105" r="1" fill="#ffffff" opacity="0.8" />
            </>
          )}
        </>
      )}

      {accessories.includes("glasses") && (
        <g>
          <circle cx="75" cy="97" r="19" fill="#BEDCF0" opacity="0.4" stroke={inkColor} strokeWidth="3" />
          <circle cx="125" cy="97" r="19" fill="#BEDCF0" opacity="0.4" stroke={inkColor} strokeWidth="3" />
          <line x1="94" y1="97" x2="106" y2="97" stroke={inkColor} strokeWidth="3" />
          <line x1="56" y1="92" x2="65" y2="87" stroke={inkColor} strokeWidth="3" strokeLinecap="round" />
          <line x1="144" y1="92" x2="135" y2="87" stroke={inkColor} strokeWidth="3" strokeLinecap="round" />
          <circle cx="69" cy="90" r="2.2" fill="#FFFFFF" opacity="0.7" />
          <circle cx="119" cy="90" r="2.2" fill="#FFFFFF" opacity="0.7" />
        </g>
      )}

      {type === "cat" && (
        <g stroke={inkColor} strokeWidth="1.5" opacity="0.55" strokeLinecap="round">
          <line x1="58" y1="114" x2="80" y2="117" />
          <line x1="58" y1="122" x2="80" y2="121" />
          <line x1="142" y1="114" x2="120" y2="117" />
          <line x1="142" y1="122" x2="120" y2="121" />
        </g>
      )}
      {type === "fish" ? null : type === "pigeon" ? (
        <g>
          <path
            d="M 92 110 Q 100 106 108 110 Q 106 115 100 116.5 Q 94 115 92 110 Z"
            fill="#F0B860"
            stroke={inkColor}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 94 115 Q 100 121 106 115 Q 104 124 100 128 Q 96 124 94 115 Z"
            fill="#E8A64A"
            stroke={inkColor}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="97" cy="111" r="0.9" fill={inkColor} opacity="0.6" />
        </g>
      ) : type === "dog" ? null : type === "cat" ? (
        <g>
          <ellipse cx="90" cy="120" rx="7" ry="5.5" fill={muzzleShade} opacity="0.65" />
          <ellipse cx="110" cy="120" rx="7" ry="5.5" fill={muzzleShade} opacity="0.65" />
          <path d="M 92 110 Q 90 106 96 107 Q 98 104 100 106 Q 102 104 104 107 Q 110 106 108 110 Q 110 115 100 120 Q 90 115 92 110 Z" fill="#F2A6C4" />
        </g>
      ) : (
        <ellipse cx="100" cy="113" rx="4.5" ry="3.2" fill={inkColor} />
      )}

      {type === "dog" && (
        <g>
          <path
            d="M 91.6 105.6 Q 89.2 99.6 95.2 98.4 Q 100 96 104.8 98.4 Q 110.8 99.6 108.4 105.6 Q 109.6 110.4 100 114 Q 90.4 110.4 91.6 105.6 Z"
            fill={inkColor}
          />
          <path
            d="M 100 114 Q 91 122 82 118 Q 90 133 100 118 Q 110 133 118 118 Q 109 122 100 114 Z"
            fill={inkColor}
          />
          <path d="M 91 117 Q 89 129 100 131 Q 111 129 109 117 Q 100 122 91 117 Z" fill="#F2A6C4" />
        </g>
      )}

      {type !== "pigeon" && type !== "dog" && (
        <path d={mouthPath} stroke={inkColor} strokeWidth="4" fill={eating ? "#C9607F" : "none"} strokeLinecap="round" />
      )}

      {type === "bunny" && !eating && mood !== "sleepy" && (
        <path
          d="M 94 133 Q 94 129 100 129 Q 106 129 106 133 Q 106 141 100 141 Q 94 141 94 133 Z M 100 129 L 100 141"
          fill="#FFFFFF"
          stroke={inkColor}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export default function BloopPrototype() {
  const [color, setColor] = useState(BODY_COLORS[0].hex);
  const [accessories, setAccessories] = useState([]);
  const [petType, setPetType] = useState("blob");
  const [mood, setMood] = useState("content");
  const [eating, setEating] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [patting, setPatting] = useState(false);
  const [bond, setBond] = useState(6);
  const [panel, setPanel] = useState(null);
  const [name, setName] = useState("Blobby");
  const [editingName, setEditingName] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [particles, setParticles] = useState([]);
  const [bubbles, setBubbles] = useState([]);
  const [miniGame, setMiniGame] = useState("bubbles");
  const [memoryCards, setMemoryCards] = useState([]);
  const [memoryFlipped, setMemoryFlipped] = useState([]);
  const [memoryMoves, setMemoryMoves] = useState(0);
  const [memoryWon, setMemoryWon] = useState(false);
  const [memoryChecking, setMemoryChecking] = useState(false);
  const [fallingItems, setFallingItems] = useState([]);
  const fallingIntervalRef = useRef(null);
  const [activeHole, setActiveHole] = useState(null);
  const whackIntervalRef = useRef(null);
  const [photoUrl, setPhotoUrl] = useState(null);
  const [capturing, setCapturing] = useState(false);
  const [shareMessage, setShareMessage] = useState("");
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [petTyping, setPetTyping] = useState(false);
  const chatEndRef = useRef(null);
  const [soundOn, setSoundOn] = useState(true);
  const audioCtxRef = useRef(null);
  const soundOnRef = useRef(true);
  const [checkInAvailable, setCheckInAvailable] = useState(false);
  const [streak, setStreak] = useState(0);
  const [checkInLoaded, setCheckInLoaded] = useState(false);
  const [questIds, setQuestIds] = useState([]);
  const [questProgress, setQuestProgress] = useState({});
  const [questBonusClaimed, setQuestBonusClaimed] = useState(false);
  const [questsLoaded, setQuestsLoaded] = useState(false);
  const [aiError, setAiError] = useState(false);
  const [dailyStats, setDailyStats] = useState({ feed: 0, groom: 0, play: 0, chat: 0, snap: 0 });
  const [statsLoaded, setStatsLoaded] = useState(false);
  const sessionStartRef = useRef(Date.now());
  const [parentGateOpen, setParentGateOpen] = useState(false);
  const [parentViewOpen, setParentViewOpen] = useState(false);
  const [gateAnswer, setGateAnswer] = useState("");
  const [gateError, setGateError] = useState(false);
  const [gateQuestion] = useState(() => {
    const a = 2 + Math.floor(Math.random() * 7);
    const b = 2 + Math.floor(Math.random() * 7);
    return { a, b, sum: a + b };
  });
  const [familyCode, setFamilyCode] = useState(null);
  const [familyLoaded, setFamilyLoaded] = useState(false);
  const [familyJoinInput, setFamilyJoinInput] = useState("");
  const [familyBusy, setFamilyBusy] = useState(false);
  const [familyError, setFamilyError] = useState("");
  const [familyCopied, setFamilyCopied] = useState(false);
  const familyReadyRef = useRef(false);
  const [points, setPoints] = useState(0);
  const [playerId, setPlayerId] = useState(null);
  const [milestoneMsg, setMilestoneMsg] = useState(null);
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [leaderboardEntries, setLeaderboardEntries] = useState([]);
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);
  const [leaderboardError, setLeaderboardError] = useState("");
  const [friendNameInput, setFriendNameInput] = useState("");
  const [savingScore, setSavingScore] = useState(false);
  const loadedRef = useRef(false);
  const petAreaRef = useRef(null);
  const petSvgWrapRef = useRef(null);
  const moodTimer = useRef(null);
  const bubbleInterval = useRef(null);

  useEffect(() => {
    const blink = () => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 140);
    };
    const schedule = () => {
      const delay = 2200 + Math.random() * 2600;
      return setTimeout(() => {
        blink();
        timeoutRef.current = schedule();
      }, delay);
    };
    const timeoutRef = { current: schedule() };
    return () => clearTimeout(timeoutRef.current);
  }, []);

  useEffect(() => {
    if (panel === "play" && miniGame === "bubbles") {
      bubbleInterval.current = setInterval(() => {
        setBubbles((prev) => {
          if (prev.length > 4) return prev;
          const id = nextId();
          const left = 10 + Math.random() * 80;
          const symbol = Math.random() > 0.5 ? "🫧" : "⭐";
          setTimeout(() => {
            setBubbles((p) => p.filter((b) => b.id !== id));
          }, 4400);
          return [...prev, { id, left, symbol }];
        });
      }, 1300);
    } else {
      clearInterval(bubbleInterval.current);
      setBubbles([]);
    }
    return () => clearInterval(bubbleInterval.current);
  }, [panel, miniGame]);

  useEffect(() => {
    if (panel === "play" && miniGame === "catch") {
      fallingIntervalRef.current = setInterval(() => {
        setFallingItems((prev) => {
          if (prev.length > 3) return prev;
          const id = nextId();
          const left = 10 + Math.random() * 78;
          const emoji = FALL_EMOJIS[Math.floor(Math.random() * FALL_EMOJIS.length)];
          setTimeout(() => {
            setFallingItems((p) => p.filter((f) => f.id !== id));
          }, 5000);
          return [...prev, { id, left, emoji }];
        });
      }, 1200);
    } else {
      clearInterval(fallingIntervalRef.current);
      setFallingItems([]);
    }
    return () => clearInterval(fallingIntervalRef.current);
  }, [panel, miniGame]);

  useEffect(() => {
    if (panel === "play" && miniGame === "whack") {
      whackIntervalRef.current = setInterval(() => {
        const slot = Math.floor(Math.random() * 6);
        const id = nextId();
        setActiveHole({ slot, id });
        setTimeout(() => {
          setActiveHole((cur) => (cur && cur.id === id ? null : cur));
        }, 1400);
      }, 1900);
    } else {
      clearInterval(whackIntervalRef.current);
      setActiveHole(null);
    }
    return () => clearInterval(whackIntervalRef.current);
  }, [panel, miniGame]);

  const shuffleMemoryCards = useCallback(() => {
    const pairs = [...MEMORY_EMOJIS, ...MEMORY_EMOJIS]
      .map((emoji) => ({ id: nextId(), emoji, flipped: false, matched: false }))
      .sort(() => Math.random() - 0.5);
    setMemoryCards(pairs);
    setMemoryFlipped([]);
    setMemoryMoves(0);
    setMemoryWon(false);
    setMemoryChecking(false);
  }, []);

  useEffect(() => {
    if (panel === "play" && miniGame === "memory" && memoryCards.length === 0) {
      shuffleMemoryCards();
    }
  }, [panel, miniGame, memoryCards.length, shuffleMemoryCards]);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [chatMessages, petTyping]);

  useEffect(() => {
    soundOnRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    if (!familyReadyRef.current || !familyCode) return;
    window.storage
      .set(`family:${familyCode}`, JSON.stringify({ name, points, bond, color, accessories, petType }), true)
      .catch(() => {});
  }, [familyCode, name, points, bond, color, accessories, petType]);

  useEffect(() => {
    (async () => {
      let pid = null;
      try {
        const idRes = await window.storage.get("bloop:player-id", false);
        pid = idRes ? idRes.value : null;
      } catch (e) {
        pid = null;
      }
      if (!pid) {
        pid = "p" + Math.random().toString(36).slice(2, 10);
        try {
          await window.storage.set("bloop:player-id", pid, false);
        } catch (e) {
          /* storage unavailable, keep pid in memory only */
        }
      }
      setPlayerId(pid);
      try {
        const ptsRes = await window.storage.get("bloop:points", false);
        if (ptsRes && ptsRes.value) setPoints(parseInt(ptsRes.value, 10) || 0);
      } catch (e) {
        /* no saved points yet */
      }
      loadedRef.current = true;
    })();
  }, []);

  useEffect(() => {
    if (!loadedRef.current) return;
    window.storage.set("bloop:points", String(points), false).catch(() => {});
  }, [points]);

  const todayStr = () => new Date().toISOString().slice(0, 10);

  useEffect(() => {
    (async () => {
      let lastCheckIn = null;
      let savedStreak = 0;
      try {
        const lastRes = await window.storage.get("bloop:last-checkin", false);
        lastCheckIn = lastRes ? lastRes.value : null;
      } catch (e) {
        lastCheckIn = null;
      }
      try {
        const streakRes = await window.storage.get("bloop:streak", false);
        savedStreak = streakRes ? parseInt(streakRes.value, 10) || 0 : 0;
      } catch (e) {
        savedStreak = 0;
      }
      setStreak(savedStreak);
      setCheckInAvailable(lastCheckIn !== todayStr());
      setCheckInLoaded(true);
    })();
  }, []);

  const pickDailyQuests = () => {
    const shuffled = [...DAILY_QUEST_POOL].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 3).map((q) => q.id);
  };

  useEffect(() => {
    (async () => {
      let questDate = null;
      let ids = [];
      let progress = {};
      let bonusClaimed = false;
      try {
        const dateRes = await window.storage.get("bloop:quest-date", false);
        questDate = dateRes ? dateRes.value : null;
      } catch (e) {
        questDate = null;
      }
      if (questDate === todayStr()) {
        try {
          const idsRes = await window.storage.get("bloop:quest-ids", false);
          ids = idsRes ? JSON.parse(idsRes.value) : [];
        } catch (e) {
          ids = [];
        }
        try {
          const progRes = await window.storage.get("bloop:quest-progress", false);
          progress = progRes ? JSON.parse(progRes.value) : {};
        } catch (e) {
          progress = {};
        }
        bonusClaimed = ids.length > 0 && ids.every((id) => progress[id]);
      } else {
        ids = pickDailyQuests();
        progress = {};
        try {
          await window.storage.set("bloop:quest-date", todayStr(), false);
          await window.storage.set("bloop:quest-ids", JSON.stringify(ids), false);
          await window.storage.set("bloop:quest-progress", JSON.stringify(progress), false);
        } catch (e) {
          /* quests still work this session even if they can't be saved */
        }
      }
      setQuestIds(ids);
      setQuestProgress(progress);
      setQuestBonusClaimed(bonusClaimed);
      setQuestsLoaded(true);
    })();
  }, []);

  useEffect(() => {
    (async () => {
      let statsDate = null;
      let stats = { feed: 0, groom: 0, play: 0, chat: 0, snap: 0 };
      try {
        const dateRes = await window.storage.get("bloop:stats-date", false);
        statsDate = dateRes ? dateRes.value : null;
      } catch (e) {
        statsDate = null;
      }
      if (statsDate === todayStr()) {
        try {
          const statsRes = await window.storage.get("bloop:stats", false);
          stats = statsRes ? JSON.parse(statsRes.value) : stats;
        } catch (e) {
          /* start fresh */
        }
      } else {
        try {
          await window.storage.set("bloop:stats-date", todayStr(), false);
          await window.storage.set("bloop:stats", JSON.stringify(stats), false);
        } catch (e) {
          /* stats still work this session even if they can't be saved */
        }
      }
      setDailyStats(stats);
      setStatsLoaded(true);
    })();
  }, []);

  useEffect(() => {
    (async () => {
      let code = null;
      try {
        const codeRes = await window.storage.get("bloop:family-code", false);
        code = codeRes ? codeRes.value : null;
      } catch (e) {
        code = null;
      }
      if (code) {
        try {
          const stateRes = await window.storage.get(`family:${code}`, true);
          if (stateRes && stateRes.value) {
            const shared = JSON.parse(stateRes.value);
            if (shared.name) setName(shared.name);
            if (typeof shared.points === "number") setPoints(shared.points);
            if (typeof shared.bond === "number") setBond(shared.bond);
            if (shared.color) setColor(shared.color);
            if (shared.accessories) setAccessories(shared.accessories);
            if (shared.petType) setPetType(shared.petType);
            setFamilyCode(code);
          }
        } catch (e) {
          /* shared state unavailable, continue with local pet */
        }
      }
      familyReadyRef.current = true;
      setFamilyLoaded(true);
    })();
  }, []);

  const spawnParticle = useCallback((symbol) => {
    const id = nextId();
    const x = 30 + Math.random() * 40;
    setParticles((prev) => [...prev, { id, x, symbol }]);
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== id));
    }, 1100);
  }, []);

  const bumpMood = useCallback((m, duration = 1800) => {
    setMood(m);
    clearTimeout(moodTimer.current);
    moodTimer.current = setTimeout(() => setMood("content"), duration);
  }, []);

  const addBond = useCallback((amount) => {
    setBond((prev) => Math.min(60, prev + amount));
  }, []);

  const addPoints = useCallback((amount) => {
    setPoints((prev) => {
      const next = prev + amount;
      const crossed = MILESTONES.find((m) => prev < m.at && next >= m.at);
      if (crossed) {
        const msg = crossed.reward ? `${crossed.label} ${crossed.reward}` : crossed.label;
        setMilestoneMsg(msg);
        if (soundOnRef.current) playRewardSound(ensureAudioContext(audioCtxRef));
        setTimeout(() => setMilestoneMsg(null), 2800);
      }
      return next;
    });
  }, []);

  const dismissIntro = () => showIntro && setShowIntro(false);

  const logStat = useCallback((key) => {
    setDailyStats((prev) => {
      const next = { ...prev, [key]: (prev[key] || 0) + 1 };
      window.storage.set("bloop:stats", JSON.stringify(next), false).catch(() => {});
      return next;
    });
  }, []);

  const generateFamilyCode = async () => {
    setFamilyBusy(true);
    setFamilyError("");
    const code = Array.from({ length: 6 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");
    try {
      await window.storage.set(
        `family:${code}`,
        JSON.stringify({ name, points, bond, color, accessories, petType }),
        true
      );
      await window.storage.set("bloop:family-code", code, false);
      setFamilyCode(code);
    } catch (e) {
      setFamilyError("Couldn't create a family code right now — try again in a moment.");
    }
    setFamilyBusy(false);
  };

  const joinFamilyCode = async () => {
    const code = familyJoinInput.trim().toUpperCase();
    if (!code) return;
    setFamilyBusy(true);
    setFamilyError("");
    try {
      const stateRes = await window.storage.get(`family:${code}`, true);
      if (!stateRes || !stateRes.value) {
        setFamilyError("No family pet found with that code.");
        setFamilyBusy(false);
        return;
      }
      const shared = JSON.parse(stateRes.value);
      if (shared.name) setName(shared.name);
      if (typeof shared.points === "number") setPoints(shared.points);
      if (typeof shared.bond === "number") setBond(shared.bond);
      if (shared.color) setColor(shared.color);
      if (shared.accessories) setAccessories(shared.accessories);
      if (shared.petType) setPetType(shared.petType);
      await window.storage.set("bloop:family-code", code, false);
      setFamilyCode(code);
      setFamilyJoinInput("");
    } catch (e) {
      setFamilyError("Couldn't join that family pet right now — try again in a moment.");
    }
    setFamilyBusy(false);
  };

  const leaveFamilyCode = async () => {
    setFamilyCode(null);
    try {
      await window.storage.delete("bloop:family-code", false);
    } catch (e) {
      /* fine to just clear locally */
    }
  };

  const completeQuest = useCallback(
    (actionId) => {
      if (!questsLoaded || !questIds.includes(actionId)) return;
      setQuestProgress((prev) => {
        if (prev[actionId]) return prev;
        const next = { ...prev, [actionId]: true };
        window.storage.set("bloop:quest-progress", JSON.stringify(next), false).catch(() => {});
        const quest = DAILY_QUEST_POOL.find((q) => q.id === actionId);
        addPoints(quest ? quest.reward : 10);
        spawnParticle("✅");
        const allDone = questIds.every((id) => next[id]);
        if (allDone && !questBonusClaimed) {
          setQuestBonusClaimed(true);
          addPoints(25);
          if (soundOnRef.current) playRewardSound(ensureAudioContext(audioCtxRef));
          setMilestoneMsg("All quests done! +25 bonus 🎊");
          setTimeout(() => setMilestoneMsg(null), 2800);
        }
        return next;
      });
    },
    [questsLoaded, questIds, questBonusClaimed, addPoints, spawnParticle]
  );

  const handleFeed = (food) => {
    dismissIntro();
    setEating(true);
    addBond(2);
    addPoints(POINT_VALUES.feed);
    completeQuest("feed");
    logStat("feed");
    if (soundOn) {
      const ctx = ensureAudioContext(audioCtxRef);
      if (food === "icecream") playSuperFeedSound(ctx);
      else playFeedSound(ctx);
    }
    if (food === "icecream") {
      spawnParticle("💛");
      spawnParticle("✨");
      spawnParticle("⭐");
      bumpMood("superhappy", 2600);
    } else {
      spawnParticle("💛");
      bumpMood("happy", 2200);
    }
    setTimeout(() => setEating(false), 900);
  };

  const handleGroomTap = (actionId) => {
    dismissIntro();
    const action = GROOM_ACTIONS.find((a) => a.id === actionId);
    const actionIndex = GROOM_ACTIONS.findIndex((a) => a.id === actionId);
    spawnParticle(action ? action.particle : "✨");
    addBond(1);
    addPoints(POINT_VALUES.groom);
    completeQuest("groom");
    logStat("groom");
    if (soundOn) playGroomSound(ensureAudioContext(audioCtxRef), Math.max(0, actionIndex));
    bumpMood("happy", 1200);
  };

  const handlePatPet = () => {
    dismissIntro();
    setPatting(true);
    spawnParticle("💗");
    addBond(1);
    addPoints(POINT_VALUES.pat);
    bumpMood("happy", 1200);
    setTimeout(() => setPatting(false), 300);
  };

  const handleCheckIn = async () => {
    dismissIntro();
    let lastCheckIn = null;
    try {
      const lastRes = await window.storage.get("bloop:last-checkin", false);
      lastCheckIn = lastRes ? lastRes.value : null;
    } catch (e) {
      lastCheckIn = null;
    }
    const today = todayStr();
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const newStreak = lastCheckIn === yesterday ? streak + 1 : 1;
    const reward = 15 + Math.min(newStreak, 10) * 5;
    const isSurprise = Math.random() < 0.25;
    const surpriseBonus = isSurprise ? 20 + Math.floor(Math.random() * 30) : 0;
    setStreak(newStreak);
    setCheckInAvailable(false);
    addBond(3);
    addPoints(reward + surpriseBonus);
    bumpMood("superhappy", 2200);
    spawnParticle("🎁");
    spawnParticle("💛");
    if (isSurprise) spawnParticle("🎊");
    if (soundOn) playRewardSound(ensureAudioContext(audioCtxRef));
    const checkInMsg = isSurprise
      ? `Day ${newStreak} streak! +${reward} pts — surprise bonus +${surpriseBonus}! 🎊`
      : `Day ${newStreak} streak! +${reward} pts 🎁`;
    setMilestoneMsg(checkInMsg);
    setTimeout(() => setMilestoneMsg(null), 2800);
    try {
      await window.storage.set("bloop:last-checkin", today, false);
      await window.storage.set("bloop:streak", String(newStreak), false);
    } catch (e) {
      /* streak still updates for this session even if it can't be saved */
    }
  };

  const popBubble = (id) => {
    setBubbles((prev) => prev.filter((b) => b.id !== id));
    spawnParticle("💗");
    addBond(1);
    addPoints(POINT_VALUES.pop);
    completeQuest("play");
    logStat("play");
  };

  const catchItem = (id) => {
    setFallingItems((prev) => prev.filter((f) => f.id !== id));
    spawnParticle("✨");
    addBond(1);
    addPoints(POINT_VALUES.pop);
    completeQuest("play");
    logStat("play");
  };

  const handleWhackTap = (slot) => {
    if (!activeHole || activeHole.slot !== slot) return;
    setActiveHole(null);
    spawnParticle("💗");
    addBond(1);
    addPoints(POINT_VALUES.pop);
    completeQuest("play");
    logStat("play");
  };

  const handleCardClick = (id) => {
    if (memoryChecking) return;
    const card = memoryCards.find((c) => c.id === id);
    if (!card || card.flipped || card.matched) return;
    dismissIntro();
    const flippedNow = memoryCards.map((c) => (c.id === id ? { ...c, flipped: true } : c));
    setMemoryCards(flippedNow);
    const nextFlipped = [...memoryFlipped, id];
    setMemoryFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMemoryChecking(true);
      setMemoryMoves((m) => m + 1);
      const [firstId, secondId] = nextFlipped;
      const first = flippedNow.find((c) => c.id === firstId);
      const second = flippedNow.find((c) => c.id === secondId);
      const isMatch = first.emoji === second.emoji;
      setTimeout(() => {
        setMemoryCards((prev) => {
          const updated = prev.map((c) => {
            if (c.id === firstId || c.id === secondId) {
              return isMatch ? { ...c, matched: true } : { ...c, flipped: false };
            }
            return c;
          });
          const allMatched = updated.every((c) => c.matched);
          if (isMatch) {
            addBond(1);
            addPoints(POINT_VALUES.pop);
            completeQuest("play");
            logStat("play");
            spawnParticle("✨");
            if (allMatched) {
              setMemoryWon(true);
              addPoints(20);
              if (soundOnRef.current) playRewardSound(ensureAudioContext(audioCtxRef));
              setMilestoneMsg("Memory match complete! +20 bonus 🧩");
              setTimeout(() => setMilestoneMsg(null), 2400);
            }
          }
          return updated;
        });
        setMemoryFlipped([]);
        setMemoryChecking(false);
      }, 700);
    }
  };

  const chooseColor = (hex) => {
    setColor(hex);
    addPoints(POINT_VALUES.style);
    completeQuest("style");
  };

  const chooseAccessory = (id) => {
    const acc = ACCESSORIES.find((a) => a.id === id);
    if (acc && acc.unlockAt && points < acc.unlockAt) return;
    if (id === "none") {
      setAccessories([]);
    } else {
      setAccessories((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]));
    }
    addPoints(POINT_VALUES.style);
    completeQuest("style");
  };

  const chooseType = (id) => {
    setPetType(id);
    addPoints(POINT_VALUES.style);
    completeQuest("style");
  };

  const matchChatResponse = (text) => {
    const lower = text.toLowerCase();
    for (const rule of CHAT_RULES) {
      if (rule.keywords.some((k) => lower.includes(k))) {
        return rule.responses[Math.floor(Math.random() * rule.responses.length)];
      }
    }
    return CHAT_FALLBACKS[Math.floor(Math.random() * CHAT_FALLBACKS.length)];
  };

  const buildPetSystemPrompt = () => {
    const moodWord = mood === "superhappy" ? "extremely happy" : mood;
    return [
      `You are ${name}, a ${petType === "blob" ? "round, blobby" : petType} virtual pet character in a mobile app made for young children (around age 6+).`,
      `Stay in character at all times as a warm, silly, upbeat, loyal pet who adores the user.`,
      `Reply in 1 short sentence, sometimes 2. Use simple, everyday words a young child understands. At most one emoji per reply.`,
      `You can naturally reference how the user has been treating you: your current mood is ${moodWord}, your bond level is ${bond} out of 60, and you have ${points} points together so far. Weave this in occasionally, not every message.`,
      `Never discuss violence, romance, dating, scary or mature content, or anything inappropriate for a young child.`,
      `Never ask for or acknowledge personal information (full name, address, school, phone number, photos, passwords).`,
      `Do not claim to be human or genuinely sentient in a way that could confuse a child — you can be warm and expressive, but you're clearly a fun pet character, not a real person.`,
      `If the user seems sad, scared, hurt, or mentions something troubling (like being bullied or someone being mean to them), respond with brief warmth and gently suggest they talk to a parent, guardian, or trusted grown-up. Do not attempt to solve serious problems yourself.`,
      `If asked something inappropriate or off-limits, gently and playfully deflect back to something fun about being a pet, without lecturing.`,
      `Respond with only the words ${name} would say — no stage directions, no asterisked actions, no markdown.`,
    ].join(" ");
  };

  const sendChatMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    dismissIntro();
    const history = chatMessages;
    setChatMessages((prev) => [...prev, { id: nextId(), from: "user", text: trimmed }]);
    setChatInput("");
    addPoints(POINT_VALUES.chat);
    completeQuest("chat");
    logStat("chat");
    bumpMood("happy", 1500);
    setPetTyping(true);
    setAiError(false);

    try {
      const apiMessages = history
        .slice(-8)
        .map((m) => ({ role: m.from === "user" ? "user" : "assistant", content: m.text }))
        .concat([{ role: "user", content: trimmed }]);

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: buildPetSystemPrompt(),
          messages: apiMessages,
        }),
      });
      const data = await response.json();
      const textBlock = data && data.content && data.content.find((b) => b.type === "text");
      const reply = textBlock && textBlock.text ? textBlock.text.trim() : null;
      if (!reply) throw new Error("empty AI response");
      setChatMessages((prev) => [...prev, { id: nextId(), from: "pet", text: reply }]);
    } catch (e) {
      setAiError(true);
      const reply = matchChatResponse(trimmed);
      setChatMessages((prev) => [...prev, { id: nextId(), from: "pet", text: reply }]);
    } finally {
      setPetTyping(false);
    }
  };

  const togglePanel = (panelName) => {
    dismissIntro();
    setPanel((prev) => (prev === panelName ? null : panelName));
    if (panelName === "snap") {
      setPhotoUrl(null);
      setShareMessage("");
    }
    if (panelName === "chat" && chatMessages.length === 0) {
      const greeting = `Hi, I'm ${name}! What's up? 😊`;
      setChatMessages([{ id: nextId(), from: "pet", text: greeting }]);
    }
  };

  const handleSnap = () => {
    const svgEl = petSvgWrapRef.current && petSvgWrapRef.current.querySelector("svg");
    if (!svgEl) return;
    setCapturing(true);
    const clone = svgEl.cloneNode(true);
    clone.setAttribute("width", "400");
    clone.setAttribute("height", "440");
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const svgString = new XMLSerializer().serializeToString(clone);
    const svg64 = btoa(unescape(encodeURIComponent(svgString)));
    const img = new Image();
    img.onload = async () => {
      const canvas = document.createElement("canvas");
      canvas.width = 520;
      canvas.height = 620;
      const ctx = canvas.getContext("2d");
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // soft backdrop behind the tilted polaroid
      const backdrop = ctx.createLinearGradient(0, 0, 0, canvas.height);
      backdrop.addColorStop(0, "#EBDCF5");
      backdrop.addColorStop(1, "#D2E6FA");
      ctx.fillStyle = backdrop;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const rotation = (Math.random() * 4 - 2) * (Math.PI / 180);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotation);
      ctx.translate(-cx, -cy);

      // cream polaroid card with a soft shadow
      ctx.save();
      ctx.shadowColor = "rgba(58,38,52,0.35)";
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 10;
      ctx.fillStyle = "#FAF0E6";
      ctx.fillRect(30, 30, 460, 560);
      ctx.restore();
      ctx.strokeStyle = "#E8A9C4";
      ctx.lineWidth = 2;
      ctx.strokeRect(30, 30, 460, 560);

      // photo window with a faded, warm base tone
      const photoX = 55, photoY = 55, photoW = 410, photoH = 410;
      const base = ctx.createLinearGradient(photoX, photoY, photoX, photoY + photoH);
      base.addColorStop(0, "#F7D9EE");
      base.addColorStop(1, "#F2C2D6");
      ctx.fillStyle = base;
      ctx.fillRect(photoX, photoY, photoW, photoH);

      // pet image, desaturated and warmed for a vintage film look
      ctx.save();
      ctx.beginPath();
      ctx.rect(photoX, photoY, photoW, photoH);
      ctx.clip();
      ctx.filter = "sepia(0.35) saturate(1.2) contrast(0.92) brightness(1.06)";
      ctx.drawImage(img, photoX + 5, photoY + 15, photoW - 10, photoH - 10);
      ctx.filter = "none";

      // diagonal light leak
      const leak = ctx.createLinearGradient(photoX, photoY, photoX + photoW, photoY + photoH);
      leak.addColorStop(0, "rgba(217,148,131,0.30)");
      leak.addColorStop(0.4, "rgba(217,148,131,0)");
      leak.addColorStop(0.75, "rgba(255,255,255,0)");
      leak.addColorStop(1, "rgba(231,169,156,0.24)");
      ctx.fillStyle = leak;
      ctx.fillRect(photoX, photoY, photoW, photoH);

      // gentle vignette
      const vignette = ctx.createRadialGradient(
        photoX + photoW / 2, photoY + photoH / 2, photoW * 0.3,
        photoX + photoW / 2, photoY + photoH / 2, photoW * 0.72
      );
      vignette.addColorStop(0, "rgba(0,0,0,0)");
      vignette.addColorStop(1, "rgba(58,38,52,0.22)");
      ctx.fillStyle = vignette;
      ctx.fillRect(photoX, photoY, photoW, photoH);

      // film grain speckles
      for (let i = 0; i < 220; i++) {
        const gx = photoX + Math.random() * photoW;
        const gy = photoY + Math.random() * photoH;
        ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.10)" : "rgba(58,38,52,0.08)";
        ctx.fillRect(gx, gy, 1.4, 1.4);
      }
      ctx.restore();

      // handwritten-style caption in the polaroid's bottom margin
      try {
        await Promise.all([
          document.fonts.load("700 40px 'Caveat'"),
          document.fonts.load("500 18px 'Caveat'"),
        ]);
      } catch (e) {
        /* fall back to default cursive if the font can't be preloaded */
      }
      ctx.fillStyle = "#5C4B66";
      ctx.font = "700 40px 'Caveat', cursive";
      ctx.textAlign = "center";
      ctx.fillText(name, cx, 535);
      ctx.fillStyle = "#8A7A94";
      ctx.font = "500 18px 'Caveat', cursive";
      const dateLabel = new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
      ctx.fillText(dateLabel, cx, 562);

      ctx.restore();

      setPhotoUrl(canvas.toDataURL("image/png"));
      setCapturing(false);
      addPoints(POINT_VALUES.snap);
      completeQuest("snap");
      logStat("snap");
    };
    img.onerror = () => setCapturing(false);
    img.src = "data:image/svg+xml;base64," + svg64;
  };

  const handleShare = async () => {
    if (!photoUrl) return;
    try {
      const res = await fetch(photoUrl);
      const blob = await res.blob();
      const file = new File([blob], `${name}.png`, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: `${name} the pet` });
        setShareMessage("");
      } else {
        setShareMessage("Sharing isn't available here — long-press or right-click the photo to save it instead.");
      }
    } catch (err) {
      setShareMessage("Sharing isn't available here — long-press or right-click the photo to save it instead.");
    }
  };

  const starCount = Math.min(5, Math.floor(bond / 10) + (bond > 0 ? 1 : 0));

  const fetchLeaderboard = useCallback(async () => {
    setLeaderboardLoading(true);
    setLeaderboardError("");
    try {
      const list = await window.storage.list("leaderboard:", true);
      const keys = (list && list.keys) || [];
      const entries = [];
      for (const key of keys) {
        try {
          const res = await window.storage.get(key, true);
          if (res && res.value) {
            const data = JSON.parse(res.value);
            entries.push({ id: key, name: (data && data.name) || "Friend", points: (data && data.points) || 0 });
          }
        } catch (e) {
          /* skip unreadable entry */
        }
      }
      entries.sort((a, b) => b.points - a.points);
      setLeaderboardEntries(entries.slice(0, 10));
    } catch (e) {
      setLeaderboardError("Couldn't load the leaderboard right now — try again in a moment.");
    }
    setLeaderboardLoading(false);
  }, []);

  const openLeaderboard = () => {
    dismissIntro();
    setFriendNameInput(name);
    setLeaderboardOpen(true);
    fetchLeaderboard();
  };

  const saveMyScore = async () => {
    if (!playerId) return;
    setSavingScore(true);
    setLeaderboardError("");
    try {
      await window.storage.set(
        `leaderboard:${playerId}`,
        JSON.stringify({ name: friendNameInput.trim() || name, points }),
        true
      );
      await fetchLeaderboard();
    } catch (e) {
      setLeaderboardError("Couldn't save your score right now — try again in a moment.");
    }
    setSavingScore(false);
  };

  return (
    <div style={{ fontFamily: "'Nunito', sans-serif", display: "flex", justifyContent: "center", padding: "calc(env(safe-area-inset-top) + 0.5rem) 8px calc(env(safe-area-inset-bottom) + 0.5rem)" }}>
      <style>{`
        ${FONT_IMPORT}
        .bloop-display { font-family: 'Baloo 2', sans-serif; }
        @keyframes bloop-idle { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes bloop-float-up { 0% { transform: translateY(0) scale(1); opacity: 1; } 100% { transform: translateY(-70px) scale(1.3); opacity: 0; } }
        @keyframes bloop-bubble-up { 0% { transform: translateY(0); opacity: 0; } 15% { opacity: 1; } 100% { transform: translateY(-160px); opacity: 0; } }
        @keyframes bloop-fall { 0% { transform: translateY(-20px); opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { transform: translateY(240px); opacity: 0; } }
        @keyframes bloop-drift-x { 0% { transform: translateX(0); } 100% { transform: translateX(24px); } }
        @keyframes bloop-drift-sway { 0% { transform: translate(0,0) rotate(-2deg); } 50% { transform: translate(5px,-5px) rotate(2deg); } 100% { transform: translate(0,0) rotate(-2deg); } }
        @keyframes bloop-panel-in { 0% { transform: translateY(24px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
        @keyframes bloop-spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        .bloop-btn { transition: transform 0.12s ease, background 0.12s ease; }
        .bloop-btn:active { transform: scale(0.92); }
      `}</style>

      <div
        style={{
          width: "100%",
          maxWidth: 380,
          borderRadius: 36,
          padding: 12,
          background: "#FFFFFF",
          boxShadow: "0 10px 30px rgba(58,51,85,0.18)",
        }}
      >
        <div
          style={{
            borderRadius: 26,
            overflow: "hidden",
            background: "linear-gradient(180deg, #FAF0E6 0%, #D2E6FA 50%, #F5C2E7 100%)",
            position: "relative",
            minHeight: 620,
            display: "flex",
            flexDirection: "column",
          }}
        >

          {checkInLoaded && streak > 0 && (
            <button
              onClick={openLeaderboard}
              className="bloop-btn"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                width: "100%",
                background: "linear-gradient(90deg, #F0B860, #EF8FC9)",
                border: "none",
                borderTopLeftRadius: 26,
                borderTopRightRadius: 26,
                padding: "10px 14px",
                cursor: "pointer",
              }}
              aria-label="View streak and rewards"
            >
              <Flame size={18} color="#FFFFFF" />
              <span style={{ fontWeight: 800, fontSize: 14, color: "#FFFFFF" }}>
                {streak} day{streak === 1 ? "" : "s"} in a row!
              </span>
              {(() => {
                const next = MILESTONES.find((m) => points < m.at);
                if (!next) return null;
                return (
                  <span style={{ fontSize: 11.5, fontWeight: 700, color: "#FFFFFF", opacity: 0.9 }}>
                    · {next.at - points}pts to {next.reward ? next.reward.replace(" unlocked!", "") : next.label}
                  </span>
                );
              })()}
            </button>
          )}

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 20px 4px" }}>
            {editingName ? (
              <input
                autoFocus
                value={name}
                maxLength={12}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => setEditingName(false)}
                onKeyDown={(e) => e.key === "Enter" && setEditingName(false)}
                style={{
                  fontFamily: "'Baloo 2', sans-serif",
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#5C4B66",
                  border: "none",
                  borderBottom: "2px solid #5C4B66",
                  background: "transparent",
                  width: 140,
                  outline: "none",
                }}
              />
            ) : (
              <button
                onClick={() => setEditingName(true)}
                style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", padding: 0 }}
              >
                <span className="bloop-display" style={{ fontSize: 22, fontWeight: 700, color: "#5C4B66" }}>
                  {name}
                </span>
                <Pencil size={14} color="#5C4B66" opacity={0.5} />
              </button>
            )}

            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ display: "flex", gap: 2 }} aria-label={`Bond level ${starCount} out of 5`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill={i < starCount ? "#FFD166" : "none"} color="#FFD166" />
                  ))}
                </div>
                <button
                  onClick={openLeaderboard}
                  className="bloop-btn"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    background: "#5C4B66",
                    border: "none",
                    borderRadius: 22,
                    padding: "12px 16px",
                    cursor: "pointer",
                  }}
                  aria-label={`${points} points. View friends leaderboard`}
                >
                  <Trophy size={21} color="#FFD166" />
                  <span style={{ fontWeight: 800, fontSize: 15, color: "#FFFFFF" }}>{points}</span>
                </button>
              </div>
              <button
                onClick={() => togglePanel("chat")}
                className="bloop-btn"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  background: panel === "chat" ? "#EF8FC9" : "#F5EFE3",
                  border: "none",
                  borderRadius: 22,
                  padding: "12px 16px",
                  cursor: "pointer",
                }}
                aria-label={`Chat with ${name}`}
              >
                <MessageCircle size={21} color={panel === "chat" ? "#FFFFFF" : "#5C4B66"} />
                <span style={{ fontWeight: 800, fontSize: 15, color: panel === "chat" ? "#FFFFFF" : "#5C4B66" }}>Chat</span>
              </button>
              <button
                onClick={() => setSoundOn((s) => !s)}
                className="bloop-btn"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#F5EFE3",
                  border: "none",
                  borderRadius: 22,
                  padding: "12px 14px",
                  cursor: "pointer",
                }}
                aria-label={soundOn ? "Mute sound" : "Unmute sound"}
              >
                {soundOn ? <Volume2 size={21} color="#5C4B66" /> : <VolumeX size={21} color="#5C4B66" />}
              </button>
            </div>
          </div>

          <div
            ref={petAreaRef}
            onClick={handlePatPet}
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              cursor: "pointer",
              padding: "0 20px",
            }}
          >
            {DECORATIONS.map((d, i) => (
              <span
                key={i}
                style={{
                  position: "absolute",
                  top: d.top,
                  left: d.left,
                  right: d.right,
                  fontSize: d.size,
                  opacity: d.opacity,
                  pointerEvents: "none",
                  userSelect: "none",
                  animation: `${d.anim} ${d.duration}s ease-in-out infinite ${d.dir}`,
                  animationDelay: `${d.delay}s`,
                }}
              >
                {d.emoji}
              </span>
            ))}

            {showIntro && (
              <div
                style={{
                  position: "absolute",
                  top: 2,
                  background: "#FFFFFF",
                  borderRadius: 16,
                  padding: "10px 16px",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#5C4B66",
                  boxShadow: "0 4px 14px rgba(58,51,85,0.15)",
                  maxWidth: 220,
                  textAlign: "center",
                  zIndex: 6,
                }}
              >
                Hi, I'm {name}! Tap me, or use the buttons below to play together.
              </div>
            )}

            {milestoneMsg && (
              <div
                style={{
                  position: "absolute",
                  top: 18,
                  background: "#FFD166",
                  borderRadius: 16,
                  padding: "10px 18px",
                  fontWeight: 800,
                  fontSize: 14,
                  color: "#5C4B66",
                  boxShadow: "0 4px 14px rgba(58,51,85,0.2)",
                  animation: "bloop-panel-in 0.2s ease-out",
                  zIndex: 5,
                }}
              >
                🎉 {milestoneMsg}
              </div>
            )}

            {checkInLoaded && checkInAvailable && !milestoneMsg && (
              <button
                onClick={handleCheckIn}
                className="bloop-btn"
                style={{
                  position: "absolute",
                  bottom: 12,
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "#EF8FC9",
                  border: "none",
                  borderRadius: 20,
                  padding: "10px 18px",
                  fontWeight: 800,
                  fontSize: 13,
                  color: "#FFFFFF",
                  boxShadow: "0 4px 14px rgba(58,51,85,0.25)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  zIndex: 4,
                  animation: "bloop-drift-sway 2s ease-in-out infinite",
                }}
              >
                <Gift size={16} /> Daily gift ready! Tap to check in
              </button>
            )}

            <div ref={petSvgWrapRef} style={{ width: 210, height: 230, animation: "bloop-idle 2.6s ease-in-out infinite" }}>
              <PetSVG color={color} accessories={accessories} type={petType} mood={mood} eating={eating} blinking={blinking} patting={patting} />
            </div>

            {particles.map((p) => (
              <span
                key={p.id}
                style={{
                  position: "absolute",
                  left: `${p.x}%`,
                  bottom: "40%",
                  fontSize: 22,
                  animation: "bloop-float-up 1.1s ease-out forwards",
                  pointerEvents: "none",
                }}
              >
                {p.symbol}
              </span>
            ))}

            {panel === "play" &&
              miniGame === "bubbles" &&
              bubbles.map((b) => (
                <button
                  key={b.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    popBubble(b.id);
                  }}
                  style={{
                    position: "absolute",
                    left: `${b.left}%`,
                    bottom: 10,
                    fontSize: 26,
                    background: "none",
                    border: "none",
                    animation: "bloop-bubble-up 4.4s linear forwards",
                    cursor: "pointer",
                  }}
                  aria-label="Pop"
                >
                  {b.symbol}
                </button>
              ))}

            {panel === "play" &&
              miniGame === "catch" &&
              fallingItems.map((f) => (
                <button
                  key={f.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    catchItem(f.id);
                  }}
                  style={{
                    position: "absolute",
                    left: `${f.left}%`,
                    top: 0,
                    fontSize: 26,
                    background: "none",
                    border: "none",
                    animation: "bloop-fall 5s linear forwards",
                    cursor: "pointer",
                  }}
                  aria-label="Catch"
                >
                  {f.emoji}
                </button>
              ))}
          </div>

          {panel && (
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: "24px 24px 0 0",
                padding: "16px 20px 12px",
                animation: "bloop-panel-in 0.2s ease-out",
                boxShadow: "0 -4px 18px rgba(58,51,85,0.1)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span className="bloop-display" style={{ fontSize: 16, fontWeight: 600, color: "#5C4B66" }}>
                  {panel === "feed" && "Feed " + name}
                  {panel === "play" && "Play together"}
                  {panel === "groom" && "Brush " + name}
                  {panel === "style" && "Dress up"}
                  {panel === "snap" && "Snap a photo"}
                  {panel === "chat" && `Chat with ${name}`}
                </span>
                <button
                  onClick={() => setPanel(null)}
                  className="bloop-btn"
                  style={{ background: "#FAF3E8", border: "none", borderRadius: "50%", width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
                  aria-label="Close"
                >
                  <X size={20} color="#5C4B66" />
                </button>
              </div>

              {panel === "feed" && (
                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                  {FOODS.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => handleFeed(f.id)}
                      className="bloop-btn"
                      style={{
                        background: "#FAD6EF",
                        border: "none",
                        borderRadius: 20,
                        width: 78,
                        height: 78,
                        fontSize: 28,
                        cursor: "pointer",
                      }}
                      aria-label={f.label}
                    >
                      {f.emoji}
                    </button>
                  ))}
                </div>
              )}

              {panel === "play" && (
                <div>
                  <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 10 }}>
                    {MINI_GAMES.map((g) => (
                      <button
                        key={g.id}
                        onClick={() => setMiniGame(g.id)}
                        className="bloop-btn"
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 2,
                          background: miniGame === g.id ? "#5C4B66" : "#FAF3E8",
                          color: miniGame === g.id ? "#FFFFFF" : "#5C4B66",
                          border: "none",
                          borderRadius: 16,
                          padding: "9px 16px",
                          cursor: "pointer",
                        }}
                      >
                        <span style={{ fontSize: 28 }}>{g.emoji}</span>
                        <span style={{ fontSize: 13, fontWeight: 700 }}>{g.label}</span>
                      </button>
                    ))}
                  </div>

                  {miniGame === "bubbles" && (
                    <p style={{ textAlign: "center", fontSize: 15, fontWeight: 600, color: "#5C4B66", opacity: 0.8, margin: "4px 0 6px" }}>
                      Tap the bubbles as they float up!
                    </p>
                  )}

                  {miniGame === "catch" && (
                    <p style={{ textAlign: "center", fontSize: 15, fontWeight: 600, color: "#5C4B66", opacity: 0.8, margin: "4px 0 6px" }}>
                      Tap the treats before they land!
                    </p>
                  )}

                  {miniGame === "whack" && (
                    <div>
                      <p style={{ textAlign: "center", fontSize: 15, fontWeight: 600, color: "#5C4B66", opacity: 0.8, margin: "0 0 10px" }}>
                        Tap the friend when it peeks out!
                      </p>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, maxWidth: 260, margin: "0 auto" }}>
                        {Array.from({ length: 6 }).map((_, i) => (
                          <button
                            key={i}
                            onClick={() => handleWhackTap(i)}
                            className="bloop-btn"
                            style={{
                              aspectRatio: "1",
                              borderRadius: "50%",
                              border: "none",
                              fontSize: 26,
                              cursor: "pointer",
                              background: activeHole && activeHole.slot === i ? "#FAD6EF" : "#5C4B66",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            {activeHole && activeHole.slot === i ? "🐹" : ""}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {miniGame === "memory" && (
                    <div>
                      <p style={{ textAlign: "center", fontSize: 13, fontWeight: 600, color: "#5C4B66", opacity: 0.75, margin: "0 0 10px" }}>
                        {memoryWon ? "You matched them all! 🎉" : `Find the pairs — ${memoryMoves} moves`}
                      </p>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, maxWidth: 280, margin: "0 auto" }}>
                        {memoryCards.map((c) => (
                          <button
                            key={c.id}
                            onClick={() => handleCardClick(c.id)}
                            className="bloop-btn"
                            style={{
                              aspectRatio: "1",
                              borderRadius: 12,
                              border: "none",
                              fontSize: 22,
                              cursor: c.matched ? "default" : "pointer",
                              background: c.matched ? "#DCEBFA" : c.flipped ? "#FAF3E8" : "#5C4B66",
                              opacity: c.matched ? 0.6 : 1,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            {c.flipped || c.matched ? c.emoji : ""}
                          </button>
                        ))}
                      </div>
                      <div style={{ textAlign: "center", marginTop: 10 }}>
                        <button
                          onClick={shuffleMemoryCards}
                          className="bloop-btn"
                          style={{ background: "#FAF3E8", border: "none", borderRadius: 12, padding: "8px 16px", fontSize: 12.5, fontWeight: 700, color: "#5C4B66", cursor: "pointer" }}
                        >
                          🔄 New board
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {panel === "groom" && (
                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                  {GROOM_ACTIONS.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => handleGroomTap(a.id)}
                      className="bloop-btn"
                      style={{
                        background: "#DCEBFA",
                        border: "none",
                        borderRadius: 20,
                        padding: "14px 16px",
                        minWidth: 86,
                        cursor: "pointer",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <span style={{ fontSize: 28 }}>{a.emoji}</span>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "#5C4B66" }}>{a.label}</span>
                    </button>
                  ))}
                </div>
              )}

              {panel === "style" && (
                <div>
                  <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 16, flexWrap: "wrap" }}>
                    {PET_TYPES.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => chooseType(t.id)}
                        aria-label={t.label}
                        className="bloop-btn"
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 4,
                          background: petType === t.id ? "#5C4B66" : "#FAF3E8",
                          color: petType === t.id ? "#FFFFFF" : "#5C4B66",
                          border: "none",
                          borderRadius: 18,
                          padding: "11px 16px",
                          cursor: "pointer",
                        }}
                      >
                        <span style={{ fontSize: 28 }}>{t.emoji}</span>
                        <span style={{ fontSize: 13, fontWeight: 700 }}>{t.label}</span>
                      </button>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 13, justifyContent: "center", marginBottom: 16, flexWrap: "wrap" }}>
                    {BODY_COLORS.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => chooseColor(c.hex)}
                        aria-label={c.label}
                        className="bloop-btn"
                        style={{
                          width: 56,
                          height: 56,
                          borderRadius: "50%",
                          background: c.hex,
                          border: color === c.hex ? "4px solid #5C4B66" : "4px solid transparent",
                          cursor: "pointer",
                        }}
                      />
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
                    {ACCESSORIES.map((a) => {
                      const locked = a.unlockAt && points < a.unlockAt;
                      const isSelected = a.id === "none" ? accessories.length === 0 : accessories.includes(a.id);
                      return (
                        <button
                          key={a.id}
                          onClick={() => !locked && chooseAccessory(a.id)}
                          disabled={locked}
                          className="bloop-btn"
                          style={{
                            background: locked ? "#F1EFE8" : isSelected ? "#5C4B66" : "#FAF3E8",
                            color: locked ? "#5C4B66" : isSelected ? "#FFFFFF" : "#5C4B66",
                            opacity: locked ? 0.6 : 1,
                            border: "none",
                            borderRadius: 18,
                            padding: "14px 18px",
                            fontSize: 13,
                            fontWeight: 700,
                            cursor: locked ? "default" : "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                          }}
                        >
                          {locked && <Lock size={13} />}
                          {a.label}
                          {locked && <span style={{ fontSize: 12, opacity: 0.8 }}>{a.unlockAt}pt</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {panel === "snap" && (
                <div style={{ textAlign: "center" }}>
                  {!photoUrl && (
                    <>
                      <p style={{ fontSize: 14, color: "#5C4B66", opacity: 0.75, margin: "0 0 12px" }}>
                        Take a photo of {name} to save or share.
                      </p>
                      <button
                        onClick={handleSnap}
                        disabled={capturing}
                        className="bloop-btn"
                        style={{
                          background: "#EF8FC9",
                          border: "none",
                          borderRadius: 20,
                          padding: "16px 30px",
                          fontSize: 13,
                          fontWeight: 700,
                          color: "#5C4B66",
                          cursor: "pointer",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 9,
                        }}
                      >
                        <Camera size={28} /> {capturing ? "Taking photo…" : "Take photo"}
                      </button>
                    </>
                  )}

                  {photoUrl && (
                    <>
                      <img
                        src={photoUrl}
                        alt={`Photo of ${name} the pet`}
                        style={{ width: "100%", maxWidth: 240, borderRadius: 12, marginBottom: 10 }}
                      />
                      <p style={{ fontSize: 12, color: "#5C4B66", opacity: 0.6, margin: "0 0 10px" }}>
                        Long-press or right-click the photo to save it.
                      </p>
                      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
                        <a
                          href={photoUrl}
                          download={`${name}.png`}
                          className="bloop-btn"
                          style={{
                            background: "#DCEBFA",
                            borderRadius: 16,
                            padding: "13px 20px",
                            fontSize: 14.5,
                            fontWeight: 700,
                            color: "#5C4B66",
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 7,
                            textDecoration: "none",
                          }}
                        >
                          <Download size={19} /> Save
                        </a>
                        <button
                          onClick={handleShare}
                          className="bloop-btn"
                          style={{
                            background: "#FAD6EF",
                            border: "none",
                            borderRadius: 16,
                            padding: "13px 20px",
                            fontSize: 14.5,
                            fontWeight: 700,
                            color: "#5C4B66",
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 7,
                          }}
                        >
                          <Share2 size={19} /> Share
                        </button>
                        <button
                          onClick={() => setPhotoUrl(null)}
                          className="bloop-btn"
                          style={{
                            background: "#FAF3E8",
                            border: "none",
                            borderRadius: 16,
                            padding: "13px 20px",
                            fontSize: 14.5,
                            fontWeight: 700,
                            color: "#5C4B66",
                            cursor: "pointer",
                          }}
                        >
                          Retake
                        </button>
                      </div>
                      {shareMessage && (
                        <p style={{ fontSize: 12, color: "#C9607F", opacity: 0.8, marginTop: 10 }}>{shareMessage}</p>
                      )}
                    </>
                  )}
                </div>
              )}

              {panel === "chat" && (
                <div>
                  <div
                    style={{
                      maxHeight: 220,
                      overflowY: "auto",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                      marginBottom: 10,
                      padding: "2px 2px",
                    }}
                  >
                    {chatMessages.map((m) => (
                      <div
                        key={m.id}
                        style={{
                          alignSelf: m.from === "user" ? "flex-end" : "flex-start",
                          background: m.from === "user" ? "#EF8FC9" : "#FAF3E8",
                          color: m.from === "user" ? "#FFFFFF" : "#5C4B66",
                          borderRadius: 16,
                          padding: "8px 14px",
                          fontSize: 14,
                          fontWeight: 600,
                          maxWidth: "78%",
                        }}
                      >
                        {m.text}
                      </div>
                    ))}
                    {petTyping && (
                      <div
                        style={{
                          alignSelf: "flex-start",
                          background: "#FAF3E8",
                          borderRadius: 16,
                          padding: "8px 14px",
                          fontSize: 14,
                          color: "#5C4B66",
                          opacity: 0.6,
                        }}
                      >
                        ···
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                    {QUICK_REPLIES.map((q) => (
                      <button
                        key={q}
                        onClick={() => sendChatMessage(q)}
                        className="bloop-btn"
                        style={{
                          background: "#F5EFE3",
                          border: "none",
                          borderRadius: 16,
                          padding: "12px 16px",
                          fontSize: 14.5,
                          fontWeight: 700,
                          color: "#5C4B66",
                          cursor: "pointer",
                        }}
                      >
                        {q}
                      </button>
                    ))}
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <input
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && sendChatMessage(chatInput)}
                      maxLength={80}
                      placeholder="Type something..."
                      style={{
                        flex: 1,
                        border: "2px solid #F5EFE3",
                        borderRadius: 14,
                        padding: "12px 14px",
                        fontSize: 15,
                        fontFamily: "'Nunito', sans-serif",
                        outline: "none",
                      }}
                    />
                    <button
                      onClick={() => sendChatMessage(chatInput)}
                      className="bloop-btn"
                      style={{
                        background: "#EF8FC9",
                        border: "none",
                        borderRadius: 14,
                        padding: "12px 18px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                      aria-label="Send"
                    >
                      <Send size={22} color="#FFFFFF" />
                    </button>
                  </div>
                  <p style={{ fontSize: 11, color: "#5C4B66", opacity: 0.55, marginTop: 8, textAlign: "center" }}>
                    {name} uses AI to reply, so what you type is sent off to generate a response. A real app for kids
                    would need parental controls and consent for this.
                  </p>
                  {aiError && (
                    <p style={{ fontSize: 11, color: "#C9607F", opacity: 0.8, marginTop: 4, textAlign: "center" }}>
                      Couldn't reach the AI just now — {name} used a backup reply instead.
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "4px 2px",
              padding: "12px 8px calc(12px + env(safe-area-inset-bottom))",
              background: "#5C4B66",
            }}
          >
            {[
              { id: "feed", icon: Apple, label: "Feed" },
              { id: "play", icon: Gamepad2, label: "Play" },
              { id: "groom", icon: Sparkles, label: "Groom" },
              { id: "style", icon: Palette, label: "Style" },
              { id: "snap", icon: Camera, label: "Snap" },
            ].map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => togglePanel(id)}
                className="bloop-btn"
                style={{
                  background: panel === id ? "#EF8FC9" : "transparent",
                  border: "none",
                  borderRadius: 18,
                  padding: "10px 8px",
                  minWidth: 64,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 4,
                  cursor: "pointer",
                  color: "#FFFFFF",
                }}
              >
                <Icon size={32} />
                <span style={{ fontSize: 13, fontWeight: 700 }}>{label}</span>
              </button>
            ))}
            <button
              onClick={() => {
                setGateAnswer("");
                setGateError(false);
                setParentGateOpen(true);
              }}
              style={{
                width: "100%",
                background: "none",
                border: "none",
                color: "#FFFFFF",
                opacity: 0.5,
                fontSize: 11,
                fontWeight: 600,
                padding: "4px 0 0",
                cursor: "pointer",
                textAlign: "center",
              }}
            >
              For Parents
            </button>
          </div>

          {parentGateOpen && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(58,51,85,0.6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 20,
                zIndex: 40,
              }}
            >
              <div style={{ background: "#FFFFFF", borderRadius: 22, padding: 22, width: "100%", maxWidth: 300, textAlign: "center" }}>
                <Shield size={26} color="#5C4B66" style={{ marginBottom: 6 }} />
                <p className="bloop-display" style={{ fontSize: 16, fontWeight: 700, color: "#5C4B66", margin: "0 0 4px" }}>
                  Quick grown-up check
                </p>
                <p style={{ fontSize: 13, color: "#5C4B66", opacity: 0.75, margin: "0 0 14px" }}>
                  What is {gateQuestion.a} + {gateQuestion.b}?
                </p>
                <input
                  value={gateAnswer}
                  onChange={(e) => setGateAnswer(e.target.value)}
                  inputMode="numeric"
                  autoFocus
                  style={{
                    width: "100%",
                    textAlign: "center",
                    border: "2px solid #F5EFE3",
                    borderRadius: 12,
                    padding: "10px 12px",
                    fontSize: 16,
                    fontFamily: "'Nunito', sans-serif",
                    outline: "none",
                    marginBottom: 10,
                    boxSizing: "border-box",
                  }}
                />
                {gateError && (
                  <p style={{ fontSize: 12, color: "#C9607F", marginBottom: 10 }}>Not quite — give it another try.</p>
                )}
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    onClick={() => setParentGateOpen(false)}
                    className="bloop-btn"
                    style={{ flex: 1, background: "#FAF3E8", border: "none", borderRadius: 12, padding: "11px", fontWeight: 700, color: "#5C4B66", cursor: "pointer" }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      if (parseInt(gateAnswer, 10) === gateQuestion.sum) {
                        setParentGateOpen(false);
                        setParentViewOpen(true);
                      } else {
                        setGateError(true);
                      }
                    }}
                    className="bloop-btn"
                    style={{ flex: 1, background: "#EF8FC9", border: "none", borderRadius: 12, padding: "11px", fontWeight: 700, color: "#FFFFFF", cursor: "pointer" }}
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>
          )}

          {parentViewOpen && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(58,51,85,0.6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 20,
                zIndex: 40,
              }}
            >
              <div style={{ background: "#FFFFFF", borderRadius: 24, padding: 20, width: "100%", maxHeight: "84%", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <span className="bloop-display" style={{ fontSize: 18, fontWeight: 700, color: "#5C4B66" }}>
                    For Parents
                  </span>
                  <button
                    onClick={() => setParentViewOpen(false)}
                    className="bloop-btn"
                    style={{ background: "#FAF3E8", border: "none", borderRadius: "50%", width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
                    aria-label="Close"
                  >
                    <X size={20} color="#5C4B66" />
                  </button>
                </div>

                <p className="bloop-display" style={{ fontSize: 14, fontWeight: 700, color: "#5C4B66", margin: "0 0 8px" }}>
                  Today with {name}
                </p>
                {statsLoaded && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
                    {[
                      { key: "feed", label: "Fed", emoji: "🍽️" },
                      { key: "groom", label: "Groomed", emoji: "🪥" },
                      { key: "play", label: "Played", emoji: "🎮" },
                      { key: "chat", label: "Chatted", emoji: "💬" },
                      { key: "snap", label: "Photos", emoji: "📸" },
                    ].map((s) => (
                      <div key={s.key} style={{ background: "#FAF3E8", borderRadius: 12, padding: "8px 12px", flex: "1 1 28%", textAlign: "center" }}>
                        <div style={{ fontSize: 18 }}>{s.emoji}</div>
                        <div style={{ fontSize: 16, fontWeight: 800, color: "#5C4B66" }}>{dailyStats[s.key] || 0}</div>
                        <div style={{ fontSize: 10, color: "#5C4B66", opacity: 0.7 }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                )}
                <p style={{ fontSize: 11, color: "#5C4B66", opacity: 0.6, margin: "0 0 16px" }}>
                  This is a summary, not a tracker — nothing here is used to restrict or reward outside the app.
                </p>

                <div style={{ height: 1, background: "#F1EFE8", margin: "0 0 16px" }} />

                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                  <Users size={16} color="#5C4B66" />
                  <span className="bloop-display" style={{ fontSize: 14, fontWeight: 700, color: "#5C4B66" }}>
                    Family Sharing
                  </span>
                </div>
                <p style={{ fontSize: 11.5, color: "#5C4B66", opacity: 0.7, margin: "0 0 12px" }}>
                  Share a code with one other family member so you both care for the same {name}.
                </p>

                {!familyLoaded ? null : familyCode ? (
                  <div style={{ background: "#FAF3E8", borderRadius: 14, padding: 14, textAlign: "center", marginBottom: 10 }}>
                    <div style={{ fontSize: 11, color: "#5C4B66", opacity: 0.7, marginBottom: 4 }}>Your family code</div>
                    <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: 3, color: "#5C4B66", marginBottom: 10 }}>{familyCode}</div>
                    <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                      <button
                        onClick={() => {
                          if (navigator.clipboard) {
                            navigator.clipboard.writeText(familyCode).then(() => {
                              setFamilyCopied(true);
                              setTimeout(() => setFamilyCopied(false), 1800);
                            });
                          }
                        }}
                        className="bloop-btn"
                        style={{ background: "#EF8FC9", border: "none", borderRadius: 12, padding: "9px 14px", fontWeight: 700, color: "#FFFFFF", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6 }}
                      >
                        <Copy size={14} /> {familyCopied ? "Copied!" : "Copy"}
                      </button>
                      <button
                        onClick={leaveFamilyCode}
                        className="bloop-btn"
                        style={{ background: "#FFFFFF", border: "1px solid #F1EFE8", borderRadius: 12, padding: "9px 14px", fontWeight: 700, color: "#5C4B66", cursor: "pointer" }}
                      >
                        Stop sharing
                      </button>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 10 }}>
                    <button
                      onClick={generateFamilyCode}
                      disabled={familyBusy}
                      className="bloop-btn"
                      style={{ background: "#EF8FC9", border: "none", borderRadius: 14, padding: "12px", fontWeight: 700, color: "#FFFFFF", cursor: "pointer" }}
                    >
                      {familyBusy ? "Working…" : `Create a code for ${name}`}
                    </button>
                    <div style={{ display: "flex", gap: 8 }}>
                      <input
                        value={familyJoinInput}
                        onChange={(e) => setFamilyJoinInput(e.target.value)}
                        placeholder="Enter a code"
                        maxLength={6}
                        style={{
                          flex: 1,
                          border: "2px solid #F5EFE3",
                          borderRadius: 12,
                          padding: "10px 12px",
                          fontSize: 14,
                          fontFamily: "'Nunito', sans-serif",
                          outline: "none",
                          textTransform: "uppercase",
                        }}
                      />
                      <button
                        onClick={joinFamilyCode}
                        disabled={familyBusy}
                        className="bloop-btn"
                        style={{ background: "#DCEBFA", border: "none", borderRadius: 12, padding: "10px 16px", fontWeight: 700, color: "#5C4B66", cursor: "pointer" }}
                      >
                        Join
                      </button>
                    </div>
                  </div>
                )}
                {familyError && <p style={{ fontSize: 12, color: "#C9607F", marginBottom: 6 }}>{familyError}</p>}
                <p style={{ fontSize: 11, color: "#5C4B66", opacity: 0.55 }}>
                  Demo only — a real version would tie this to verified family accounts, not just a shared code anyone
                  could enter.
                </p>
              </div>
            </div>
          )}

          {leaderboardOpen && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(58,51,85,0.55)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 20,
                zIndex: 30,
              }}
            >
              <div
                style={{
                  background: "#FFFFFF",
                  borderRadius: 24,
                  padding: 20,
                  width: "100%",
                  maxHeight: "82%",
                  overflowY: "auto",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <span className="bloop-display" style={{ fontSize: 18, fontWeight: 700, color: "#5C4B66" }}>
                    Rewards
                  </span>
                  <button
                    onClick={() => setLeaderboardOpen(false)}
                    className="bloop-btn"
                    style={{ background: "#FAF3E8", border: "none", borderRadius: "50%", width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
                    aria-label="Close"
                  >
                    <X size={20} color="#5C4B66" />
                  </button>
                </div>

                {streak > 0 && (
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginBottom: 6 }}>
                    <Gift size={14} color="#EF8FC9" />
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#5C4B66" }}>
                      {streak} day{streak === 1 ? "" : "s"} in a row!
                    </span>
                  </div>
                )}

                {questsLoaded && questIds.length > 0 && (
                  <div style={{ background: "#FAF3E8", borderRadius: 14, padding: "10px 12px", marginBottom: 14 }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: "#5C4B66", marginBottom: 6, textAlign: "center" }}>
                      Today's Quests {questBonusClaimed ? "— all done! 🎊" : ""}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      {questIds.map((id) => {
                        const q = DAILY_QUEST_POOL.find((x) => x.id === id);
                        if (!q) return null;
                        const done = !!questProgress[id];
                        return (
                          <div key={id} style={{ display: "flex", alignItems: "center", gap: 8, opacity: done ? 0.6 : 1 }}>
                            <span style={{ fontSize: 15 }}>{done ? "✅" : q.emoji}</span>
                            <span style={{ fontSize: 12.5, fontWeight: 600, color: "#5C4B66", flex: 1, textDecoration: done ? "line-through" : "none" }}>
                              {q.label}
                            </span>
                            <span style={{ fontSize: 11, fontWeight: 700, color: "#EF8FC9" }}>+{q.reward}</span>
                          </div>
                        );
                      })}
                    </div>
                    <div style={{ fontSize: 10, color: "#5C4B66", opacity: 0.55, marginTop: 6, textAlign: "center" }}>
                      New quests tomorrow — no rush, nothing lost if you skip a day.
                    </div>
                  </div>
                )}

                <div style={{ display: "flex", gap: 6, justifyContent: "space-between", margin: "10px 0 8px" }}>
                  {MILESTONES.map((m) => {
                    const earned = points >= m.at;
                    return (
                      <div key={m.at} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 52, opacity: earned ? 1 : 0.35 }}>
                        <div style={{ fontSize: 22 }}>{m.emoji}</div>
                        <div style={{ fontSize: 8.5, fontWeight: 700, color: "#5C4B66", textAlign: "center", lineHeight: 1.2, marginTop: 2 }}>
                          {earned ? m.label : `${m.at}pt`}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {(() => {
                  const next = MILESTONES.find((m) => points < m.at);
                  if (!next) {
                    return (
                      <p style={{ textAlign: "center", fontSize: 12, fontWeight: 700, color: "#5C4B66", margin: "4px 0 14px" }}>
                        All rewards unlocked! You two are the best of friends. 🎉
                      </p>
                    );
                  }
                  const prevAt = [...MILESTONES].reverse().find((m) => points >= m.at)?.at || 0;
                  const pct = Math.min(100, ((points - prevAt) / (next.at - prevAt)) * 100);
                  return (
                    <div style={{ margin: "2px 0 14px" }}>
                      <div style={{ fontSize: 11, color: "#5C4B66", opacity: 0.75, marginBottom: 4, textAlign: "center" }}>
                        {next.at - points} pts to {next.label}
                        {next.reward ? ` — ${next.reward}` : ""}
                      </div>
                      <div style={{ height: 8, background: "#F5EFE3", borderRadius: 6, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${pct}%`, background: "#EF8FC9", borderRadius: 6, transition: "width 0.4s ease" }} />
                      </div>
                    </div>
                  );
                })()}

                <div style={{ height: 1, background: "#F1EFE8", margin: "0 0 14px" }} />

                <span className="bloop-display" style={{ fontSize: 15, fontWeight: 700, color: "#5C4B66" }}>
                  Friends
                </span>

                <p style={{ fontSize: 12, color: "#5C4B66", opacity: 0.7, margin: "6px 0 14px" }}>
                  This is a demo leaderboard — anyone trying this prototype can see it. A real version would only show
                  friends a parent has approved.
                </p>

                <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                  <input
                    value={friendNameInput}
                    onChange={(e) => setFriendNameInput(e.target.value)}
                    maxLength={16}
                    placeholder="Your name"
                    style={{
                      flex: 1,
                      border: "2px solid #DCEBFA",
                      borderRadius: 12,
                      padding: "8px 12px",
                      fontSize: 14,
                      fontFamily: "'Nunito', sans-serif",
                      outline: "none",
                    }}
                  />
                  <button
                    onClick={saveMyScore}
                    disabled={savingScore}
                    className="bloop-btn"
                    style={{
                      background: "#EF8FC9",
                      border: "none",
                      borderRadius: 12,
                      padding: "8px 14px",
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#5C4B66",
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {savingScore ? "Saving…" : `Post ${points}`}
                  </button>
                </div>

                {leaderboardError && (
                  <p style={{ fontSize: 12, color: "#C9607F", marginBottom: 10 }}>{leaderboardError}</p>
                )}

                {leaderboardLoading ? (
                  <div style={{ display: "flex", justifyContent: "center", padding: "20px 0" }}>
                    <Loader2 size={22} color="#5C4B66" style={{ animation: "bloop-spin 0.8s linear infinite" }} />
                  </div>
                ) : leaderboardEntries.length === 0 ? (
                  <p style={{ fontSize: 13, color: "#5C4B66", opacity: 0.7, textAlign: "center", padding: "10px 0" }}>
                    No scores posted yet — be the first!
                  </p>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {leaderboardEntries.map((entry, i) => (
                      <div
                        key={entry.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          background: entry.id === `leaderboard:${playerId}` ? "#FAD6EF" : "#FAF7F2",
                          borderRadius: 12,
                          padding: "8px 12px",
                        }}
                      >
                        <span style={{ fontWeight: 800, color: "#5C4B66", width: 20 }}>{i + 1}</span>
                        <span style={{ flex: 1, fontWeight: 600, color: "#5C4B66", fontSize: 14 }}>{entry.name}</span>
                        <span style={{ fontWeight: 800, color: "#EF8FC9", fontSize: 14 }}>{entry.points}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
