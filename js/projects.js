/*
  ============================================================
  YOUR PROJECTS — edit this file to add, remove or change work.
  ============================================================

  Each project is one { ... } block. Copy one, paste it, and change the values.

  id        unique, lowercase, dashes only (used in the page link: project.html?id=...)
  type      one of: "reporting" | "essay" | "analysis" | "pr" | "social" | "graphic" | "video" | "photo"
  area      what side of sports it shows, e.g. "PR" | "Social Media" | "Sports Writing" | "Business" | "Athlete"
  class     optional course name (hidden if left out). "Athletic Media Relations" also puts it in that tab.
  club      optional organization it was made for, e.g. "Sko Buff Sports" (adds a label and a note; describe it in CLUBS in js/main.js)
  featured  true = moves it to the top of the home page (the first one gets the biggest spread)
  thumb     image path for the tile, e.g. "assets/projects/my-image.jpg" (leave "" for a colored placeholder)
  focus     optional: which part of the photo to keep when it's cropped, e.g. "center top" or "center 20%"
  credit    photo credit for the thumb image, e.g. "Jane Doe/Reuters" (shown as "Photo: ...")
  pull      optional pull quote for the home page: { text: "...", by: "who said it (blank if you)" }
  results   optional numbers to brag about: [{ label: "Views", value: "12K" }]
  media     the actual work, shown top to bottom. Supported items:
              { kind: "heading", text: "Section title" }
              { kind: "list",    items: ["...", "..."], ordered: true }
              { kind: "sources", items: ["Works cited entry", ...] }
              { kind: "text",    body: `Article text. Blank lines start new paragraphs.` }
              { kind: "image",   src: "assets/projects/photo.jpg", caption: "..." }
              { kind: "gallery", items: [{ src: "...", caption: "..." }, ...] }
              { kind: "posts",   name: "Account Name", handle: "@handle",
                                 items: [{ label: "Pregame", text: "the post", note: "why I wrote it" }, ...] }
              { kind: "youtube", id: "dQw4w9WgXcQ", caption: "..." }        // the part after v= in a YouTube URL
              { kind: "video",   src: "assets/projects/clip.mp4", caption: "..." }
              { kind: "link",    href: "https://...", label: "Read the full article" }
              { kind: "pdf",     src: "assets/projects/paper.pdf", caption: "..." }
*/

