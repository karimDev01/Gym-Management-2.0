"use client"

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dumbbell, CheckCircle2, XCircle } from "lucide-react"
import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

type Workout = {
  id: string
  name: string
  category: string
  description: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  imageQuery: string
  technique: string[]
  dos: string[]
  donts: string[]
}

const workouts: Workout[] = [
  // Chest Exercises
  {
    id: "1",
    name: "Barbell Bench Press",
    category: "Chest",
    description: "The king of chest exercises for building mass and strength",
    difficulty: "Intermediate",
    imageQuery: "person doing barbell bench press exercise in gym",
    technique: [
      "Lie flat on bench with feet firmly planted on the ground",
      "Grip the bar slightly wider than shoulder-width",
      "Lower the bar to mid-chest with controlled motion",
      "Press the bar up explosively while keeping shoulder blades retracted",
      "Maintain a slight arch in your lower back throughout the movement",
    ],
    dos: [
      "Keep your shoulder blades retracted and depressed",
      "Maintain a stable base with feet flat on the floor",
      "Lower the bar to your chest in a controlled manner",
      "Use a spotter for heavy weights",
      "Breathe in on the way down, out on the way up",
    ],
    donts: [
      "Don't bounce the bar off your chest",
      "Don't lift your hips off the bench",
      "Don't flare your elbows out too wide",
      "Don't lock out elbows aggressively at the top",
      "Don't use excessive weight that compromises form",
    ],
  },
  {
    id: "2",
    name: "Incline Dumbbell Press",
    category: "Chest",
    description: "Target the upper chest with this incline variation",
    difficulty: "Intermediate",
    imageQuery: "person doing incline dumbbell press exercise",
    technique: [
      "Set bench to 30-45 degree incline",
      "Hold dumbbells at shoulder level with palms facing forward",
      "Press dumbbells up and slightly together at the top",
      "Lower with control until dumbbells are at chest level",
      "Keep core engaged and back against the bench",
    ],
    dos: [
      "Use a 30-45 degree angle for optimal upper chest activation",
      "Keep your wrists straight and stable",
      "Control the weight on the way down",
      "Press dumbbells in a slight arc toward each other",
      "Maintain constant tension on the chest",
    ],
    donts: [
      "Don't set the incline too steep (over 45 degrees)",
      "Don't bang the dumbbells together at the top",
      "Don't arch your back excessively",
      "Don't use momentum to lift the weight",
      "Don't let dumbbells drift too far apart",
    ],
  },
  {
    id: "3",
    name: "Cable Chest Flyes",
    category: "Chest",
    description: "Isolate and stretch the chest muscles with constant tension",
    difficulty: "Beginner",
    imageQuery: "person doing cable chest flyes exercise",
    technique: [
      "Set cables to shoulder height and stand in the middle",
      "Step forward with one foot for stability",
      "Start with arms extended out to sides, slight bend in elbows",
      "Bring hands together in front of chest in a hugging motion",
      "Return to starting position with control",
    ],
    dos: [
      "Maintain a slight bend in your elbows throughout",
      "Focus on squeezing your chest at the peak contraction",
      "Keep your core tight and chest up",
      "Use a slow, controlled tempo",
      "Feel the stretch at the starting position",
    ],
    donts: [
      "Don't straighten your arms completely",
      "Don't use too much weight that you can't control",
      "Don't lean forward excessively",
      "Don't let your shoulders roll forward",
      "Don't rush through the movement",
    ],
  },
  {
    id: "4",
    name: "Push-Ups",
    category: "Chest",
    description: "Classic bodyweight exercise for chest, shoulders, and triceps",
    difficulty: "Beginner",
    imageQuery: "person doing push-ups exercise",
    technique: [
      "Start in plank position with hands slightly wider than shoulders",
      "Keep body in straight line from head to heels",
      "Lower chest to ground by bending elbows",
      "Push back up to starting position",
      "Keep core engaged throughout the movement",
    ],
    dos: [
      "Keep your body in a straight line",
      "Engage your core and glutes",
      "Lower yourself until chest nearly touches the ground",
      "Keep elbows at 45-degree angle to body",
      "Breathe steadily throughout",
    ],
    donts: [
      "Don't let your hips sag or pike up",
      "Don't flare elbows out to 90 degrees",
      "Don't do partial reps",
      "Don't hold your breath",
      "Don't let your head drop",
    ],
  },

  // Back Exercises
  {
    id: "5",
    name: "Conventional Deadlift",
    category: "Back",
    description: "The ultimate full-body compound movement for strength and mass",
    difficulty: "Advanced",
    imageQuery: "person doing conventional deadlift exercise",
    technique: [
      "Stand with feet hip-width apart, bar over mid-foot",
      "Bend down and grip bar just outside your legs",
      "Keep chest up, shoulders back, and spine neutral",
      "Drive through heels and extend hips and knees simultaneously",
      "Stand tall at the top, then lower with control",
    ],
    dos: [
      "Keep the bar close to your body throughout",
      "Maintain a neutral spine - no rounding",
      "Engage your lats by pulling the bar into you",
      "Drive through your heels",
      "Use proper breathing technique (brace before lift)",
    ],
    donts: [
      "Don't round your lower back",
      "Don't jerk the bar off the ground",
      "Don't hyperextend at the top",
      "Don't let the bar drift away from your body",
      "Don't look up - keep neck neutral",
    ],
  },
  {
    id: "6",
    name: "Pull-Ups",
    category: "Back",
    description: "Build a wide, strong back with this bodyweight classic",
    difficulty: "Advanced",
    imageQuery: "person doing pull-ups exercise",
    technique: [
      "Hang from bar with hands slightly wider than shoulder-width",
      "Start from dead hang with arms fully extended",
      "Pull yourself up by driving elbows down and back",
      "Get chin over the bar",
      "Lower yourself with control back to dead hang",
    ],
    dos: [
      "Use full range of motion - dead hang to chin over bar",
      "Engage your lats by thinking 'elbows to hips'",
      "Keep your core tight to prevent swinging",
      "Control the descent",
      "Retract shoulder blades at the top",
    ],
    donts: [
      "Don't use momentum or kipping",
      "Don't do partial reps",
      "Don't let your shoulders shrug up",
      "Don't swing your legs",
      "Don't rush the movement",
    ],
  },
  {
    id: "7",
    name: "Barbell Rows",
    category: "Back",
    description: "Build thickness in your back with heavy rowing",
    difficulty: "Intermediate",
    imageQuery: "person doing barbell bent over rows",
    technique: [
      "Bend at hips with slight knee bend, back at 45-degree angle",
      "Grip bar slightly wider than shoulder-width",
      "Pull bar to lower chest/upper abdomen",
      "Squeeze shoulder blades together at the top",
      "Lower with control to starting position",
    ],
    dos: [
      "Keep your back flat and core braced",
      "Pull with your elbows, not your hands",
      "Squeeze your shoulder blades together",
      "Keep the bar close to your body",
      "Maintain consistent torso angle",
    ],
    donts: [
      "Don't round your back",
      "Don't stand up as you row",
      "Don't use momentum to swing the weight",
      "Don't let your elbows flare out too wide",
      "Don't shrug your shoulders",
    ],
  },
  {
    id: "8",
    name: "Lat Pulldowns",
    category: "Back",
    description: "Develop your lats with this machine-based pulling movement",
    difficulty: "Beginner",
    imageQuery: "person doing lat pulldown exercise",
    technique: [
      "Sit with thighs secured under pad",
      "Grip bar slightly wider than shoulder-width",
      "Pull bar down to upper chest",
      "Squeeze shoulder blades together",
      "Return to starting position with control",
    ],
    dos: [
      "Keep your chest up and lean back slightly",
      "Pull with your elbows, not your hands",
      "Focus on lat engagement",
      "Use a full range of motion",
      "Control the weight on the way up",
    ],
    donts: [
      "Don't pull the bar behind your neck",
      "Don't lean back excessively",
      "Don't use momentum",
      "Don't let the weight stack slam",
      "Don't shrug your shoulders",
    ],
  },
  {
    id: "9",
    name: "Face Pulls",
    category: "Back",
    description: "Target rear delts and upper back for posture and shoulder health",
    difficulty: "Beginner",
    imageQuery: "person doing face pulls with rope",
    technique: [
      "Set cable to upper chest height with rope attachment",
      "Pull rope toward your face, separating hands",
      "Focus on pulling with rear delts and upper back",
      "Squeeze shoulder blades together",
      "Return to starting position with control",
    ],
    dos: [
      "Pull the rope apart as you pull back",
      "Keep elbows high throughout the movement",
      "Focus on rear delt and upper back contraction",
      "Use a controlled tempo",
      "Maintain upright posture",
    ],
    donts: [
      "Don't use too much weight",
      "Don't let elbows drop",
      "Don't lean back excessively",
      "Don't rush the movement",
      "Don't let shoulders roll forward",
    ],
  },

  // Shoulder Exercises
  {
    id: "10",
    name: "Overhead Press",
    category: "Shoulders",
    description: "Build strong, powerful shoulders with this compound movement",
    difficulty: "Intermediate",
    imageQuery: "person doing overhead barbell press",
    technique: [
      "Start with bar at shoulder level, hands just outside shoulders",
      "Brace core and squeeze glutes",
      "Press bar straight up overhead",
      "Lock out arms at the top",
      "Lower with control back to shoulders",
    ],
    dos: [
      "Keep your core tight throughout",
      "Press the bar in a straight line",
      "Fully extend arms at the top",
      "Keep wrists straight",
      "Breathe properly - exhale on press",
    ],
    donts: [
      "Don't lean back excessively",
      "Don't press the bar forward",
      "Don't lock out elbows aggressively",
      "Don't use leg drive (unless doing push press)",
      "Don't let the bar drift behind your head",
    ],
  },
  {
    id: "11",
    name: "Lateral Raises",
    category: "Shoulders",
    description: "Isolate the side delts for wider shoulders",
    difficulty: "Beginner",
    imageQuery: "person doing dumbbell lateral raises",
    technique: [
      "Stand with dumbbells at sides, slight bend in elbows",
      "Raise arms out to sides until parallel to ground",
      "Lead with elbows, not hands",
      "Pause at the top",
      "Lower with control",
    ],
    dos: [
      "Keep a slight bend in your elbows",
      "Raise arms to shoulder height",
      "Lead with your elbows",
      "Control the weight on the way down",
      "Keep your core engaged",
    ],
    donts: [
      "Don't use momentum or swing",
      "Don't raise arms above shoulder height",
      "Don't shrug your shoulders",
      "Don't lean forward or back",
      "Don't use too much weight",
    ],
  },
  {
    id: "12",
    name: "Front Raises",
    category: "Shoulders",
    description: "Target the front deltoids for complete shoulder development",
    difficulty: "Beginner",
    imageQuery: "person doing front dumbbell raises",
    technique: [
      "Stand with dumbbells in front of thighs",
      "Raise one or both arms forward to shoulder height",
      "Keep slight bend in elbows",
      "Pause at the top",
      "Lower with control",
    ],
    dos: [
      "Keep your core tight",
      "Raise to shoulder height",
      "Use controlled movements",
      "Keep wrists neutral",
      "Maintain good posture",
    ],
    donts: [
      "Don't swing the weights",
      "Don't raise above shoulder height",
      "Don't lean back",
      "Don't use excessive weight",
      "Don't rush the movement",
    ],
  },
  {
    id: "13",
    name: "Rear Delt Flyes",
    category: "Shoulders",
    description: "Isolate the rear deltoids for balanced shoulder development",
    difficulty: "Beginner",
    imageQuery: "person doing rear delt flyes with dumbbells",
    technique: [
      "Bend forward at hips with slight knee bend",
      "Hold dumbbells with arms hanging down",
      "Raise arms out to sides in a reverse fly motion",
      "Squeeze shoulder blades together",
      "Lower with control",
    ],
    dos: [
      "Keep your back flat",
      "Focus on rear delt contraction",
      "Keep slight bend in elbows",
      "Squeeze at the top",
      "Use controlled tempo",
    ],
    donts: [
      "Don't round your back",
      "Don't use momentum",
      "Don't raise arms too high",
      "Don't use too much weight",
      "Don't let shoulders roll forward",
    ],
  },

  // Biceps Exercises
  {
    id: "14",
    name: "Barbell Curls",
    category: "Biceps",
    description: "The classic bicep builder for size and strength",
    difficulty: "Beginner",
    imageQuery: "person doing barbell bicep curls",
    technique: [
      "Stand with feet shoulder-width apart",
      "Grip bar with underhand grip at shoulder width",
      "Curl bar up by flexing elbows",
      "Squeeze biceps at the top",
      "Lower with control to starting position",
    ],
    dos: [
      "Keep elbows stationary at your sides",
      "Squeeze biceps at the top",
      "Use full range of motion",
      "Control the weight on the way down",
      "Keep your core engaged",
    ],
    donts: [
      "Don't swing your body",
      "Don't let elbows drift forward",
      "Don't use momentum",
      "Don't do partial reps",
      "Don't lean back",
    ],
  },
  {
    id: "15",
    name: "Hammer Curls",
    category: "Biceps",
    description: "Target the brachialis and brachioradialis for arm thickness",
    difficulty: "Beginner",
    imageQuery: "person doing hammer curls with dumbbells",
    technique: [
      "Hold dumbbells with neutral grip (palms facing each other)",
      "Keep elbows at sides",
      "Curl dumbbells up",
      "Squeeze at the top",
      "Lower with control",
    ],
    dos: [
      "Maintain neutral grip throughout",
      "Keep elbows stationary",
      "Use controlled movements",
      "Squeeze at the top",
      "Alternate or do both arms together",
    ],
    donts: [
      "Don't rotate wrists",
      "Don't swing the weights",
      "Don't let elbows drift",
      "Don't use momentum",
      "Don't rush the reps",
    ],
  },
  {
    id: "16",
    name: "Concentration Curls",
    category: "Biceps",
    description: "Isolate the biceps with strict form for peak contraction",
    difficulty: "Beginner",
    imageQuery: "person doing concentration curls",
    technique: [
      "Sit on bench with legs spread",
      "Rest elbow on inner thigh",
      "Curl dumbbell up toward shoulder",
      "Squeeze bicep at the top",
      "Lower with control",
    ],
    dos: [
      "Keep elbow stable against thigh",
      "Focus on bicep contraction",
      "Use full range of motion",
      "Squeeze hard at the top",
      "Control the negative",
    ],
    donts: [
      "Don't use momentum",
      "Don't let elbow move",
      "Don't rush the movement",
      "Don't use too much weight",
      "Don't lean excessively",
    ],
  },
  {
    id: "17",
    name: "Preacher Curls",
    category: "Biceps",
    description: "Eliminate momentum and isolate the biceps on a preacher bench",
    difficulty: "Intermediate",
    imageQuery: "person doing preacher curls",
    technique: [
      "Position arms on preacher bench pad",
      "Grip bar or dumbbells with underhand grip",
      "Curl weight up",
      "Squeeze biceps at the top",
      "Lower with control, don't fully extend",
    ],
    dos: [
      "Keep arms flat on the pad",
      "Use controlled movements",
      "Focus on bicep contraction",
      "Keep wrists straight",
      "Maintain constant tension",
    ],
    donts: [
      "Don't fully extend arms at bottom",
      "Don't lift your arms off the pad",
      "Don't use momentum",
      "Don't go too heavy",
      "Don't hyperextend elbows",
    ],
  },

  // Triceps Exercises
  {
    id: "18",
    name: "Tricep Dips",
    category: "Triceps",
    description: "Build massive triceps with this compound bodyweight movement",
    difficulty: "Intermediate",
    imageQuery: "person doing tricep dips on parallel bars",
    technique: [
      "Grip parallel bars and support your body",
      "Lower body by bending elbows",
      "Go down until upper arms are parallel to ground",
      "Press back up to starting position",
      "Keep body upright to target triceps",
    ],
    dos: [
      "Keep elbows close to body",
      "Lower until upper arms are parallel",
      "Press through palms",
      "Keep core engaged",
      "Use full range of motion",
    ],
    donts: [
      "Don't flare elbows out wide",
      "Don't lean forward too much",
      "Don't do partial reps",
      "Don't lock out elbows aggressively",
      "Don't let shoulders shrug up",
    ],
  },
  {
    id: "19",
    name: "Skull Crushers",
    category: "Triceps",
    description: "Isolate the triceps with this lying extension exercise",
    difficulty: "Intermediate",
    imageQuery: "person doing skull crushers with barbell",
    technique: [
      "Lie on bench holding bar above chest",
      "Lower bar toward forehead by bending elbows",
      "Keep upper arms stationary",
      "Extend arms back to starting position",
      "Maintain control throughout",
    ],
    dos: [
      "Keep upper arms perpendicular to ground",
      "Lower bar to forehead or just behind",
      "Use controlled movements",
      "Keep elbows in",
      "Focus on tricep contraction",
    ],
    donts: [
      "Don't let elbows flare out",
      "Don't move upper arms",
      "Don't use too much weight",
      "Don't bounce the bar",
      "Don't lock out elbows aggressively",
    ],
  },
  {
    id: "20",
    name: "Overhead Tricep Extension",
    category: "Triceps",
    description: "Stretch and build the long head of the triceps",
    difficulty: "Beginner",
    imageQuery: "person doing overhead tricep extension",
    technique: [
      "Hold dumbbell overhead with both hands",
      "Lower weight behind head by bending elbows",
      "Keep upper arms stationary and close to head",
      "Extend arms back to starting position",
      "Squeeze triceps at the top",
    ],
    dos: [
      "Keep elbows pointing forward",
      "Lower weight until you feel a stretch",
      "Keep upper arms still",
      "Use controlled movements",
      "Maintain good posture",
    ],
    donts: [
      "Don't let elbows flare out",
      "Don't arch your back excessively",
      "Don't use too much weight",
      "Don't move upper arms",
      "Don't rush the movement",
    ],
  },
  {
    id: "21",
    name: "Close-Grip Bench Press",
    category: "Triceps",
    description: "Build tricep strength and mass with this compound movement",
    difficulty: "Intermediate",
    imageQuery: "person doing close grip bench press",
    technique: [
      "Lie on bench with hands shoulder-width apart",
      "Lower bar to lower chest",
      "Keep elbows close to body",
      "Press bar back up",
      "Focus on tricep engagement",
    ],
    dos: [
      "Keep elbows tucked in",
      "Lower to lower chest",
      "Use full range of motion",
      "Keep wrists straight",
      "Maintain shoulder blade retraction",
    ],
    donts: [
      "Don't flare elbows out",
      "Don't use too wide a grip",
      "Don't bounce bar off chest",
      "Don't lift hips off bench",
      "Don't lock out elbows aggressively",
    ],
  },

  // Leg Exercises
  {
    id: "22",
    name: "Barbell Back Squat",
    category: "Legs",
    description: "The king of leg exercises for overall lower body development",
    difficulty: "Advanced",
    imageQuery: "person doing barbell back squats",
    technique: [
      "Position bar on upper back/traps",
      "Stand with feet shoulder-width apart",
      "Descend by bending knees and hips",
      "Go down until thighs are parallel or below",
      "Drive through heels to stand back up",
    ],
    dos: [
      "Keep chest up and core braced",
      "Track knees over toes",
      "Go to at least parallel depth",
      "Drive through your heels",
      "Maintain neutral spine",
    ],
    donts: [
      "Don't let knees cave inward",
      "Don't round your back",
      "Don't let heels come off ground",
      "Don't look down",
      "Don't rush the descent",
    ],
  },
  {
    id: "23",
    name: "Romanian Deadlift",
    category: "Legs",
    description: "Target hamstrings and glutes with this hip-hinge movement",
    difficulty: "Intermediate",
    imageQuery: "person doing romanian deadlifts",
    technique: [
      "Hold bar at hip level with overhand grip",
      "Hinge at hips while keeping legs mostly straight",
      "Lower bar down front of legs",
      "Feel stretch in hamstrings",
      "Drive hips forward to return to standing",
    ],
    dos: [
      "Keep back flat throughout",
      "Push hips back",
      "Keep bar close to legs",
      "Feel the stretch in hamstrings",
      "Squeeze glutes at the top",
    ],
    donts: [
      "Don't round your back",
      "Don't bend knees too much",
      "Don't let bar drift away from body",
      "Don't go too low if flexibility limited",
      "Don't use momentum",
    ],
  },
  {
    id: "24",
    name: "Walking Lunges",
    category: "Legs",
    description: "Build leg strength and balance with this functional movement",
    difficulty: "Intermediate",
    imageQuery: "person doing walking lunges",
    technique: [
      "Step forward with one leg",
      "Lower back knee toward ground",
      "Keep front knee over ankle",
      "Push through front heel to step forward",
      "Alternate legs with each step",
    ],
    dos: [
      "Keep torso upright",
      "Step far enough forward",
      "Lower back knee close to ground",
      "Keep front knee stable",
      "Maintain balance and control",
    ],
    donts: [
      "Don't let front knee go past toes excessively",
      "Don't lean forward",
      "Don't let knee cave inward",
      "Don't take too short steps",
      "Don't rush the movement",
    ],
  },
  {
    id: "25",
    name: "Leg Press",
    category: "Legs",
    description: "Build quad strength with this machine-based compound movement",
    difficulty: "Beginner",
    imageQuery: "person using leg press machine",
    technique: [
      "Sit in machine with back against pad",
      "Place feet shoulder-width on platform",
      "Lower weight by bending knees",
      "Go down until knees are at 90 degrees",
      "Press through heels to extend legs",
    ],
    dos: [
      "Keep back flat against pad",
      "Use full range of motion",
      "Press through heels",
      "Keep knees tracking over toes",
      "Control the weight",
    ],
    donts: [
      "Don't let lower back round",
      "Don't lock out knees at top",
      "Don't let knees cave inward",
      "Don't use too much weight",
      "Don't bounce at the bottom",
    ],
  },
  {
    id: "26",
    name: "Leg Curls",
    category: "Legs",
    description: "Isolate the hamstrings for balanced leg development",
    difficulty: "Beginner",
    imageQuery: "person doing leg curls on machine",
    technique: [
      "Lie face down on leg curl machine",
      "Position pad on lower calves",
      "Curl legs up toward glutes",
      "Squeeze hamstrings at the top",
      "Lower with control",
    ],
    dos: [
      "Keep hips down on the pad",
      "Curl all the way up",
      "Squeeze hamstrings at the top",
      "Control the negative",
      "Use full range of motion",
    ],
    donts: [
      "Don't lift hips off pad",
      "Don't use momentum",
      "Don't do partial reps",
      "Don't let weight stack slam",
      "Don't arch your back",
    ],
  },
  {
    id: "27",
    name: "Leg Extensions",
    category: "Legs",
    description: "Isolate the quadriceps for definition and strength",
    difficulty: "Beginner",
    imageQuery: "person doing leg extensions on machine",
    technique: [
      "Sit in machine with back against pad",
      "Position pad on lower shins",
      "Extend legs until straight",
      "Squeeze quads at the top",
      "Lower with control",
    ],
    dos: [
      "Keep back against pad",
      "Extend legs fully",
      "Squeeze quads at the top",
      "Control the descent",
      "Use appropriate weight",
    ],
    donts: [
      "Don't use excessive weight",
      "Don't lock out knees aggressively",
      "Don't let weight slam down",
      "Don't arch your back",
      "Don't rush the reps",
    ],
  },
  {
    id: "28",
    name: "Calf Raises",
    category: "Legs",
    description: "Build strong, defined calves with this isolation exercise",
    difficulty: "Beginner",
    imageQuery: "person doing standing calf raises",
    technique: [
      "Stand on edge of platform with heels hanging off",
      "Rise up onto toes as high as possible",
      "Squeeze calves at the top",
      "Lower heels below platform level",
      "Feel the stretch at the bottom",
    ],
    dos: [
      "Use full range of motion",
      "Squeeze calves at the top",
      "Lower heels below platform",
      "Keep legs straight (or slightly bent)",
      "Control the movement",
    ],
    donts: [
      "Don't bounce at the bottom",
      "Don't do partial reps",
      "Don't rush the movement",
      "Don't bend knees excessively",
      "Don't use momentum",
    ],
  },

  // Core Exercises
  {
    id: "29",
    name: "Plank",
    category: "Core",
    description: "Build core stability and endurance with this isometric hold",
    difficulty: "Beginner",
    imageQuery: "person doing plank exercise",
    technique: [
      "Start in push-up position on forearms",
      "Keep body in straight line from head to heels",
      "Engage core, glutes, and quads",
      "Hold position for desired time",
      "Breathe steadily throughout",
    ],
    dos: [
      "Keep body in straight line",
      "Engage your entire core",
      "Squeeze glutes and quads",
      "Keep neck neutral",
      "Breathe normally",
    ],
    donts: [
      "Don't let hips sag",
      "Don't pike hips up",
      "Don't hold your breath",
      "Don't let shoulders collapse",
      "Don't look up or down excessively",
    ],
  },
  {
    id: "30",
    name: "Ab Crunches",
    category: "Core",
    description: "Target the rectus abdominis with this classic ab exercise",
    difficulty: "Beginner",
    imageQuery: "person doing ab crunches",
    technique: [
      "Lie on back with knees bent, feet flat",
      "Place hands behind head or across chest",
      "Lift shoulders off ground by contracting abs",
      "Squeeze abs at the top",
      "Lower with control",
    ],
    dos: [
      "Focus on ab contraction",
      "Keep lower back on ground",
      "Lift shoulders, not just head",
      "Squeeze abs at the top",
      "Control the movement",
    ],
    donts: [
      "Don't pull on your neck",
      "Don't use momentum",
      "Don't lift lower back off ground",
      "Don't do partial reps",
      "Don't hold your breath",
    ],
  },
  {
    id: "31",
    name: "Russian Twists",
    category: "Core",
    description: "Target the obliques with this rotational core exercise",
    difficulty: "Intermediate",
    imageQuery: "person doing russian twists",
    technique: [
      "Sit on ground with knees bent, feet elevated",
      "Lean back slightly, keeping back straight",
      "Hold weight or medicine ball at chest",
      "Rotate torso side to side",
      "Touch weight to ground on each side",
    ],
    dos: [
      "Keep core engaged throughout",
      "Rotate from the torso, not arms",
      "Keep back straight",
      "Control the movement",
      "Breathe steadily",
    ],
    donts: [
      "Don't round your back",
      "Don't use momentum",
      "Don't move too fast",
      "Don't let feet touch ground",
      "Don't hold your breath",
    ],
  },
  {
    id: "32",
    name: "Hanging Leg Raises",
    category: "Core",
    description: "Advanced ab exercise for lower abs and hip flexors",
    difficulty: "Advanced",
    imageQuery: "person doing hanging leg raises",
    technique: [
      "Hang from pull-up bar with arms extended",
      "Keep legs straight or slightly bent",
      "Raise legs up toward chest",
      "Control the movement",
      "Lower legs with control",
    ],
    dos: [
      "Keep core engaged",
      "Raise legs as high as possible",
      "Control the descent",
      "Avoid swinging",
      "Focus on ab contraction",
    ],
    donts: [
      "Don't use momentum",
      "Don't swing your body",
      "Don't do partial reps",
      "Don't let go of control",
      "Don't rush the movement",
    ],
  },
  {
    id: "33",
    name: "Mountain Climbers",
    category: "Core",
    description: "Dynamic core exercise that also provides cardio benefits",
    difficulty: "Intermediate",
    imageQuery: "person doing mountain climbers exercise",
    technique: [
      "Start in push-up position",
      "Bring one knee toward chest",
      "Quickly switch legs",
      "Keep hips level",
      "Maintain plank position throughout",
    ],
    dos: [
      "Keep core engaged",
      "Maintain plank position",
      "Move at a controlled pace",
      "Keep hips level",
      "Breathe steadily",
    ],
    donts: [
      "Don't let hips pike up",
      "Don't let hips sag",
      "Don't go too fast initially",
      "Don't let shoulders collapse",
      "Don't hold your breath",
    ],
  },
  {
    id: "34",
    name: "Bicycle Crunches",
    category: "Core",
    description: "Target abs and obliques with this dynamic movement",
    difficulty: "Beginner",
    imageQuery: "person doing bicycle crunches",
    technique: [
      "Lie on back with hands behind head",
      "Lift shoulders off ground",
      "Bring opposite elbow to opposite knee",
      "Extend other leg straight",
      "Alternate sides in cycling motion",
    ],
    dos: [
      "Focus on ab contraction",
      "Rotate from the torso",
      "Keep shoulders off ground",
      "Use controlled movements",
      "Breathe steadily",
    ],
    donts: [
      "Don't pull on your neck",
      "Don't rush the movement",
      "Don't let shoulders touch ground",
      "Don't use momentum",
      "Don't hold your breath",
    ],
  },
]

