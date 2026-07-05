# MVP 补充设计文档：Tuimiz Random Animal Generator 内页

## 1. 页面目标

在 Random Animal Generator 网站中新增一个内页，用于承接以下搜索词：

* tuimiz random animal generator
* tuimiz animal generator
* tuimiz random animal prompt generator
* random hybrid animal generator
* random creature generator
* random animal parts generator
* random animal drawing prompt generator

该页面核心不是生成真实动物，而是生成一个“由不同动物部件组合而成的混合生物”，主要用于：

* 绘画挑战
* 生物设计灵感
* DnD / TTRPG 怪物灵感
* OC / furry / creature design
* 社交媒体挑战
* 趣味随机组合

---

## 2. 页面定位

页面建议定位为：

> A Tuimiz-style random animal generator that creates funny hybrid creature prompts by mixing animal body parts such as base, head, ears, eyes, legs, tail, coat, color, and extra features.

注意：不要声称这是 Tuimiz 官方工具。

页面底部或工具说明中添加 disclaimer：

```txt
This is an unofficial fan-made random animal prompt tool inspired by body-part creature generators. It is not affiliated with Tuimiz.
```

---

## 3. 推荐 URL

首选：

```txt
/tuimiz-random-animal-generator
```

也可以增加一个更泛化的页面作为后续主承接页：

```txt
/random-hybrid-animal-generator
```

MVP 阶段建议先做：

```txt
/tuimiz-random-animal-generator
```

后续如果页面有流量，再考虑把 `/random-hybrid-animal-generator` 做成更大的独立页。

---

## 4. 推荐 SEO 信息

### Title

```txt
Tuimiz Random Animal Generator - Create Random Hybrid Animal Prompts
```

### Meta Description

```txt
Use this Tuimiz-style random animal generator to create random hybrid animal prompts with body parts, colors, coats, tails, ears, legs, and extra creature features.
```

### H1

```txt
Tuimiz Random Animal Generator
```

### 首屏副标题

```txt
Generate a random hybrid animal prompt by mixing body parts, colors, coats, tails, and extra features. Great for drawing challenges, creature design, and fun animal ideas.
```

---

## 5. 页面核心功能

该页面首屏必须直接展示生成器。

用户可以：

1. 点击单个部件按钮，随机生成某一项
2. 点击 Generate All，一次生成完整混合动物
3. 点击 Clear 清空结果
4. 点击 Copy Prompt 复制完整提示词
5. 点击 Generate Again 重新生成全部
6. 可选：锁定某些部件，只重新生成未锁定部分

MVP 第一版必须支持：

* Generate All
* Clear
* Copy Prompt
* 单独随机每个部件

锁定功能可以后续再做。

---

## 6. 随机部件字段

建议包含 11 个字段：

```txt
Base
Head
Ears
Eyes
Nose
Legs
Feet
Tail
Coat
Color
Extra
```

每个字段含义：

### Base

动物主体。

示例：

```txt
fox
wolf
bobcat
capybara
red panda
raccoon
otter
deer
horse
rabbit
kangaroo
bear
lemur
goat
snow leopard
```

### Head

头部来源。

示例：

```txt
tiger
eagle
tortoise
frog
owl
shark
chicken
crocodile
axolotl
panda
hyena
seal
gecko
parrot
bat
```

### Ears

耳朵特征。

示例：

```txt
fennec fox ears
rabbit ears
lynx ears
mouse ears
deer ears
bear ears
bat ears
cat ears
goat ears
kangaroo ears
```

### Eyes

眼睛特征。

示例：

```txt
owl eyes
goat eyes
cat eyes
frog eyes
chameleon eyes
snake eyes
lemur eyes
eagle eyes
deer eyes
moth eyes
```

### Nose

鼻子或吻部。

示例：

```txt
dog nose
pig snout
elephant trunk
tapir nose
rabbit nose
seal nose
bear nose
anteater snout
horse muzzle
fox muzzle
```

### Legs

腿部特征。

示例：

```txt
deer legs
frog legs
horse legs
kangaroo legs
spider legs
crab legs
tiger legs
goat legs
ostrich legs
lizard legs
```

### Feet

脚部特征。

示例：

```txt
duck feet
cat paws
wolf paws
horse hooves
goat hooves
gecko feet
frog feet
bear paws
otter feet
bird claws
```

### Tail

尾巴特征。

示例：

