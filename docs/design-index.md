# Random Animal Generator 工具网站开发设计文档

## 1. 项目目标

开发一个面向英文 SEO 流量的在线工具网站，核心关键词为：

**Random Animal Generator**

网站核心功能是：用户点击按钮后，随机生成一个或多个动物，并展示动物名称、图片、分类、简介和有趣事实。

页面应以“工具优先”为核心，首屏直接可用，避免做成纯文章页。

---

## 2. 核心搜索意图

用户搜索 **random animal generator** 时，主要需求是：

1. 快速生成一个随机动物
2. 获得动物图片和名称
3. 用于绘画灵感、课堂活动、小游戏、随机选择、儿童学习
4. 可以按动物类别筛选，例如 mammals、birds、fish、reptiles
5. 可以一次生成多个动物

因此页面首屏必须直接展示生成器，而不是长篇介绍。

---

## 3. 页面定位

首页定位：

> A simple random animal generator that helps users discover random animals with pictures, facts, categories, and drawing ideas.

推荐首页标题：

```txt
Random Animal Generator - Generate Random Animals with Pictures
```

推荐 meta description：

```txt
Use this free random animal generator to discover random animals with pictures, facts, categories, and fun ideas for drawing, games, classrooms, and learning.
```

---

## 4. 技术栈建议

使用：

* Next.js 14+ / 15+
* TypeScript
* Tailwind CSS
* App Router
* 静态 JSON 数据
* 本地图片或远程图片 URL
* 无需登录
* 无需数据库，MVP 阶段使用 JSON 文件即可

推荐目录结构：

```txt
/src
  /app
    /page.tsx
    /animals/page.tsx
    /random-animal-wheel/page.tsx
    /random-animal-drawing-prompt/page.tsx
  /components
    AnimalGenerator.tsx
    AnimalCard.tsx
    AnimalFilters.tsx
    AnimalGrid.tsx
    FAQSection.tsx
    SeoContent.tsx
  /data
    animals.ts
  /lib
    random.ts
    animalUtils.ts
  /types
    animal.ts
```

---

## 5. MVP 功能范围

### 5.1 首页随机动物生成器

首页首屏包含：

* 页面标题：Random Animal Generator
* 简短说明
* 动物生成区域
* Generate Random Animal 按钮
* Generate 5 Animals 按钮
* 分类筛选
* 结果卡片

首屏文案示例：

```txt
Generate random animals instantly with pictures, facts, and categories. Great for drawing ideas, classroom activities, games, and animal discovery.
```

按钮文案：

```txt
Generate Random Animal
Generate 5 Animals
Generate 10 Animals
```

---

## 6. 动物数据结构

MVP 阶段先准备 150–300 个动物数据。

`/src/types/animal.ts`

```ts
export type AnimalCategory =
  | "Mammal"
  | "Bird"
  | "Fish"
  | "Reptile"
  | "Amphibian"
  | "Insect"
  | "Sea Animal"
  | "Farm Animal"
  | "Wild Animal"
  | "Pet";

export interface Animal {
  id: string;
  name: string;
  slug: string;
  category: AnimalCategory[];
  image: string;
  shortDescription: string;
  habitat: string;
  diet: string;
  funFact: string;
  difficulty?: "Common" | "Uncommon" | "Rare";
  isCute?: boolean;
  isScary?: boolean;
  isPopular?: boolean;
}
```

数据示例：

```ts
export const animals: Animal[] = [
  {
    id: "lion",
    name: "Lion",
    slug: "lion",
    category: ["Mammal", "Wild Animal"],
    image: "/animals/lion.jpg",
    shortDescription: "A large wild cat known for its mane and powerful roar.",
    habitat: "Grasslands and savannas",
    diet: "Carnivore",
    funFact: "Lions are the only big cats that live in social groups called prides.",
    difficulty: "Common",
    isPopular: true
  },
  {
    id: "penguin",
    name: "Penguin",
    slug: "penguin",
    category: ["Bird", "Sea Animal"],
    image: "/animals/penguin.jpg",
    shortDescription: "A flightless bird that swims expertly in cold ocean waters.",
    habitat: "Coastal areas and icy regions",
    diet: "Fish and krill",
    funFact: "Penguins use their wings like flippers to swim underwater.",
    difficulty: "Common",
    isCute: true,
    isPopular: true
  }
];
```