const categories = Array.from(new Set(workouts.map((w) => w.category)))

const difficultyColors = {
  Beginner: "bg-green-500/10 text-green-600 border-green-500/20",
  Intermediate: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  Advanced: "bg-red-500/10 text-red-600 border-red-500/20",
}

export default function WorkoutsPage() {
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null)

  return (
    <div className="p-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Dumbbell className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">Workout Library</h1>
        </div>
        <p className="text-muted-foreground">Comprehensive exercise guide with proper technique, dos and don'ts</p>
      </div>

      {categories.map((category) => {
        const categoryWorkouts = workouts.filter((w) => w.category === category)
        return (
          <div key={category} className="mb-8">
            <h2 className="text-2xl font-bold mb-4">{category}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {categoryWorkouts.map((workout) => (
                <Card
                  key={workout.id}
                  className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedWorkout(workout)}
                >
                  <div className="aspect-video bg-muted relative">
                    <img
                      src={`/.jpg?height=200&width=400&query=${encodeURIComponent(workout.imageQuery)}`}
                      alt={workout.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-xl">{workout.name}</CardTitle>
                      <Badge variant="outline" className={difficultyColors[workout.difficulty]}>
                        {workout.difficulty}
                      </Badge>
                    </div>
                    <CardDescription>{workout.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        )
      })}

      <Dialog open={!!selectedWorkout} onOpenChange={() => setSelectedWorkout(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedWorkout && (
            <>
              <DialogHeader>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <DialogTitle className="text-2xl mb-2">{selectedWorkout.name}</DialogTitle>
                    <DialogDescription>{selectedWorkout.description}</DialogDescription>
                  </div>
                  <Badge variant="outline" className={difficultyColors[selectedWorkout.difficulty]}>
                    {selectedWorkout.difficulty}
                  </Badge>
                </div>
              </DialogHeader>

              <div className="aspect-video bg-muted relative rounded-lg overflow-hidden mb-6">
                <img
                  src={`/.jpg?height=300&width=600&query=${encodeURIComponent(selectedWorkout.imageQuery)}`}
                  alt={selectedWorkout.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Proper Technique</h3>
                  <ol className="space-y-2">
                    {selectedWorkout.technique.map((step, index) => (
                      <li key={index} className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </span>
                        <span className="text-muted-foreground">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2 text-green-600">
                      <CheckCircle2 className="h-5 w-5" />
                      Do's
                    </h3>
                    <ul className="space-y-2">
                      {selectedWorkout.dos.map((item, index) => (
                        <li key={index} className="flex gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2 text-red-600">
                      <XCircle className="h-5 w-5" />
                      Don'ts
                    </h3>
                    <ul className="space-y-2">
                      {selectedWorkout.donts.map((item, index) => (
                        <li key={index} className="flex gap-2 text-sm">
                          <XCircle className="h-4 w-4 text-red-600 flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
