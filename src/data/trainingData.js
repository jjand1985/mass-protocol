export const principles = [
  { icon: "📊", title: "Mechanical Tension", desc: "Primary driver of hypertrophy. Prioritize full ROM under load with progressive overload every session." },
  { icon: "🔬", title: "Volume Landmarks", desc: "10–20 sets/muscle/week (MEV→MAV). Experienced lifters sit at 16–20 sets for maximum adaptation." },
  { icon: "🎯", title: "RPE-Based Loading", desc: "Train at RPE 7–9. Leave 1–3 reps in reserve to maximize volume without excess CNS fatigue." },
  { icon: "⚡", title: "Metabolic Stress", desc: "Supersets & shortened rest on isolation work elevates EPOC, burning fat while preserving muscle." },
  { icon: "🔁", title: "Progressive Overload", desc: "Add weight, reps, or sets each week. Double progression: hit top of rep range → add weight." },
  { icon: "🛌", title: "Recovery at 40", desc: "72hr recovery per muscle. Built-in deload every 4–6 weeks. Sleep 8hrs minimum for testosterone." },
];

export const days = [
  {
    day: "DAY 1", label: "PUSH", subtitle: "Chest · Shoulders · Triceps", focus: "Hypertrophy", color: "#f97316",
    exercises: [
      { name: "Incline Barbell Press", sets: "4", reps: "6–8", rpe: "8", rest: "3 min", note: "Upper chest emphasis. Control the eccentric (3s down).", link: "https://www.youtube.com/watch?v=DbFgADa2PL8" },
      { name: "Flat Dumbbell Press", sets: "3", reps: "10–12", rpe: "8", rest: "2 min", note: "Full stretch at bottom for maximum pec fiber recruitment.", link: "https://www.youtube.com/watch?v=QsYre__-aro" },
      { name: "Cable Chest Fly (Low to High)", sets: "3", reps: "12–15", rpe: "9", rest: "90 sec", note: "Superset with next exercise for metabolic stress.", link: "https://www.youtube.com/watch?v=taI4XduLpTk" },
      { name: "Seated DB Overhead Press", sets: "4", reps: "8–10", rpe: "8", rest: "2 min", note: "Slight forward lean to shift load to anterior deltoid.", link: "https://www.youtube.com/watch?v=qEwKCR5JCog" },
      { name: "Cable Lateral Raise", sets: "4", reps: "15–20", rpe: "9", rest: "60 sec", note: "Best lateral delt exercise per EMG research. Keep slight bend in elbow.", link: "https://www.youtube.com/watch?v=jKcN-gm0Ys0" },
      { name: "Overhead Tricep Extension (Cable)", sets: "3", reps: "12–15", rpe: "8", rest: "90 sec", note: "Long head emphasis in stretched position — highest hypertrophy stimulus.", link: "https://www.youtube.com/watch?v=YbX7Wd8jQ-Q" },
      { name: "Tricep Pushdown (Rope)", sets: "3", reps: "15–20", rpe: "9", rest: "60 sec", note: "Final pump. Flare wrists at bottom, fully extend.", link: "https://www.youtube.com/watch?v=2-LAMcpzODU" },
    ],
  },
  {
    day: "DAY 2", label: "PULL", subtitle: "Back · Biceps · Rear Delts", focus: "Hypertrophy", color: "#3b82f6",
    exercises: [
      { name: "Weighted Pull-Up", sets: "4", reps: "5–8", rpe: "8", rest: "3 min", note: "Best lat compound. Full dead hang, lead with elbows.", link: "https://www.youtube.com/watch?v=eGo4IYlbE5g" },
      { name: "Barbell Pendlay Row", sets: "4", reps: "6–8", rpe: "8", rest: "2.5 min", note: "Dead stop each rep — eliminates momentum, maximizes mid-back recruitment.", link: "https://www.youtube.com/watch?v=T3N-TO4reLQ" },
      { name: "Seated Cable Row (Wide Grip)", sets: "3", reps: "10–12", rpe: "8", rest: "2 min", note: "Pause at chest, full stretch at extension. Targets mid/lower traps.", link: "https://www.youtube.com/watch?v=GZbfZ033f74" },
      { name: "Chest-Supported Machine Row", sets: "3", reps: "12–15", rpe: "9", rest: "90 sec", note: "Eliminates lower back fatigue. Maximizes back isolation.", link: "https://www.youtube.com/watch?v=LiiN0gFTsZo" },
      { name: "Cable Face Pull", sets: "3", reps: "15–20", rpe: "8", rest: "60 sec", note: "Non-negotiable for rotator cuff health at 40. External rotate fully.", link: "https://www.youtube.com/watch?v=HSoHeSjvIdg" },
      { name: "Incline Dumbbell Curl", sets: "3", reps: "10–12", rpe: "9", rest: "90 sec", note: "Stretched position curl = superior hypertrophy (Goto et al., 2019).", link: "https://www.youtube.com/watch?v=soxrZlIl35U" },
      { name: "Hammer Curl", sets: "3", reps: "12–15", rpe: "8", rest: "60 sec", note: "Brachialis & brachioradialis. Adds thickness to upper arm.", link: "https://www.youtube.com/watch?v=TwD-YGVP4Bk" },
    ],
  },
  {
    day: "DAY 3", label: "LEGS A", subtitle: "Quad Dominant · Calves", focus: "Hypertrophy + Strength", color: "#10b981",
    exercises: [
      { name: "Barbell Back Squat", sets: "4", reps: "5–6", rpe: "8", rest: "3–4 min", note: "King of leg exercises. Hit parallel or below. Brace hard.", link: "https://www.youtube.com/watch?v=ultWZbUMPL8" },
      { name: "Leg Press (High & Wide)", sets: "4", reps: "10–12", rpe: "8", rest: "2 min", note: "Higher foot placement shifts load to glutes/hamstrings. Deep ROM.", link: "https://www.youtube.com/watch?v=IZxyjW7MPJQ" },
      { name: "Bulgarian Split Squat", sets: "3", reps: "10–12", rpe: "9", rest: "2 min", note: "Best unilateral quad exercise. Corrects imbalances, joint-friendly.", link: "https://www.youtube.com/watch?v=2C-uNgKwPLE" },
      { name: "Leg Extension", sets: "3", reps: "15–20", rpe: "9", rest: "90 sec", note: "Isolate VMO & rectus femoris. Pause at lockout.", link: "https://www.youtube.com/watch?v=YyvSfVjQeL0" },
      { name: "Standing Calf Raise", sets: "4", reps: "12–15", rpe: "9", rest: "60 sec", note: "Full stretch at bottom mandatory. Gastroc dominant.", link: "https://www.youtube.com/watch?v=gwLzBJYoWlI" },
      { name: "Seated Calf Raise", sets: "3", reps: "15–20", rpe: "9", rest: "60 sec", note: "Hits soleus deeply — often undertrained. Slow tempo.", link: "https://www.youtube.com/watch?v=JbyjNymZOt0" },
    ],
  },
  {
    day: "DAY 4", label: "UPPER", subtitle: "Strength Focus · Compound Priority", focus: "Strength + Hypertrophy", color: "#8b5cf6",
    exercises: [
      { name: "Flat Barbell Bench Press", sets: "5", reps: "3–5", rpe: "8", rest: "4 min", note: "Strength focus. Pause 1s at chest. Leg drive engaged.", link: "https://www.youtube.com/watch?v=vcBig73ojpE" },
      { name: "Weighted Chin-Up", sets: "4", reps: "4–6", rpe: "8", rest: "3 min", note: "Supinated grip hits biceps + lats simultaneously.", link: "https://www.youtube.com/watch?v=brhRXlOhsAM" },
      { name: "Seated Barbell OHP", sets: "4", reps: "5–7", rpe: "8", rest: "3 min", note: "Strict form. Builds pressing strength that carries to bench.", link: "https://www.youtube.com/watch?v=2yjwXTZQDDI" },
      { name: "Dumbbell Row (Braced)", sets: "4", reps: "8–10", rpe: "8", rest: "2 min", note: "Full ROM. Elbow drives back and up. No momentum.", link: "https://www.youtube.com/watch?v=roCP6wCXPqo" },
      { name: "Weighted Dips", sets: "3", reps: "8–10", rpe: "8", rest: "2 min", note: "Forward lean for chest emphasis. Protect shoulders — warm up well.", link: "https://www.youtube.com/watch?v=2z8JmcrW-As" },
      { name: "EZ Bar Curl", sets: "3", reps: "8–10", rpe: "8", rest: "90 sec", note: "Easier on wrists than straight bar. Supinate hard at top.", link: "https://www.youtube.com/watch?v=av7-8igSXTs" },
    ],
  },
  {
    day: "DAY 5", label: "LEGS B", subtitle: "Posterior Chain · Glutes · Hams", focus: "Hypertrophy + Conditioning", color: "#ec4899",
    exercises: [
      { name: "Romanian Deadlift", sets: "4", reps: "8–10", rpe: "8", rest: "2.5 min", note: "Hip hinge master. Feel hamstring stretch at bottom. Neutral spine.", link: "https://www.youtube.com/watch?v=JCXUYuzwNrM" },
      { name: "Hip Thrust (Barbell)", sets: "4", reps: "10–12", rpe: "9", rest: "2 min", note: "#1 glute builder per EMG research. Full hip extension, squeeze at top.", link: "https://www.youtube.com/watch?v=LM8XHLYJoYs" },
      { name: "Lying Leg Curl", sets: "4", reps: "10–12", rpe: "9", rest: "90 sec", note: "Plantarflex foot (toes down) for maximal bicep femoris recruitment.", link: "https://www.youtube.com/watch?v=1Tq3QdYUuHs" },
      { name: "Hack Squat", sets: "3", reps: "10–12", rpe: "8", rest: "2 min", note: "Quad + glute. Joint-friendly alternative to back squat on fatigue days.", link: "https://www.youtube.com/watch?v=02G7y811YsU" },
      { name: "Good Morning", sets: "3", reps: "12–15", rpe: "7", rest: "90 sec", note: "Spinal erectors + hamstrings. Light weight, controlled. Injury prevention.", link: "https://www.youtube.com/watch?v=YA-h3n9L4YU" },
      { name: "Sled Push / Prowler (HIIT)", sets: "6", reps: "20m sprint", rpe: "9", rest: "60 sec", note: "Fat loss finisher. 6 × 20m all-out. Elevates EPOC for 24–48hrs.", link: "https://www.youtube.com/watch?v=RInd1D3IcKU" },
    ],
  },
];