---

## 7. 随机逻辑

### 7.1 单个随机动物

```ts
export function getRandomAnimal(animals: Animal[]): Animal {
  const index = Math.floor(Math.random() * animals.length);
  return animals[index];
}
```

### 7.2 多个随机动物

要求不能重复。

```ts
export function getRandomAnimals(animals: Animal[], count: number): Animal[] {
  const shuffled = [...animals].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
```

### 7.3 按分类随机

```ts
export function filterAnimalsByCategory(
  animals: Animal[],
  category: string
): Animal[] {
  if (category === "All") return animals;
  return animals.filter((animal) => animal.category.includes(category as any));
}
```

---

## 8. 首页 UI 结构

首页页面结构：

```txt
Header
Hero + Generator
Category Filters
Generated Animal Results
Popular Animal Categories
How to Use
Use Cases
Animal Facts Section
FAQ
Footer
```

---

## 9. 组件设计

### 9.1 AnimalGenerator 组件

功能：

* 管理当前生成结果
* 支持生成 1 / 5 / 10 个动物
* 支持按分类筛选
* 支持重新生成
* 支持复制动物名称
* 支持清空结果

状态：

```ts
const [selectedCategory, setSelectedCategory] = useState("All");
const [generatedAnimals, setGeneratedAnimals] = useState<Animal[]>([]);
const [count, setCount] = useState(1);
```

按钮：

```txt
Generate
Generate Again
Copy Name
```

---

### 9.2 AnimalCard 组件

每张动物卡片展示：

* 动物图片
* 动物名称
* 分类标签
* 简短描述
* Habitat
* Diet
* Fun Fact
* Copy 按钮

卡片布局：

```txt
[Image]
Animal Name
Category Tags
Short Description
Habitat: xxx
Diet: xxx
Fun Fact: xxx
[Copy Animal Name]
```

---

### 9.3 AnimalFilters 组件

分类筛选项：

```txt
All
Mammals
Birds
Fish
Reptiles
Amphibians
Insects
Sea Animals
Farm Animals
Wild Animals
Pets
```

---

## 10. 首页 SEO 内容

工具下方添加 600–1000 词左右的 SEO 内容，但不要影响首屏体验。

推荐 H2：

```txt
What Is a Random Animal Generator?
```

内容方向：

```txt
A random animal generator is a simple tool that picks animals at random from a large animal list. You can use it to discover new animals, get drawing ideas, create classroom activities, play guessing games, or choose an animal for a story or character.
```

推荐 H2：

```txt
How to Use the Random Animal Generator
```

步骤：

```txt
1. Choose a category or keep it set to all animals.
2. Select how many animals you want to generate.
3. Click the generate button.
4. View the animal name, picture, category, and fun fact.
5. Click again to generate a new result.
```

推荐 H2：

```txt
Fun Ways to Use Random Animals
```

内容包括：

* Drawing prompts
* Classroom games
* Animal guessing games
* Story character ideas
* Kids learning activities
* Party games
* Random animal challenges

---

## 11. FAQ 设计

首页 FAQ 建议：

### What is a random animal generator?

A random animal generator is a tool that randomly selects animals from a list and shows their names, pictures, categories, and facts.

### Can I generate multiple random animals?

Yes. You can generate one animal or several animals at once, such as 5 or 10 animals.

### Can I choose a specific animal category?

Yes. You can filter by mammals, birds, fish, reptiles, amphibians, insects, sea animals, farm animals, wild animals, and pets.

### Is this random animal generator free?

Yes. The tool is free to use and does not require sign-up.

### Can I use this for drawing ideas?

Yes. This tool is useful for artists, students, and kids who need random animal drawing prompts.

### Can teachers use this in class?