```txt
fox tail
scorpion tail
peacock tail
lizard tail
monkey tail
raccoon tail
horse tail
squirrel tail
crocodile tail
fish tail
```

### Coat

皮毛、羽毛或表面质感。

示例：

```txt
striped fur
spotted fur
fluffy coat
scaly skin
feathery coat
smooth skin
woolly coat
armored shell
shiny scales
patchy fur
```

### Color

颜色。

示例：

```txt
golden
black and white
orange
snow white
deep blue
emerald green
rose pink
sand brown
silver gray
lavender
red and black
cream
```

### Extra

额外特征。

示例：

```txt
tiny antlers
small wings
glowing spots
long whiskers
back spikes
a shell
horns
a mane
bioluminescent markings
webbed fins
leaf-like patterns
dragon-like frills
```

---

## 7. 数据结构设计

新建文件：

```txt
/src/data/creatureParts.ts
```

数据结构：

```ts
export type CreaturePartKey =
  | "base"
  | "head"
  | "ears"
  | "eyes"
  | "nose"
  | "legs"
  | "feet"
  | "tail"
  | "coat"
  | "color"
  | "extra";

export interface CreatureParts {
  base: string;
  head: string;
  ears: string;
  eyes: string;
  nose: string;
  legs: string;
  feet: string;
  tail: string;
  coat: string;
  color: string;
  extra: string;
}

export const creaturePartPools: Record<CreaturePartKey, string[]> = {
  base: [
    "fox",
    "wolf",
    "bobcat",
    "capybara",
    "red panda",
    "raccoon",
    "otter",
    "deer",
    "horse",
    "rabbit",
    "kangaroo",
    "bear",
    "lemur",
    "goat",
    "snow leopard"
  ],
  head: [
    "tiger",
    "eagle",
    "tortoise",
    "frog",
    "owl",
    "shark",
    "chicken",
    "crocodile",
    "axolotl",
    "panda",
    "hyena",
    "seal",
    "gecko",
    "parrot",
    "bat"
  ],
  ears: [
    "fennec fox ears",
    "rabbit ears",
    "lynx ears",
    "mouse ears",
    "deer ears",
    "bear ears",
    "bat ears",
    "cat ears",
    "goat ears",
    "kangaroo ears"
  ],
  eyes: [
    "owl eyes",
    "goat eyes",
    "cat eyes",
    "frog eyes",
    "chameleon eyes",
    "snake eyes",
    "lemur eyes",
    "eagle eyes",
    "deer eyes",
    "moth eyes"
  ],
  nose: [
    "dog nose",
    "pig snout",
    "elephant trunk",
    "tapir nose",
    "rabbit nose",
    "seal nose",
    "bear nose",
    "anteater snout",
    "horse muzzle",
    "fox muzzle"
  ],
  legs: [
    "deer legs",
    "frog legs",
    "horse legs",
    "kangaroo legs",
    "spider legs",
    "crab legs",
    "tiger legs",
    "goat legs",
    "ostrich legs",
    "lizard legs"
  ],
  feet: [
    "duck feet",
    "cat paws",
    "wolf paws",
    "horse hooves",
    "goat hooves",
    "gecko feet",
    "frog feet",
    "bear paws",
    "otter feet",
    "bird claws"
  ],
  tail: [
    "fox tail",
    "scorpion tail",
    "peacock tail",
    "lizard tail",
    "monkey tail",
    "raccoon tail",
    "horse tail",
    "squirrel tail",
    "crocodile tail",
    "fish tail"
  ],
  coat: [
    "striped fur",
    "spotted fur",
    "fluffy coat",
    "scaly skin",
    "feathery coat",
    "smooth skin",
    "woolly coat",
    "armored shell",
    "shiny scales",
    "patchy fur"
  ],
  color: [
    "golden",
    "black and white",
    "orange",
    "snow white",
    "deep blue",
    "emerald green",
    "rose pink",
    "sand brown",
    "silver gray",
    "lavender",
    "red and black",
    "cream"
  ],
  extra: [
    "tiny antlers",
    "small wings",
    "glowing spots",
    "long whiskers",
    "back spikes",
    "a shell",
    "horns",
    "a mane",
    "bioluminescent markings",
    "webbed fins",
    "leaf-like patterns",
    "dragon-like frills"
  ]
};
```

---

## 8. 随机逻辑

新建文件：

```txt
/src/lib/creatureGenerator.ts
```

代码：

