---
date: 2026/12/14
---

<img src="https://cdn.fliggy.com/cb98c3f6.jpg" width="800" />

<small>The cover photo is the training-wheel bike I put together last week for my 2-year-old daughter. She somehow figured out how to ride it right in our neighborhood, so I got her one right away, and now she rides it outside every single day. So much fun!</small>

> **Down-to-earth tech I come across each week, picked out and shared here. Subscribe to the newsletter to get updates.**

## Trending Tools

**Introducing my new product: Yado**
<https://yado.house/>
I'm really happy to introduce my new product, Yado. You can think of it as an iPhone edition of Mole: it uses your Mac to tidy up your iPhone so it feels fresh again. In the icon, the swallow stands for the iPhone and the nest stands for the Mac.

If you have tons of photos on your phone, previewing and browsing them on a Mac screen is way more comfortable. For duplicate photos, random videos, and screenshots piling up, Yado makes it easy to spot what can go. You can also uninstall iPhone apps straight from your Mac, manage backups, inspect hardware, organize your iPhone home screen icon layout, and transfer files quickly.

You can also install the iPhone companion app. After pairing once over USB, it connects to your Mac over Bluetooth to automatically lock your Mac when you walk away and unlock it when you come back. And if you give talks or presentations often, the iPhone app doubles as a handy Mac remote for flipping slides and other fun tricks.

The idea is for your Mac to take better care of your iPhone, and for your iPhone to help your Mac right back. After a small beta, it's now out for everyone at an early-bird price of $15.20, one-time purchase with lifetime updates. Come take a look if you need something like this. There's still plenty to polish, so feedback and suggestions are always welcome!

<video poster="https://weekly.tw93.fun/assets/posters/e6eb5844c22e.v2.webp" width="800px" preload="metadata" loop controls><source src="https://cdn.tw93.fun/notes/13_2130960239365357570.mp4" type="video/mp4"></video>

**mdexclude: exclude AI folders from Spotlight indexing**
<https://github.com/mattt/mdexclude>
AI coding generates a huge number of files, including worktrees as well as chat transcripts, logs, and caches under folders like `~/.claude` or `~/.codex`. Spotlight indexes all of them, and indexing useless churn in visible folders burns a lot of system resources, which is often why your Mac starts feeling sluggish. You can have your agent look into this tool and set it up for you.
<img src="https://cdn.fliggy.com/c246d818.png" width="800" />