Yes. Teachers can use it for classroom activities, animal lessons, guessing games, and creative writing prompts.

---

## 12. 结构化数据

添加 FAQ Schema。

```ts
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is a random animal generator?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A random animal generator is a tool that randomly selects animals from a list and shows their names, pictures, categories, and facts."
      }
    },
    {
      "@type": "Question",
      "name": "Can I generate multiple random animals?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can generate one animal or several animals at once, such as 5 or 10 animals."
      }
    }
  ]
};
```

同时可以添加 WebApplication Schema：

```ts
const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Random Animal Generator",
  "applicationCategory": "UtilityApplication",
  "operatingSystem": "All",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  }
};
```

---

## 13. 推荐页面扩展

MVP 首页上线后，可扩展以下内页：

### 13.1 `/random-animal-wheel`

关键词：

```txt
random animal wheel
animal wheel
spin the animal wheel
```

功能：

* 转盘随机动物
* 点击 Spin
* 转盘动画
* 适合课堂、派对、小游戏

---

### 13.2 `/random-animal-drawing-prompt`

关键词：

```txt
random animal drawing prompt
random animal to draw
what animal should I draw
```

功能：

* 随机动物
* 随机姿势
* 随机场景
* 随机风格

示例结果：

```txt
Draw a sleepy red panda sitting under a cherry blossom tree in a cartoon style.
```

数据结构：

```ts
const poses = ["sleeping", "running", "jumping", "eating", "dancing"];
const scenes = ["in a forest", "under the sea", "on a mountain", "in a city"];
const styles = ["cartoon style", "realistic style", "cute sticker style"];
```

---

### 13.3 `/random-pet-generator`

关键词：

```txt
random pet generator
random pet picker
```

只生成适合宠物相关的动物：

* Dog
* Cat
* Rabbit
* Hamster
* Parrot
* Turtle
* Goldfish
* Guinea Pig

---

### 13.4 `/random-sea-animal-generator`

关键词：

```txt
random sea animal generator
random ocean animal
```

只生成海洋动物：

* Shark
* Dolphin
* Whale
* Octopus
* Jellyfish
* Seahorse
* Crab
* Sea Turtle

---

### 13.5 `/random-zoo-animal-generator`

关键词：

```txt
random zoo animal generator
random zoo animal
```

只生成动物园常见动物：

* Lion
* Tiger
* Elephant
* Giraffe
* Zebra
* Gorilla
* Panda
* Penguin

---

## 14. 图片策略

MVP 可选方案：

### 方案 A：使用本地图片

优点：

* 加载快
* 稳定
* 不依赖第三方
* SEO 更可控

缺点：

* 需要准备图片资源

建议：

```txt
/public/animals/lion.jpg
/public/animals/tiger.jpg
/public/animals/penguin.jpg
```

图片比例建议：

```txt
4:3 或 1:1
```

推荐优先使用 4:3，因为卡片展示更自然。

---

### 方案 B：使用远程图片 URL

优点：

* 开发快
* 不占服务器空间

缺点：

* 可能失效
* 加载速度不可控
* 版权风险更高

MVP 更推荐方案 A。

---

## 15. UI 风格建议

整体风格：

* 清爽
* 适合儿童、老师、普通用户
* 不要太严肃
* 工具感强
* 移动端优先

配色建议：

```txt
背景：#F8FAF5
主色：#4F8A5B
辅助色：#F2C94C
文字：#1F2933
卡片：#FFFFFF
```

视觉关键词：

```txt
friendly
playful
clean
educational
simple
```

---

## 16. 移动端体验

移动端首屏必须包含：

```txt
标题
一句说明
Generate 按钮
结果卡片
```

避免移动端首屏被大段 SEO 内容占满。

移动端布局：

```txt
单列卡片
按钮全宽
筛选项横向滚动
图片自适应
```

---

## 17. 交互细节

### 17.1 生成动画

点击 Generate 后，可以有轻微 loading 效果：

```txt
Finding a random animal...
```

不需要真实请求，300ms 后展示结果即可。

