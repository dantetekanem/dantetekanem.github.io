---
layout: post
title: "Agency and Taste"
date: 2026-12-16 10:36:00 -0500
description: "Last month I had the opportunity to talk about AI at Shopify. These are a few of the things we discussed and what I want to work on in 2027."
categories: [ai, programming, engineering culture]
tags: [ai agents, code review, ruby, shopify, agency, taste]
image:
  path: /assets/images/og/agency-and-taste.jpg
  width: 1200
  height: 600
  alt: "Leo watches six little robots light up a boardwalk near a lighthouse, with the Toronto skyline across the water at dusk."
---

<link rel="stylesheet" href="{{ '/assets/css/agency-and-taste.css' | relative_url }}">
<script defer src="{{ '/assets/js/agency-and-taste.js' | relative_url }}"></script>

![I stand on a boardwalk, hands in my pockets, watching six little robots at work. A lighthouse glows against the Toronto skyline at dusk.](/assets/images/agency-and-taste.webp)

Last month, on November 17th, I had the amazing opportunity to talk about AI at Shopify's Toronto Port. It was my first time giving a talk to so many Shopifolk outside of my team, and we were on the 14th floor, with this beautiful view of the city:

![The CN Tower and the Toronto skyline from the terrace at Shopify's Toronto Port](/assets/images/toronto-port-view.webp)

The subject? **Let's Talk AI: 2027**.

Back in June, a colleague of mine at Shopify asked me if we could meet once a week so I could help him catch up on AI. Every week I'd show him what I'd been playing with and how I was using it.

A few more people wanted to join us, so we started meeting every other week. There were around 10 of us on the first group call. That's how Let's Talk AI started. :)

Since we were going to be in Toronto, I invited everybody in Monetization (around 60 people) to one of our meetings IRL. Brad, my director, joined us and asked if another group could come as well.

I don't do presentations at these meetings. I give you a bit of context and then we discuss it. That's why it's called Let's *Talk* AI. I want everybody to talk. :)

We ended up with around 50 really, really smart people in the room, all engaged in a discussion about what the world would look like in 2027 and, more specifically, what that would mean for us at Shopify. Quite a challenge, but what an amazing conversation!

![Let's Talk AI at Shopify's Toronto Port](/assets/images/toronto-port-ai-talk.webp)

This picture was taken right at the beginning. Quite a few more people joined us later. I even got a shout-out from my manager in `#growth-talk` (1k+ people) — thank you, Cody! :)

We talked a lot about trust and how much compute we'll need in 2027. But there's one question in particular I've been thinking about ever since. If we all have access to the same models, what will make a great software engineer?

## What happened in 2026?

One of the things we discussed was how much the way we work at Shopify changed in a single year. I stopped writing code around the end of 2025, and by the time we had this conversation pretty much nobody around me was writing code by hand anymore.

I had spent 20 years of my life learning how to write code and all of a sudden I had to learn how to do my work in a completely different way. A good part of my time in 2026 went into [building tools to help me with my development]({% post_url 2026-06-14-be-better-much-better-agentic-tools-and-pi %}). Which, considering how much I like exploring and trying new things, worked out quite well for me.

You can do a lot with a prompt, but there's a limit to how much an agent can guess. At Shopify, for example, a lot of our work happens in Slack channels. We have [River](https://shopify.engineering/under-the-river), our agent in Slack, and we can use different models to investigate issues, build things and share the results with everybody participating in the discussion, right there in the channel.

And we have a lot more to discuss now. We were seeing developers opening 2 to 3 times as many Pull Requests as before, and the average PR changed about twice as many lines of code (LOC). We had quite a few challenges with the migration to our monorepo, with Git itself having a hard time keeping up with the amount of changes we were pushing.

Let's say you used to review 10 PRs a week, with an average of 100 lines changed per PR. Now double the size of each PR and double or triple the number of PRs. I made up the numbers for this example, but the scale of the increase is pretty close to what we saw.

{% include agency-and-taste/reviews.html %}

And those are just the lines of code. How many times have you opened a PR, read all the comments and gone through an entire discussion on Slack just to understand why we're making that change in the first place? Sometimes the person who can answer your question isn't even on the PR. And by the time you figure out who to talk to, somebody has replied to a comment you left on a PR yesterday and you have to remember what the hell you were talking about.

