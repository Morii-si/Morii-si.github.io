export type Photo = {
  id: string;
  title: string;
  tag: string;
  image: string;
  rotation: number;
  pin: string;
  note: string;
  location: string;
};

export const defaultPhotos: Photo[] = [
  { id: "park", title: "Autumn Walk", tag: "A LITTLE SUNSHINE", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85", rotation: -2, pin: "#3b82f6", note: "在树影和风里，把忙碌重新折叠成轻盈的一天。", location: "Shanghai · Autumn" },
  { id: "match", title: "Match Night", tag: "HALA MADRID", image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=900&q=85", rotation: 3, pin: "#ef4444", note: "深夜比赛、旧球衣与一声 Hala Madrid。", location: "Home · Match Night" },
  { id: "lawn", title: "Green Pause", tag: "SLOW AFTERNOON", image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=900&q=85", rotation: -1, pin: "#eab308", note: "偶尔停在草地上，也是在为下一段路蓄力。", location: "Campus Lawn" },
  { id: "mountain", title: "Scenic Route", tag: "KEEP LOOKING", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85", rotation: 2, pin: "#3b82f6", note: "喜欢绕远路，因为风景常常藏在计划之外。", location: "Somewhere Outside" },
  { id: "cibao", title: "Cibao", tag: "MOMO'S HAPPY DAY", image: "https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?auto=format&fit=crop&w=900&q=85", rotation: -3, pin: "#ef4444", note: "五岁的小比熊瓷宝，是家里最柔软的主编。", location: "Home · With Cibao" },
];
