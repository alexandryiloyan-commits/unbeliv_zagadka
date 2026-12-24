import { spawn } from "child_process";
import fs from "fs";
import path from "path";

const outDir = "/home/z/my-project/public/images";
fs.mkdirSync(outDir, { recursive: true });

const LUX =
  "premium luxury cosmetics product photography, deep black background, soft golden rim lighting, elegant, high-end brand campaign, photorealistic, no text, no letters, no words, no watermark";

const jobs = [
  {
    f: "hero.png",
    s: "1440x720",
    p: "Luxurious cosmetics still life on black marble: faceted gold lipstick, open golden eyeshadow palette, powder compact, scattered gold dust particles, dramatic chiaroscuro lighting, deep black background with warm golden light rays, ultra premium beauty brand campaign photography, photorealistic, no text, no letters, no watermark",
  },
  {
    f: "prod-lipstick.png",
    s: "1024x1024",
    p: "single luxury matte lipstick in faceted gold and black metal case standing upright on glossy black stone surface, dark background, soft golden spotlight, " + LUX,
  },
  {
    f: "prod-palette.png",
    s: "1024x1024",
    p: "open luxury eyeshadow palette with twelve warm bronze champagne and copper shades in elegant gold case, dark background, dramatic golden lighting, " + LUX,
  },
  {
    f: "prod-foundation.png",
    s: "1024x1024",
    p: "luxury liquid foundation in heavy glass bottle with gold dropper cap on black stone pedestal, dark background, golden glow, " + LUX,
  },
  {
    f: "prod-mascara.png",
    s: "1024x1024",
    p: "luxury black mascara tube with gold accents lying next to its wand on dark silk fabric, golden rim light, " + LUX,
  },
  {
    f: "prod-blush.png",
    s: "1024x1024",
    p: "round luxury blush compact in polished gold case with soft rose powder, open, dark background, golden spotlight, " + LUX,
  },
  {
    f: "prod-highlighter.png",
    s: "1024x1024",
    p: "luxury highlighter compact with shimmering molten golden powder in open gold case, dark background, dramatic golden lighting, " + LUX,
  },
  {
    f: "prod-liner.png",
    s: "1024x1024",
    p: "luxury black eyeliner pen with gold cap standing on glossy black surface, dark background, golden accent light, " + LUX,
  },
  {
    f: "prod-gloss.png",
    s: "1024x1024",
    p: "luxury lip gloss in elegant bottle with gold cap, glossy black background, warm golden light reflections, " + LUX,
  },
  {
    f: "prod-powder.png",
    s: "1024x1024",
    p: "luxury translucent setting powder in round gold compact with black velvet pouch, dark background, golden lighting, " + LUX,
  },
  {
    f: "prod-brushes.png",
    s: "1024x1024",
    p: "set of luxury makeup brushes with black handles and gold ferrules standing in elegant gold holder, dark background, golden lighting, " + LUX,
  },
  {
    f: "prod-brow.png",
    s: "1024x1024",
    p: "luxury eyebrow pencil in gold and black with spoolie brush on dark stone surface, golden accent lighting, " + LUX,
  },
  {
    f: "prod-mist.png",
    s: "1024x1024",
    p: "luxury makeup setting spray in frosted black bottle with gold cap, fine mist in air, dark background, golden backlight, " + LUX,
  },
  {
    f: "about-atelier.png",
    s: "1344x768",
    p: "elegant cosmetics atelier interior with dark walls, marble table with golden cosmetic bottles and white orchid flowers, moody luxurious lighting, editorial interior photography, photorealistic, no text, no letters, no watermark",
  },
  {
    f: "founder.png",
    s: "864x1152",
    p: "elegant portrait of confident beautiful woman in her thirties wearing black blazer and gold earrings, luxury brand founder, dark studio background, golden rim lighting, editorial magazine photography, photorealistic, no text, no letters, no watermark",
  },
  {
    f: "team-mua.png",
    s: "864x1152",
    p: "portrait of professional female makeup artist with elegant hairstyle and black outfit holding makeup brush, dark studio background, golden rim lighting, editorial photography, photorealistic, no text, no letters, no watermark",
  },
  {
    f: "team-chem.png",
    s: "864x1152",
    p: "portrait of confident male cosmetics chemist in black shirt working in dark luxurious laboratory with glass vials, golden lighting, editorial photography, photorealistic, no text, no letters, no watermark",
  },
  {
    f: "journal-1.png",
    s: "1344x768",
    p: "close-up of elegant woman applying golden eyeshadow with closed eyes, luxury beauty editorial photography, dark background, warm golden light, photorealistic, no text, no letters, no watermark",
  },
  {
    f: "journal-2.png",
    s: "1344x768",
    p: "flat lay of luxury makeup brushes on black silk with gold jewelry rings, moody editorial photography, golden accents, photorealistic, no text, no letters, no watermark",
  },
  {
    f: "journal-3.png",
    s: "1344x768",
    p: "luxury gold cosmetic bottles with white orchid flower and lit candle on dark marble, evening mood, editorial photography, photorealistic, no text, no letters, no watermark",
  },
  {
    f: "journal-4.png",
    s: "1344x768",
    p: "beautiful model with glowing dewy skin and soft golden evening makeup looking at camera, dark background, luxury beauty editorial, warm golden light, photorealistic, no text, no letters, no watermark",
  },
];

async function runJob(job, attempt = 1) {
  const out = path.join(outDir, job.f);
  if (fs.existsSync(out) && fs.statSync(out).size > 20000) {
    console.log(`SKIP ${job.f}`);
    return true;
  }
  return new Promise((resolve) => {
    const proc = spawn("z-ai", ["image", "-p", job.p, "-o", out, "-s", job.s], {
      stdio: "ignore",
    });
    proc.on("close", (code) => {
      if (code === 0 && fs.existsSync(out) && fs.statSync(out).size > 20000) {
        console.log(`OK   ${job.f}`);
        resolve(true);
      } else if (attempt < 3) {
        console.log(`RETRY(${attempt}) ${job.f}`);
        setTimeout(() => runJob(job, attempt + 1).then(resolve), 2000);
      } else {
        console.log(`FAIL ${job.f}`);
        resolve(false);
      }
    });
  });
}

async function main() {
  const concurrency = 4;
  const queue = [...jobs];
  const results = [];
  async function worker() {
    while (queue.length) {
      const job = queue.shift();
      results.push(await runJob(job));
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
  const ok = results.filter(Boolean).length;
  console.log(`DONE ${ok}/${jobs.length}`);
  if (ok < jobs.length) process.exit(1);
}

main();