**The most impressive AI-made slide deck I've seen**
<https://claude.ai/artifact/Cy2d8Vn63CnzCtonA1LSah>
Word is it was made with Claude Opus 5.6. After watching it, I was genuinely blown away. Really impressive stuff, worth checking out, or you can watch it on [YouTube](https://www.youtube.com/watch?v=ZCemXCiZUYA).
<img src="https://cdn.fliggy.com/1a7ff03f.png" width="800" />

**phone-harness: a CLI tool that lets agents operate your phone**
<https://github.com/phone-harness/phone-harness>
Lets Claude Code, Codex, or any agent control your real phone: scrolling, tapping, typing, and reading what's on screen, with no jailbreak, no Xcode, and nothing to install on the phone itself. Fun to play around with.
<img src="https://cdn.fliggy.com/843433c7.gif" width="800" />

**Oink: build a peer-to-peer shared network across Windows and Mac**
<https://github.com/oinkvm/oink>
A pretty neat idea. It supports both Windows and Mac, letting you control your other computers with the keyboard and mouse from any machine. Feels right up my alley, worth a try.
<img src="https://cdn.fliggy.com/cc9d4e5c.png" width="800" />

**What's new in Mole lately**
<https://mole.fit/>
It's been a while since I shared recent Mole updates. Shipping at a high pace as usual, and here are 5 recent features I'm super excited about!

First has to be the new battery view. You can see connected accessories charging, check real-time charge and discharge wattage, and even watch the power curve over time. Great for anyone who loves clean system monitoring, and it keeps getting more refined.

Second is something many people asked for: one-click hiding of all desktop icons and widgets in Mole. Bind a global shortcut and it's super handy whenever you're recording your screen or taking screenshots.

Third is a fun one: the `Command+X` file cut shortcut in Finder that so many people miss. I went ahead and added it too; just flip it on in Settings, one more single-purpose utility you can uninstall!

Fourth: I recently bought an Apple Studio Display (big thanks to everyone who bought Mole, my shareholders, haha), and noticed there was no way to turn the screen off and back on. So I added display power control for both internal and external displays. Set a convenient shortcut to turn off the external display while keeping power delivery active, or turn off the built-in screen when you only want to use your external monitor.

Fifth is continued work on fan control. I feel like you can finally uninstall Macs Fan Control now. An Intel Mac user reported the fans weren't kicking in hard enough, so I tuned fan curves across all the different Macs at home. Depending on your machine, Mole now sets fan speeds dynamically with no knobs to fiddle with, working well out of the box to keep your Mac cool.

<img src="https://cdn.tw93.fun/notes/3_2129879324941795328.jpg" width="800" />

## Just Looking Around

**How to shrink Rust disk usage and keep incremental builds fast**
I spent a good chunk of time tuning local disk usage and compile speed across my Rust projects today, with great results: individual project `target` directories shrank by nearly 40%, total local cache dropped from 32 GB to 17 GB, and a warm `cargo check` after editing code still finishes in 0.5 to 2 seconds.

Some folks recommended `huacnlee/cargo`, which I looked into, though it didn't quite fit my setup. It's a personal fork of Cargo with a huge default cache cap, and it ignores `--target-dir` and `CARGO_TARGET_DIR`, which several of my projects rely on. Fine to play with on personal experiments, but for more serious projects let your smartest agent evaluate whether it fits. I ended up going with official `cargo` paired with `mbx`.

If you work on Rust locally, whether a single repo or multiple projects and worktrees, try giving this prompt straight to your best agent:

```md
Please optimize local Rust build disk usage and incremental compile speed on this machine, following these four steps:

Step 1: Read-only audit (do not modify any files, install anything, or delete anything yet)

1. Check the OS and default shell, and inventory all Rust projects in the current directory and common workspaces (could be 1 project or several). Record each project's current `target/` size and note any git worktrees, Tauri setups, or cross-compilation scripts.
2. Check `rustc` and `cargo` versions and paths, global Cargo config, shell startup files, and whether `mbx`, `sccache`, or another `rustc-wrapper` is installed.
3. If `mbx` is already installed, check its health status, current config, cache size, and tracked projects list (on macOS, check for case-duplicate project paths too).

Step 2: Propose a change plan based on the actual setup and wait for my confirmation

- Scenario A (only 1 Rust project and no regular multi-worktree workflow): zero extra tools. In the project or workspace root `Cargo.toml`, set `[profile.dev]` `debug = "line-tables-only"` and disable debug info for third-party dependencies (`[profile.dev.package."*"] debug = false`). Don't install extra caching tools just for one project.
- Scenario B (multiple Rust projects, frequent git worktrees, or concurrent coding agents): on top of Scenario A, recommend setting up or tuning jdx's `mr-boxington` (`mbx`), showing the official install command first if not installed. Configure three independent GC budgets so the action store never starves incremental cache (reference split: 16 GiB total = 10 GiB main store, 4 GiB target, 2 GiB incremental cache, 7-day max age, with worktree and temp paths evicted first; check real config key names for the installed `mbx` version and scale recommendations to my free disk space). Also check whether non-interactive login shells bypass `mbx` (for zsh, ensure `mbx`'s bin directory is added in `~/.zshenv` after Cargo's env), and prune nonexistent or macOS case-duplicate project records.

Step 3: Safety constraints during execution

- If writing dev profile defaults to the global Cargo config, remind me first that global config overrides matching project keys. Never set `split-debuginfo` globally (avoids breaking Windows MSVC cross-builds), and never override `[profile.release]` globally.
- On macOS, keep the default system linker, and do not mix `mbx` with `sccache` or another `rustc-wrapper`.
- Never delete source files or uncommitted changes. Before cleaning any old cache or `target/`, list exact paths and estimated space freed.
- Remind me that when I actually need full local-variable symbols in a debugger, I can temporarily override with `CARGO_PROFILE_DEV_DEBUG=true`.

Step 4: Verify and report before/after numbers

- Run `cargo check` and core tests on the affected projects to confirm everything builds and passes.
- If `mbx` was configured, verify in a non-interactive login shell that `cargo` routes through `mbx` and its health check passes.
- Report concisely what files changed, before/after disk usage, and warm `cargo check` time.
```

Once your agent finishes, you should see a solid improvement. Of course, you can also try wishful-thinking prompting and ask your mighty AI to shrink Rust disk usage by 100x and speed up builds by 100x, hahaha, who knows, maybe it'll work!

P.S. Manner's grape sparkling Americano is easily their best coffee, give it a try!

<img src="https://cdn.tw93.fun/notes/3_2130222489615974400.jpg" width="400" />

---

**A few casual thoughts on the relationship between products and users**

A few days ago, indie developers on my timeline were debating onboarding and paywall design: some favored asking users to pay right up front for higher conversion, while others preferred letting people try all features for free first and pay once they're happy. Pretty interesting! Since I only started selling Mole as an indie product this May, with more fun products on the way, I figured I'd share how I think about paid products and the people who use them.

Among Chinese companies, I really like Ctrip and DJI. Ctrip's support has gone out of their way for me multiple times on things outside their duty, like after already grabbing a train ticket for me, calling later to say they managed to grab an even better one so I could refund the first. DJI was even better: once my drone flew away and I couldn't recover the body, and after a simple process they shipped me a brand-new replacement and even tossed in a memory card for convenience. On top of already solid products, those extra touches left me genuinely delighted.

OPPO has a similar spirit. The word these companies share is "benfen" (staying grounded and doing the right thing). I love that word. Plenty of people think it means taking the short end of the stick, yet in the long run it's what actually lasts. Through high school, college, and work, the friends I've always gravitated toward are grounded people like that, and we're still close today.

So when I started selling software, for trials and pricing I chose to let people try every feature free for a few runs or days, and pay only if they're happy with it. To keep things effortless, I also offer a 14-day no-questions-asked refund: just send an email with your payment ID, no explanation needed. And I avoid subscriptions for utility apps, since utilities don't carry recurring server costs that grow over time.

Anyone who's worked at a big tech company knows the conversion-rate playbook for product websites: make the Buy button huge and bright, run constant promo campaigns, and layer on analytics and user profiling until you know a visitor's household, age, and buying habits. Under big-company GMV pressure, that's standard operating procedure.

I do the opposite on my own sites. I tone down the Buy button and highlight the free download and trial instead. Keep the site calm and simple, stay out of the user's way, put zero analytics or tracking inside the apps, and keep only the most basic page-view stats on the website. Looking at fewer metrics actually makes building more fun for me: without being boxed in by numbers, there are fewer boundaries and more room to build interesting things. If selling software just meant staring at dashboards all day, it wouldn't be fun anymore.

My guiding rule is simple: if I were a user of this product, would I feel good recommending it to my family or buying a copy for my best friend? First, it obviously can't rip them off; it has to feel worth it, pleasant to use, genuinely solve their problem, and let them send feedback directly to a developer who actually listens and ships fixes quickly. That feels awesome. If the only goal is squeezing out more sales, it stops being fun for me.

Here's hoping more grounded products stick around longer, where both the people using them and the people building them are happy, iterating on good features together. How great is that!

<img src="https://cdn.tw93.fun/notes/3_2130596041280090112.jpg" width="400" />

---

**Anyone else barely touch Douyin or short-drama apps and not enjoy short videos?**

A bunch of friends recommended *Chi Xie Ru Song* recently, saying it's one of the best, most impressive AI short dramas out there. I forced myself through a few episodes and just couldn't keep going, closed it, and happily went back to watching Bilibili creators travel around different cities eating good food.

Later over dinner I asked a friend why I couldn't get into AI short dramas. He said I was looking at it wrong: you're supposed to turn your brain completely off and stop thinking; if you hold it to movie standards, of course you can't sit through it. Fair enough, all I could do was laugh.

Maybe that's also why I've never installed Douyin, Kuaishou, or Hongguo. At first it felt too addictive; later it just felt like information overload with a frantic pace constantly fighting for your attention. It also makes me a little uneasy that short-form content is now the mainstream, and in the last few years it's gotten harder to find truly great movies or TV series in theaters or online. Back in the 2000s there were too many great films to count, whereas now you can search forever and barely find a handful. That's a bit of a shame.

Looking ahead, AI is clearly going to produce more and more slick, polished visuals, and the day it rivals real big-budget films probably isn't far off. Even so, I still think the older great movies and shows are better. In my heart, AI-generated work will never beat rewatching classics like *Let the Bullets Fly*, *The Shawshank Redemption*, *Farewell My Concubine*, *Life Is Beautiful*, *A Chinese Odyssey*, *Interstellar*, *To Live*, *Reply 1988*, *Ming Dynasty in 1566*, and *Person of Interest*.

It reminded me of a scene from Liu Cixin's *The Wages of Humanity* (*Supporting God*) written 20 years ago. The 3,000-year-old God staying at Qiusheng's house was moved to tears every time he watched *Butterfly Lovers* and loved watching Earth television, even cheesy soap operas humans themselves found cliché. He later explained that once their civilization reached its peak, every job, from science and society to art and entertainment, was handed over to hyper-advanced AI. The AI could compute flawless works by algorithm and parameter, yet their civilization lost its own creativity and living emotion along the way, turning into a weary, lifeless old civilization, which was why he missed that earlier era so deeply.

To that old God, Earth's plays and films were technically rough and the plots naive, yet every bit was made by living hands. That uncalculated, human aliveness reminded him of his own civilization's long-lost youth, which is why it moved him so much.

Maybe I'm being a bit pessimistic and meddling here. Everyone has their own taste, and watching whatever you enjoy is totally fine. The world has room for AI-generated short dramas as well as real shows made with human care; minding your own tastes without bothering anyone else is enough. It reminds me of the Bertrand Russell quote Wang Xiaobo loved to cite: "Diversity is the source of happiness." Most of that diversity is created by people who think deeply. If a world were completely neat and flawless, it would be unbearably dull.

I'm planning to collect a library of good movies, TV shows, and books from the pre-AI era. When everything eventually turns into AI short dramas, at least I'll still have more great stuff than I could finish in a lifetime. Maybe when I'm old, I'll show my grandkids the movies I loved when I was young, and they'll gather around fascinated by things you can't find anywhere inside AI. That sounds pretty nice too.

<img src="https://cdn.tw93.fun/notes/3_2129786688067276801.jpg" width="400" />
