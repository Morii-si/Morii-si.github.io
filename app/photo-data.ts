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
  { id: "park", title: "Autumn Walk", tag: "A LITTLE SUNSHINE", image: "/migrated/cover/cover-01.webp", rotation: -2, pin: "#3b82f6", note: "在树影和风里，把忙碌重新折叠成轻盈的一天。", location: "Shanghai · Autumn" },
  { id: "match", title: "Match Night", tag: "HALA MADRID", image: "/migrated/cover/cover-02.webp", rotation: 3, pin: "#ef4444", note: "深夜比赛、旧球衣与一声 Hala Madrid。", location: "Home · Match Night" },
  { id: "lawn", title: "Green Pause", tag: "SLOW AFTERNOON", image: "/migrated/cover/cover-03.webp", rotation: -1, pin: "#eab308", note: "偶尔停在草地上，也是在为下一段路蓄力。", location: "Campus Lawn" },
  { id: "mountain", title: "Scenic Route", tag: "KEEP LOOKING", image: "/migrated/cover/cover-04.webp", rotation: 2, pin: "#3b82f6", note: "喜欢绕远路，因为风景常常藏在计划之外。", location: "Somewhere Outside" },
  { id: "cibao", title: "Cibao", tag: "MOMO'S HAPPY DAY", image: "/migrated/cover/cover-05.webp", rotation: -3, pin: "#ef4444", note: "五岁的小比熊瓷宝，是家里最柔软的主编。", location: "Home · With Cibao" },
];