const PROJECTS = [
  /* ===================== WRITING ===================== */
  {
    "id": "high-school-mtb-enterprise",
    "title": "From Singletrack to Scholarships: The Rise of High School Mountain Biking in the U.S.",
    "type": "reporting",
    "featured": true,
    "area": "Enterprise Feature",
    "class": "Sports Reporting",
    "date": "Spring 2025",
    "role": "Reporter, writer & photographer",
    "thumb": "assets/projects/high-school-mtb-enterprise/burkes-run-trail.jpg",
    "credit": "Jess Hall",
    "summary": "An enterprise feature on why mountain biking is one of the fastest-growing high school sports in the country, reported from the trails of Charlottesville, Va., with interviews from a pro-turned-coach and a collegiate racer.",
    "pull": {"text": "Cycling taught me who I am.", "by": "Sabrina Hayes, Fort Lewis College cyclist"},
    "tools": [
      "Interviewing",
      "Feature writing",
      "Photography",
      "SEO"
    ],
    "results": [
      {
        "label": "Interviews",
        "value": "2"
      },
      {
        "label": "Words",
        "value": "1,300"
      }
    ],
    "media": [
      {
        "kind": "text",
        "body": "Under the oaks and pines of Charlottesville, Virginia, a quiet revolution is taking place in high school sports. Young athletes, equipped with hardtail mountain bikes and helmets, are trading traditional sports for singletrack trails, embracing mountain biking as one of the fastest-growing interscholastic sports in the country."
      },
      {
        "kind": "image",
        "src": "assets/projects/high-school-mtb-enterprise/burkes-run-trail.jpg",
        "caption": "The view from the top of Miller School’s most famous and oldest trail, Burke’s Run, named after the student who led the charge in construction."
      },
      {
        "kind": "text",
        "body": "Driven by organizations like the National Interscholastic Cycling Association (NICA), mountain biking experienced a 35% rise in participation from 2018 to 2022. What was once a niche sport now includes over 25,000 high school riders nationwide, with robust programs in states like Utah, California, Montana and Virginia. Charlottesville is quickly distinguishing itself as a leader, due in part to the trailblazing efforts of the Miller School of Albemarle.\n\nDubbed the “Hogwarts of cycling,” the Miller School has maintained over 14 miles of on-campus trails for over a decade. Their successful model inspired other local schools like Monticello High School and Western Albemarle High School to develop their own trails, made possible by student participation, volunteers and groups such as the Charlottesville Area Mountain Bike Club.\n\nAndrea Dvorak, a professional cyclist turned coach and mentor, understands the sport’s impact firsthand. “You can easily get lost in high school, but cycling is a no-cut sport nationwide,” she says. “At the basic level, it meets you where you are.”\n\nDvorak, who was initially a college swimmer, discovered cycling in college and went on to sign her first professional contract in her late 20s. A self-proclaimed wallflower throughout high school, college and law school, Dvorak credits mountain biking with being the place where she found her voice. She specifically outlines the impact the sport has on kids who don’t find themselves fitting in on traditional sports fields.\n\n“NICA, or mountain biking, doesn’t always attract the ‘quarterback’ or ‘prom king’, but [the kids who lean into mountain biking] are so awesome, their skills are so cool. You know, they’re wheely-ing around the parking lot doing all these crazy tricks, and I can just see that transformation, that realization like ‘you know, I am pretty cool, like, I’ve got this special talent, this special interest, and as a result it’s like WOW, I feel pretty good about myself.’”\n\nMountain biking offers more than adrenaline; it provides belonging. Despite often being perceived as a solo sport, programs like NICA foster strong team dynamics. “Yes, it’s all about you and the trail,” Dvorak says, “but trying a challenging feature is easier, and safer, when your friends are there supporting you.”\n\nThis sense of community and belonging is matched by real investment. Students across the Charlottesville area have contributed hundreds of hours of work to building their campus trail systems, hammering in both physical infrastructure and pride in the product they've created and get to enjoy. The result of this hard work? Safe, inclusive spaces where students can train, race and grow.\n\nBeyond Charlottesville, programs in places like Northern California have also led the charge. In 2016, NorCal introduced middle school competition categories and exceeded their expected competitors by nearly 300 riders. NorCal’s director Vanessa Hauswalk emphasizes the sport’s cultural potential, noting that she hopes to see the day when mountain biking is celebrated in schools the same way baseball or football is today.\n\nOne of the biggest obstacles the sport faces is financial accessibility. NICA reports average expenses for high school mountain biking between $1,275 and $2,275 per rider per season. Project Play, an annual report on youth sports, estimates that in 2022 families spent approximately $883 yearly for one child’s primary sport. To combat these steep accessibility barriers, some youth cycling programs are organizing urban races and expanding outreach to marginalized communities to make the sport more inclusive.\n\nDespite obstacles, the numbers are encouraging. A survey done by NICA shows that 99.7% of its riders consider themselves lifelong cyclists. The health benefits, both physical and mental, extend well beyond high school. Bike shops have seen booming business, and some shop teams have doubled in size annually. The demand is so high in states like Montana and Utah, where mountain biking is a pillar of local culture, that race organizers are struggling to accommodate every rider each season.\n\nAs schools and communities continue to invest in trail infrastructure, cycling is embedding itself deeper into youth sports. Dvorak believes the potential is enormous, “Imagine if cycling was celebrated the way football is, with thousands of people lining trails, cheering on student riders. That's the vision.”\n\nCycling, unlike many sports, doesn’t end with high school. It’s a lifelong sport that teaches resilience, independence, and environmental awareness. With enthusiasm building, communities stepping up to the challenge, and students embracing the movement, mountain biking is poised to redefine what it means to play high school sports.\n\nAs for teens navigating the often rocky terrain of adolescence, mountain biking offers more than just a trail - it offers direction. That direction can carry them past the high school level and open a variety of opportunities for higher education and student-athlete life.\n\nFor Sabrina Hayes, cycling wasn’t just a high school sport she used to complete PE credits - it completely shaped her life. Raised in Warrenton, Virginia, Hayes got her start riding bikes with her family at a young age. While her father had been a pro road and criterium racer, Hayes gravitated toward mountain biking in 2016 because it offered more local and developmental opportunities. That choice, years later, ultimately led her to Fort Lewis College in Durango, Colorado, a school known for its elite cycling program."
      },
      {
        "kind": "image",
        "src": "assets/projects/high-school-mtb-enterprise/sabrina-hayes.jpg",
        "caption": "Sabrina Hayes, 21 years old, in her home in Durango as we sit down for our interview."
      },
      {
        "kind": "text",
        "body": "“I met most of my best friends through mountain biking,” she says. “It had a huge impact on the trajectory of my entire life.”\n\nHayes was drawn to Fort Lewis specifically for their cycling program - in fact, come senior year of high school she wasn’t even sure what she wanted to study. Today, she rides for both Fort Lewis and CCB, a domestic elite women’s U23 development team. Her weeks year round are packed with 9-13 hours of training, which sometimes includes grueling indoor sessions during the dark fall months. Hayes races in every discipline offered at Fort Lewis - cyclocross, road, and XC mountain biking. While road is her favorite discipline, she says mountain biking is a close second.\n\nThe Fort Lewis team has remained core to her experience despite racing for a domestic elite team while in college. “We all get along really well, go on group rides together, study together. There’s no drama - it’s a tight-knit group,” she says. Mentorship has also played a huge role, with older riders and coaches helping guide her development both on and off the bike.\n\nHayes has been racing for nearly a decade, and credits Virginia’s dual-league model for helping grow the sport, but believes there's still room for support - especially at the local level.\n\nHer advice to high school riders eyeing collegiate competition? “Do all three disciplines. There’s so much support, no reason not to.”\n\nThis Spring Hayes will graduate from Fort Lewis College with a degree in Political Science, and she will take a gap year to focus on training and attempt to pursue racing full time. As she enters her final season as a U23 rider, the final stage before the pros, she’s not done pushing her limits.\n\n“Cycling taught me who I am,” she says. “It gave me confidence, resilience - stuff I can’t imagine myself having learned anywhere else.”\n\nAs more young athletes like Hayes follow the trail from high school to college and beyond, it’s clear that mountain biking isn’t just growing - it’s evolving into a lifelong pathway for passion, purpose, and personal growth."
      }
    ]
  },
  {
    id: "ava-priest-profile",
    title: "CU Soccer’s Ava Priest Balances Team Success with Professional Aspirations",
    type: "reporting",
    area: "Athlete Profile",
    class: "Sports Reporting",
    date: "Spring 2025",
    role: "Reporter, writer & photographer",
    thumb: "assets/projects/ava-priest-profile/cover.jpg",
    focus: "center 35%",
    credit: "Jess Hall",
    summary: "A profile of CU women's soccer player Ava Priest, a Boulder native who landed at Colorado after a frustrating recruitment and is now chasing a professional career, with an outside perspective from a women's soccer coach.",
    pull: { text: "I do wonder what it’d be like to be a normal college kid sometimes, but I wouldn’t be who I am today without soccer.", by: "Ava Priest, CU women's soccer" },
    tools: ["Interviewing", "Profile writing", "Photography", "SEO headlines"],
    media: [
      { kind: "image", src: "assets/projects/ava-priest-profile/portrait.jpg", caption: "Ava Priest. Photo: Jess Hall" },
      {
        kind: "text",
        body: `Ava Priest’s journey from her hometown of Boulder to the University of Colorado women’s soccer team wasn’t the seamless homecoming many might expect. Despite growing up just minutes from CU, her college recruitment process was frustrating, and Colorado became more of a fallback than a dream destination. Now a hopeful pre-professional, Ava is using her time in Boulder as a stepping stone towards the next level, determined to make the most of every opportunity on her path to the pros.

Ava started playing soccer at age four, but it wasn't until she was around nine that she saw a future in the sport. That passion, however, did not translate into an easy recruitment process. Unlike players who commit early in high school, she only had two offers from schools she didn't want to attend. Frustrated, Ava considered playing overseas instead. But fate had other plans. A coach who recognized her talent late in high school connected her with Colorado, and Ava’s story took a new turn.

Now a key player at CU, Ava plays multiple positions including center mid, wing, and outside back, but her impact extends beyond her versatility. On the field, she's known for her creativity, energy, and ability to bring a spark to the game. She thrives in high-pressure situations, with one of her most memorable moments being CU’s victory over Georgia in the first round of a tournament last fall.

Ava’s ambitions extend beyond college soccer. She doesn’t plan to play all four years at CU, as she's already lined up tryouts with professional teams in the U.S. this summer. If she performs well, she could be signed on the spot. Balancing personal goals with team commitments has been a challenge, and she admits that while she loves extra training, the team must come first.

Her international experiences have also influenced her playing style. That global perspective, along with early influences like her Argentinian coach who encouraged her creativity, helped shape her unique style on the field.

Allie Albright, a women’s soccer coach in Virginia, emphasizes the importance of adaptability. “Some of the best players aren't just technically skilled, but they know how to adjust in the moment,” she says. “The ability to read the game and change with it is what separates the great from the good.”

Ava’s long term goal is clear: she wants to play in the Champions League, win a game, and be the best player on the field. In the short term, if she stays at CU, she wants to help her team win the Big 12 Championship. But like many female athletes, she understands the challenges of professional soccer. The low pay and need for many players to take second jobs means financial stability isn't guaranteed. “It’s getting better,” she says, “but it’s still not sustainable for a lot of players.”

Off the field, Ava leads by example rather than words. She describes herself as hardworking, “a little lost” and easygoing - three words her teammates and coaches would likely agree with. Although she's deeply committed to soccer, she also values time outside the game, whether it's coaching kids, spending time outdoors, or appreciating the support system she's built.

Her commitment to soccer has come at a cost. She's missed out on school dances, social experiences, and even something as simple as studying in CU’s library. “I do wonder what it’d be like to be a normal college kid sometimes,” she admits, “but I wouldn’t be who I am today without soccer.”

Albright also highlighted the importance of mental resilience. “I’ve seen talented players struggle when the pressure is on. The ones who succeed embrace those moments,” she says.

Through it all, Ava has learned that hard work pays off. Not getting recruited was the most pivotal moment of her career; not because it broke her, but because it pushed her to work even harder. Now, as she stands on the edge of a professional career, she knows that same determination will continue to propel her forward.

For now, she remains focused. Each game, each training session, each opportunity to improve adds up to her bigger dream. If there's one thing Ava has proven, it's that no matter the obstacles, she'll find a way forward.`,
      },
    ],
  },
  {
    "id": "the-time-is-now",
    "title": "The Time Is Now",
    "type": "essay",
    "area": "Opinion",
    "date": "Spring 2024",
    "role": "Writer",
    "featured": true,
    "thumb": "assets/projects/the-time-is-now/cover.jpg",
    "credit": "Harper’s Bazaar",
    "focus": "center 18%",
    "summary": "A persuasive essay arguing that the explosion in women’s sports viewership is the moment for women behind the scenes in sports media to finally get their due.",
    "pull": {"text": "You can be the change. You can be the face of the sports media industry.", "by": ""},
    "tools": [
      "Persuasive writing",
      "Research",
      "MLA"
    ],
    "media": [
      {
        "kind": "text",
        "body": "March 2024 may have been the most exciting and eye-opening month for the women's sports industry in America. The buzz and hype that has formed surrounding Caitlin Clark and the rest of the NCAA women's basketball programs has been exhilarating and has raised a question in many viewers' minds. Can women's sports, as an industry, really compete against men's? Before this year, the numbers have always pointed towards men's sports, across the board, garnering more viewership than women's; however, this year's NCAA Women's Basketball National Championship game had over 4 million more viewers than the men's National Championship game. This comes after a recent huge upward spike in interest in women's sports, in my opinion really beginning with Nebraska's record-breaking women's volleyball game in the fall of 2023. So, with all of this new buzz and excitement surrounding women's sports, you would expect more recognition to have also come to the women behind the scenes, the women of the sports media industry. Sadly, this has not been the case, and discrimination against women in the sports industry continues.\n\nNevertheless, I believe that the time for change is now. I think that with a systemic shift in opinion towards women's sports happening in front of our eyes, the time in the spotlight for women behind the scenes is now. Sports media is a field that has historically been discriminatory against women; however, despite it being an exceptionally hard industry for women to succeed in, they can and will make change with time, persistence, and hypervigilance about the barriers that may lie ahead.\n\nI think it's important to begin with some baseline facts. Sports media as an industry is one that still falls into the category of \"overwhelmingly white and male,\" says Richard Lapchick, director of The Institute for Diversity and Ethics in Sport (TIDES), which studies hiring across the industry. Across the board, whether it be reporters, web specialists, sports editors, or really any other position in the sports media industry, all still averaged above 80% male employment in 2021 (Lapchick). Lisa Wilson, the former president of the Associated Press Sports Editors, says that \"We need those voices. We need that perspective. We need them making coverage and hiring decisions\" (qtd. in Lapchick). She said this in response to those same statistics, urging the industry to make a fundamental shift in its hiring demographics. All hope is not lost, though, as many categories have seen an increase in women's employment since 2018, and with trends continuing upwards, doors will only continue to open for women entering the industry.\n\nOne of the biggest challenges in the industry today is gender-congruent reporting, a phenomenon where women almost always are designated to report on women's sports, which are statistically viewed less, thereby not allowing them the recognition, screen time, or viewership they deserve in relation to their male counterparts (Boczek et al.). However, with the new and explosive rise in viewership towards women's sports, namely in basketball, I think that this will flip the tone on gender-congruent reporting and allow women in the sports media field to now receive adequate representation and recognition as they report on the ever-growing women's sports industry.\n\nToday's women's sports are actively reshaping the narrative surrounding viewership and engagement, attracting unprecedented audiences and proving that the appetite for women's sports is growing. This is a testament to their rising prominence and the shifting perceptions of both fans and sponsors. This growth in women's sports viewership, I believe, will be the first great leap for women in the sports media field. In the past five years, media coverage of women's sports has nearly tripled, paralleling the slight rise in employment for female sports reporters and professionals (Darvin). And it isn't just basketball that's garnering this rise in attention. Soccer, tennis, softball, and volleyball are charted as the highest-viewed women's sports globally in the past five years, per Wasserman's 2024 report (\"New Study\").\n\nDespite recent historic strides being made towards gender equality in the workplace and on the court, field, or pitch, many talented women in sports media have been compelled to leave the industry as a direct consequence of discrimination, demonstrating the urgent need for systemic reform. Katie Couric, a pioneer in broadcast journalism, a field that overlaps heavily with sports media, has been no stranger to sharing her lived experiences as a woman in a male-dominated industry. Couric has hosted The Today Show and CBS Evening News, had her own talk show named Katie, and was a Global Anchor for Yahoo News. Famously, she spoke out on the sexist attitude she faced from Bryant Gumbel, best known in sports as the longtime host of HBO's Real Sports, while working alongside him at The Today Show. This included comments, business decisions, and other career-affecting behavior that made her job harder, even while she was working at the top level of the field. This reality isn't news to any woman who works in the field, and is actually a systemic issue that needs to be solved at its core. Couric has also spoken out on how she feels as a mother of two young adult daughters who are in the media industry. She noted that \"they feel that anything is possible in terms of their careers\" (McGinn), and she is often an advocate of perseverance and persistence for women in the media industry. It is vital that young women looking to enter the sports media industry are fully aware of the hurdles they may face, such as gender bias and unequal opportunities, to better prepare them to navigate these challenges effectively and advocate for equitable treatment and systemic change.\n\nIn the midst of the growing popularity of women's sports, there is a tangible desire for change that can be used to address systemic issues within the sports media industry. The increase in viewership towards women's sports not only highlights the athletes' skills and the excitement of the games, but also puts a spotlight on the media professionals behind the scenes. Female sports journalists and broadcasters, often assigned to covering less popular events, now find themselves at the center of a booming industry. This shift presents a unique opportunity to redefine their roles and establish a stronger presence across all sports media, including in women's sports. The heightened viewership and success of events like the NCAA Women's Basketball Championship can encourage media channels to position women in more elevated positions, not only as reporters but also as experts and leading voices in sports journalism. As these women gain recognition, it can snowball into a broader shift within the industry, challenging outdated industry gender norms and paving the way for future generations of women in sports media. This change must be supported by deliberate policies and hiring decisions that promote diversity and inclusion, ensuring that women have equal opportunities to advance and succeed in their careers. By using the current rise of interest in women's sports, the media industry can make huge strides toward a more equitable and inclusive world, where the voices and talents of female reporters are valued just as highly as their male counterparts. I believe with proper training and empowerment at the educational level, women can come into the field with a collective powerful voice and make change in this systemically discriminatory industry. What better time to start than now? This isn't just about achieving equality in statistics, but about recognizing and elevating the impact that female perspectives bring to our perception and enjoyment of sports. Every story we hear from past professionals, every record we break, and every statistic we change is a new story in the history of sports, one that future generations will look back on as the turning point for gender equality in sports media. You can be the change. You can be the face of the sports media industry. You are strong, you are powerful, and you are here to make a difference."
      },
      {
        "kind": "sources",
        "items": [
          "Boczek, Karin, et al. \"Gender Byline Bias in Sports Reporting: Examining the Visibility and Audience Perception of Male and Female Journalists in Sports Coverage.\" Journalism, vol. 24, no. 7, 2023, pp. 1462–81, https://doi.org/10.1177/14648849211063312.",
          "Darvin, Lindsey. \"Media Coverage for Women's Sports Has Nearly Tripled in Five Years, According to New Research.\" Forbes, 31 Oct. 2023, www.forbes.com/sites/lindseyedarvin/2023/10/31/media-coverage-for-womens-sports-has-nearly-tripled-in-five-years-according-to-new-research/.",
          "Lapchick, Richard. \"Sports Media Remains Overwhelmingly White and Male, Study Finds.\" ESPN, www.espn.com/espn/story/_/id/32254145/sports-media-remains-overwhelmingly-white-male-study-finds. Accessed 28 Apr. 2024.",
          "McGinn, Daniel. \"Life's Work: An Interview with Katie Couric.\" Harvard Business Review, Dec. 2015, hbr.org/2015/12/katie-couric.",
          "\"New Study: Women's Sports Comprise 15% of Sports Media Coverage.\" Wasserman, 6 Mar. 2024, www.teamwass.com/news/new-study-womens-sports-comprise-15-of-sports-media-coverage/."
        ]
      }
    ]
  },
  {
    "id": "lgbtqia-athletes-in-sport",
    "title": "The Historical and Ongoing Impact of LGBTQIA+ Athletes in Sport",
    "type": "essay",
    "area": "Research Paper",
    "class": "Critical Sports Studies",
    "date": "May 2024",
    "role": "Writer",
    "thumb": "assets/projects/lgbtqia-athletes-in-sport/cover.jpg",
    "credit": "Winning, Martina Navratilova, Getty Images",
    "summary": "A research paper on how Billie Jean King, Megan Rapinoe, Orlando Cruz, Michael Sam and Glenn Burke challenged hegemonic masculinity in sport, and what leagues must do to fight homophobia.",
    "pull": {"text": "Nevertheless, they persisted and worked towards a more equitable sports world.", "by": ""},
    "tools": [
      "Academic research",
      "Critical analysis",
      "MLA"
    ],
    "media": [
      {
        "kind": "text",
        "body": "Sports hold a prominent place in many people's lives, serving as an outlet of physical fitness and personal achievement. It provides a sense of community and belonging, bringing individuals together from different backgrounds through competition, community, and camaraderie. For professional athletes, sports can be a vital outlet for self-expression, discipline, and the drive for excellence, often shaping their identities and careers. However, for LGBTQIA+ athletes, the pressure to follow traditional gender norms and heteronormative expectations in sport can overshadow many benefits, leading to career challenges and unique mental battles that straight athletes don’t face. Throughout sports history, it is safe to assume that there have been more LGBTQIA+ athletes than we know; however, there are several that stand out both from their athletic achievements and their commitment to a safer and more accepting sports world for LGBTQIA+ people. Billie Jean King and Megan Rapinoe have pioneered being a lesbian in professional sports, while also being standout athletes in their respective careers. Michael Sam, Glenn Burke, and Orlando Cruz have all overcome the hegemonic masculinity prominent in sport, and have stood out as openly gay athletes. Historically, these athletes have encountered discrimination, exclusion, and hostility from teammates, coaches, and fans, often forcing them to hide their true identities to maintain their careers. Despite the progress made in recent years towards inclusivity, many LGBTQIA+ athletes still compete in a world full of systemic barriers and prejudice. Their stories of resilience and courage highlight the ongoing struggle for equality and the critical need for continued advocacy and support within the sports world.\n\nBillie Jean King, a professional women's tennis player from Long Beach, California, had an astounding 25-year career dominating the tennis world. She was involved in one of the most influential moments in sports history, the Battle of the Sexes, where she competed against Bobby Riggs to make a point that women can compete on the same level as men. Billie Jean King’s efforts through the Battle of the Sexes have had lasting impacts on feminism and on the sports world over 50 years later. Denninger says, “because of Billie Jean King barriers began to fall and previously unimagined opportunities began to open for women in sports.” (Denninger, pg. 80). Her strive for female equality was not the only battle she faced in her career though, she also faced the challenge of being one of the first outed lesbians ever in modern sports. In 1981, King’s secretary publicly outed her as a lesbian, and revealed that they had been having an affair while King was married to a man. King revealed in a press conference that the allegations were true; however, she then dedicated the rest of her life’s work to the acceptance and benefit of LGBTQIA+ athletes in the professional sports world. King’s public coming out happened at the peak of her career, and due to such widespread homophobia, King lost almost $2 million in endorsements and sponsorships. This hate and discrimination is familiar to many LGBTQIA+ athletes, and is the reason that so many choose to hide their identities or sexual orientation from their careers as athletes. More recently, Megan Rapinoe, a women’s soccer player for the US national team, has been making waves as an open and proud lesbian. Rapinoe came out in 2012 shortly before the Olympic games that year, where she led the US team to a gold medal. At the time, she was one of the only female soccer players who was “out” but has opened the door to a much more accepting soccer community in the US. As it is for many LGBTQIA+ athletes; however, she did not reach this point of advocacy without immense hate and backlash. Rapinoe has faced repeated backlash over her strong and firm political views, including her refusal to meet Donald Trump at the White House following her 2019 World Cup win, and her kneeling during the National Anthem in recognition of racial injustice, and in solidarity with football player Colin Kaepernick. This backlash most often comes from more conservative audiences, and has only fueled Rapinoe to continue to advocate for social justice and LGBTQIA+ acceptance in the sports world. Rapinoe and King are both great examples of deviance in the sports world, challenging societal norms while breaking down barriers. Professor Vásquez-Zarate considers informal deviance as “involves a violation of an unwritten custom or shared understanding and is punished by informal sanctions administered by observers or peers” (Vásquez-Zarate, 2024). Although King and Rapinoe didn’t break any direct rules in their sport, their coming out stories caused them to lose financial and fan support, and garnered hate both online and at games. Nevertheless, they persisted and worked towards a more equitable sports world.\n\nDiscrimination is faced by almost all athletes who are LGBTQIA+; however, some experience different consequences and struggles than others. Due to sport’s masculine nature across the board and a history of systemic and hegemonic masculinity, gay men face different discrimination in their careers than women like King and Rapinoe do. Orlando Cruz was the first openly gay man in Boxing, but used his platform to be proud of his identity and fight for causes like the Pulse Nightclub Shooting in Orlando, Florida in 2016. However, Cruz struggled to come out originally, as the nature of boxing is extremely masculine, violent, and brutal. When he made his coming out statement in 2012, Cruz announced that he is a “proud gay man”, which sent waves through the sports world globally. Jon Saraceno with USA Today Sports said that Cruz’s statement “was a rare acknowledgement and unprecedented among active pro athletes in major sports.” (Saraceno, 2012). Cruz has gained the unwavering support of the LGBTQIA+ community and continue to advocate for acceptance in the boxing community. Other gay male athletes that have made history include Michael Sam, who was the first openly gay man to be drafted into the NFL, and Glenn Burke, who is often credited with being the first gay man in the MLB. Both baseball and football have roots deep in masculinity, with very masculine stereotypes still upheld today. One of these is the duality of masculinity and violence. Professor Vásquez-Zarate explains that “learning to use violence as a tool within a sport is frequently tied to the reaffirmation of a form of masculinity that emphasizes a willingness to risk personal safety and intimidate others”. (Vásquez-Zarate, 2024). This violent trait of masculinity translates into the experiences and fears that gay men face is dominantly masculine sports, as things like “running like a girl” and “throwing like a girl” often portray a lack of masculinity as wrong or unathletic. Guest Professor Mora describes the difference between masculinity and femininity as “‘opposites’ across physiological, psychological, and social dimensions” (Mora, 2024).  One of the best examples of this is Eric Anderson's study of the tie between gay athletes and hegemonic masculinity. Anderson describes the gay athlete as a paradox because gay male athletes \"comply with the gendered script of being male,\" yet they \"violate another masculine script through the existence of their same-sex desires\" (qtd.in Villanueva, pg. 157). Under hegemonic masculinity, being gay is wrongly treated as being feminine, so gay men are seen as less masculine no matter how they perform in their sport. All of these textual examples of the comparison between masculinity and homophobia in sport continues to validate and show that gay men struggle to feel accepted in the sports community due to the nature of sport itself.\n\nCombating homophobia in sports requires a diverse approach that addresses systemic issues and promotes a culture of inclusivity and acceptance. Education and awareness campaigns are crucial in helping to challenge stereotypes and disband harmful notions of masculinity within sports. Creating and enforcing policies that protect LGBTQIA+ athletes from discrimination and harassment can provide a safer and more supportive environment. The visibility and advocacy of openly LGBTQIA+ athletes, like Billie Jean King, Megan Rapinoe, Orlando Cruz, Michael Sam, and Glenn Burke, play a major role in normalizing diverse sexual identities and encouraging others to embrace their true selves without fear. Additionally, fostering allyship, defined by Professor Vásquez-Zarate as “a person that wants to fight for the equality of a marginalized group.” (Vásquez-Zarate, 2024), is vital to have among teammates, coaches, and fans in order to  build a community that stands against homophobia. Organizations, leagues, and sports institutions like the MLB, WTA, and NFL, must commit to ongoing efforts to promote diversity and acceptance, ensuring that all athletes, regardless of their sexual orientation or gender identity, can compete in their careers without systemic barriers like homophobia. Villenueva says in the book, “The changes that occurred during the previous four decades have disrupted these supposed ideas, as a growing number of people living in the United States identify with the LGBTQ community, as well as gender nonconformance.” (Villenueva, pg 121). That is why it is imperative that the fight for equality for the LGBTQIA+ community is ongoing and impactful, as more LGBTQIA+ athletes begin to come out and participate in mainstream professional sports. Sports organizations can work towards the end of discrimination in their league by launching campaigns such as CONCACAF’s #WhatsWrongisWrong to combat discrimination in sports stadiums from fans (Vásquez-Zarate, 2024). By collectively addressing these issues and honoring the LGBTQIA+ athletes that have pioneered acceptance in sports, the sports world can move closer to achieving true equality and respect for all athletes of all ages and genders."
      },
      {
        "kind": "sources",
        "items": [
          "Boomer, Lee. “Life Story: Billie Jean King.” Women & the American Story, 13 Mar. 2024, wams.nyhistory.org/growth-and-turmoil/feminism-and-the-backlash/billie-jean-king/#:~:text=In%201981%2C%20Billie%20Jean%20faced,conference%20and%20told%20the%20truth.",
          "Bregman, Scott. “Megan Rapinoe’s Visibility Shines a Light for the LGBTQ+ Community.” Olympics, 1 June 2023, olympics.com/en/news/megan-rapinoe-lgbtq-community-inspiration.",
          "Frank Olito, Scott Davis. “27 Professional Athletes Who Identify as LGBTQ.” Business Insider, Business Insider, www.businessinsider.com/professional-athletes-who-are-lgbtq#meanwhile-orlando-cruz-became-the-first-openly-gay-man-in-boxing-15. Accessed 30 May 2024.",
          "Saraceno, Jon. “Gay Boxer Orlando Cruz Struggled with Coming Out.” USA Today, Gannett Satellite Information Network, 19 Oct. 2012, www.usatoday.com/story/sports/boxing/2012/10/18/orlando-cruz-gay-boxer/1642373/.",
          "Villanueva, Nicholas. Critical Sports Studies: A Document Reader. Cognella, Inc, 2019.",
          "West, Alex. “People Hate Megan Rapinoe for Her Vocal Activism and Unapologetic Attitude.” Distractify, Distractify, 2 May 2024, www.distractify.com/p/why-do-people-hate-megan-rapinoe.",
          "Deninger, Dennis. Live Sports Media: The What, How and Why of Sports Broadcasting. 2nd ed., Routledge, 2022."
        ]
      }
    ]
  },
  {
    "id": "jordan-chiles-coverage",
    "title": "Stripped: How the Media Covered Jordan Chiles’ Olympic Medal Controversy",
    "type": "analysis",
    "area": "Media Analysis",
    "date": "Spring 2025",
    "role": "Writer / analyst",
    "thumb": "assets/projects/jordan-chiles-coverage/cover.jpg",
    "credit": "Amanda Perobelli/Reuters",
    "summary": "An analysis of how outlets from Fox News to The Athletic framed the Paris 2024 gymnastics appeal that cost Jordan Chiles her bronze, from procedural injustice to the racial harassment that followed.",
    "pull": {"text": "The mishandled appeal became the centerpiece of this controversy.", "by": ""},
    "tools": [
      "Media analysis",
      "Framing",
      "AP Style"
    ],
    "media": [
      {
        "kind": "text",
        "body": "Jordan Chiles found herself at the center of one of the biggest controversies of the 2024 Paris Olympics this past summer. Chiles, an elite U.S. gymnast, was thrust into a storm of legal disputes, procedural chaos and public scrutiny following her individual floor routine that secured Chiles her first individual Olympic medal. The controversy arose when Chiles, who initially placed fifth in the event, was awarded a bronze medal after a score appeal was made by her coach, Laurent Landi. Days later, that decision was reversed, and she was stripped of her medal. Later, media outlets began to clarify that the medal was never truly hers to begin with, and the mishandled appeal became the centerpiece of this controversy.\n\nThe appeal process itself was found to be filled with procedural errors. In normal circumstances, coaches have a four-minute window after a score is posted to file an appeal; however, the window is only one minute when the last gymnast is done competing, as Chiles was in this event. Coach Laurent Landi was found to have submitted the appeal four seconds past the official time limit, and just 64 seconds after the original score was posted. The appeal was accepted by the event’s scoring system, but this mistake soon became the focal point of the following legal battle. Despite USA Gymnastics’ claim and video evidence that Landi had submitted the appeal within 47 seconds, the Court of Arbitration for Sport (CAS) refused to review the footage, and maintained that the appeal was invalid.\n\nThe gymnast on the other side of this dispute was Romanian Ana Barbosu, who found herself in an equally frustrating place. After the U.S. appeal was accepted, Barbosu was taken out of contention for a medal in the event. However, two weeks later, the International Olympic Committee (IOC) reinstated Barbosu as the rightful bronze medalist following a hearing held by CAS. Media outlets, including Fox News and The Athletic, highlighted the delayed recognition Barbosu experienced, although noting that a special ceremony was held for her in Bucharest, Romania’s capital. The coverage balanced the perspectives of both gymnasts during this confusing time, portraying Chiles as a victim of the chaos and Barbosu as someone whose achievements were undermined at the highest level.\n\nThroughout the controversy, journalism outlets framed the story mainly through a lens of injustice. Most narratives stuck with the archetype of having Chiles shown as a victim and wronged athlete, caught up not only by the competition itself but also the subsequent legal battle. The mishandling of the appeal only drew more attention to the issue of fairness within elite sports, and media outlets heavily emphasized the systemic flaws that were revealed within the IOC and CAS.\n\nAfter the appeal and reversal of her medal, Chiles faced racial harassment on social media. This highlighted a deeper cultural issue in which Black athletes’ success and controversy are often met with racial hatred online, even when race has no relevance to the event, as was the case here. Media outlets confirmed that the appeal and medal reversal had nothing to do with Chiles’ race or even her performance itself, rather it was a result of a dysfunction within the Olympic institution.\n\nThe scandal ultimately revealed how rare appeals are in Olympic gymnastics. The investigation uncovered numerous technical errors, ranging from unclear time limits within the systems to inconsistencies in how appeals are processed. This case not only brought forth procedural flaws but also underscored the need for clearer guidelines to protect athletes going forward.\n\nFor Jordan Chiles, the ordeal became a defining moment. The legal battle is still ongoing today with Chiles’ legal team filing multiple appeals to the Swiss Federal Tribunal in an effort to have the decision overturned. As of early this year, her case remains tied up in legal proceedings, reflecting the slow moving nature of international sports governing bodies, despite their initial push for a quick and rushed hearing during the Olympics."
      }
    ]
  },
  {
    "id": "gen-z-womens-sports-research",
    "title": "Do Gen Z Fans Follow Women’s Sports More Than Past Generations?",
    "type": "essay",
    "featured": true,
    "area": "Research Design",
    "class": "Research Methods",
    "date": "Summer 2025",
    "role": "Researcher",
    "thumb": "assets/projects/gen-z-womens-sports-research/cover.jpg",
    "credit": "Nebraska Athletics",
    "summary": "A research proposal asking whether Gen Z is more likely to follow women’s sports, with a literature review, three hypotheses and a generational survey built to test them.",
    "pull": {"text": "Gen Z isn’t just consuming sports like previous generations, they’re interacting with it differently.", "by": ""},
    "tools": [
      "Literature review",
      "Survey design",
      "APA"
    ],
    "results": [
      {
        "label": "Hypotheses",
        "value": "3"
      },
      {
        "label": "Survey questions",
        "value": "10"
      },
      {
        "label": "Studies reviewed",
        "value": "5"
      }
    ],
    "media": [
      {
        "kind": "heading",
        "text": "The Question"
      },
      {
        "kind": "text",
        "body": "As a sports media minor, I’ve decided to focus my research on the media coverage of women’s sports. I see this as one of the most exciting and quickest growing areas in the sports world today. The momentum behind women’s leagues across various sports reflects a broader shift in how fans engage with and value women’s sports. My research question is: Are Gen Z sports fans more likely to follow women’s sports than previous generations? Currently, I believe the answer is yes. Factors like social media engagement, the rise of athlete influencers, and ongoing cultural changes around gender equality are all likely influencing how younger generations are connecting with women’s sports.\n\nIn recent years, interest in women’s sports has been gaining traction, especially among younger fans. Even though women’s leagues have existed for decades, they’re often overlooked by mainstream media and the general public. However, Gen Z seems to be changing the pattern. This generation is more likely to value equality and representation in the media, which may be shifting how fans engage with women’s sports compared to older generations like Millennials or Baby Boomers.\n\nThere’s research that shows Gen Z isn’t just consuming sports like previous generations, they’re interacting with it differently. Murray (2022) found that Gen Z fans are more likely to follow sports content through social media and digital platforms, rather than just watching games on TV or streaming services. This puts them in front of a wider range of sports content, including women’s leagues that usually get less airtime, such as rugby or mountain biking. The way Gen Z consumes sports may be giving women’s sports a launchpad to grow.\n\nAnother joint study by Mansfield, Kilvington and Price (2023) looked at how Gen Z views gender inequality in sports. In interviews and focus groups, younger participants were more likely to call out inequity in media coverage, and support women’s sports as a way to push for societal change. They also showed strong support for women’s sports as a way to promote social progress. Older generations, on the other hand, were generally more accepting of the status quo, often pointing to “tradition”, ratings, or funding to justify the media imbalance. This suggests Gen Z might not only watch more women’s sports, but actually want to see the system shift toward more balanced coverage.\n\nOne reason for this might be that Gen Z is drawn to individual athletes rather than entire teams. According to a study from NYU’s Tisch Institute (2023), younger fans, especially women, are likely to follow female athletes on platforms like Instagram or TikTok. These athletes often post personal updates, behind the scenes content, or commentary on social issues that helps build stronger connections with fans, and in turn a heightened attention towards their sport. That kind of attention is a big deal for athletes, especially in the wake of NIL (name, image, and likeness), and may be one of the reasons Gen Z fans are more tuned into women’s sports than people who grew up with cable TV and newspaper scores.\n\nThe idea of what it means to be a “real fan” also plays into generational differences. Ernst and Naraine (2023) studied how Gen Z women sports fans feel about being taken seriously. A lot of them reported having to prove themselves more than male fans, which can be frustrating. But they also found that Gen Z is more likely to push back on these stereotypes. That willingness to challenge outdated ideas could lead to more welcoming fan spaces, both online and in person, and might help bring more people into the women’s sports conversation.\n\nFinally, athletes themselves are seeing a big impact. Drouin (2023) found that Gen Z fans are especially loyal to athletes who speak out on social issues. Since a lot of high-profile female athletes are involved in activism, Gen Z may be more drawn to them than older generations who tend to separate politics from sports.\n\nOverall, the evidence suggests that Gen Z’s values, digital habits, and interest in athlete-driven social content makes them more likely to follow women’s sports than older generations. Understanding these differences can help sports media and brands connect more effectively with fans today, and hopefully build more support for women’s leagues going forward."
      },
      {
        "kind": "heading",
        "text": "Hypotheses"
      },
      {
        "kind": "list",
        "items": [
          "H1: Gen Z is more likely to follow women’s sports than older generations.",
          "H2: Gen Z sports fans are more likely to follow individual female athletes on social media than teams.",
          "H3: Gen Z holds more favorable attitudes towards gender equality in sports than older generations."
        ]
      },
      {
        "kind": "heading",
        "text": "Method"
      },
      {
        "kind": "text",
        "body": "For this study, I plan to conduct a survey that asks sports fans from different generations about their views on women’s sports and how they typically consume sports news. I’ll ask questions about their overall favorability toward women’s sports, how often they watch or follow games, and which platforms they use to consume sports content. Regardless of if that’s pre-game shows on TV, social media, podcasts or anything else.\n\nTo gather responses, I’ll be using reddit. It’s a platform with a wide age range of users and a ton of active sports communities, so it should be a good way to reach fans from Gen Z, Millennials, Gen X, and Baby Boomers. Since I’m mainly posting the survey where it’s easy to access and share, this will be considered convenience sample. While it’s not perfectly random, it should still give me a better idea of how fans from across generations are engaging with women’s sports.\n\nThe independent variable is the respondent’s generation, which will be categorized based on birth year. I’m using the following breakdown, Gen Z: 1997-2012, Millennials: 1981-1996, Gen X: 1965-1980, Boomers: 1946-1964.\n\nThe dependent variable is the level of engagement with women’s sports, according to the responder. This will be measured by asking how often participants watch women’s sports, follow women’s teams or athletes on social media, and how favorably they view women’s sports overall. I will also include control variables such as gender and overall interest in sports to see if these affect the results."
      },
      {
        "kind": "list",
        "ordered": true,
        "items": [
          "Participant opens online survey link.",
          "Participant will read statement outlining survey and time expectation (5-6 minutes)",
          "They answer basic demographic questions (age, gender, generation)",
          "They answer questions about their sports interests, such as how often they watch sports and which types.",
          "They respond to questions specifically about women’s sports, such as how often they watch, follow, or engage with women’s leagues or athletes.",
          "Submit survey."
        ]
      },
      {
        "kind": "heading",
        "text": "The Survey"
      },
      {
        "kind": "list",
        "ordered": true,
        "items": [
          "What year were you born?  →  Text box response  (Used to categorize participants by generation)",
          "What gender do you identify as?  →  Male · Female · Nonbinary · Prefer not to say  (Gender may influence attitudes towards women’s sports and is useful for analysis)",
          "How often do you watch sports in general?  →  Never · Rarely · Sometimes · Often  (Measures overall engagement with sports)",
          "How often do you watch women’s sports?  →  Never · Rarely · Sometimes · Often  (Highlights how actively participants engage with specifically women’s sports)",
          "How favorable is your opinion of watching women’s sports?  →  Very unfavorable · Somewhat unfavorable · Neutral · Somewhat favorable · Very favorable  (Assesses attitudes towards women’s leagues)",
          "Do you follow any women’s sports teams or female athletes on social media?  →  Yes · No, I choose not to engage with women’s sports on social media · No, I am not actively on social media sites  (Helps determine direct social media engagement with women’s sports)",
          "Which platforms do you use to keep up with sports news?  →  Social media · Podcasts · Sports Apps · Television  (Identifies how participants consume sports content)",
          "Which type of sports content do you engage with most on social media?  →  Highlights · Interviews · Athlete updates · Behind the scenes · I don’t use social media for sports  (Measures preferences for content and interaction style)",
          "Do you believe women’s sports deserve more media coverage?  →  Yes · No · Not sure  (Gauges support for greater visibility and equity)",
          "How likely are you to watch women’s sports in the future?  →  Very unlikely · Unlikely · Neutral · Likely · Very Likely"
        ]
      },
      {
        "kind": "sources",
        "items": [
          "Mansfield, L., Kilvington, D., & Price, J. (2023). Gender inequality in sport: Perceptions and experiences of Generation Z. University of Worcester. https://eprints.worc.ac.uk/10568/1/Gender%20Inequality%20in%20Sport_Final%20Version%20%281%29.pdf",
          "Murray, M. (2022). Sports marketing and branding among Gen Z and their digital worlds. Gettysburg College. https://cupola.gettysburg.edu/cgi/viewcontent.cgi?article=2191&context=student_scholarship",
          "NYU Tisch Institute for Global Sport. (2023). Female sport fandom: Insights from the growing female market. New York University. https://www.sps.nyu.edu/content/dam/sps/academics/departments/tisch-institute-for-global-sport/pdfs/Female_Sport_Fandom_White_Paper.pdf",
          "Ernst, M., & Naraine, M. (2023). Who says she’s not a true fan? Perceptions of fan authenticity among Gen Z women sports fans. ResearchGate. https://www.researchgate.net/publication/373733177_Who_Says_She%27s_Not_a_True_Fan_Perceptions_of_Fan_Authenticity_Among_Gen_Z_Women_Sports_Fans",
          "Drouin, J. (2023). Sports celebrity influence on the behavioral intentions of Generation Z. University of New Hampshire Scholars’ Repository. https://scholars.unh.edu/cgi/viewcontent.cgi?article=1408&context=honors"
        ]
      }
    ]
  }
,

  /* ===================== MORE WORK ===================== */
  /* ---------------------------------------------------------------- */
  {
    id: "hurts-breaking-graphic",
    title: "Breaking: Jalen Hurts Ruled Out vs. Panthers",
    type: "social",
    class: "Athletic Media Relations",
    area: "Social Media",
    date: "Oct. 2026",
    role: "Designer",
    thumb: "assets/projects/hurts-breaking-graphic/graphic.jpg",
    summary:
      "A breaking-news injury graphic for Instagram announcing the Eagles' starting QB is out for Week 6, built to stop the scroll and deliver the news in one glance.",
    tools: ["Graphic design", "Instagram 4:5 format"],
    media: [
      {
        kind: "image",
        src: "assets/projects/hurts-breaking-graphic/graphic.jpg",
        caption: "Breaking-news graphic, sized 4:5 for the Instagram feed.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "eagles-titans-recap",
    title: "The Eagles Stay Cool on Lava-Like Turf, Beat Titans 24-20",
    type: "reporting",
    class: "Athletic Media Relations",
    area: "Game Recap",
    date: "Sept. 2026",
    role: "Writer",
    featured: true,
    thumb: "assets/projects/eagles-titans-recap/cover.jpg",
    credit: "Kiel Leggere/Philadelphia Eagles",
    summary:
      "A full game recap of the Eagles' last-minute road win in Nashville, written in AP style with quotes, key stats, a play-by-play breakdown, and what's up next.",
    pull: {"text": "It was literally like everything just stopped. It was just slow motion.", "by": "Darius Cooper, Eagles WR"},
    tools: ["AP Style", "Game recap"],
    media: [
      {
        kind: "text",
        body: `NASHVILLE, Tenn. — With the turf at Nissan Stadium measuring a whopping 157 degrees, the Philadelphia Eagles saved their hottest drive of the day for the final two minutes Sunday, pushing their way to a 24-20 win over the Tennessee Titans in their NFL road opener.

The Eagles trailed 20-17 with just 1:56 left in the game and no timeouts. Nine plays later, quarterback Jalen Hurts found wide receiver Darius Cooper for a 3-yard touchdown with nine seconds to spare. Philadelphia (2-0) completed its mission Sunday without star running back Saquon Barkley for most of the first half and with tight end Dallas Goedert out after a second-quarter knee injury.

“They fought and they clawed, and they scratched,” head coach Nick Sirianni said of his team after the game.

Hurts threw for 264 yards, two touchdowns and two picks, and DeVonta Smith backed him up all day with 10 catches for 117 yards and a touchdown.

The game-winning catch was the first career touchdown for Cooper, a second-year special teams player who made the roster undrafted out of Tarleton State.

“It was literally like everything just stopped. It was just slow motion,” Cooper said about the play after the game.

Dontayvion Wicks added five catches for 74 yards and Jake Elliott nailed a 58-yard field goal. On defense, the Eagles held Cam Ward to 183 passing yards, Jihaad Campbell had a team-high 10 tackles, and Jalen Carter made the biggest sack of the game.

HOW IT HAPPENED: Philly deferred to start the game, and their defense sent the Titans right back off the field in just three plays. The Eagles’ first drive was 15 plays all the way to the Tennessee 8-yard line, but Amari Hooker picked off Hurts in the end zone and took it back 92 yards before Makai Lemon caught him at the Philadelphia 10-yard line.

Four plays later, Ward snuck it into the end zone from a yard out on fourth-and-goal, and the Titans took the lead 7-0 with 4:22 left in the first quarter.

The Eagles bounced back with an 11-play, 65-yard drive, and Tank Bigsby got it in from two yards out to tie the game 7-7 early in the second. On the next drive, a holding call backed the Eagles up to second-and-19, but Hurts hit Smith on a deep crosser for a 22-yard touchdown, putting the Eagles up 14-7. Tennessee made a couple of big plays in the last minute of the half, with kicker Joey Slye knocking in a 37-yard field goal to put the Titans to 10-14 as the clock went to halftime.

Elliott drilled a 58-yarder midway through the third sending the Eagles to 17-10; however, the Titans answered quick with a 12-play, 69-yard drive, and Ward dove for the pylon on a 1-yard touchdown to tie the game 17-17 with 57 seconds left in the third quarter.

Early in the fourth, Cooper secured his career-longest catch at 23 yards, but a few plays later Marcus Harris picked off Hurts on a deep ball. Tennessee drove to the Philadelphia 9 before Carter sacked Ward on first-and-goal, and Slye knocked in another defining field goal to put the Titans ahead 20-17 with just under two minutes left in the game.

With America and all Eagles fans on the edge of their seats, the Eagles didn’t break under the pressure and drove their way to victory. Wicks made a leaping 20-yard catch on third-and-6, Smith converted yet another third-and-6 with a 19-yarder to the Tennessee 3-yard line, and on the next snap Hurts pulled right and found Cooper wide open in the back of the end zone, bringing the Eagles up 24-20 with 9 seconds left in the game.

Ward’s last throw from midfield fell incomplete as time ran out. Game over. Go Birds.

UP NEXT: The Eagles play the Bears on Monday Night Football, Monday, Sept. 28, at Soldier Field in Chicago. Kickoff is at 8:15 p.m. ET on ESPN and ABC.`,
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "cu-spring-game-mock-post",
    title: "Colorado's 2025 Spring Game: A Mock Instagram Carousel",
    type: "social",
    class: "Sports Reporting",
    area: "Social Media Post",
    date: "Spring 2025",
    role: "Designer & copywriter (concept)",
    thumb: "assets/projects/cu-spring-game-mock-post/slide-1.jpg",
    focus: "center 30%",
    credit: "Max Miller",
    summary: "A mock Instagram carousel recapping Colorado's 2025 Spring Game: three designed slides covering the final score, the retired jerseys for Shedeur Sanders and Travis Hunter, and Deion Sanders' postgame reaction, plus the caption to go with them.",
    pull: { text: "Fall can’t come soon enough in Boulder.", by: "" },
    tools: ["Graphic design", "Copywriting", "Instagram"],
    media: [
      { kind: "heading", text: "The slides" },
      {
        kind: "gallery",
        items: [
          { src: "assets/projects/cu-spring-game-mock-post/slide-1.jpg", caption: "Slide 1: the final score. Photo: Max Miller" },
          { src: "assets/projects/cu-spring-game-mock-post/slide-2.jpg", caption: "Slide 2: retiring #2 and #12. Photo: Max Miller" },
          { src: "assets/projects/cu-spring-game-mock-post/slide-3.jpg", caption: "Slide 3: Coach Prime's reaction. Photo: Max Miller" },
        ],
      },
      { kind: "heading", text: "The caption" },
      {
        kind: "text",
        body: `Swipe through the top moments from Colorado’s 2025 Spring Game 🔥

Coach Prime’s Buffaloes gave fans a taste of what’s to come this fall. With 20,430 fans packing Folsom Field, the third-largest spring game crowd in program history, the energy was electric.

Transfer QB Kaidon Salter led the air attack, going 9-for-11 with 67 yards. Sophomore Ryan Staub and freshman Juju Lewis each scored a touchdown to fire up the crowd.

On the defense, walk-on safety Ben Finneseth shined just hours after being awarded a scholarship by Deion Sanders, who reserves a couple for star players who put in the work both on and off the field. TJ Branch closed the day with a clutch interception, and Buck Buchanan wowed the crowd with a 60-yard bomb through the uprights. The final score was Gold 25 - Black 17.

Fall can’t come soon enough in Boulder. #CoachPrime #CUBuffs #DeionSanders #CollegeFootball #Big12`,
      },
    ],
  },
  {
    id: "pitt-vt-live-tweets",
    title: "Live-Tweeting Pitt at Virginia Tech",
    type: "social",
    class: "Athletic Media Relations",
    area: "Social Media",
    date: "Oct. 2026",
    role: "Social media manager (concept)",
    featured: false,
    thumb: "assets/projects/pitt-vt-live-tweets/cover.jpg",
    credit: "Virginia Tech Athletics",
    summary:
      "A full gameday live-tweet thread written as @HokiesFB, from pregame hype to the final whistle, with the strategy behind every post and the photo I'd pair with it.",
    pull: {"text": "Enter Sandman time 🎶🔥 Lane, get LOUD", "by": "@HokiesFB concept post"},
    tools: ["X / Twitter", "Live coverage", "Brand voice"],
    media: [
      {
        kind: "posts",
        name: "Virginia Tech Football",
        handle: "@HokiesFB · concept",
        items: [
          {
            label: "Pregame",
            text: "4-0 vs. 5-0. You won’t want to miss this one 👀 Catch it at 7 PM on ESPN 📺 #Hokies #ThisIsHome",
            note: "My pregame post gives the details of who’s playing while hyping up VT fans for a stellar matchup in Blacksburg. I paired it with the Hokies’ gameday graphic to catch attention and spread the game info.",
          },
          {
            label: "Kickoff",
            text: "Enter Sandman time 🎶🔥 Lane, get LOUD #Hokies #GoHokies",
            note: "Designed for just before kickoff, hyping up fans around the world. No photo needed; people know what it means. It paired with the way ESPN broadcast Enter Sandman, letting the crowd sing instead of playing the whole track.",
          },
          {
            label: "Q1",
            text: "Opening drive took 1:16 ⏱️ Fastest opening score of the year. The offense is COOKING 🧑‍🍳 #Hokies #GoHokies",
            note: "After a huge opening drive it felt right to keep the excitement and updates going. Paired with a pic of Que’Sean Brown’s 38-yard run to score.",
          },
          {
            label: "End Q1",
            text: "After the 1st: Hokies 14, Panthers 7 📈 #Hokies #ThisIsHome",
            note: "A quick score update at the first natural break to keep fans in the loop, paired with a pic of Grunk’s 1-yard TD.",
          },
          {
            label: "Half",
            text: "30 minutes down, 30 to go ⏱️ Hokies lead 24-21 #Hokies #ThisIsHome",
            note: "Halftime is one of the biggest moments to give fans a score update, so I kept it simple, with a pic of Ayden Greene’s TD to highlight the play that put the Hokies up.",
          },
          {
            label: "End Q3",
            text: "Down 4pts heading into the fourth. Lane, we need you! 🗣️🔥 #Hokies #GoHokies",
            note: "A rally cry for the end of Q3, calling on an electric, sold-out Lane to rally the Hokies to victory. No photo needed.",
          },
          {
            label: "Q4",
            text: "Safety! Noah Chambers said NOT TODAY 🙅‍♂️ Two points and the ball back 🏈 Hokies cut it to 35-26. #Hokies #GoHokies",
            note: "The Hokies’ first safety since 2025 needed its own post instantly. It also flipped the momentum, so I’d pair it with a pic of the safety itself.",
          },
          {
            label: "Q4",
            text: "Remember the name 👏 Freshman Davion Brown’s just had his first career TD bringing the game to 35-33 with 10:07 left. #Hokies #GoHokies",
            note: "A first career TD that puts us within two is a fun stat and key moment. Adding the game clock reminds fans there’s still PLENTY of time, and the TD pic gives Brown his flowers.",
          },
          {
            label: "Q4",
            text: "400+ PASSING YARDS 🤯 Only the third Hokie QB ever to do it. Grunk is HIM #Hokies",
            note: "A program-history milestone gets its own post no matter what. Paired with a pic of Grunk throwing from this game.",
          },
          {
            label: "Final",
            text: "Final from Lane: PITT 35, VT 33. Onto Cal 🌉 #Hokies #ThisIsHome",
            note: "Heartbreak. I left out the missed kick so as not to rub salt in the wound, and kept it informative instead.",
          },
        ],
      },
      { kind: "link", href: "assets/projects/pitt-vt-live-tweets/live-tweets.pdf", label: "View the original assignment (PDF)" },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "pitt-vt-event-plan",
    title: "What’s Your Event? Gameday Social Plan",
    type: "social",
    class: "Athletic Media Relations",
    area: "Social Strategy",
    date: "Sept. 2026",
    role: "Social strategist (concept)",
    thumb: "assets/projects/pitt-vt-event-plan/cover.jpg",
    credit: "Virginia Tech Athletics",
    summary:
      "A social media game plan for Pitt at Virginia Tech written as @HokiesFB: the event brief, accounts to tag, the brand’s voice, and pregame, win, and loss posts ready to go.",
    pull: {"text": "Not our night. Still our team. On to Berkeley.", "by": "@HokiesFB concept post"},
    tools: ["Event planning", "Brand voice", "X / Twitter"],
    media: [
      { kind: "heading", text: "The Brief" },
      {
        kind: "text",
        body: `Who: Pittsburgh Panthers at Virginia Tech Hokies · When: Friday, Oct 2, 7:00 p.m. ET · Where: Lane Stadium, Blacksburg, Va. · How: Streaming on ESPN

Who am I? Virginia Tech Football, @HokiesFB on X.

Accounts to tag: @HokiesFB, @HokieSports, @EGrunkemeyer (QB), @Luke.Reynolds14 (TE), @6.blive (RB Jeffrey Overton Jr.), plus @PittFB (opponent), @ACCFootball and @ESPNCFB. Hashtag: #LetsGoHokies

The Virginia Tech vs. Pittsburgh game is a matchup fans have circled on their calendars, and after two seasons without meeting, it’s being called the first real test of the season for both teams. The Hokies lead the series 12-11 and won their last meeting in 2023. Both teams come in at 3-0. James Franklin has led the Hokies to a strong start in his first season in Blacksburg, and Pat Narduzzi just became Pitt’s all-time winningest coach, so both have a lot to prove at Lane Stadium in October. Pitt has also historically struggled in Blacksburg, winning only three of its 11 games at Lane, which makes it an extra fun factor since this is Pitt’s first road game of the season.`,
      },
      { kind: "heading", text: "Studying the Voice" },
      {
        kind: "text",
        body: "The Hokies have a punchy, direct, and casual tone across socials, often pairing a short caption with a graphic conveying the score, visuals, or other engaging media. These real @HokiesFB posts were my reference:",
      },
      {
        kind: "gallery",
        items: [
          { src: "assets/projects/pitt-vt-event-plan/hokiesfb-example-1.jpg" },
          { src: "assets/projects/pitt-vt-event-plan/hokiesfb-example-2.jpg" },
          { src: "assets/projects/pitt-vt-event-plan/hokiesfb-example-3.jpg" },
        ],
        caption: "Reference posts from @HokiesFB (not my work).",
      },
      { kind: "heading", text: "My Posts" },
      {
        kind: "posts",
        name: "Virginia Tech Football",
        handle: "@HokiesFB · concept",
        items: [
          { label: "Pregame", text: "Leaves change, lane doesn't. See you Friday 7 p.m. 🦃 #LetsGoHokies" },
          { label: "If we win", text: "STILL UNDEFEATED 😤 Hokies 31, Pitt 24. #LetsGoHokies" },
          { label: "If we lose", text: "Final from Lane: Pitt 27, Hokies 24. Not our night. Still our team. On to Berkeley. 🦃 #LetsGoHokies" },
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "cu-coverage-review",
    title: "How’d We Do? Reviewing CU’s Season-Opener Coverage",
    type: "analysis",
    class: "Athletic Media Relations",
    area: "Coverage Review",
    date: "Sept. 2026",
    role: "Writer / analyst",
    thumb: "assets/projects/cu-coverage-review/cover.jpg",
    credit: "Liz Munsterteiger",
    summary:
      "A breakdown of how Colorado Athletics covered the Buffs’ comeback season opener across CUBuffs.com, Instagram, X, TikTok and Facebook, and what made it work.",
    pull: {"text": "I’m constantly inspired and impressed by the CU Athletics media team. They’re truly making magic happen.", "by": ""},
    tools: ["Media analysis", "Content audit"],
    results: [
      { label: "Articles reviewed", value: "14" },
      { label: "Platforms audited", value: "5" },
    ],
    media: [
      {
        kind: "text",
        body: `Man, oh man, COLLEGE FOOTBALL IS SO BACK!! We truly couldn’t have asked for a better season opener, and even after that rollercoaster of a game, Colorado Athletics kept the high going with the post-game media. To start, my two favorite pieces that came from the game were “The Company It Keeps: Where Thursday’s Comeback Fits” and the jaw-dropping almost 11-minute documentary put out by @CUBuffsFootball recapping the Buffs’ time in Atlanta. Lives were changed by that video.

As for the numbers, CUBuffs.com put out fourteen articles in total about the season opener: seven the week before kickoff and seven after the win, ranging in topics from the Georgia-heavy roster, a breakdown of the game-winning block, and of course a much-needed jab at the pre-season trope of the “small Colorado football team.” @CUBuffsFootball did their jobs across Instagram, X, TikTok, and Facebook with a mix of gameday graphics, key-player interviews, a glimpse into pre-game practice, edits, and the occasional, but well-deserved, meme-relevant post (walk in yo trap, take over yo trap). I’m constantly inspired and impressed by the CU Athletics media team. They’re truly making magic happen.

The quotes are really what sold the written side of coverage this week for me. My favorite Coach Prime quote came in true Deion fashion: “I never flinched, man, I told several people on the sideline we're going to make it very, very interesting, but we're going to win this game. That's just the faith I have in these young men and the coaching staff.” No matter what, Deion believes in his players and his staff, and that love is radiant throughout the playing, the game coverage, and the glimpses the outside world gets into practices and team meetings.

That brings me to my favorite pieces of the coverage. First, the time machine going through the history of Colorado Football’s walk-offs. I’m lucky enough to have watched the CSU game that ran into the next day from the student section — a moment I’ll never forget. To relive the spirit of that resilient Buff team from my couch for my senior year’s season opener just added another gem to the crown of my time as a Buffs fan. Lastly is the incredible 11-minute documentary put together by the CU Football creative team. The way I would kill to be a fly on the wall for the quick turnaround and making of that video. From the cinematography, the scoring, and the storytelling beginning with the Buffs’ arrival in Atlanta, it really conveyed the hope, breath-holding, and excitement that came with the game we were given on Thursday night.

I’m going to go out on a limb here and say that I don’t have anything that I would change from the media recap of last week’s game. The stellar season opener paired with Colorado’s world-class media team created a perfect storm that rode the game high all the way into this upcoming weekend. What a way to start the season. I can’t wait to see where we go from here. SKO BUFFS!`,
      },
      {
        kind: "image",
        src: "assets/projects/cu-coverage-review/coverage-screenshots.jpg",
        caption: "Coverage I reviewed from CUBuffs.com and @CUBuffsFootball (not my work).",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: "good-bad-social",
    title: "Good Post, Bad Post: A Social Media Teardown",
    type: "analysis",
    class: "Athletic Media Relations",
    area: "Social Media Critique",
    date: "Sept. 2026",
    role: "Analyst",
    thumb: "assets/projects/good-bad-social/cover.jpg",
    credit: "Bartek Woliński/Red Bull Content Pool",
    summary:
      "What makes a sports post stop the scroll, and what makes fans keep scrolling. Two standouts and two misses, broken down by video, graphics, captions and photos.",
    pull: {"text": "This short, bland caption left users wanting more.", "by": ""},
    tools: ["Instagram", "Content critique"],
    media: [
      { kind: "heading", text: "Good" },
      {
        kind: "text",
        body: `VIDEO — Red Bull Rampage coverage: Red Bull has an incredible social media strategy, making them one of the most followed and best-known brands for their advertising. This recap from Red Bull Rampage catches viewers instantly by showing a rider falling off their line and down the mountain within the first 5 seconds of the clip. That, paired with a full-screen ratio built for Instagram, stops users in their tracks and draws them into the video.

GRAPHICS — Virginia Tech vs. Boston College final score: This post caught my eye instantly as an efficient, clean, and clear graphic conveying the final score of the Hokies’ most recent game. Pairing a key game-moment photo with the box score separated at the bottom creates a visually appealing graphic that conveys the win really well.`,
      },
      {
        kind: "gallery",
        items: [
          { src: "assets/projects/good-bad-social/good-redbull-rampage.jpg", caption: "Red Bull: Rampage recap" },
          { src: "assets/projects/good-bad-social/good-vt-final-score.jpg", caption: "@HokiesFB: final score graphic" },
        ],
      },
      { kind: "heading", text: "Bad" },
      {
        kind: "text",
        body: `CAPTION — A club volleyball nationals recap: Even after a hard tournament, a recap post needs more in the caption. Even if you didn’t win, showcase stats about how your team played, who had key moments, or a fun team memory. This short, bland caption left users wanting more and curious about what actually happened at Nationals.

PHOTO — A club rugby pre-season camp post: The lighting, angle, and composition all create the perfect storm for a weak post. Even adding it into a carousel would have been a better option, but it’s not a suitable photo for a team’s account that fans, family, friends, and recruits turn to to learn more about the org.`,
      },
    ],
  },
  /* ============ ATHLETIC MEDIA RELATIONS ============ */
  {
    id: "beamer-ball-blocked-kicks",
    title: "Beamer Ball: 136 Blocked Kicks and the Story They Tell",
    type: "reporting",
    area: "Stats Feature",
    class: "Athletic Media Relations",
    date: "Nov. 2026",
    role: "Writer",
    thumb: "assets/projects/beamer-ball-blocked-kicks/cover.jpg",
    focus: "center 62%",
    credit: "AP Photo/John Bazemore",
    summary: "A \"boring stat, made interesting\" assignment: how Frank Beamer turned the blocked kick into Virginia Tech's identity, and what the numbers say about the end of his era.",
    pull: { text: "On paper that's a boring number, but it shows how much the program changed in Beamer's last few years.", by: "" },
    tools: ["Feature writing", "Stats storytelling", "Research"],
    media: [
      { kind: "heading", text: "BEAMER BALL BABYYYYYYY" },
      {
        kind: "text",
        body: `For most college football teams, a blocked kick comes down to luck and athleticism. Frank Beamer saw it differently. As Virginia Tech's head coach, he taught the Hokies how to block kicks, and they racked up 136 blocks during his time in charge.

Beamer pushed his teams to score from every unit on the field, not just the offense but the defense and special teams too. That approach became known as "Beamer Ball," and it turned into a tradition across campus and the whole Virginia Tech fanbase. The craziest part is how often it actually worked. In the 90s alone, Tech blocked 66 kicks, close to seven a season, for a play most teams are lucky to pull off once a year. And the Hokies didn't just block kicks, they scored off them. By 2010, Tech had scored 44 touchdowns on blocked kicks and punt returns under Beamer. Very few programs valued special teams like that.

Even when the Hokies didn't get a hand on the ball, the threat alone changed the game. Opposing punters were so worried about getting blocked that they rushed their kicks and shanked them, which left Tech's offense with short fields to work with all the time.

As a kid, I didn't know what Beamer Ball was or why I heard about it constantly. As a lifelong sports fan, I now get how much Beamer's coaching style meant to VT football, and how a stat as simple as blocked kicks tells the story of his era. Toward the end of his run the blocks dried up, and in 2013 Tech blocked just one punt. On paper that's a boring number, but it shows how much the program changed in Beamer's last few years.`,
      },
    ],
  },
  {
    id: "colderbolder-media-advisory",
    title: "Media Advisory: The 2026 COLDERBolder 5K on CU Boulder's Campus",
    type: "pr",
    area: "Media Relations",
    class: "Athletic Media Relations",
    date: "Nov. 2026",
    role: "Media relations contact",
    thumb: "assets/projects/colderbolder-media-advisory/cover.jpg",
    credit: "Glen Delman",
    summary: "A media advisory inviting Front Range newsrooms to cover the COLDERBolder 5K, with the who, what, when, where and why, plus credentials, parking, camera positions and interview windows.",
    pull: { text: "Well folks, it's called the COLDERBolder for a reason.", by: "" },
    tools: ["Media advisory", "Media list building", "Event logistics"],
    media: [
      { kind: "heading", text: "Sent to" },
      {
        kind: "list",
        items: [
          "Colorado Runner Magazine", "Boulder Reporting Lab", "The Colorado Sun", "The Denver Post", "Denver7",
          "CBS News Colorado", "FOX31", "9News", "KUNC", "Colorado Public Radio", "Westword", "Boulder Beat",
          "Coloradan Magazine", "CU Independent", "Radio 1190",
        ],
      },
      { kind: "heading", text: "MEDIA ADVISORY: 2026 COLDERBolder 5k Runs Through CU Boulder Campus Saturday, Dec. 5" },
      {
        kind: "text",
        body: `For Immediate Release | Monday, Nov. 30, 2026

Hi all,

The COLDERBolder 5k is back this Saturday for its 24th year. It’s the winter sister to the fan favorite BOLDERBoulder, and it sells out every year, including this year! We’d love to have you on campus to cover it, and everything you need to prepare is listed below.

WHO: Thousands of runners and walkers from across the Front Range, put on by the BOLDERBoulder team. Race organizers and top finishers will be available for interviews at the conclusion of the race.

WHAT: A 5k through CU Boulder’s campus with 14 heats. The first 13 heats are seeded, so runners line up with people of similar speed, and the top three in each race win “Cold Medals.” Race 14 is an open race with no qualifying time, and a walking wave goes off after them. Runners finish inside the Balch Fieldhouse (next to Folsom), where a holiday-themed after party awaits finishers and spectators.

WHEN: Saturday, Dec. 5, 7 to 10 a.m. MT`,
      },
      {
        kind: "list",
        items: [
          "6 a.m.: Media check-in and race-day packet pickup opens.",
          "7:05 a.m.: Race 1 starts.",
          "7:10 to 8:30 a.m.: Races 2 through 13 start every 5 to 10 minutes.",
          "9 a.m.: Open race.",
          "9:15 a.m.: Walking wave goes out.",
        ],
      },
      {
        kind: "text",
        body: `WHERE: Balch Fieldhouse, 2055 Regent Dr., Boulder, CO 80302. The start and finish line are both at the Fieldhouse.

WHY: People have started their holiday season with this race for 23 years. With a field this large and races going off every few minutes, there’s a new finish line moment roughly every 10 minutes all morning.`,
      },
      { kind: "heading", text: "Logistics" },
      {
        kind: "list",
        items: [
          "Credentials: Pick up your credential at the media check in table inside the Balch Fieldhouse lobby. Bring a photo ID. The RSVP deadline is Thursday, Dec. 3, at 5 p.m.",
          "Parking: Credentialed media can park for free in CU Lot 391. Show your credential confirmation email to the lot attendant. Public parking is $5 in Lots 391, 169, and 436, paid by QR code or text through ParkMobile.",
          "Camera Positions: There is a designated media riser at the finish line in the Fieldhouse. Photographers can shoot along the course from the sidewalk, but please stay off the course itself.",
          "Interviews: Race organizers and finishers will be available in the media area near the finish intermittently from 8:45 to 10 a.m.",
          "Weather: Well folks, it’s called the COLDERBolder for a reason. Expect temps below freezing at the start.",
          "Results: Official results will be posted at bolderboulder.com the same day.",
        ],
      },
      {
        kind: "text",
        body: `Questions before Saturday? Call or email with any questions.

See you at the start line,
Jess Hall
Media Relations, COLDERBolder 5k`,
      },
    ],
  },
  {
    id: "seat-the-press-box",
    title: "Seat the Press Box: A Game-Day Seating Plan",
    type: "pr",
    area: "Game-Day Operations",
    class: "Athletic Media Relations",
    date: "Nov. 2026",
    role: "Media relations planner",
    thumb: "assets/projects/seat-the-press-box/cover.jpg",
    credit: "CU Boulder CMDI",
    summary: "A seating plan for a CU football press box, placing 13 media and staff groups across two rows based on what each one needs to do on game day, with the reasoning behind every seat.",
    pull: { text: "They still get a seat at the table in the box with the pros and are the future sports reporters of our generation.", by: "" },
    tools: ["Game-day operations", "Media relations", "Planning"],
    results: [
      { label: "Seats", value: "140" },
      { label: "Groups seated", value: "13" },
    ],
    media: [
      { kind: "heading", text: "The chart" },
      { kind: "image", src: "assets/projects/seat-the-press-box/seat-map.png", caption: "Where the seats are, looking out at the field: seat 1 is on the right, and front-row seat 40 is about midfield." },
      { kind: "image", src: "assets/projects/seat-the-press-box/seat-chart.png", caption: "Every seat in both rows, color-coded by group." },
      { kind: "heading", text: "Why everyone sits where they sit" },
      {
        kind: "text",
        body: `First and foremost, I organized the press box based on who needed to do what job on game day, with a heavy focus on their seniority/the needs of their role. The 50-yard line went to TV stats (seats 27 to 31) and CU stats (seats 32 to 43) in the front row, because their role is to track every single play and the official record depends on them and their ability to clearly see the field. I put our SIDs right next to them in seats 44 to 53 so that if a question or correction needs to go out, it can be handled seamlessly and quickly.

I gave our CU beat writers front row seats 54 to 73, right next to the SIDs on the home side. These are the people who cover us day in and day out and know the roster better than some of our athletic staff, so I wanted them to have easy access to the field and stats. The secondary beat writers are seated right behind them in row two, seats 11 to 30, so the outlets that send more than one person can stay close to each other.

I kept the visiting side together on the far-right end of the front row. Visiting coms got seats 1 to 6 and visiting beat writers got 7 to 16, so the visiting SID can manage their own people without having to search around the box for them. National media went in seats 17 to 26, between the visitors and the 50. They show up when there’s a story, good or bad, so I wanted them with a solid view of the whole stadium and close enough to midfield that they feel heard.

Creative is at the far-left end of the front row, seats 74 to 80. That’s our own content team and they’re up and moving all game shooting, posting, communicating, and moving around the box, so an end seat lets them come and go without getting in any other groups’ way. In row two, NFL scouts are on the far-right end (seats 1 to 10) since they’re there to watch specific players, hopefully not to work with the rest of the room, so a quieter end spot made sense for them.

Local TV (seats 31 to 40) and radio (seats 41 to 50) are in the middle of row two near the stairs, because they need to run down for sound bites and the postgame presser to make their 5 and 10 o’clock deadlines. Student media went at the end of row two in seats 51 to 60. They still get a seat at the table in the box with the pros and are the future sports reporters of our generation, so I wanted to treat them with respect now. They also, similarly to content, move around all game to get clips and content, so having them on the end makes it easiest for everyone.`,
      },
    ],
  },
  {
    id: "talking-points",
    title: "Talking Points: Oklahoma's Head Coach After the 2026 Ground Stop",
    type: "pr",
    area: "Crisis Communications",
    class: "Athletic Media Relations",
    date: "Nov. 2026",
    role: "Communications strategist",
    thumb: "assets/projects/talking-points/cover.jpg",
    focus: "center 30%",
    credit: "Dustin Markland/Getty Images",
    summary: "Stepping into the shoes of Oklahoma's head coach after the 2026 flight grounding stranded teams across the country: three talking points and a prepared answer to the toughest question.",
    pull: { text: "Stand by the message, own the delivery.", by: "" },
    tools: ["Talking points", "Crisis communications", "Media prep"],
    media: [
      { kind: "heading", text: "The assignment" },
      {
        kind: "text",
        body: `For this assignment, we put ourselves in the shoes of Oklahoma's head coach during the 2026 season, after a nationwide flight grounding stranded many teams. These are the talking points I'd bring to the podium, plus my answer to the toughest question I'd expect.`,
      },
      { kind: "heading", text: "Talking point 1: Stand by the message, own the delivery." },
      {
        kind: "text",
        body: `I'd say the same thing time and time again about how my emotions were over what was best for our student athletes. That being said, posting online after midnight while emotions were running high definitely made the media story more about me and less about our players. That's on me.`,
      },
      { kind: "heading", text: "Talking point 2: This isn't an Oklahoma problem, it's an SEC/CFB problem." },
      {
        kind: "text",
        body: `A nationwide ground stop could strand any team in the league on any Friday, especially in the world we live in today. Right now there's no precedent on what to do when that happens, so decisions get made on a dime and under pressure. We want to work with the conferences to create a travel disruption protocol, so the next school isn't scrambling at midnight like we were and suddenly compromising our athletes' health and regimens.`,
      },
      { kind: "heading", text: "Talking point 3: Our fans gave up their Sunday, and we owe them." },
      {
        kind: "text",
        body: `Our fans changed flights, missed work, and rearranged plans to fill the stadium on a day they never planned for. They showed up angry and loud, and our team gave them the win they deserved. We're looking at how to thank the fans who were there, because that kind of loyalty shouldn't go unnoticed.`,
      },
      { kind: "heading", text: "The tough question" },
      {
        kind: "text",
        body: `Q: Knowing how much backlash it got from the League, Ole Miss, and the national media, would you post your statement again if given the chance?

A: The substance, yes. I stand by my message and will always speak up for our program and our players, but I'd handle the tone and timing differently. What matters more to me now is getting a real plan in place with the SEC, so no school has to go through a weekend like that again.`,
      },
    ],
  },
  {
    id: "eagles-commanders-game-notes",
    title: "Game Notes: Eagles 24, Commanders 22",
    type: "pr",
    area: "Game Notes",
    class: "Athletic Media Relations",
    date: "Sept. 2026",
    role: "Writer",
    thumb: "assets/projects/eagles-commanders-game-notes/cover.jpg",
    focus: "center 30%",
    credit: "Kiel Leggere/Philadelphia Eagles",
    summary: "Postgame notes from the Eagles' Week 1 win over Washington, written the way a team communications staff hands them to the media: the result, the standout performances and the plays that decided it.",
    pull: { text: "DT Moro Ojomo delivered the real game-winner by stopping Washington's two-point conversion with under a minute left.", by: "" },
    tools: ["Game notes", "Stats", "Concise writing"],
    media: [
      { kind: "heading", text: "Commanders @ Eagles, Week 1" },
      {
        kind: "list",
        items: [
          "Eagles beat the Commanders 24-22 in a nail-biter to open the season.",
          "Jalen Hurts made his debut under new OC Sean Mannion, going 14/25 for 203 yards, 3 TDs, and 0 picks. He also got it done on the run game, adding 46 rushing yards on 7 carries.",
          "TE Dallas Goedert had his fifth career two-touchdown game, including a standout 43-yard TD catch.",
          "First-year Eagle WR Dontayvion Wicks made an instant impact in his Eagles debut, hauling in a 64-yard catch to assist one of Goedert's TDs, and his own 9-yard TD.",
          "Two huge defensive stops helped seal the win for the Eagles; DT Jalen Carter blocked a PAT in the second quarter, which kept the game at a 2-pt margin instead of 1, and DT Moro Ojomo delivered the real game-winner by stopping Washington's two-point conversion with under a minute left.",
        ],
      },
    ],
  },
  {
    id: "broncos-chiefs-ledes",
    title: "Two Ledes: Broncos 24, Chiefs 9",
    type: "reporting",
    area: "Lede Writing",
    class: "Athletic Media Relations",
    date: "Sept. 2026",
    role: "Writer",
    thumb: "assets/projects/broncos-chiefs-ledes/cover.jpg",
    credit: "Gabriel Christus/Denver Broncos",
    summary: "Two ways to open the story of Denver finally beating Kansas City: one leads with the losing streak, the other with Patrick Mahomes.",
    pull: { text: "Denver finally beat Patrick Mahomes, winning 24-9 in their 13th career meeting.", by: "" },
    tools: ["Lede writing", "AP style"],
    media: [
      { kind: "heading", text: "Lede 1: The streak" },
      {
        kind: "text",
        body: `DENVER — The Broncos and Chiefs met on Sunday, Oct. 29, at Mile High, where Denver was able to break their 16-game losing streak over Kansas City in a 24-9 win.`,
      },
      { kind: "heading", text: "Lede 2: Mahomes" },
      {
        kind: "text",
        body: `DENVER — The Broncos hosted the Chiefs on Sunday, Oct. 29, at Mile High, where Denver finally beat Patrick Mahomes, winning 24-9 in their 13th career meeting.`,
      },
    ],
  },
  {
    id: "eagles-giveaway-video-analysis",
    title: "Eagles Giveaway Social Video Analysis",
    type: "analysis",
    area: "Social Video",
    class: "Athletic Media Relations",
    date: "Oct. 2026",
    role: "Analyst",
    thumb: "assets/projects/eagles-giveaway-video-analysis/cover.jpg",
    focus: "center 25%",
    credit: "Philadelphia Eagles, video still",
    summary: "A breakdown of the Eagles' cross-platform video where players described a fan and the social team found them to hand over signed gear: what made it work, and what could have pushed the views higher.",
    pull: { text: "The gift tags remaining at the top as the media team searched for each fan was a great touch that kept viewers engaged and turned the video into a \"where's waldo\" style game.", by: "" },
    tools: ["Social video", "Content strategy", "Platform analysis"],
    media: [
      {
        kind: "text",
        body: `The video I picked is the Philadelphia Eagles' "We asked the players to pick who we gave their autographed stuff to" video posted to Instagram, Facebook, X, and Tik Tok in October 2026. I love giveaways, so including this concept with players, not just seeing fans' reactions, caught my eye immediately. This video mainly fits into giveaways, events, and behind-the-scenes.

Five players gave away signed merch and items to fans of their choosing, by describing something about the fan. For example, Cooper DeJean picked a "younger player in a kelly green jersey" and then the social media team found a fan matching that description and gave them a signed DeJean jersey. I like the holiday style of this video, although I think the views could have been increased by doing this around Christmas time. The gift tags remaining at the top as the media team searched for each fan was a great touch that kept viewers engaged and turned the video into a "where's waldo" style game.

My favorite moment was saved for last when Jordan Davis chose to give a signed football to someone wearing a Davis or... Jalen Carter jersey, with Davis saying that he picked Carter since they're locker mates. How wholesome! The production was great with a good mix of sped up shots for timing purposes, music was an adequate volume while anyone was speaking, and they used good, engaging sound effects that weren't distracting.`,
      },
      { kind: "link", href: "https://www.instagram.com/reel/Deju01FRDdw/", label: "Watch the video on Instagram" },
    ],
  },
  {
    id: "eagles-cowboys-full-game",
    title: "Eagles vs. Cowboys: Full Game Recap",
    type: "reporting",
    featured: true,
    area: "Full Game Coverage",
    class: "Athletic Media Relations",
    date: "Oct. 2026",
    role: "Writer & social media manager",
    featured: true,
    thumb: "assets/projects/eagles-cowboys-full-game/cover.jpg",
    credit: "Kiel Leggere/Philadelphia Eagles",
    summary: "Full game-day coverage of Monday Night Football against Dallas, written from the Eagles' side: a pregame preview, a postgame recap, in-game X posts, the final-score graphic, a Facebook recap post, and the photo and video I'd push after a tough loss.",
    pull: { text: "Wear green. Get loud. Fly, Eagles, Fly.", by: "" },
    tools: ["Game previews", "Game recaps", "Live social", "Photo & video selection"],
    media: [
      { kind: "heading", text: "Preview: Saquon’s Back, Dallas Is in Town, and the Linc Is Ready" },
      {
        kind: "text",
        body: `PHILADELPHIA—Monday nights at the Linc are known for being rowdy. Put the Dallas Cowboys on the other sideline, and you might just want to bring earplugs.

It’s Week 7, it’s Monday Night Football, and it’s Dallas. If you need more motivation than that, we can’t help you. Both teams are walking in at 2-4, both are chasing the Giants in the NFC East, and both know tonight could be the turning point of the season. We’d like it to be ours.

GAME INFO: Monday, Oct. 26 • 8:15 p.m. ET • Lincoln Financial Field, Philadelphia, Pennsylvania

THE STORYLINE: The Birds are coming in hungry looking to snap a four-game losing streak after last week’s 25-14 loss to Carolina. The Cowboys have dropped two straight of their own, most recently losing 23-13 at Green Bay. Somebody’s losing streak ends tonight.

Tanner McKee makes his second straight start as QB while Jalen Hurts continues to focus on his health on injured reserve. No. 1 has the whole team beside him, and we know he’ll be watching and cheering on his beloved Birds from the sideline.

McKee is coming into the game with some strong reinforcements despite our lengthy injury report. Saquon Barkley is BACK after missing the last two games with a hamstring injury, and left guard Landon Dickerson returns after five weeks on the shelf.

With DeVonta Smith and Dontayvion Wicks sidelined, rookie Makai Lemon is stepping into his biggest spotlight yet. Our first-round pick out of USC is about to find out what Monday night at the Linc sounds like. Hollywood Brown, Darius Cooper, and Dallas Goedert round out our pass-catchers who are eager to put a hurting on the Cowboys.

SERIES HISTORY: Dallas holds the all-time edge at 75-59, playoffs included, but the Eagles have won three of the last four meetings between the two teams.

Last season’s final matchup between the rivals still stings a little. We won the season opener 24-20 right here at the Linc, then let a 21-0 lead slip away in Dallas before a field goal as time expired sent us home with a 24-21 loss. Consider this our revenge.

McKee already has a page in this rivalry’s history book. In week 17 of 2024, he came off the bench and threw two TD passes in a 41-7 win over Dallas that clinched us the NFC East. We’re hoping for a repeat on the field tonight.

MATCHUP TO WATCH: Keep a close eye on our defensive front. The Cowboys rank 30th in the league at 76 rushing yards per game, and Jordan Davis, Jalen Carter, and co. plan on keeping it that way. Make Dallas one-dimensional, and our secondary gets its shot at Dak Prescott, CeeDee Lamb, and George Pickens.

HOW TO WATCH AND LISTEN: 8:15 p.m. ET on ABC and ESPN; ManningCast on ESPN2; and Radio 94WIP with Merrill Reese (his 50th season!) and Mike Quick.

Wear green. Get loud. Fly, Eagles, Fly.`,
      },
      { kind: "heading", text: "Recap: Eagles Fight Back to Lead, Come Up Short 38-21" },
      {
        kind: "text",
        body: `PHILADELPHIA—The Eagles fought back to take a 21-20 lead in the third quarter Monday night, but the Dallas Cowboys answered with 18 straight points to win 38-21 at Lincoln Financial Field.

The loss drops Philly to 2-5 and marks its fifth straight loss. Dallas (3-4) moves ahead of the Eagles in the NFC East.

Tanner McKee went 23 of 35 for 211 yards, and threw a touchdown and an interception in his second start in place of Jalen Hurts. Rookie WR Makai Lemon led the team with seven catches for 67 yards and the first TD of his NFL career.

“Appreciate my teammates,” Lemon said after the game. “Tanner gave me a great ball, the receivers did their job.”

Saquon Barkley returned after missing two games with a hamstring injury and made the most of his limited snaps, rushing seven times for 62 yards (8.9 per carry) and a TD. His back locked up after a 29-yard run on the opening drive, so Dameon Pierce picked up the slack with 47 yards and a TD.

After the game, Barkley did something he says he rarely does: he spoke to the whole locker room. It was a fitting moment for an injury-riddled team that just lost its fifth straight game for the first time since 2016.

“I felt like the moment was right,” Barkley said. “We put ourselves in this situation. Now we’ve got to dig ourselves out of it.”

Our offense finished with 321 total yards, 121 of them on the ground. Dallas put up 416 yards, led by 155 rushing yards from Javonte Williams and three touchdown passes from Dak Prescott. Zack Baun led the Eagles with nine tackles.

“All that matters is we improve,” head coach Nick Sirianni said after the game.

HOW IT HAPPENED: Dallas got the ball first and turned its opening drive into a 55-yard field goal for a 3-0 lead.

The Eagles answered in a hurry. McKee hit Barkley for 12 yards on the first snap, Barkley ripped off 29 more on the next, and Lemon added 21 on a crosser. Two plays later, Barkley bounced outside and beat everyone to the right pylon for an 8-yard touchdown sending Philly to a 7-3 lead. Dallas went back on top 10-7 when Prescott found CeeDee Lamb on a corner route for a 9-yard score.

Philly’s next drive had a little bit of everything. A Tush Push look drew Dallas offside at fourth-and-1, Hollywood Brown tapped both toes for his first catch of the season, and Darius Cooper turned a third-and-10 screen into 17 yards. Pierce finished it with a 5-yard run to put the Eagles up 14-10 early in the second quarter.

The Cowboys returned the next kickoff for a touchdown, but a holding flag wiped it off the board. Dallas answered immediately, scoring on the next drive when Prescott dropped a 21-yard touchdown pass to George Pickens, bringing the game to 17-14.

Late in the half, Braden Mann’s punt pinned Dallas at its own 2-yard line, and the defense forced a three-and-out. The Eagles went three-and-out too, though, and Brandon Aubrey hit a 27-yarder with three seconds left in the half to send Dallas into halftime up 20-14.

The third quarter opened with the Eagles’ best drive of the season. They went 84 yards in just under 10 minutes, converting a third-and-4, a fourth-and-1, and a third-and-5 along the way. On third-and-goal from the 4, Lemon caught a slant, absorbed a huge hit that made Eagles fans everywhere hold their breath, and spun into the end zone to put Philly up 21-20. It was the Eagles’ first third-quarter touchdown of the season.

Dallas responded right away. Prescott found Lamb again for a 16-yard score and ran in the two-point try himself, making it 28-21 heading into the fourth.

The defense held strong in the red zone early in the fourth, but Aubrey’s 24-yard field goal continued to push Dallas’ lead to 31-21.

An 18-yard strike from McKee to Dallas Goedert got the Eagles looking alive again, but Dallas linebacker DeMarvion Overshown picked off McKee just a few plays later. The defense got the ball back with a three-and-out, but a sack and a fourth-down incompletion turned it over at the Eagles’ 17.

Williams sealed it with a 2-yard touchdown run with about two and a half minutes left. Lemon moved the chains one last time on fourth down, but the clock ran out at midfield.

UP NEXT: The Eagles head to Washington to take on the Commanders on Sunday Night Football, Sunday, Nov. 1. Kickoff is at 8:20 p.m. ET on NBC.`,
      },
      { kind: "heading", text: "In-game X posts" },
      {
        kind: "gallery",
        items: [
          { src: "assets/projects/eagles-cowboys-full-game/x-saquon-td.jpg", caption: "Concept mockup: Barkley's opening-drive TD" },
          { src: "assets/projects/eagles-cowboys-full-game/x-cooper.jpg", caption: "Concept mockup: Cooper's third-down conversion" },
          { src: "assets/projects/eagles-cowboys-full-game/x-halftime.jpg", caption: "Concept mockup: halftime update" },
        ],
      },
      { kind: "heading", text: "Instagram final graphic & Facebook recap post" },
      {
        kind: "gallery",
        items: [
          { src: "assets/projects/eagles-cowboys-full-game/ig-final.jpg", caption: "Concept mockup: Instagram final-score graphic" },
          { src: "assets/projects/eagles-cowboys-full-game/fb-recap.jpg", caption: "Concept mockup: Facebook recap post" },
        ],
      },
      { kind: "heading", text: "The photo" },
      { kind: "image", src: "assets/projects/eagles-cowboys-full-game/cover.jpg", caption: "Makai Lemon's first NFL touchdown. Photo: Kiel Leggere/Philadelphia Eagles" },
      {
        kind: "text",
        body: `I picked this photo as my overall game takeaway pic and as the photo I chose for the Facebook recap post because I think it truly represents a sense of pride and hope in such a hard time to be an Eagles fan. With an injury report longer than a CVS receipt, the Eagles have faced more adversity this season than most of their seasons in the last 10 years. Makai Lemon, our first-round draft pick this season, scored his first NFL touchdown against the Birds’ nastiest rival. After barreling through a hard hit and diving to the ground, Lemon created not only a glimmer of hope in the game, but a picturesque representation of the perseverance the Eagles have pushing through, playing without so many of their key starters. Additionally, this photo is one of my favorite shots from the whole game due to the composition, capturing Lemon as he crashes to the ground, scoring the Eagles’ first third-quarter touchdown this season against our deepest competitor.`,
      },
      { kind: "heading", text: "The video" },
      {
        kind: "text",
        body: `For my postgame video, I would push the clip of Saquon Barkley addressing the locker room after the loss across Instagram, X, and Facebook. With Jalen Hurts out for the season, and potentially for the rest of his career, the Eagles lost more than just their starting quarterback. They lost the voice of their locker room. Barkley admitted after the game that he’s “not really a big talker” and usually leads by example, but he felt like the moment was right to step up. This clip shows what leadership looks like when your leaders are gone: someone stepping into an uncomfortable role because the team truly needs it. It also tells yet another story of perseverance; Barkley played through a back injury in his first game back from a hamstring injury, then still found the energy to rally his teammates after their fifth straight loss. After a 38-21 loss at home to Dallas, fans don’t want another highlight reel, they need a reason to keep believing. A raw, behind-the-scenes moment like this humanizes this struggling team and gives fans that reason and that inside look, while also showing that the locker room hasn’t thrown in the towel on this season.

Post copy: Saquon isn’t much of a talker. Tonight, he felt like the moment was right. #FlyEaglesFly`,
      },
      { kind: "link", href: "https://www.instagram.com/reel/De_BfElD_5D/", label: "Watch the clip on Instagram" },
    ],
  },
  {
    id: "vote-boost-new-stat",
    title: "Vote Boost: A New Stat for Dancing with the Stars",
    type: "pr",
    area: "Stat Concept",
    class: "Athletic Media Relations",
    date: "Oct. 2026",
    role: "Creator",
    thumb: "assets/projects/vote-boost-new-stat/cover.jpg",
    credit: "Eric McCandless/Disney",
    summary: "A new stat that measures how much fan votes save couples from elimination on Dancing with the Stars, plus how to track it and push it on social each week.",
    pull: { text: "That shows us they've got a strong fanbase behind them, even if the judges aren't scoring in their favor.", by: "" },
    tools: ["Stat creation", "Social strategy"],
    media: [
      { kind: "heading", text: "The stat" },
      {
        kind: "text",
        body: `The stat that I want to create is called Vote Boost, and it's a way to track how much influence fan votes have in saving couples week-to-week on Dancing with the Stars. Each week the judges' scores and viewer votes get combined to decide who goes home, but the show never tells us how many votes each couple gets. The only points we can verifiably factor in are the judges' votes, so, Vote Boost looks at the two couples at the bottom of the judges' scores each week and checks if they made it through or not. If they do, it's almost certain that the fan votes are what saved them.`,
      },
      { kind: "heading", text: "How to track it" },
      {
        kind: "text",
        body: `Tracking it would be simple because all the stats we need to create Vote Boost are already available on the show. I'd write down the judges' scores, figure out who's the bottom two from there, and then track who gets eliminated. An example of this is if a celebrity lands in the bottom two four times and survives every time, they'd have a 100% Vote Boost. That shows us they've got a strong fanbase behind them, even if the judges aren't scoring in their favor.`,
      },
      { kind: "heading", text: "How to share it" },
      {
        kind: "text",
        body: `One way I'd highlight this on social is by pushing a weekly Vote Boost fan favorite post the day after each show. This would spotlight the couple the fans saved even though the judges' scores put them at the bottom. In style with the show's current socials, I'd post a short clip of the couple reacting and thanking their fans for keeping them in the competition. Outlets covering the show could also use it in their recaps, and to highlight the fan bases that are working hard to show up every week.`,
      },
    ],
  },
  {
    id: "buffs-bowl-live-show-reader",
    title: "Live Show Reader: The Buffs Are Bowl Bound",
    type: "reporting",
    area: "Broadcast Script",
    date: "Fall 2024",
    club: "Sko Buff Sports",
    role: "Scriptwriter",
    thumb: "assets/projects/buffs-bowl-live-show-reader/cover.jpg",
    credit: "Sko Buff Sports live show still, Fall 2025",
    summary: "A reader written for Sko Buff Sports' live show and read on air from the teleprompter: where Colorado football's bowl bid was likely headed, and why this postseason felt different.",
    pull: { text: "So, what do you think, do the Buffs have the momentum to change the script this time around?", by: "" },
    tools: ["Scriptwriting", "Broadcast writing", "Sports news"],
    media: [
      { kind: "heading", text: "Bowl Game Announcement" },
      {
        kind: "text",
        body: `Big news for Colorado football fans - the Buffs are headed to a bowl game, and the buzz is all about where they’ll end up. Right now, most analysts are thinking the Alamo Bowl in San Antonio on December 28th is the most likely destination. If that’s the case, they’ll be lining up against a fellow Big 12 team, either Iowa State or BYU; however, Bowl committees announced earlier this year that prior conference ties would remain active in the 2024 postseason. This means the Buffs will be representing the Pac-12 but facing a fellow Big 12 opponent.

Interestingly, Colorado has been to the Alamo Bowl twice before, but unfortunately lost both times. But this year feels different. The team is riding high after a massive 52-0 blowout win over Oklahoma State, arguably their most dominant performance of the season. That kind of energy gives the Buffs a huge boost going into the postseason. Coach Prime is also bringing the star power, confirming that both Travis Hunter and Shedeur Sanders will play in this year’s Bowl game, even though they’re top NFL Draft prospects. That’s some serious commitment to ending the season strong.

There’s still a chance CU ends up at the Holiday Bowl in San Diego or the Las Vegas Bowl instead, but either way, postseason football is back in Boulder for the first time in years. Postseason football games can’t come soon enough. So, what do you think, do the Buffs have the momentum to change the script this time around?`,
      },
    ],
  },
  {
    id: "sko-buff-tennis-graphic",
    title: "CU Tennis Live Show Graphic",
    type: "social",
    area: "Broadcast Graphics",
    date: "Fall 2025",
    club: "Sko Buff Sports",
    role: "Designer",
    thumb: "assets/projects/sko-buff-tennis-graphic/graphic.jpg",
    focus: "center 30%",
    credit: "",
    summary: "A background graphic for Sko Buff Sports' live show recapping CU tennis' win at the ITA Mountain Regional Championship and previewing the Florida Gulf Coast University Invitational.",
    tools: ["Adobe InDesign", "Graphic design", "Broadcast graphics"],
    media: [
      { kind: "image", src: "assets/projects/sko-buff-tennis-graphic/graphic.jpg", caption: "CU tennis: last week's result and what's up next" },
    ],
  },
  {
    id: "sko-buff-rugby-graphic",
    title: "CU Rugby Live Show Graphic",
    type: "social",
    area: "Broadcast Graphics",
    date: "Fall 2025",
    club: "Sko Buff Sports",
    role: "Designer",
    thumb: "assets/projects/sko-buff-rugby-graphic/graphic.jpg",
    credit: "",
    summary: "A background graphic for Sko Buff Sports' live show recapping CU rugby's A-team win over GCU and previewing the A and B teams' matchup with CSU.",
    tools: ["Adobe InDesign", "Graphic design", "Broadcast graphics"],
    media: [
      { kind: "image", src: "assets/projects/sko-buff-rugby-graphic/graphic.jpg", caption: "CU rugby: a win over GCU and the matchup with CSU" },
    ],
  },
];

// Categories, in the order they appear in the filters and the collage.
const TYPE_LABELS = {
  reporting: "Reporting",
  essay: "Essays & Research",
  analysis: "Media Analysis",
  pr: "Media Relations",
  social: "Social & Graphics",
  graphic: "Graphics",
  video: "Video",
  photo: "Photo",
};

// Categories that are writing: their tiles show the headline instead of an image.
const WRITING_TYPES = ["reporting", "essay", "analysis", "pr"];
