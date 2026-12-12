// Only classify familiar expressions. Never send the user's text as an event label.
export const MISSING_YOU = ["我想你", "我想你了", "好想你", "想你", "想你了", "好想你呀", "我好想你", "我很想你", "我好想你了", "我想念你"];

export function quoteIntent(text: string) {
  const value = text.trim().replace(/[，。！!？?]+$/, "");
  if (MISSING_YOU.includes(value) || value === "思念") return "missing";
  if (/^(我爱你|我喜欢你|表白|我想和你一辈子在一起|我暗恋你很久了|有点心动念念不忘)$/.test(value)) return "love";
  if (/^(你真好看|你好漂亮|你好美)$/.test(value)) return "beauty";
  if (/上班|内卷|太卷|躺平/.test(value)) return "work";
  return "other";
}