```ts
import {
  CreaturePartKey,
  CreatureParts,
  creaturePartPools
} from "@/data/creatureParts";

export function getRandomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function generateCreaturePart(key: CreaturePartKey): string {
  return getRandomItem(creaturePartPools[key]);
}

export function generateFullCreature(): CreatureParts {
  return {
    base: generateCreaturePart("base"),
    head: generateCreaturePart("head"),
    ears: generateCreaturePart("ears"),
    eyes: generateCreaturePart("eyes"),
    nose: generateCreaturePart("nose"),
    legs: generateCreaturePart("legs"),
    feet: generateCreaturePart("feet"),
    tail: generateCreaturePart("tail"),
    coat: generateCreaturePart("coat"),
    color: generateCreaturePart("color"),
    extra: generateCreaturePart("extra")
  };
}

export function buildCreaturePrompt(parts: CreatureParts): string {
  return `A ${parts.color} hybrid animal with a ${parts.base} body, ${parts.head} head, ${parts.ears}, ${parts.eyes}, ${parts.nose}, ${parts.legs}, ${parts.feet}, ${parts.tail}, ${parts.coat}, and ${parts.extra}.`;
}
```

---

## 9. 页面组件结构

建议新增：

```txt
/src/app/tuimiz-random-animal-generator/page.tsx
/src/components/TuimizCreatureGenerator.tsx
/src/components/CreaturePartButton.tsx
/src/components/CreatureResultCard.tsx
/src/components/CopyPromptButton.tsx
```

页面结构：

```txt
Header
Hero
TuimizCreatureGenerator
How It Works
Drawing Challenge Ideas
Use Cases
FAQ
Disclaimer
Footer
```

---

## 10. 工具 UI 设计

首屏布局：

```txt
H1: Tuimiz Random Animal Generator

Subtitle:
Create a random hybrid animal by mixing body parts, colors, coats, tails, and extra features.

[Generate All]
[Clear]
[Copy Prompt]

Result Card:
Base: fox
Head: owl
Ears: rabbit ears
Eyes: snake eyes
Nose: tapir nose
Legs: deer legs
Feet: duck feet
Tail: scorpion tail
Coat: fluffy coat
Color: emerald green
Extra: tiny antlers

Final Prompt:
A emerald green hybrid animal with a fox body, owl head, rabbit ears, snake eyes, tapir nose, deer legs, duck feet, scorpion tail, fluffy coat, and tiny antlers.
```

每个部件旁边有单独按钮：

```txt
[Randomize Base]
[Randomize Head]
[Randomize Ears]
...
```

---

## 11. 交互要求

### Generate All

点击后一次生成全部字段。

### 单项随机

点击某个字段按钮，只更新该字段。

### Clear

清空全部字段，恢复默认状态。

默认状态：

```txt
Base: Click to generate
Head: Click to generate
Ears: Click to generate
...
```

### Copy Prompt

当所有字段都有值时，复制完整 prompt。

复制成功显示：

```txt
Copied!
```

如果字段未完整，提示：

```txt
Generate all parts before copying the prompt.
```

---

## 12. 页面 SEO 内容

工具下方添加 500–800 词内容即可，不要太长。

推荐 H2：

```txt
What Is a Tuimiz Random Animal Generator?
```

内容方向：

```txt
A Tuimiz-style random animal generator creates a creature prompt by mixing different animal body parts. Instead of choosing only one real animal, it combines a base body, head, ears, eyes, legs, tail, coat, color, and extra features to create a strange, cute, funny, or fantasy-inspired hybrid animal.
```

推荐 H2：

```txt
How to Use This Random Animal Prompt Generator
```

内容：

```txt
1. Click Generate All to create a complete hybrid animal.
2. Randomize individual body parts if you want to change only one feature.
3. Copy the final prompt.
4. Use the result as a drawing challenge, creature design idea, or character prompt.
```

推荐 H2：

```txt
Fun Ways to Use Random Hybrid Animals
```

内容方向：

* Draw the generated creature
* Create a fantasy animal species
* Use it as a DnD monster idea
* Make a social media drawing challenge
* Design a cute sticker character
* Write a short story about the creature

---

## 13. FAQ

### Is this the official Tuimiz Random Animal Generator?

No. This is an unofficial fan-made random animal prompt tool inspired by body-part creature generators. It is not affiliated with Tuimiz.

### What does this generator create?

It creates a random hybrid animal prompt by combining body parts such as base, head, ears, eyes, nose, legs, feet, tail, coat, color, and extra features.

