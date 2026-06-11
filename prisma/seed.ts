import { PrismaLibSql } from '@prisma/adapter-libsql';
import { PrismaClient } from '@prisma/client';
import path from 'path';

const dbPath = path.resolve(__dirname, '../dev.db');
const adapter = new PrismaLibSql({
  url: `file:${dbPath}`,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding database...');

  // Create categories
  const opera = await prisma.category.upsert({
    where: { slug: 'opera' },
    update: {},
    create: {
      slug: 'opera',
      nameZh: '粤剧',
      nameEn: 'Cantonese Opera',
      image: 'https://images.unsplash.com/photo-1603190287605-e6ade32fa852?w=400&q=80',
      order: 1,
    },
  });

  const lion = await prisma.category.upsert({
    where: { slug: 'lion-dance' },
    update: {},
    create: {
      slug: 'lion-dance',
      nameZh: '醒狮',
      nameEn: 'Lion Dance',
      image: 'https://images.unsplash.com/photo-1551385298-5eb184a8e853?w=400&q=80',
      order: 2,
    },
  });

  const embroidery = await prisma.category.upsert({
    where: { slug: 'embroidery' },
    update: {},
    create: {
      slug: 'embroidery',
      nameZh: '广绣',
      nameEn: 'Cantonese Embroidery',
      image: 'https://images.unsplash.com/photo-1577720643272-265f09367456?w=400&q=80',
      order: 3,
    },
  });

  const ceramics = await prisma.category.upsert({
    where: { slug: 'ceramics' },
    update: {},
    create: {
      slug: 'ceramics',
      nameZh: '陶瓷',
      nameEn: 'Ceramics',
      image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80',
      order: 4,
    },
  });

  const paperCut = await prisma.category.upsert({
    where: { slug: 'paper-cutting' },
    update: {},
    create: {
      slug: 'paper-cutting',
      nameZh: '剪纸',
      nameEn: 'Paper Cutting',
      image: 'https://images.unsplash.com/photo-1604076913837-52ab5f20cf2d?w=400&q=80',
      order: 5,
    },
  });

  // Create videos
  const videos = [
    {
      titleZh: '花旦的水袖：一挥一收间的百年传承',
      titleEn: 'The Water Sleeves: A Century of Inheritance in Every Gesture',
      descZh: '粤剧花旦的水袖，不仅仅是舞台上的装饰，更是数百年表演艺术的结晶。每一个挥袖、收袖的动作，都蕴含着角色的情感与故事。本片跟随广州粤剧院的青年花旦陈晓琳，记录她从清晨练功到登台演出的日常，展现水袖背后不为人知的坚持与传承。',
      descEn: 'The water sleeves of Cantonese Opera are not merely stage decoration — they are the crystallization of centuries of performing art. Every sweep and gather carries the character\'s emotions and story. This film follows Chen Xiaolin, a young lead actress at the Guangzhou Cantonese Opera Theater, documenting her daily routine from morning practice to stage performance, revealing the perseverance behind the sleeves.',
      videoUrl: '/videos/sample.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=600&q=80',
      duration: '12:34',
      status: 'published',
      views: 2341,
      likes: 186,
      categoryId: opera.id,
    },
    {
      titleZh: '醒狮腾跃：佛山狮头的扎作与舞动',
      titleEn: 'The Lion Leaps: Crafting and Dancing the Foshan Lion Head',
      descZh: '佛山醒狮，南狮的代表，以其威猛的造型和灵动的舞步闻名。本片深入佛山狮头扎作工坊，记录从竹篾扎架到彩绘点睛的全过程，再跟随醒狮队走进节庆现场，感受鼓声与狮舞交织的热烈。',
      descEn: 'Foshan\'s lion dance, the quintessential Southern Lion, is renowned for its fierce form and agile movements. This film goes inside a Foshan lion head workshop, documenting the entire process from bamboo frame to painted eyes, then follows the lion dance team into festival celebrations.',
      videoUrl: '/videos/sample.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1551385298-5eb184a8e853?w=600&q=80',
      duration: '08:21',
      status: 'published',
      views: 1823,
      likes: 142,
      categoryId: lion.id,
    },
    {
      titleZh: '针线之间：广绣传人的日常与坚守',
      titleEn: 'Between Needles: A Day in the Life of a Cantonese Embroidery Master',
      descZh: '广绣，中国四大名绣之一，以色彩浓烈、构图饱满著称。本片记录广绣非遗传承人陈少芳女士的日常创作，从选线配色到落针成图，展现广绣独特的"洒插针"技法与岭南风物的美学追求。',
      descEn: 'Cantonese Embroidery, one of China\'s four great embroidery traditions, is known for its vivid colors and full compositions. This film documents the daily creation of Chen Shaofang, a Cantonese Embroidery inheritor, from thread selection to the final stitch.',
      videoUrl: '/videos/sample.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1577720643272-265f09367456?w=600&q=80',
      duration: '15:07',
      status: 'published',
      views: 1547,
      likes: 98,
      categoryId: embroidery.id,
    },
    {
      titleZh: '石湾陶塑：泥土中的岭南神韵',
      titleEn: 'Shiwan Ceramics: The Lingnan Spirit in Clay',
      descZh: '石湾陶塑，始于唐宋，兴于明清，以"石湾公仔"闻名于世。本片走进石湾陶塑工坊，记录从练泥、拉坯到施釉、烧窑的完整流程，感受泥土在匠人手中化为艺术品的神奇。',
      descEn: 'Shiwan ceramics, originating in the Tang and Song dynasties and flourishing in the Ming and Qing, is famous for "Shiwan figurines." This film enters a Shiwan ceramics workshop, documenting the complete process from clay preparation to kiln firing.',
      videoUrl: '/videos/sample.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80',
      duration: '06:45',
      status: 'published',
      views: 890,
      likes: 67,
      categoryId: ceramics.id,
    },
    {
      titleZh: '佛山剪纸：一把剪刀剪出万象',
      titleEn: 'Foshan Paper Cutting: A Scissor Creates the Universe',
      descZh: '佛山剪纸，以铜箔剪纸和刻纸剪纸两大类闻名，既有民间喜庆的红色剪纸，也有雅致的铜箔衬色剪纸。本片跟随佛山剪纸传承人，记录她如何仅凭一把剪刀，在纸上剪出岭南万象。',
      descEn: 'Foshan paper cutting is known for both copper foil and carved paper styles. This film follows a Foshan paper cutting inheritor, documenting how she creates Lingnan\'s myriad worlds with just a pair of scissors.',
      videoUrl: '/videos/sample.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1604076913837-52ab5f20cf2d?w=600&q=80',
      duration: '04:18',
      status: 'published',
      views: 650,
      likes: 45,
      categoryId: paperCut.id,
    },
    {
      titleZh: '脸谱的秘密：粤剧角色的色彩语言',
      titleEn: 'The Secret of Facial Makeup: The Color Language of Cantonese Opera Characters',
      descZh: '粤剧脸谱，是中国戏曲脸谱艺术的重要分支。不同颜色和图案代表不同角色的性格与身份——红为忠勇、黑为刚直、白为奸诈。本片深入粤剧脸谱绘制工坊，解读色彩背后的角色密码。',
      descEn: 'Cantonese Opera facial makeup is an important branch of Chinese theatrical makeup art. Different colors and patterns represent different character personalities — red for loyalty, black for uprightness, white for cunning. This film goes inside a facial makeup workshop to decode the character secrets behind the colors.',
      videoUrl: '/videos/sample.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=600&q=80',
      duration: '10:52',
      status: 'published',
      views: 1100,
      likes: 78,
      categoryId: opera.id,
    },
    {
      titleZh: '鼓声起狮：醒狮鼓法的节奏密码',
      titleEn: 'Drums Awaken the Lion: The Rhythm Code of Lion Dance Drumming',
      descZh: '醒狮表演中，鼓法是灵魂。不同的鼓点节奏对应不同的狮舞动作——七星鼓、三星鼓、擂台鼓，各有讲究。本片跟随佛山醒狮鼓法传承人，解读鼓声中的节奏密码。',
      descEn: 'In lion dance performance, drumming is the soul. Different drum rhythms correspond to different lion dance movements. This film follows a Foshan lion dance drumming inheritor to decode the rhythm secrets in the drumbeats.',
      videoUrl: '/videos/sample.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1551385298-5eb184a8e853?w=600&q=80',
      duration: '07:33',
      status: 'published',
      views: 760,
      likes: 53,
      categoryId: lion.id,
    },
    {
      titleZh: '粤剧唱腔：从梆黄到板腔的声韵之美',
      titleEn: 'Cantonese Opera Vocal Styles: The Beauty of Sound from Banghuang to Banqiang',
      descZh: '粤剧唱腔以梆黄体系为基础，融合了板腔体和曲牌体两大声腔系统。本片邀请粤剧名伶示范不同唱腔的特点，从激昂的大喉到婉转的小喉，展现粤剧声韵之美。',
      descEn: 'Cantonese Opera vocal styles are based on the Banghuang system, integrating both Banqiang and Qupai vocal systems. This film invites renowned performers to demonstrate different vocal styles, from the powerful Da Hou to the graceful Xiao Hou.',
      videoUrl: '/videos/sample.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1603190287605-e6ade32fa852?w=400&q=80',
      duration: '09:15',
      status: 'published',
      views: 520,
      likes: 41,
      categoryId: opera.id,
    },
    {
      titleZh: '广绣针法：洒插针的秘密',
      titleEn: 'Cantonese Embroidery Stitches: The Secret of Sa Cha Stitch',
      descZh: '洒插针是广绣最具代表性的针法，通过将绣线散插于底布，形成色彩渐变和光影效果。本片通过微距拍摄，展现洒插针的精妙技法与独特美学。',
      descEn: 'The Sa Cha stitch is the most representative technique of Cantonese Embroidery, creating color gradients and light effects by scattering threads into the base fabric. This film uses macro photography to reveal the exquisite technique.',
      videoUrl: '/videos/sample.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1577720643272-265f09367456?w=400&q=80',
      duration: '05:42',
      status: 'draft',
      views: 0,
      likes: 0,
      categoryId: embroidery.id,
    },
    {
      titleZh: '石湾龙窑：薪火相传六百年',
      titleEn: 'Shiwan Dragon Kiln: 600 Years of Fire and Heritage',
      descZh: '石湾龙窑，自明代至今已延续六百余年，是中国南方仍在使用的最古老龙窑之一。本片记录一次完整的龙窑烧制过程，从装窑、点火到开窑，感受薪火相传的匠心。',
      descEn: 'The Shiwan Dragon Kiln has continued for over 600 years since the Ming Dynasty. This film documents a complete firing process, from loading to opening the kiln, feeling the craftsmanship passed down through fire.',
      videoUrl: '/videos/sample.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80',
      duration: '11:28',
      status: 'draft',
      views: 0,
      likes: 0,
      categoryId: ceramics.id,
    },
  ];

  for (const video of videos) {
    await prisma.video.create({ data: video });
  }

  // Create sample comments
  const firstVideo = await prisma.video.findFirst({
    where: { titleZh: '花旦的水袖：一挥一收间的百年传承' },
  });

  if (firstVideo) {
    await prisma.comment.createMany({
      data: [
        {
          content: '第一次这么近距离看到水袖的细节，原来每一个动作都有名字和讲究。粤剧太美了。',
          author: '李明',
          videoId: firstVideo.id,
          likes: 12,
        },
        {
          content: '看到陈老师每天练功四五个小时，真的很感动。传统艺术的传承需要这样的坚持。',
          author: '张小琳',
          videoId: firstVideo.id,
          likes: 8,
        },
        {
          content: 'I didn\'t know Cantonese Opera was this beautiful. The subtitles really helped me understand the art form. More content like this please!',
          author: 'Wang Wei',
          videoId: firstVideo.id,
          likes: 5,
        },
      ],
    });
  }

  console.log('✅ Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
