/* shared, human-written copy + facts for the /new4 to /new13 variants. Every number comes from Gunit's existing site. */
(function(){var G=window.GS;
G.name="Gunit Singh";G.loc="New Delhi";
G.line="I turn a founder’s priorities into finished work.";
G.sub="Seven years in strategy and operations, most of them beside the founders of a consulting group. Now at Masters’ Union, aiming for a Chief of Staff seat.";
G.bio=[
"I’m Gunit. For seven years I’ve been the person founders hand the messy, important stuff to: the stalled certification, the report nobody can pull together, the client promise that has to land on Friday.",
"At BluOne India I worked in the Office of the Board. I built the priority system that gave the founders 10+ hours a week back, and closed ISO 27001 and 9001 after they’d been stuck for about a year and a half.",
"Alongside the day job I started things: Mealgiri, a meal subscription that reached 160+ meals a day, and now The Fig Crew, a growth agency. I’m at Masters’ Union to sharpen the strategy side, so the next founder’s office gets someone who can both plan and ship."];
G.facts=[
 {n:95,s:"%+",l:"of the founders’ tasks closed on time",w:"BluOne"},
 {n:10,s:"+ hrs",l:"a week handed back to the founders",w:"BluOne"},
 {n:3,s:" months",l:"to close ISO 27001 and 9001, with zero audit issues",w:"BluOne"},
 {n:2,s:"M+",p:"$",l:"of client commitments delivered on time, across 4 accounts",w:"BluOne"},
 {n:160,s:"+",l:"meals a day at Mealgiri, my first venture",w:"Mealgiri"},
 {n:14,s:"",l:"people led across video production and market research",w:"BluOne"}];
G.cases=[
 {id:"priority",k:"BluOne · Office of the Board",t:"The founders’ priority system",
  s:"The founders needed one clear view of their priorities, and of whether each one was actually getting done.",
  d:"I built a system that tracks the founders’ priorities in one place, and used the same trackers for reporting across 10+ projects.",
  r:"95%+ of tasks closed on time. 10+ founder hours a week given back. Reports from 2 weeks to 3 days across 10+ projects.",big:"95%+"},
 {id:"iso",k:"BluOne · Management Representative",t:"ISO 27001 and 9001, finally closed",
  s:"Two certifications had been stuck for about 1.5 years.",
  d:"As Management Representative, I got 8+ departments working together and drove the programme through to the audit.",
  r:"Closed in 3 months with zero audit issues.",big:"3 mo"},
 {id:"mealgiri",k:"Venture · Morosis Ventures",t:"Mealgiri: idea to 160+ meals a day",
  s:"A meal subscription idea inside the BluOne Group, backed by BluOne’s leadership with a ₹5 lakh seed in 2021.",
  d:"I co-founded it with Gaurav. He ran the kitchen; I ran delivery, customers, marketing and support, all from one WhatsApp number.",
  r:"70+ repeat customers, ₹1.5 lakh a month in business sales, revenue doubled, on-time deliveries up 25 to 30%. We closed it in May 2022, when the kitchen it needed next cost more than we had left.",big:"160+",pos:"50% 8%",link:"/mealgiri",img:"/images/08-mealgiri.jpg"},
 {id:"comic",k:"Build · Masters’ Union",t:"Comic World: honest numbers",
  s:"A new website that turns a spoken story into a comic, with the same faces on every page, and it needed its first audience.",
  d:"I ran marketing and growth: the Instagram account, search posts and the launch plan.",
  r:"18 comics live, 35 Instagram followers from 418 views, 0 paid orders so far. I published it as it is, with what I’d change.",big:"18 live",pos:"50% 12%",link:"/comicworld",img:"/images/comicworld/comic-cover.jpg"}];
G.skills=[["Run the founder’s week","Priority systems, trackers, weekly reviews, board-ready reporting"],["Close the loop","Cross-team delivery, SOWs, audits, compliance programmes"],["Build 0 to 1","Ventures, launches, pricing, GTM and go-to-market experiments"],["Make it clear","Decks, dashboards, SOPs and writing people actually read"]];
G.edu=[["Masters’ Union","PGP in Technology and Business Management, 2027 cohort · Pankaj Bansal Scholarship for Young Leaders"],["MDU Rohtak","B.Tech, Computer Science, 2019 (Satyug Darshan Institute)"]];
G.award="5+ Years Service Award from the MD and CEO, 2026";
G.chat=[
 ["What do you actually do?","I’m the person a founder gives the messy, important stuff to. I decide what matters this week, make sure someone owns it, and chase it until it’s done. At BluOne that meant a priority system, an ISO programme and $2M+ of client delivery."],
 ["Show me one result.","The founders’ priority tracker: 95%+ of tasks closed on time, 10+ founder hours a week handed back, and reports that used to take 2 weeks now take 3 days."],
 ["Have you built anything yourself?","Yes. Mealgiri, a meal subscription: ₹5 lakh seed in 2021, then 160+ meals a day and 70+ repeat customers. Right now I’m co-founding The Fig Crew, a growth agency."],
 ["What went wrong?","Comic World. 18 comics live, 35 Instagram followers from 418 views, 0 paid orders. I published the numbers as they are and wrote down what I’d change."],
 ["Why an MBA now?","Seven years of execution made me good at the how. I want the strategy side, finance, marketing and the language of boards, so I can be useful earlier in a founder’s thinking."],
 ["What next?","A Chief of Staff or Founder’s Office role after the programme. If that sounds like your company, email me and let’s talk."]];
G.plan=[["Days 1 to 30","Listen and map","Sit in on the founder’s week. List every open commitment and who owns it. Show you the one-page picture."],["Days 31 to 60","Fix the loop","Set up one tracker and one weekly rhythm. Close the two oldest stuck items. Start the founder’s time-back clock."],["Days 61 to 90","Hand over a system","Write the playbooks so it runs without me chasing. Report what changed, in numbers."]];
G.links={resume:"/Gunit-Singh-Resume.pdf",fig:"https://thefigcrew.com"};
/* kit */
G.$=function(s,c){return(c||document).querySelector(s)};G.$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
G.esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
G.reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
G.io=function(sel,cls,once){var els=G.$$(sel);if(G.reduce||!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add(cls)});return}
 var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add(cls);if(once!==false)o.unobserve(e.target)}else if(once===false)e.target.classList.remove(cls)})},{threshold:.18});els.forEach(function(e){o.observe(e)})};
G.count=function(el,to,dur){dur=dur||850;if(G.reduce){el.textContent=to;return}var t0=null;(function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(performance.now())};
G.countOnView=function(sel){var els=G.$$(sel);if(!("IntersectionObserver" in window)){els.forEach(function(e){e.textContent=e.dataset.to});return}
 var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){G.count(e.target,+e.target.dataset.to);o.unobserve(e.target)}})},{threshold:.5});els.forEach(function(e){o.observe(e)})};
G.type=function(el,txt,sp,cb){if(G.reduce){el.textContent=txt;cb&&cb();return}var i=0;el.textContent="";(function f(){el.textContent=txt.slice(0,++i);if(i<txt.length)setTimeout(f,sp||22);else cb&&cb()})()};
})();