### Can I use this for drawing ideas?

Yes. This tool is designed for artists, students, character designers, and anyone who wants a random creature drawing prompt.

### Can I randomize only one body part?

Yes. You can generate a full creature or randomize individual parts one by one.

### Is this tool free?

Yes. The tool is free to use and does not require sign-up.

### Can I use the generated prompt with an AI image generator?

Yes. You can copy the generated prompt and use it as inspiration for AI image generation, drawing, writing, or game design.

---

## 14. FAQ Schema

添加 FAQPage 结构化数据：

```ts
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is this the official Tuimiz Random Animal Generator?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. This is an unofficial fan-made random animal prompt tool inspired by body-part creature generators. It is not affiliated with Tuimiz."
      }
    },
    {
      "@type": "Question",
      "name": "What does this generator create?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It creates a random hybrid animal prompt by combining body parts such as base, head, ears, eyes, nose, legs, feet, tail, coat, color, and extra features."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use this for drawing ideas?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. This tool is designed for artists, students, character designers, and anyone who wants a random creature drawing prompt."
      }
    }
  ]
};
```

---

## 15. 内链设计

首页 Random Animal Generator 增加模块：

```txt
Want something more creative?
Try our Tuimiz-style Random Animal Generator to create funny hybrid animal prompts by mixing body parts, colors, coats, tails, and extra features.
```

按钮：

```txt
Try Tuimiz Random Animal Generator
```

链接到：

```txt
/tuimiz-random-animal-generator
```

Tuimiz 内页也要反向链接首页：

```txt
Want real animals instead?
Use our Random Animal Generator to discover real animals with pictures, categories, and facts.
```

链接到：

```txt
/
```

---

## 16. MVP 页面数量

MVP 建议只做 2 个页面：

### 1. 首页 `/`

主关键词：

```txt
random animal generator
```

功能：

```txt
随机真实动物 + 图片 + 分类 + 简介 + facts
```

### 2. 内页 `/tuimiz-random-animal-generator`

主关键词：

```txt
tuimiz random animal generator
```

功能：

```txt
随机混合动物部件 + drawing prompt + copy prompt
```

这两个页面的搜索意图不同，不会互相冲突。

---

## 17. 导航设计

Header 可以很简单：

```txt
Random Animal Generator
Tuimiz Generator
Animal Wheel
Drawing Prompts
```

MVP 阶段如果只做两个页面，导航可以是：

```txt
Random Animals
Tuimiz Generator
```

Footer：

```txt
Random Animal Generator
Tuimiz Random Animal Generator
Random Hybrid Animal Generator
Random Animal Drawing Prompt
```

其中未上线页面可以先不放，避免空链接。

---

## 18. MVP 验收标准

完成后需要满足：

1. `/tuimiz-random-animal-generator` 页面可访问
2. 页面 title、description、H1 正确
3. 首屏直接展示生成器
4. 支持 Generate All
5. 支持单独随机 Base、Head、Ears、Eyes、Nose、Legs、Feet、Tail、Coat、Color、Extra
6. 支持 Clear
7. 支持 Copy Prompt
8. 生成结果可以组成完整英文 prompt
9. 页面有 FAQ
10. 页面有 FAQ Schema
11. 页面有 disclaimer，说明不是 Tuimiz 官方工具
12. 页面移动端布局正常
13. 首页和该内页互相内链
14. 不复制 Tuimiz 原站图片、文案、完整数据
15. 使用自建动物部件数据池
16. 不需要登录、数据库、支付、AI 生图

---

## 19. 最终开发指令

请在现有 Random Animal Generator MVP 中新增一个页面：

```txt
/tuimiz-random-animal-generator
```

该页面用于创建 Tuimiz-style random animal prompt generator。

开发要求：

* 使用 Next.js + TypeScript + Tailwind CSS
* 页面首屏直接展示可交互生成器
* 支持 Generate All、Clear、Copy Prompt
* 支持单独随机每一个动物部件
* 部件包括 Base、Head、Ears、Eyes、Nose、Legs、Feet、Tail、Coat、Color、Extra
* 使用本地静态数据池，不使用数据库
* 不复制 Tuimiz 原站图片、文案、完整数据
* 页面添加 disclaimer，说明不是 Tuimiz 官方工具
* 添加 SEO title、meta description、FAQ、FAQ Schema
* 首页和该页面互相内链
* 移动端优先
* UI 风格保持 playful、clean、creative、drawing challenge