Now, take a look at the actual PR numbers in this graph from jml (Jean-Michel Lemieux), who's back at Shopify as an Executive IC. As the number of PRs went up, the number of incidents **per 10,000 PRs** went down:

<blockquote class="twitter-tweet" align="center" data-dnt="true">
  <p lang="en" dir="ltr">Orange is PR velocity at <a href="https://x.com/ShopifyEng">@ShopifyEng</a>. Blue is incidents per 10k PRs.<br><br>I’ve spent 35 years in software dreaming of this graph. <a href="https://t.co/54bPumzQCP">pic.twitter.com/54bPumzQCP</a></p>
  &mdash; Jean-Michel Lemieux (@jmwind) <a href="https://x.com/jmwind/status/2133007274528379291">December 16, 2026</a>
</blockquote>
<script async src="https://platform.x.com/widgets.js" charset="utf-8"></script>

It's a bit weird to think all of this happened in 2026. It could easily have been 5 years. And looking forward to 2027, there are two things in particular I've been thinking a lot about.

## Code quality

I'm very proud of being a good code reviewer. Earlier this year I wrote [Code Reviews Matter a Freaking Lot]({% post_url 2026-04-18-code-reviews-matter-a-freaking-lot %}) and got some great feedback on it from people at Shopify. One of the reasons I enjoy doing code reviews so much is that I love reading beautiful code. Ruby in particular.

I started working with Rails back in 2008 and fell in love with how well I could express myself in Ruby and how fast I could go from having an idea to actually using what I'd built.

Funny enough, those are pretty much the same reasons I don't write Ruby anymore. With AI I can build things using the same words I'd use to explain them to you. So if my application runs faster in Rust, I can have my agent write it in Rust without slowing me down. :)

As I mentioned during the talk, my rule of thumb was to review every PR, mine or yours, as if we'd have to maintain that code for the next 5 or 10 years.

With code this cheap to write and rewrite, I spend less time polishing it and more time making sure we're solving the right problem. If I replace that Ruby code with Rust tomorrow, I want tests to verify that it still does what it's supposed to do and benchmarks to tell me if it's actually faster.

Now, [back in June]({% post_url 2026-06-14-be-better-much-better-agentic-tools-and-pi %}) I wrote this:

> You will not touch the code anymore — but you will review every line of it.

Well, it's December and I'd change the "every line" part. I still read code, and I think we should. It's just not the first thing I look at when I review a PR.

Let me give you an example. You ask me to review a PR renaming `GenerateReportJob` to `ExportReportJob` in our Rails application. You changed every single reference to that class, updated the tests and everything is green.

Now, on Monday I scheduled a sales report for Friday. If you deploy this on Wednesday, am I going to get my report? I can go through every single line of your PR and I won't find the reference to `GenerateReportJob` I'm worried about. It's sitting in the queue, along with the arguments we saved on Monday. Come Friday, the worker will be looking for a class we deleted two days earlier.

