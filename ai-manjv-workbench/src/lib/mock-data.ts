import { AssetItem, ProjectCard, ShotItem } from "@/lib/types";

export const projectCards: ProjectCard[] = [
  {
    id: "proj-campus-rise",
    title: "被看不起的穷学生逆袭",
    sourceType: "novel",
    stage: "分镜",
    updatedAt: "刚刚",
    duration: "60 秒",
    style: "国漫爽文",
    status: "正常",
  },
  {
    id: "proj-love-conflict",
    title: "办公室隐婚反转",
    sourceType: "script",
    stage: "资产中心",
    updatedAt: "12 分钟前",
    duration: "45 秒",
    style: "轻熟恋爱",
    status: "有风险",
  },
  {
    id: "proj-school-hook",
    title: "高三教室的一封录取通知书",
    sourceType: "idea",
    stage: "解析预览",
    updatedAt: "28 分钟前",
    duration: "30 秒",
    style: "青春反转",
    status: "生成中",
  },
];

export const characters: AssetItem[] = [
  {
    id: "char-1",
    name: "林晚",
    type: "主角",
    desc: "17岁女生，黑长发，校服外套略旧，隐忍但有韧劲",
    locked: true,
    usageCount: 8,
  },
  {
    id: "char-2",
    name: "周雯",
    type: "对立角色",
    desc: "妆容精致，语气刻薄，带优越感",
    usageCount: 5,
  },
  {
    id: "char-3",
    name: "班主任",
    type: "配角",
    desc: "三十多岁，严肃但内心偏向公正",
    usageCount: 3,
  },
];

export const locations: AssetItem[] = [
  {
    id: "loc-1",
    name: "高三二班教室",
    type: "校园场景",
    desc: "旧式教室，靠窗一排阳光偏冷，黑板略磨损",
    locked: true,
    usageCount: 6,
  },
  {
    id: "loc-2",
    name: "成绩公布栏",
    type: "校园场景",
    desc: "走廊公告区，人群拥挤，玻璃反光明显",
    usageCount: 2,
  },
  {
    id: "loc-3",
    name: "主角家客厅",
    type: "家庭场景",
    desc: "老旧沙发、暖黄灯光、木质茶几、墙上旧挂钟",
    usageCount: 2,
  },
];

export const props: AssetItem[] = [
  {
    id: "prop-1",
    name: "成绩单",
    type: "关键道具",
    desc: "白底红章，折痕明显，决定剧情反转",
    isKey: true,
    usageCount: 4,
    locked: true,
  },
  {
    id: "prop-2",
    name: "录取通知书",
    type: "关键道具",
    desc: "白色信封配金色边框，红色校徽突出",
    isKey: true,
    usageCount: 2,
  },
  {
    id: "prop-3",
    name: "旧书包",
    type: "角色物品",
    desc: "洗到发白的深蓝书包，拉链有磨损",
    owner: "林晚",
    usageCount: 5,
  },
];

export const shots: ShotItem[] = [
  {
    id: "shot-1",
    index: 1,
    title: "嘲笑开始",
    durationMs: 3200,
    visual: "教室近景，林晚低头站着，四周同学投来轻蔑目光",
    dialogue: "就她？也配考第一？",
    scene: "高三二班教室",
    characters: ["林晚", "周雯"],
    props: ["旧书包"],
    consistency: { character: "green", scene: "green", prop: "yellow" },
  },
  {
    id: "shot-2",
    index: 2,
    title: "成绩翻转",
    durationMs: 2800,
    visual: "特写镜头对准成绩单，镜头快速推进到名字和分数",
    dialogue: "全校第一，林晚。",
    scene: "高三二班教室",
    characters: ["林晚", "班主任"],
    props: ["成绩单"],
    consistency: { character: "green", scene: "green", prop: "green" },
  },
  {
    id: "shot-3",
    index: 3,
    title: "走廊围观",
    durationMs: 3500,
    visual: "成绩公布栏前人群拥挤，周雯表情僵住",
    dialogue: "怎么可能……",
    scene: "成绩公布栏",
    characters: ["周雯", "林晚"],
    props: ["成绩单"],
    consistency: { character: "yellow", scene: "green", prop: "green" },
  },
];