### 17.2 复制反馈

用户点击 Copy 后显示：

```txt
Copied!
```

### 17.3 空结果处理

如果某分类没有动物，显示：

```txt
No animals found in this category. Try another one.
```

---

## 18. 性能要求

* 首页首屏加载快
* 图片使用 Next.js Image 组件
* 图片添加 alt
* 数据静态加载
* 不使用大型 UI 库
* 不使用复杂状态管理
* Lighthouse Performance 目标：90+
* 移动端体验优先

图片 alt 示例：

```txt
Lion - random animal generated by Random Animal Generator
```

---

## 19. SEO 要求

### 19.1 首页关键词

主关键词：

```txt
random animal generator
```

副关键词：

```txt
random animal picker
random animal selector
generate random animals
random animal with picture
random animal facts
random animal generator for kids
random animal drawing ideas
```

### 19.2 H1

```txt
Random Animal Generator
```

页面只允许一个 H1。

### 19.3 推荐 H2

```txt
Generate Random Animals with Pictures
What Is a Random Animal Generator?
How to Use This Random Animal Generator
Animal Categories You Can Generate
Fun Ways to Use Random Animals
Random Animal Generator FAQ
```

### 19.4 URL

首页：

```txt
/
```

不要把首页做成：

```txt
/random-animal-generator
```

如果网站只做这个工具，首页直接承接主词。

---

## 20. Footer 内链

Footer 放置：

```txt
Random Animal Generator
Random Animal Wheel
Random Animal Drawing Prompt
Random Pet Generator
Random Sea Animal Generator
Random Zoo Animal Generator
```

---

## 21. MVP 不做的功能

第一版不要做：

* 用户登录
* 收藏账号系统
* 复杂数据库
* AI 图片生成
* 付费功能
* 评论系统
* 多语言
* 动物百科详情页

这些会增加开发成本，不利于快速上线测试 SEO。

---

## 22. 可选增强功能

后续可以增加：

1. Favorite Animals
2. Share Result
3. Download animal card as image
4. Random animal challenge
5. Animal quiz
6. Guess the animal game
7. Animal name generator
8. Random hybrid animal generator
9. Random animal drawing prompt
10. Classroom mode

---

## 23. 页面文案示例

首页 Hero：

```txt
Random Animal Generator

Generate random animals instantly with pictures, facts, and categories. Use it for drawing ideas, classroom activities, animal games, creative writing, or just for fun.
```

按钮：

```txt
Generate Random Animal
Generate 5 Animals
Generate Again
```

结果区标题：

```txt
Your Random Animal
```

多结果区标题：

```txt
Your Random Animals
```

分类区标题：

```txt
Choose an Animal Category
```

---

## 24. 开发验收标准

完成后需要满足：

1. 首页可以正常生成随机动物
2. 支持生成 1、5、10 个动物
3. 支持分类筛选
4. 动物结果不能重复
5. 每个动物卡片包含图片、名称、分类、描述、栖息地、食性、有趣事实
6. 移动端布局正常
7. 图片有 alt
8. 首页 title 和 meta description 正确
9. FAQ Schema 正确输出
10. WebApplication Schema 正确输出
11. 页面首屏直接可用
12. 不需要登录
13. 不依赖数据库
14. Lighthouse Performance 尽量达到 90+
15. 页面可以部署到 Vercel

---

## 25. 最终开发指令

请基于以上文档开发一个英文版 Random Animal Generator 工具网站。

要求：

* 使用 Next.js + TypeScript + Tailwind CSS
* 首页直接作为 random animal generator 主页面
* 首屏必须是可交互工具
* 使用本地静态动物数据
* 先准备至少 100 条动物数据
* 支持分类筛选
* 支持生成 1 / 5 / 10 个动物
* UI 简洁、友好、移动端优先
* 添加 SEO title、description、FAQ Schema 和 WebApplication Schema
* 不要做登录、支付、数据库
* 代码结构清晰，组件可复用
* 优先保证上线速度和 SEO 可用性