At Shopify, for example, [our pods](https://shopify.engineering/a-pods-architecture-to-allow-shopify-to-scale) can share workers, but each job belongs to a single pod. Now imagine deploying several times a day across hundreds of pods, a few at a time. If I ask for another report halfway through your deploy, [the application and the worker can be running different versions](https://shopify.engineering/high-availability-background-jobs). The application may already be queuing `ExportReportJob` while the worker still only knows about `GenerateReportJob`.

Let's say all your tests pass and you even have a formal proof that, given the same arguments, both jobs generate exactly the same report. Why would I spend my time reviewing your code to confirm that all over again? What I want to know is whether it's safe to deploy this change in one shot.

In this case I'd ask you to split it into 3 PRs. And if all 3 go out in the same deploy, we still have exactly the same problem. We can only start queuing `ExportReportJob` once every worker knows how to run it. And we can only remove `GenerateReportJob` once we've processed or migrated all the jobs that still use the old name, including retries.

And now we've reviewed all the implications of the change, not the code. The code is safe.

## What if we're just shitty programmers?

This is a very honest question I've been asking myself lately. We have some amazing programmers, and for a long time the best of those programmers were our reference for how good someone could possibly be at programming.

{% include agency-and-taste/ceiling.html %}

Let's say the average programmer is a 50 and the best programmer in the world is a 100. What if the only reason we stopped counting at 100 was that none of us could get past it? Who's to say an AI agent can't get to 10,000?

We've had decades of bugs, security vulnerabilities and incidents with software we wrote ourselves. That's one of the reasons cybersecurity is such a hot topic today.

I think AI is already much better than we are at a lot of the programming we do, and we're just starting to understand how far these agents can go. I believe there's a whole lot of space above that red line that only the agents will be able to reach.

And this is great news! I started programming because I wanted to create things. If I wanted to make a game, for example, I had to learn how to program. So I became a programmer.

We build houses, we build bridges, we build cities, we build airplanes, we build rockets; we build computers, we build operating systems, we build programming languages, we build compilers, we build databases; we build websites, we build online stores, we build companies, we build engineering teams, we build tools for other engineers; we build AI, we build agents, we build game engines, we build games and we build entire worlds just so we can walk around in them.

I've said "build" 20 times in one sentence. **We are builders.**

One of the things I find amazing about being human is that we can see the future. I can close my eyes right now, imagine a game that doesn't exist and tell you exactly what I'm going to see when I get to the top of a mountain in that game.

AI can't see what I saw when I closed my eyes. But I can describe it to an agent and we can figure out together how to get me there. The agent can write the software and I can actually walk up that mountain and find out if I even like the view. How is that not magic?

## Agency and Taste

During the talk I used two different words, ownership and creativity. I think agency and taste describe what I had in mind a bit better.

I'll start with **taste**. Recently I decided to make a game to play with the new Astra model and learn a bit about world building with Unreal Engine 5.9. This is [Mand](https://youtu.be/pyF4xVEWGu8), my very early prototype:

<iframe src="https://www.youtube.com/embed/pyF4xVEWGu8" title="Mand - alpha demo" style="display: block; width: 100%; aspect-ratio: 16 / 9; border: 0;" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>
<br>

I've also redone [my personal website](https://www.leonardopereira.com/), with animations I've imagined so many times but never had the time to invest in building. You can see a little bit of that on this blog too.

Now, there's a huge difference between imagining how it would feel to walk around in a world you created and actually walking around in it. As soon as you start playing, you notice things you didn't think about before. The same happens with an animation on a website, or a feature you're building for millions of people to use. You have to use it yourself. And the more you use it, the more gaps you'll find between what you had in mind and what you built.

If those graphs had started moving when you opened this post, you'd have missed both animations while I was still talking about Toronto. :)

**Agency** has a lot to do with the maturity of a person, not necessarily the experience of a software engineer.

Let's say you're responsible for releasing a new feature. You need to understand who's going to use it, what problem you're solving for those people, who else in the company can help you get it done and what the impact will be on your infrastructure. You need to test it, have visibility into how it's behaving in production and follow the release all the way from the first few users to whatever scale you need to reach.

If I tell you I'm going to release a feature this week and on Friday I tell you my PR has been ready since Monday, waiting for a review, did I do what I told you I was going to do? I had the whole week to find someone to help me with that review.

This applies to pretty much everything we do. And there's a very simple exercise I've been doing myself that I'd love for you to try.

## First thing Monday morning

Get a piece of paper and write down 3 things you want to accomplish that week. I have a skill for this, but pen and paper will work just fine. It can be something you started the week before, of course. For example:

1. Release the project I've been working on.
2. Fix 3 bugs from our resiliency tasks.
3. Make a mentorship plan for my intern.

I spend a good part of my day steering my agents. This is how I steer myself. Every morning I go back to those 3 things and ask myself what I need to do today to get them done by Friday.

I don't have my whole week to dedicate to them. In fact, I have less than half of it. There's so much going on at Shopify at the same time that a good part of my day goes into helping with other things.

Now, if I need a code review to release my project, I'll go after it. If I need a dashboard to follow the release, I'll build one. And if I find myself doing the same thing for every single release, I'll spend some time building a tool to help me with the next one. Be proactive about building tools for yourself. You have some amazing technology available to you for exactly this purpose.

And please, use some of that time to make what you're delivering damn good. I can have an agent put together a mentorship plan for an intern in a few seconds. How much of that plan will be useful to *my* intern? I need to sit down with them, understand what they want to learn and find opportunities for them to work on those things with me.

If you have time left, apply the same exercise to something else you'd like to do for your company or for yourself. I find this an extremely enjoyable way of learning and growing as a software engineer.

Happy ~~coding~~ getting-shit-done! :)
