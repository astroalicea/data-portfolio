export const BELT_LEVELS = ['white', 'blue', 'purple'];

export const POSITIONS = ['guard', 'side_control', 'back', 'mount', 'standing'];

export const POSITION_LABELS = {
  guard: 'Guard',
  side_control: 'Side Control',
  back: 'Back',
  mount: 'Mount',
  standing: 'Standing',
};

export const AREA_LABELS = {
  guard_retention: 'Guard Retention',
  back_defense: 'Back Defense',
  surviving_pressure: 'Surviving Pressure',
  mount_escape: 'Mount Escape',
  side_control_escape: 'Side Control Escape',
  passing: 'Guard Passing',
  back_attacks: 'Back Attacks',
  submissions: 'Submission Entries',
  sweeps: 'Guard Sweeps',
  pressure_control: 'Pressure and Control',
  transitions: 'Transitions',
  timing: 'Timing',
  weak_side: 'Weak Side',
};

// When a user gets tapped from POSITION_X, recommend focuses in this AREA next time.
export const POSITION_TO_AREA = {
  guard: 'guard_retention',
  side_control: 'side_control_escape',
  back: 'back_defense',
  mount: 'mount_escape',
  standing: 'guard_retention',
};

export const focusLibrary = [
  // ───── White Belt ─────
  {
    belt_level: 'white',
    area: 'guard_retention',
    difficulty: 'beginner',
    focus_text:
      "Tonight when someone tries to pass your guard, focus only on keeping your knees between you and them. Don't worry about sweeping. Just survive.",
  },
  {
    belt_level: 'white',
    area: 'guard_retention',
    difficulty: 'beginner',
    focus_text:
      "When you feel your guard opening, immediately bring your knees to your chest. One thing tonight: knees in, don't let them flatten you out.",
  },
  {
    belt_level: 'white',
    area: 'guard_retention',
    difficulty: 'intermediate',
    focus_text:
      'If someone is standing in your guard, grab their sleeves or wrists. Control their hands before they can pass. Just that tonight.',
  },
  {
    belt_level: 'white',
    area: 'back_defense',
    difficulty: 'beginner',
    focus_text:
      'If someone takes your back tonight, tuck your chin immediately. One job: protect your neck. Everything else is secondary.',
  },
  {
    belt_level: 'white',
    area: 'back_defense',
    difficulty: 'intermediate',
    focus_text:
      "When you feel someone going for your back, drop your weight and sit to the side they're attacking from. Just practice that reaction tonight.",
  },
  {
    belt_level: 'white',
    area: 'surviving_pressure',
    difficulty: 'beginner',
    focus_text:
      "Tonight when you're on the bottom, focus on keeping your elbows tight to your body. Elbows out = submissions. Elbows in = survive.",
  },
  {
    belt_level: 'white',
    area: 'surviving_pressure',
    difficulty: 'beginner',
    focus_text:
      "When someone is in side control, don't just push — turn into them and get to your side. Tonight practice that one reaction.",
  },
  {
    belt_level: 'white',
    area: 'surviving_pressure',
    difficulty: 'intermediate',
    focus_text:
      "If you're mounted tonight, don't bridge randomly. Wait for them to post a hand, then bridge into it. Patience is the focus tonight.",
  },
  {
    belt_level: 'white',
    area: 'mount_escape',
    difficulty: 'beginner',
    focus_text:
      "Tonight in mount, focus only on getting your elbow to the mat and turning to your side. Don't try to escape fully yet. Just get to your side.",
  },
  {
    belt_level: 'white',
    area: 'mount_escape',
    difficulty: 'intermediate',
    focus_text:
      'When someone mounts you, immediately trap one of their arms by hugging it tight. One focus: trap the arm before anything else.',
  },
  {
    belt_level: 'white',
    area: 'side_control_escape',
    difficulty: 'beginner',
    focus_text:
      'From side control tonight, focus on getting your inside elbow to their hip. That frame is your first step to everything. Just that.',
  },
  {
    belt_level: 'white',
    area: 'side_control_escape',
    difficulty: 'intermediate',
    focus_text:
      "Tonight when you're in side control, don't push with straight arms. Bend them and frame on their neck and hip. Practice that one thing.",
  },
  {
    belt_level: 'white',
    area: 'guard_retention',
    difficulty: 'beginner',
    focus_text:
      "Tonight when someone gets to your side, turn onto your hip and put a foot on their hip. Hip turned, foot on hip. Just that.",
  },
  {
    belt_level: 'white',
    area: 'guard_retention',
    difficulty: 'intermediate',
    focus_text:
      "When they get past your knees tonight, shrimp away and pull your knee back in front of you. Make space, put the knee back. That's the whole job.",
  },
  {
    belt_level: 'white',
    area: 'back_defense',
    difficulty: 'beginner',
    focus_text:
      "If someone is on your back tonight, use both hands to fight the arm going around your neck. Two hands on one hand. Just that.",
  },
  {
    belt_level: 'white',
    area: 'back_defense',
    difficulty: 'beginner',
    focus_text:
      "Tonight when someone has your back, keep your elbows tight to your ribs so they can't slide their hands in. Elbows tight, chin down. Nothing else.",
  },
  {
    belt_level: 'white',
    area: 'back_defense',
    difficulty: 'intermediate',
    focus_text:
      "If someone has your back tonight, clear the choking hand, then slide your shoulders to the mat on the side of their top arm. Shoulders to the mat is your exit. Just that.",
  },
  {
    belt_level: 'white',
    area: 'surviving_pressure',
    difficulty: 'beginner',
    focus_text:
      "Tonight when someone is heavy on top of you, breathe slow through your nose. Calm breathing first, escape second. Just breathe.",
  },
  {
    belt_level: 'white',
    area: 'surviving_pressure',
    difficulty: 'intermediate',
    focus_text:
      "When you're stuck on the bottom tonight, use your forearms as frames instead of pushing with your hands. Frames make space. Pushing burns your arms. Just frames.",
  },
  {
    belt_level: 'white',
    area: 'mount_escape',
    difficulty: 'beginner',
    focus_text:
      "If someone mounts you tonight, keep your elbows inside their knees. Elbows in so they can't climb higher. Just that.",
  },
  {
    belt_level: 'white',
    area: 'mount_escape',
    difficulty: 'beginner',
    focus_text:
      "Tonight when you're mounted, keep your feet flat on the mat close to your butt. Feet planted means you're ready to bridge. That's the only job.",
  },
  {
    belt_level: 'white',
    area: 'mount_escape',
    difficulty: 'intermediate',
    focus_text:
      "When you're mounted tonight, shrimp to one side and slide your knee under their leg. Elbow and knee meet, then get your guard back. Just practice that.",
  },
  {
    belt_level: 'white',
    area: 'side_control_escape',
    difficulty: 'beginner',
    focus_text:
      "From side control tonight, don't lie flat. Turn your hips slightly toward them and stay on your side. Flat is stuck. Side is moving.",
  },
  {
    belt_level: 'white',
    area: 'side_control_escape',
    difficulty: 'beginner',
    focus_text:
      "Tonight on the bottom of side control, keep your near elbow tight to your body so they can't take the arm. Protect that elbow first. Nothing else.",
  },
  {
    belt_level: 'white',
    area: 'side_control_escape',
    difficulty: 'intermediate',
    focus_text:
      "From side control tonight, frame, then shrimp your hips away and put your knee in the space you made. Frame, shrimp, knee in. That one sequence.",
  },

  // ───── Blue Belt ─────
  {
    belt_level: 'blue',
    area: 'passing',
    difficulty: 'beginner',
    focus_text:
      "Tonight when you're trying to pass guard, focus on controlling one knee. Pin it to the mat before you move. Don't rush the pass.",
  },
  {
    belt_level: 'blue',
    area: 'passing',
    difficulty: 'intermediate',
    focus_text:
      'When passing tonight, keep your hips low and connected. The moment your hips rise, the pass fails. One cue: stay heavy.',
  },
  {
    belt_level: 'blue',
    area: 'passing',
    difficulty: 'intermediate',
    focus_text:
      'Tonight focus on where your head is when passing. Head on the same side as the pass. Practice that positioning every time.',
  },
  {
    belt_level: 'blue',
    area: 'back_attacks',
    difficulty: 'beginner',
    focus_text:
      'If you take the back tonight, focus on getting the seatbelt grip before anything else. No seatbelt, no back attack. Just that.',
  },
  {
    belt_level: 'blue',
    area: 'back_attacks',
    difficulty: 'intermediate',
    focus_text:
      'Tonight from the back, practice switching your choking arm to under the chin before squeezing. Placement before pressure.',
  },
  {
    belt_level: 'blue',
    area: 'submissions',
    difficulty: 'intermediate',
    focus_text:
      'Tonight from side control, look for the near arm every time. Is it available for a kimura? Practice seeing it, not finishing it.',
  },
  {
    belt_level: 'blue',
    area: 'submissions',
    difficulty: 'intermediate',
    focus_text:
      'When you have someone in guard, practice setting up the armbar position without finishing. Hip angle, arm control, leg position. Just get there tonight.',
  },
  {
    belt_level: 'blue',
    area: 'sweeps',
    difficulty: 'beginner',
    focus_text:
      'Tonight from guard, focus on breaking their posture first before anything else. No broken posture, no sweep. One job: get their head down.',
  },
  {
    belt_level: 'blue',
    area: 'sweeps',
    difficulty: 'intermediate',
    focus_text:
      'When you feel them posturing up in your guard, immediately go to your hip and attack the arm. Practice that reaction tonight.',
  },
  {
    belt_level: 'blue',
    area: 'pressure_control',
    difficulty: 'intermediate',
    focus_text:
      'Tonight in top positions, focus on keeping your weight on them at all times. When you move, one point stays heavy. Practice that.',
  },
  {
    belt_level: 'blue',
    area: 'pressure_control',
    difficulty: 'intermediate',
    focus_text:
      'When you have side control tonight, focus on blocking their near hip with your knee before doing anything else. Hip blocked = they can’t escape.',
  },
  {
    belt_level: 'blue',
    area: 'passing',
    difficulty: 'beginner',
    focus_text:
      "Tonight before you pass, get a grip on both of their knees first. No grips, no pass. Grips first, just that.",
  },
  {
    belt_level: 'blue',
    area: 'back_attacks',
    difficulty: 'intermediate',
    focus_text:
      "When you have someone's back tonight, keep your chest glued to their back. Chest to back, no space. Then worry about the choke.",
  },
  {
    belt_level: 'blue',
    area: 'back_attacks',
    difficulty: 'beginner',
    focus_text:
      "When you take the back tonight, focus on keeping your hooks in. If a hook comes out, put it back before anything else. Hooks first.",
  },
  {
    belt_level: 'blue',
    area: 'submissions',
    difficulty: 'beginner',
    focus_text:
      "Tonight from mount, wait for an arm to come off the mat before you attack it. See the opening first. Don't force anything.",
  },
  {
    belt_level: 'blue',
    area: 'submissions',
    difficulty: 'intermediate',
    focus_text:
      "When you go for a choke tonight, fix the grip before you squeeze. A deep grip and a slow squeeze beat a fast squeeze with a bad grip. Just that.",
  },
  {
    belt_level: 'blue',
    area: 'sweeps',
    difficulty: 'beginner',
    focus_text:
      "Tonight when you're in open guard, keep one foot on their hip the whole time. That foot is your steering wheel. Just keep it there.",
  },
  {
    belt_level: 'blue',
    area: 'sweeps',
    difficulty: 'intermediate',
    focus_text:
      "When you go for a sweep tonight, take away their post on that side first. Trap the arm or leg they'd catch themselves with. No post, the sweep works.",
  },
  {
    belt_level: 'blue',
    area: 'pressure_control',
    difficulty: 'beginner',
    focus_text:
      "Tonight in mount, keep your knees tight to their hips and your hips heavy. Don't reach for submissions yet. Just stay up there.",
  },
  {
    belt_level: 'blue',
    area: 'pressure_control',
    difficulty: 'intermediate',
    focus_text:
      "When you pin someone tonight, control their head and their near hip. Head and hips controlled, the rest follows. Just those two.",
  },
  {
    belt_level: 'blue',
    area: 'guard_retention',
    difficulty: 'beginner',
    focus_text:
      "Tonight when someone starts to pass, get a frame on their shoulder or bicep before you move your legs. Frame first. Just that.",
  },
  {
    belt_level: 'blue',
    area: 'guard_retention',
    difficulty: 'intermediate',
    focus_text:
      "When your guard is getting passed tonight, turn toward the passer instead of away. Turning away gives up your back. Turn in, every time.",
  },
  {
    belt_level: 'blue',
    area: 'guard_retention',
    difficulty: 'intermediate',
    focus_text:
      "Tonight focus on keeping your elbow and knee connected on the side they're passing. Close that gap and the pass stalls. One gap, one job.",
  },
  {
    belt_level: 'blue',
    area: 'guard_retention',
    difficulty: 'intermediate',
    focus_text:
      "When they pin one of your legs tonight, free it before doing anything else. A pinned leg is a pass in progress. Free the leg, just that.",
  },
  {
    belt_level: 'blue',
    area: 'side_control_escape',
    difficulty: 'beginner',
    focus_text:
      "From bottom side control tonight, build your frames before they settle. The first two seconds matter most. Frame early, just that.",
  },
  {
    belt_level: 'blue',
    area: 'side_control_escape',
    difficulty: 'intermediate',
    focus_text:
      "Tonight from side control, get the underhook on your bottom side and come up to your knees. Underhook, then up. Practice that one escape.",
  },
  {
    belt_level: 'blue',
    area: 'side_control_escape',
    difficulty: 'intermediate',
    focus_text:
      "When you escape side control tonight, finish with a knee between you and them every time. Every escape ends with a knee inside. Just that.",
  },
  {
    belt_level: 'blue',
    area: 'side_control_escape',
    difficulty: 'intermediate',
    focus_text:
      "From side control tonight, when they step over to mount, shrimp and catch their leg with your knee. Wait for the transition, then move. Timing over strength.",
  },
  {
    belt_level: 'blue',
    area: 'back_defense',
    difficulty: 'beginner',
    focus_text:
      "If someone takes your back tonight, fight the choking arm with both hands and keep your chin tucked. Survive first, escape second. Just that.",
  },
  {
    belt_level: 'blue',
    area: 'back_defense',
    difficulty: 'intermediate',
    focus_text:
      "When someone has your back tonight, get your shoulders to the mat, then push off the hook on that side with your foot. One hook gone, then turn in. Just that.",
  },
  {
    belt_level: 'blue',
    area: 'back_defense',
    difficulty: 'intermediate',
    focus_text:
      "Tonight when someone has your back, don't let them flatten you face down. Stay on your side or your back. Flat on your belly is the worst spot. Stay off it.",
  },
  {
    belt_level: 'blue',
    area: 'back_defense',
    difficulty: 'intermediate',
    focus_text:
      "When you feel someone taking your back tonight, stop the second hook by bringing your elbow and knee together. Stop the hook, stop the back.",
  },
  {
    belt_level: 'blue',
    area: 'mount_escape',
    difficulty: 'beginner',
    focus_text:
      "If you get mounted tonight, get your frames on their hips before they climb high. Low mount is escapable. High mount isn't. Just keep them low.",
  },
  {
    belt_level: 'blue',
    area: 'mount_escape',
    difficulty: 'intermediate',
    focus_text:
      "When you're mounted tonight, chain the bridge into the elbow escape. If the bridge fails, shrimp right away. Two escapes, one flow.",
  },
  {
    belt_level: 'blue',
    area: 'mount_escape',
    difficulty: 'intermediate',
    focus_text:
      "Tonight in bottom mount, trap their arm and foot on the same side before you bridge. Arm and foot trapped, then bridge over that side. Just that.",
  },
  {
    belt_level: 'blue',
    area: 'mount_escape',
    difficulty: 'intermediate',
    focus_text:
      "When someone mounts you tonight, aim for half guard first, not full guard. Get one knee in and lock their leg. Small win first.",
  },

  // ───── Purple Belt ─────
  {
    belt_level: 'purple',
    area: 'transitions',
    difficulty: 'advanced',
    focus_text:
      'Tonight focus on what happens between positions. The transition from side control to mount — practice that one transition every time it’s available.',
  },
  {
    belt_level: 'purple',
    area: 'transitions',
    difficulty: 'advanced',
    focus_text:
      'When a submission fails tonight, immediately look for the next position or submission. Chain two things together. Just two.',
  },
  {
    belt_level: 'purple',
    area: 'timing',
    difficulty: 'advanced',
    focus_text:
      'Tonight focus on moving when they move, not before or after. Pick one moment per roll where you perfectly matched their movement.',
  },
  {
    belt_level: 'purple',
    area: 'weak_side',
    difficulty: 'advanced',
    focus_text:
      "Tonight do everything from your weak side. If you're right-handed, attack left. It will be uncomfortable. That's the point.",
  },
  {
    belt_level: 'purple',
    area: 'transitions',
    difficulty: 'advanced',
    focus_text:
      "Tonight when you finish a sweep, land in a position you can hold for three seconds before moving. Land, stabilize, then attack. Just that.",
  },
  {
    belt_level: 'purple',
    area: 'transitions',
    difficulty: 'intermediate',
    focus_text:
      "When they escape your top position tonight, follow to the next pin instead of chasing the submission. Pin to pin. Practice that.",
  },
  {
    belt_level: 'purple',
    area: 'timing',
    difficulty: 'advanced',
    focus_text:
      "Tonight attack when they're mid-movement, like the moment they post or shift their base. Catch one of those moments per roll. Just that.",
  },
  {
    belt_level: 'purple',
    area: 'timing',
    difficulty: 'intermediate',
    focus_text:
      "When you're on the bottom tonight, wait for them to commit their weight before you sweep. Feel the weight, then move. Patience is the focus.",
  },
  {
    belt_level: 'purple',
    area: 'timing',
    difficulty: 'advanced',
    focus_text:
      "Tonight focus on your first move after the grip fight. Be the first to make a real attack. The first real move wins the exchange.",
  },
  {
    belt_level: 'purple',
    area: 'weak_side',
    difficulty: 'intermediate',
    focus_text:
      "Tonight pass guard only to your less comfortable side. Same passes, opposite direction. Just that.",
  },
  {
    belt_level: 'purple',
    area: 'weak_side',
    difficulty: 'advanced',
    focus_text:
      "When you take the back tonight, go for the choke with your non-dominant arm. Clumsy is fine. Reps are the point.",
  },
  {
    belt_level: 'purple',
    area: 'weak_side',
    difficulty: 'intermediate',
    focus_text:
      "Tonight play guard with your weaker leg doing the work. Retain and sweep off that side. It's supposed to feel awkward.",
  },
  {
    belt_level: 'purple',
    area: 'guard_retention',
    difficulty: 'intermediate',
    focus_text:
      "Tonight when someone passes, move your hips before your arms get tired. Hips move first, hands help. Just that.",
  },
  {
    belt_level: 'purple',
    area: 'guard_retention',
    difficulty: 'advanced',
    focus_text:
      "Tonight let them get close to passing before you recover. Practice the last-second save. Late retention, every round.",
  },
  {
    belt_level: 'purple',
    area: 'guard_retention',
    difficulty: 'intermediate',
    focus_text:
      "When you play guard tonight, keep your feet touching them at all times. A connected foot stops most passes. Just that.",
  },
  {
    belt_level: 'purple',
    area: 'guard_retention',
    difficulty: 'advanced',
    focus_text:
      "When your guard is about to be passed tonight, come up to your knees or into a scramble instead of going flat. Turn the pass into a scramble. That's the read.",
  },
  {
    belt_level: 'purple',
    area: 'side_control_escape',
    difficulty: 'intermediate',
    focus_text:
      "From side control tonight, make one escape attempt the moment they arrive, before they settle. Early, not perfect. Just that.",
  },
  {
    belt_level: 'purple',
    area: 'side_control_escape',
    difficulty: 'advanced',
    focus_text:
      "Tonight on bottom side control, fake one escape to make them react, then go the other way. Two-step escape. Just practice the fake.",
  },
  {
    belt_level: 'purple',
    area: 'side_control_escape',
    difficulty: 'advanced',
    focus_text:
      "From bottom side control tonight, escape and go straight into an attack. Don't just recover guard. Escape into offense.",
  },
  {
    belt_level: 'purple',
    area: 'side_control_escape',
    difficulty: 'intermediate',
    focus_text:
      "Tonight when someone has side control, build frames that hold their weight with structure, not muscle. Bones carry the weight. Just that.",
  },
  {
    belt_level: 'purple',
    area: 'back_defense',
    difficulty: 'intermediate',
    focus_text:
      "If someone gets your back tonight, get your hands up to your neck before they get a grip. Hands up early. Just that.",
  },
  {
    belt_level: 'purple',
    area: 'back_defense',
    difficulty: 'advanced',
    focus_text:
      "Tonight when they have your back, escape and end up on top. Don't just survive. Reverse it, one attempt per round.",
  },
  {
    belt_level: 'purple',
    area: 'back_defense',
    difficulty: 'intermediate',
    focus_text:
      "When someone attacks your back tonight, stop the seatbelt grip before the hooks come in. Win the grip, win the position. Just the grip.",
  },
  {
    belt_level: 'purple',
    area: 'back_defense',
    difficulty: 'advanced',
    focus_text:
      "When someone has your back tonight, notice how long it takes you to get your shoulders to the mat. Make it faster each roll. Speed of escape is the focus.",
  },
  {
    belt_level: 'purple',
    area: 'mount_escape',
    difficulty: 'intermediate',
    focus_text:
      "When you're mounted tonight, escape before they get their hands to your collar or neck. Early escape is easy escape. Just that.",
  },
  {
    belt_level: 'purple',
    area: 'mount_escape',
    difficulty: 'advanced',
    focus_text:
      "Tonight from bottom mount, use the bridge as a fake to set up your elbow escape. Bridge to make them base, then shrimp. Two moves, one plan.",
  },
  {
    belt_level: 'purple',
    area: 'mount_escape',
    difficulty: 'advanced',
    focus_text:
      "When someone mounts you tonight, escape into half guard and come straight up to attack. Escape into offense. Just that.",
  },
  {
    belt_level: 'purple',
    area: 'mount_escape',
    difficulty: 'intermediate',
    focus_text:
      "Tonight from bottom mount, keep both elbows tight and your hands near your neck before you try anything. Defense posture first, escape second.",
  },
];