export const nutrition = [
  { label: "Protein", value: "1g / lb bodyweight", detail: "~180–220g/day minimum", color: "#f97316" },
  { label: "Caloric Surplus", value: "+200–300 kcal", detail: "Lean bulk — minimize fat gain", color: "#3b82f6" },
  { label: "Carbs Pre-Workout", value: "30–60g", detail: "1–2hrs before training", color: "#10b981" },
  { label: "Creatine", value: "5g/day", detail: "Most studied supplement. Non-negotiable.", color: "#8b5cf6" },
];

export const schedule = [
  { d: "Monday",    plan: "Day 1 — Push (Chest · Shoulders · Triceps)", color: "#f97316" },
  { d: "Tuesday",   plan: "Day 2 — Pull (Back · Biceps · Rear Delts)",  color: "#3b82f6" },
  { d: "Wednesday", plan: "🛌 Active Recovery — 30 min walk + mobility", color: "#2a2a3a" },
  { d: "Thursday",  plan: "Day 3 — Legs A (Quad Dominant)",              color: "#10b981" },
  { d: "Friday",    plan: "Day 4 — Upper (Strength Focus)",              color: "#8b5cf6" },
  { d: "Saturday",  plan: "Day 5 — Legs B (Posterior Chain)",            color: "#ec4899" },
  { d: "Sunday",    plan: "🛌 Full Rest — sleep 8+ hrs, prioritize nutrition", color: "#2a2a3a" },
];
