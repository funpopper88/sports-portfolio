/*
  ============================================================
  YOUR PROJECTS — edit this file to add, remove or change work.
  ============================================================

  Each project is one { ... } block. Copy one, paste it, and change the values.

  id        unique, lowercase, dashes only (used in the page link: project.html?id=...)
  type      one of: "reporting" | "essay" | "analysis" | "social" | "graphic" | "video" | "photo"
  area      what side of sports it shows, e.g. "PR" | "Social Media" | "Sports Writing" | "Business" | "Athlete"
  class     optional course name (hidden if left out)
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
    "area": "Enterprise Feature",
    "class": "Sports Reporting",
    "date": "2025",
    "role": "Reporter, writer & photographer",
    "featured": true,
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
    "date": "2025",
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
    "area": "Research Design",
    "class": "Research Methods",
    "date": "2025",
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
    type: "graphic",
    area: "Social Media",
    date: "Fall 2026",
    role: "Designer",
    featured: false,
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
    area: "Game Recap",
    date: "Sept 23, 2026",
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
    id: "pitt-vt-live-tweets",
    title: "Live-Tweeting Pitt at Virginia Tech",
    type: "social",
    area: "Social Media",
    date: "Oct 2, 2026",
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
    area: "Social Strategy",
    date: "Sept 24, 2026",
    role: "Social strategist (concept)",
    featured: false,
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
    area: "Coverage Review",
    date: "Sept 9, 2026",
    role: "Writer / analyst",
    featured: false,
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
    area: "Social Media Critique",
    date: "Sept 30, 2026",
    role: "Analyst",
    featured: false,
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
];

// Categories, in the order they appear in the filters and the collage.
const TYPE_LABELS = {
  reporting: "Reporting",
  essay: "Essays & Research",
  analysis: "Media Analysis",
  social: "Social",
  graphic: "Graphics",
  video: "Video",
  photo: "Photo",
};

// Categories that are writing: their tiles show the headline instead of an image.
const WRITING_TYPES = ["reporting", "essay", "analysis"];
