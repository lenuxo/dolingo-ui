import type { DooPose } from "@/components/ui/doo";

type Copy = readonly [string, string];
export type Scene = { id: DooPose; name: Copy; use: Copy };
function scene(id: DooPose, name: Copy, use: Copy): Scene {
  return { id, name, use };
}

export const mascot = scene("default", ["挥手", "Wave"], ["欢迎新用户，介绍第一课。", "Welcome learners to their first lesson."]);
export const groups = [
  { id: "practice", name: ["课堂练习", "Practice"], items: [
    mascot,
    scene("teaching", ["讲解", "Teaching"], ["讲解新概念，演示操作步骤。", "Introduce a concept or explain a step."]),
    scene("reading", ["阅读", "Reading"], ["阅读短文，查看例句。", "Read a passage or an example."]),
    scene("listening", ["听力", "Listening"], ["播放音频，开始听写练习。", "Play audio or start a listening exercise."]),
    scene("writing", ["书写", "Writing"], ["练习拼写，写下答案。", "Practice spelling or write an answer."]),
  ] },
  { id: "feedback", name: ["答题反馈", "Feedback"], items: [
    scene("thinking", ["思考", "Thinking"], ["给学习者留一点思考时间。", "Give learners a moment to think."]),
    scene("idea", ["提示", "Hint"], ["给出线索，点明解题关键。", "Offer a clue or highlight a key idea."]),
    scene("correct", ["答对了", "Correct"], ["举起对勾牌，确认答案正确。", "Show a check mark for a correct answer."]),
    scene("incorrect", ["答错了", "Incorrect"], ["举起叉号牌，提示答案有误。", "Show a cross for an incorrect answer."]),
    scene("retry", ["再试一次", "Try again"], ["鼓励学习者调整思路，再试一次。", "Encourage another attempt."]),
  ] },
  { id: "journey", name: ["学习旅程", "Journey"], items: [
    scene("celebrating", ["庆祝", "Celebration"], ["庆祝达成目标或解锁成就。", "Celebrate a milestone or a new achievement."]),
    scene("exploring", ["探索", "Exploring"], ["开启新章节，探索新内容。", "Start a chapter or explore a new topic."]),
    scene("streak", ["连胜", "Streak"], ["庆祝连续答对或坚持学习。", "Mark a winning streak or a daily habit."]),
    scene("sleeping", ["休息", "Resting"], ["课间小憩，稍后继续。", "Pause between lessons."]),
    scene("graduating", ["毕业", "Graduation"], ["庆祝完成整个课程。", "Celebrate finishing a course."]),
  ] },
  { id: "interface", name: ["界面状态", "UI states"], items: [
    scene("empty", ["空状态", "Empty"], ["列表为空或没有搜索结果。", "An empty list or a search with no results."]),
    scene("error", ["报错", "Error"], ["操作失败时，说明原因并提供解决办法。", "Explain what went wrong and how to recover."]),
    scene("loading", ["加载中", "Loading"], ["等待内容加载或任务完成。", "Wait for content or a task to finish."]),
  ] },
] as const;
export const scenes = groups.flatMap(group => group.items);

export const pointerHints: Record<DooPose, Copy> = {
  default: ["移动指针，Doo 的眼睛会跟着看。", "Move the pointer to guide Doo’s gaze."],
  teaching: ["在黑板附近移动，试着让教鞭指向不同位置。", "Move across the board to steer the pointer."],
  reading: ["左右移动，Doo 会捧起书来跟读。", "Move side to side and Doo will lift the book and read along."],
  listening: ["轻触或移入，让音符跟着节拍跳动。", "Tap or hover to make the notes bounce to the beat."],
  writing: ["在纸面上移动，带着 Doo 一起运笔。", "Move over the paper to guide the pencil."],
  thinking: ["左右移动，看看 Doo 怎样歪头思考。", "Move side to side to see Doo tilt its head in thought."],
  idea: ["轻触或移入，点亮灵感灯泡。", "Tap or hover to light up the bulb."],
  celebrating: ["轻触或移入，和 Doo 一起跳起来撒彩纸。", "Tap or hover for a jump and a burst of confetti."],
  correct: ["轻触或移入，Doo 会点头举起对勾牌。", "Tap or hover for a nod and a check mark."],
  incorrect: ["轻触或移入，Doo 会摇头晃动叉号牌。", "Tap or hover to see Doo shake its head and the sign."],
  retry: ["轻触或移入，Doo 会蓄力再出发。", "Tap or hover to see Doo spring into action."],
  exploring: ["在 Doo 身上移动，带它一起四处张望。", "Move over Doo to help it look around."],
  streak: ["移动指针，给飞行中的 Doo 加速。", "Move over Doo to boost the rocket."],
  sleeping: ["轻触或移入，尾巴会轻轻动一下。", "Tap or hover for a sleepy tail twitch."],
  graduating: ["轻触或移入，Doo 会举起证书、晃动学士帽。", "Tap or hover to lift the diploma and tip the cap."],
  empty: ["在盒子上方移动，Doo 会探出头来。", "Move over the box and Doo will peek out."],
  error: ["轻触或移入，Doo 会吓一跳，警告标志也会闪动。", "Tap or hover to startle Doo and pulse the warning sign."],
  loading: ["轻触或移入，让加载环多转一圈。", "Tap or hover to give the ring an extra spin."],
};
