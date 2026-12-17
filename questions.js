// Bears of Islam Trivia — question bank (v2: more roasts, fewer ultra-specific stats)
// Every stat comes from the CricClubs scorecards / records, Summer T20 2024 + 2025 league games
// (plus a few practice games, labeled as such).
// type: "mc" (multiple choice), "tf" (true/false), "who" (guess the bear), "vs" (which is bigger)
// vibe: "roast" or "honor"
// answer: index into options

const QUESTIONS = [
  // ═════════ WIDES: OUR TRUE LEGACY ═════════
  {
    type: "mc", vibe: "roast",
    q: "In the 4 league games of 2024, how many WIDES did the Bears bowl?",
    options: ["23", "48", "100", "Wides? We don't bowl those"],
    answer: 2,
    fact: "Exactly 100 wides. In 4 games. That's 25 free runs a game before the other team even swung a bat."
  },
  {
    type: "mc", vibe: "roast",
    q: "2025 league: 3 games. How many wides + no-balls did we bowl?",
    options: ["31", "57", "101", "We cleaned it up"],
    answer: 2,
    fact: "86 wides + 15 no-balls = 101 extras in 3 games. We did NOT clean it up. We got worse per game."
  },
  {
    type: "mc", vibe: "roast",
    q: "Bears vs Atlanta Phantoms (2024). Who was the Phantoms' TOP SCORER?",
    options: ["Their opener", "Their captain", "Extras", "Some random kid"],
    answer: 2,
    fact: "Extras: 24. Their best actual batter got 16. We were their best player."
  },
  {
    type: "mc", vibe: "roast",
    q: "In how many of our 7 league games did 'Extras' outscore every real batter on the OTHER team?",
    options: ["Never", "Once", "3", "5"],
    answer: 3,
    fact: "5 out of 7! Phantoms, Northview, Villages, Tuk Tuk XI and the Raiders. Extras was the best batter in the league, and he only played against us."
  },
  {
    type: "tf", vibe: "roast",
    q: "TRUE or FALSE: Against the Phantoms, with the game on the line, Mohsin bowled 4 wides IN A ROW.",
    options: ["TRUE", "FALSE"],
    answer: 0,
    fact: "TRUE. wd, wd, wd, wd… then got hit for four. We lost that game by ONE wicket. Just saying."
  },
  {
    type: "mc", vibe: "roast",
    q: "Who bowled the most wides for the Bears in 2024?",
    options: ["Aarib Siddiqui", "Haroon Khan", "Abdullah Kobir", "Ali Maan"],
    answer: 0,
    fact: "Aarib: 27 wides in 13 overs. More than 2 per over. Our very own sprinkler system."
  },
  {
    type: "mc", vibe: "roast",
    q: "Who bowled the most wides for the Bears in 2025?",
    options: ["Haroon Khan", "Abdullah Fidai", "Mafaaz Siddiqui", "Abdullah Kobir"],
    answer: 1,
    fact: "Abdullah Fidai: 30 wides + 8 no-balls in just 9 overs. A bonus over EVERY over. Most generous man in Alpharetta."
  },
  {
    type: "vs", vibe: "roast",
    q: "WHICH IS BIGGER? Abdullah Fidai's 2025 wides + no-balls… or Abdullah Fidai's 2025 runs?",
    options: ["Wides + no-balls (38)", "Runs (43)"],
    answer: 1,
    fact: "Runs win, 43 to 38. By 5. That's one bad over away from a tie."
  },
  {
    type: "vs", vibe: "roast",
    q: "WHICH IS BIGGER? Aarib's 2024 WIDES… or Aarib's 2024 RUNS?",
    options: ["Wides", "Runs"],
    answer: 1,
    fact: "Runs: 39. Wides: 27. The bat narrowly beats the chaos. Phew."
  },
  {
    type: "vs", vibe: "roast",
    q: "WHICH IS BIGGER? Wides the Bears bowled in 2024… or runs the Bears' BATTERS scored in 2024?",
    options: ["Our wides", "Our batters' runs"],
    answer: 1,
    fact: "Batters 259, wides 100. We gave away almost 40% of what we scored. Charity is a pillar, but come on."
  },
  {
    type: "mc", vibe: "roast",
    q: "Rayyan Salman bowled 2 overs vs Alpharetta Raiders (2025). How many wides?",
    options: ["0", "2", "8", "He refused to bowl"],
    answer: 2,
    fact: "8 wides in 2 overs (24 runs total). Finished 2025 on -5 points, dead last."
  },
  {
    type: "tf", vibe: "honor",
    q: "TRUE or FALSE: One Bear bowled 7 overs in 2025 and only bowled ONE wide.",
    options: ["TRUE", "FALSE"],
    answer: 0,
    fact: "TRUE. Abdullah Kobir. On THIS team? Basically a miracle. Studied by scientists."
  },
  {
    type: "mc", vibe: "roast",
    q: "Practice game vs Georgia Bulldogs: Mafaaz bowled 3 overs. How many wides?",
    options: ["1", "4", "12", "Mafaaz doesn't miss"],
    answer: 2,
    fact: "12 wides in 3 overs. One over just kept… going. He did take 2 wickets, so it evens out (it does not)."
  },

  // ═════════ OUR BATTING (A CRIME SCENE) ═════════
  {
    type: "mc", vibe: "roast",
    q: "Across BOTH seasons, what's the highest score any Bear made in a league game?",
    options: ["28", "47", "62", "A hundred, obviously"],
    answer: 0,
    fact: "28. Ahsan Zulfiqar, 2025. Two whole seasons and nobody reached 30. Zero fifties. Zero."
  },
  {
    type: "mc", vibe: "roast",
    q: "How many SIXES did the whole team hit in the 2025 league season (3 games)?",
    options: ["3", "11", "19", "27"],
    answer: 0,
    fact: "3. One each from Ali, Ahsan and Tahsan. 11 batters, 3 games, 3 sixes. Gym memberships cancelled."
  },
  {
    type: "mc", vibe: "roast",
    q: "Roughly how much of our league runs (both seasons) came from EXTRAS instead of our bats?",
    options: ["About 5%", "About 10%", "About 30%", "Over 60%"],
    answer: 2,
    fact: "About 30%: 210 of our 698 runs were extras. Nearly a third of the Bears' offense was the other team messing up."
  },
  {
    type: "mc", vibe: "roast",
    q: "Bears vs From the Villages (2024): all out for 84. Who was our top scorer?",
    options: ["Aslam Hasib", "Aarib Siddiqui", "Extras", "Farzaan Siddiqui"],
    answer: 2,
    fact: "Extras: 42. HALF our total. Best real batter got 14. Lost by 11."
  },
  {
    type: "mc", vibe: "roast",
    q: "Bears vs Alpharetta Raiders (2025): we made 138. Who was our top scorer?",
    options: ["Ahsan Zulfiqar", "Abdullah Fidai", "Hadi Syed", "Extras"],
    answer: 3,
    fact: "Extras: 46! Ahsan got 28. Our best batting performance of 2025 was their bowlers' fault."
  },
  {
    type: "mc", vibe: "roast",
    q: "Vs Tuk Tuk XI (2025), Ali Maan top-scored with 27. Who TIED him?",
    options: ["Tahsan Hasan", "Extras", "Abdullah Fidai", "Nobody, Ali was HIM"],
    answer: 1,
    fact: "Extras: 27. Ali Maan's best innings and he still had to share the spotlight with wides."
  },
  {
    type: "mc", vibe: "roast",
    q: "Farzaan Siddiqui batted 20 balls vs the Villages (not out!). How many runs?",
    options: ["0", "1", "9", "18"],
    answer: 1,
    fact: "1 not out off 20. Strike rate: 5.00. Unbreakable wall. Also unbreakable scoreboard."
  },
  {
    type: "mc", vibe: "roast",
    q: "Haroon Khan's 2025 batting: 11 runs. How many balls did that take?",
    options: ["9", "15", "38", "He doesn't bat"],
    answer: 2,
    fact: "11 off 38. Strike rate 28.95. Bowls like a Ferrari, bats like a parked car."
  },
  {
    type: "mc", vibe: "roast",
    q: "Zayn Ullah, 2025: 9 runs. How many balls faced?",
    options: ["6", "12", "30", "100"],
    answer: 2,
    fact: "9 off 30. Strike rate 30. Finished 2025 on -3 points. Steady. Very, very steady."
  },
  {
    type: "mc", vibe: "roast",
    q: "Aslam Hasib, our 2024 superstar, had faced 17 balls vs Phantoms. What was his score?",
    options: ["2", "11", "19", "25"],
    answer: 0,
    fact: "2 off 17. In a 10-OVER GAME. We were 7/1 after 3 overs. Test-match energy in a T10."
  },
  {
    type: "mc", vibe: "roast",
    q: "Who finished 2024 with the LOWEST points on the team?",
    options: ["Farzaan Siddiqui", "Talal Ashraf", "Rayyan Salman", "Zayn Ullah"],
    answer: 1,
    fact: "Talal Ashraf: -15 points. 4 runs in 3 innings. He found a way to go NEGATIVE. Respect the dedication."
  },
  {
    type: "mc", vibe: "roast",
    q: "Who collected the most DUCKS (out for 0) in league games?",
    options: ["Tahsan Hasan", "Haroon Khan", "Hadi Syed", "Aslam Hasib"],
    answer: 0,
    fact: "Tahsan Hasan: 3 ducks (one run out without facing, two within 2 balls). When he hits, he hits. When he doesn't… quack."
  },
  {
    type: "mc", vibe: "roast",
    q: "Ali Maan opened the batting vs Phantoms. How long did he last?",
    options: ["1 ball", "1 over", "5 overs", "Whole innings"],
    answer: 0,
    fact: "1 ball. Golden duck off the very first ball of the match. Speedrun any%."
  },
  {
    type: "tf", vibe: "roast",
    q: "TRUE or FALSE: In 2025 the Bears got bowled out in all 3 league games.",
    options: ["TRUE", "FALSE"],
    answer: 0,
    fact: "TRUE. 86 all out, 138 all out, 109 all out. Never batted out the 20 overs once."
  },
  {
    type: "vs", vibe: "roast",
    q: "WHICH IS BIGGER? Haroon Khan's 2025 batting strike rate… or Abdullah Fidai's 2025 bowling economy?",
    options: ["Haroon's strike rate", "Fidai's economy"],
    answer: 0,
    fact: "Haroon's SR 28.95 vs Fidai's econ 9.56. Haroon wins! (Low bar, but a win is a win.)"
  },

  // ═════════ THE PHANTOMS HEARTBREAK ═════════
  {
    type: "mc", vibe: "roast",
    q: "July 2024 vs Atlanta Phantoms. How did we lose?",
    options: ["By 1 wicket", "By 50 runs", "Rain", "We forfeited"],
    answer: 0,
    fact: "By ONE wicket. We defended 68 and had them 50/8. Then the wides kicked in. Still hurts."
  },
  {
    type: "mc", vibe: "roast",
    q: "Phantoms needed 6 off the LAST over with 1 wicket left. Who had the ball?",
    options: ["Haroon Khan", "Ali Maan", "Aslam Hasib", "Mohsin Zulfiqar"],
    answer: 1,
    fact: "Ali Maan: four, wide, single. Over in 2 legal balls. (His previous over was a wicket maiden though. Cricket is cruel.)"
  },
  {
    type: "mc", vibe: "honor",
    q: "Vs Phantoms, one Bear took 3 wickets in ONE OVER. Who?",
    options: ["Aarib Siddiqui", "Ahsan Zulfiqar", "Haroon Khan", "Abdullah Kobir"],
    answer: 2,
    fact: "Haroon Khan: 1 over, 5 runs, 3 wickets. Absolute assassin. With the ball."
  },

  // ═════════ THE WIN (06/28/2024) ═════════
  {
    type: "mc", vibe: "honor",
    q: "THE WIN. June 28, 2024. Who did we beat?",
    options: ["Atlanta Phantoms", "Georgia Bulldogs", "Northview Titans", "Tuk Tuk XI"],
    answer: 1,
    fact: "Georgia Bulldogs, by 30 runs! Bears 135, Bulldogs 105. Our ONLY league win of 2024. We still talk about it."
  },
  {
    type: "mc", vibe: "roast",
    q: "How many LEAGUE games did the Bears win in 2024?",
    options: ["0", "1", "2", "4"],
    answer: 1,
    fact: "One (1). Bulldogs, June 28. We've been dining out on it for years."
  },
  {
    type: "mc", vibe: "honor",
    q: "In THE WIN vs Bulldogs, Hadi Syed went off. How did he bat?",
    options: ["24 off 10 balls", "2 off 17 balls", "50 off 30 balls", "Golden duck"],
    answer: 0,
    fact: "24 off 10 with 3 sixes. We scored 24 in the first OVER. Hadi woke up and chose violence."
  },
  {
    type: "mc", vibe: "honor",
    q: "Who was top scorer in THE WIN vs Bulldogs?",
    options: ["Hadi Syed", "Aslam Hasib", "Aarib Siddiqui", "Extras"],
    answer: 2,
    fact: "Aarib Siddiqui: 27 off 22. Extras got 26, so a real human beat Extras by ONE run. Historic."
  },
  {
    type: "tf", vibe: "roast",
    q: "TRUE or FALSE: Abdullah Kobir bowled exactly 2 balls in THE WIN.",
    options: ["TRUE", "FALSE"],
    answer: 0,
    fact: "TRUE. 0.2 overs, 0 runs. Took 3 catches though, so he's allowed in the team photo."
  },
  {
    type: "vs", vibe: "honor",
    q: "WHICH IS BIGGER? Our winning margin vs Bulldogs… or our losing margin vs Northview?",
    options: ["Win margin", "Loss margin"],
    answer: 0,
    fact: "Won by 30, lost by 9. When we win, we WIN. (Once.)"
  },

  // ═════════ OTHER LOSSES ═════════
  {
    type: "mc", vibe: "roast",
    q: "We bowled 29 wides vs Northview Titans (2024). How much did we lose by?",
    options: ["1 run", "9 runs", "29 runs", "We won"],
    answer: 1,
    fact: "9 runs. 29 wides. You do the math. Actually don't, it hurts."
  },
  {
    type: "mc", vibe: "roast",
    q: "Georgia Bulldogs got revenge in 2025. How many did they score against us?",
    options: ["120", "155", "200", "250"],
    answer: 2,
    fact: "200 all out (43 extras included). We made 109. Lost by 91. Revenge served."
  },
  {
    type: "mc", vibe: "roast",
    q: "Zohair Hussain bowled 3 overs vs the Bulldogs in 2025. How many runs went?",
    options: ["12", "25", "47", "Zohair is a wall"],
    answer: 2,
    fact: "3 overs, 47 runs. Economy 15.67. But he took 2 wickets, which is the important part. (It is not.)"
  },
  {
    type: "mc", vibe: "roast",
    q: "Practice vs Bulldogs: one of their guys made 90 off 60 against us. What was our bowling plan?",
    options: ["Bowl wides", "Bowl more wides", "Pray", "All of the above"],
    answer: 3,
    fact: "All of the above. We gave up 46 extras that day AND let a guy get 90. Practice makes… this."
  },
  {
    type: "mc", vibe: "roast",
    q: "Abdullah Kobir bowled ONE over in a practice game vs Bulldogs. How many runs?",
    options: ["3", "8", "19", "0"],
    answer: 2,
    fact: "19 runs in one over. Did take a wicket on the last ball. He'd like you to focus on that."
  },

  // ═════════ HONORS (yes, we had some) ═════════
  {
    type: "mc", vibe: "honor",
    q: "Who was the Bears' 2024 MVP: most runs AND most wickets?",
    options: ["Hadi Syed", "Aarib Siddiqui", "Aslam Hasib", "Haroon Khan"],
    answer: 2,
    fact: "Aslam Hasib: 65 runs, 9 wickets, Man of the Match, 459 points. Jersey #10. Carried the Bears like a backpack."
  },
  {
    type: "mc", vibe: "honor",
    q: "Who topped the Bears points table in 2025?",
    options: ["Abdullah Kobir", "Haroon Khan", "Abdullah Fidai", "Ali Maan"],
    answer: 1,
    fact: "Haroon Khan: 7 wickets, 172 bowling points. Batting points: -1. A true specialist."
  },
  {
    type: "mc", vibe: "honor",
    q: "Who won the ONLY Man of the Match award for the Bears in 2025?",
    options: ["Haroon Khan", "Ali Maan", "Abdullah Kobir", "Ahsan Zulfiqar"],
    answer: 2,
    fact: "Abdullah Kobir. From 'did not bat' in 2024 to Man of the Match in 2025. Character development."
  },
  {
    type: "mc", vibe: "honor",
    q: "Who took the Bears' only 4-wicket haul in a league game?",
    options: ["Ahsan Zulfiqar", "Aslam Hasib", "Haroon Khan", "Aarib Siddiqui"],
    answer: 0,
    fact: "Ahsan Zulfiqar: 4 for 28 vs From the Villages. We still lost, but those 4 wickets are FOREVER."
  },
  {
    type: "mc", vibe: "honor",
    q: "Who was the Bears' best fielder in 2024 (6 catches + 2 run-outs)?",
    options: ["Mohsin Zulfiqar", "Ali Maan", "Abdullah Kobir", "Tahsan Hasan"],
    answer: 2,
    fact: "Abdullah Kobir. Never batted, never dropped anything. Specialist fielder."
  },
  {
    type: "mc", vibe: "honor",
    q: "Who led the Bears in runs in 2025?",
    options: ["Ali Maan", "Abdullah Fidai", "Ahsan Zulfiqar", "Hadi Syed"],
    answer: 0,
    fact: "Ali Maan: 49 runs. Redemption arc after the Phantoms golden duck AND the Phantoms last over."
  },
  {
    type: "mc", vibe: "honor",
    q: "Who was our best actual BATTER in 2024 (average 28.5, strike rate 135)?",
    options: ["Aslam Hasib", "Hadi Syed", "Talal Ashraf", "Haroon Khan"],
    answer: 1,
    fact: "Hadi Syed. Also kept wicket. Actually good at cricket, somehow on this team."
  },
  {
    type: "mc", vibe: "honor",
    q: "Practice win vs the Villages: who took 3 wickets in ONE over?",
    options: ["Mafaaz Siddiqui", "Mohsin Zulfiqar", "Rayyan Salman", "Talal Ashraf"],
    answer: 0,
    fact: "Mafaaz! Finished with 4 wickets. Same man who bowled 12 wides in another practice. Two Mafaazes, one jersey."
  },

  // ═════════ INSIDE JOKES ═════════
  {
    type: "mc", vibe: "roast",
    q: "What did Humza call that one Alpharetta Raiders bowler?",
    options: ["Costco ka Shoaib", "Walmart ka Bumrah", "Target ka Wasim", "Dollar Tree ka Starc"],
    answer: 1,
    fact: "Walmart ka Bumrah. Same action, same run-up, Great Value pace. (To be fair, their bowlers DID give us 46 extras that day.)"
  },
  {
    type: "mc", vibe: "roast",
    q: "Why do we call Haroon Khan 'the Test cricketer'?",
    options: ["He wears whites to T20s", "His strike rate", "He only plays 5-day games", "He always asks for tea breaks"],
    answer: 1,
    fact: "His strike rate. 11 off 38 in 2025, 16 off 44 in practice. In a T20. He's batting for a draw that doesn't exist."
  },
  {
    type: "mc", vibe: "roast",
    q: "Humza Fawwaz's legendary nickname?",
    options: ["The Finisher", "One Hit Wonder", "Mr. 360", "The Wall"],
    answer: 1,
    fact: "One Hit Wonder. Showed up to a handful of games, rarely batted well… but THAT one shot? We still talk about it."
  },
  {
    type: "mc", vibe: "roast",
    q: "Rayyan Salman: the fastest bowler on the team. What's the problem?",
    options: ["Too slow", "Line and length aimed at people's HEADS", "Only bowls underarm", "Refuses to run in"],
    answer: 1,
    fact: "Fastest arm on the team, zero GPS. Nearly took out multiple batters with head-high full tosses. Also: 8 wides in 2 overs vs Raiders."
  },
  {
    type: "mc", vibe: "roast",
    q: "Tahsan Hasan and Zayn Ullah are secretly what kind of athletes?",
    options: ["Soccer players", "Baseball players", "Bowlers (the 10-pin kind)", "Mathletes"],
    answer: 1,
    fact: "Baseball players. Explains Tahsan's swing-for-the-fences strike rate of 166… and Zayn's 9 off 30 waiting for a strike zone that never came."
  },
  {
    type: "tf", vibe: "roast",
    q: "TRUE or FALSE: Mafaaz Siddiqui plays his BEST cricket when someone's recording.",
    options: ["TRUE", "FALSE"],
    answer: 1,
    fact: "FALSE. Phone comes out, Mafaaz falls apart. 4 wickets in a practice game (presumably nobody filming)… 12 wides in 3 overs in another. Do the math."
  },
  {
    type: "mc", vibe: "honor",
    q: "Who is the undisputed GOAT of the Bears of Islam?",
    options: ["Extras", "Hasib Uncle", "Walmart ka Bumrah", "Haroon's strike rate"],
    answer: 1,
    fact: "Hasib Uncle (Aslam Hasib). Trained us, played with us, and carried us: 2024's most runs, most wickets, Man of the Match. No debate."
  },
  {
    type: "mc", vibe: "roast",
    q: "Where was the Bears' home ground?",
    options: ["Lord's", "A turf BASEBALL field at Wills Park", "Someone's backyard", "A parking lot"],
    answer: 1,
    fact: "A turf baseball field at Wills Park, Alpharetta. The Bears' fortress. Sort of."
  },
  {
    type: "mc", vibe: "roast",
    q: "Bears' record on the Wills Park baseball turf vs every OTHER ground?",
    options: ["Won everywhere", "Our one win was at Wills Park, lost everywhere else", "Never won at home", "Undefeated away"],
    answer: 1,
    fact: "Our ONE win (vs UGA / Georgia Bulldogs) came on the baseball turf at Wills Park. Everywhere else? Losses. Home-field advantage is real."
  },
  {
    type: "mc", vibe: "roast",
    q: "Abdullah Kobir in 2024: what did he contribute with the bat?",
    options: ["A gritty 30", "A quick-fire 15", "Absolutely nothing. Zero runs.", "The winning runs vs UGA"],
    answer: 2,
    fact: "Zero runs. Not a single one in the whole 2024 season. He was busy being the team's only real spinner instead."
  },
  {
    type: "mc", vibe: "honor",
    q: "Who was the only Bear who consistently bowled pure spin?",
    options: ["Haroon Khan", "Abdullah Kobir", "Rayyan Salman", "Mohsin Zulfiqar"],
    answer: 1,
    fact: "Abdullah Kobir. The Bears' entire spin department. (Shakib Al Hasan wannabe. Not a nickname. Just an observation.)"
  },
  {
    type: "who", vibe: "roast",
    q: "WHO AM I? Fastest bowler on the team, -5 points in 2025, and batters fear for their LIVES (not their stumps).",
    options: ["Rayyan Salman", "Haroon Khan", "Aarib Siddiqui", "Mafaaz Siddiqui"],
    answer: 0,
    fact: "Rayyan Salman. Every ball a heat-seeking missile. Destination: unknown."
  },

  // ═════════ KAPTAAN SAAB MAFAAZ (glaze section) ═════════
  {
    type: "mc", vibe: "honor",
    q: "Abhiram: the greatest batter in the league. Which Bear is the ONLY one to ever BOWL him?",
    options: ["Haroon Khan", "Aslam Hasib", "Mafaaz Siddiqui", "Nobody, he's unbowlable"],
    answer: 2,
    fact: "MAFAAZ SIDDIQUI. First over of the match vs the Bulldogs, clean bowled Abhiram for a 4-ball DUCK. Nobody else on this team ever touched his stumps. Legend behavior."
  },
  {
    type: "mc", vibe: "honor",
    q: "Who was the OG Kaptaan Saab of the Bears of Islam?",
    options: ["Ahsan Zulfiqar", "Mafaaz Siddiqui", "Hasib Uncle", "Extras"],
    answer: 1,
    fact: "Mafaaz Siddiqui, captain of the 2024 squad. The founding father. Every wide we bowled after he handed over the armband is on someone else."
  },
  {
    type: "tf", vibe: "honor",
    q: "TRUE or FALSE: Mafaaz once took 3 wickets in ONE OVER, and in another game finished it off with 2 wickets in the LAST over.",
    options: ["TRUE", "FALSE"],
    answer: 0,
    fact: "TRUE. 3 in an over in the D/L practice win (8/0 to 10/3), and W-0-1-1-W to bowl out the Villages in another. Clutch Kaptaan."
  },
  {
    type: "who", vibe: "honor",
    q: "WHO AM I? OG captain. Bowled the league's best batter. 3-wicket over. (Please don't film me.)",
    options: ["Mafaaz Siddiqui", "Ahsan Zulfiqar", "Mohsin Zulfiqar", "Zohair Hussain"],
    answer: 0,
    fact: "Kaptaan Saab Mafaaz. Glazed, as requested."
  },

  // ═════════ OVER-BY-OVER GEMS ═════════
  {
    type: "mc", vibe: "honor",
    q: "THE WIN, very first over. After we lost a wicket, Hadi hit the next 4 balls for…",
    options: ["1, 1, 0, 1", "6, 6, 4, 6", "4, 4, 4, 4", "Wide, wide, wide, wide"],
    answer: 1,
    fact: "6, 6, 4, 6. 22 runs in 4 balls. 24/1 after one over. The single greatest over in Bears history."
  },
  {
    type: "mc", vibe: "honor",
    q: "THE WIN: how did the Bulldogs' chase START?",
    options: ["Aslam took 2 wickets in the first over", "They hit 20 off the first over", "Rain delay", "Kobir bowled the first over"],
    answer: 0,
    fact: "Aslam (Hasib Uncle) struck twice in the very first over: 14/2. Tone set. Later Mohsin added an over of W-0-1-0-0-W. Two wickets for 1 run."
  },
  {
    type: "mc", vibe: "roast",
    q: "Vs Bulldogs (2025), Haroon started an over with how many wides IN A ROW?",
    options: ["1", "2", "5", "None, Haroon's a pro"],
    answer: 2,
    fact: "FIVE wides in a row to start the over. The Test cricketer was out here bowling like it's a 5-day game too."
  },
  {
    type: "mc", vibe: "roast",
    q: "Practice vs Bulldogs: Mafaaz bowled an over with how many wides in it?",
    options: ["2", "4", "9", "0, he's flawless"],
    answer: 2,
    fact: "9 wides. A 15-ball over. (Same game he bowled Abhiram first over, so we forgive him. Mostly.)"
  },
  {
    type: "mc", vibe: "honor",
    q: "Vs Tuk Tuk XI (2025), how did Haroon finish off their innings?",
    options: ["Wickets on the last 2 balls", "A maiden", "Hit for 3 sixes", "With a beamer"],
    answer: 0,
    fact: "0, 4, W, W. Two wickets in two balls to bowl them out for 118. Hat-trick ball never came because there was nobody left."
  },
  {
    type: "mc", vibe: "honor",
    q: "Vs Alpharetta Raiders (2025), Haroon bowled an over that went…",
    options: ["0 0 0 0 0 0 (a MAIDEN)", "6 6 6 6 6 6", "wd wd wd wd wd", "He didn't bowl"],
    answer: 0,
    fact: "A maiden! Plus another over with 2 wickets. 4 overs, 1 maiden, 16 runs, 3 wickets. Bowling Haroon is a different human."
  },
  {
    type: "mc", vibe: "honor",
    q: "Practice win vs Villages: how did Aarib open the bowling?",
    options: ["2 overs for 1 run", "2 overs for 30 runs", "6 wides first ball", "He got hit for 4 sixes"],
    answer: 0,
    fact: "A maiden, then 0-0-0-0-0-1. Two overs, ONE run. The 27-wides man had a clean day. Miracles happen."
  },
  {
    type: "mc", vibe: "roast",
    q: "Vs the Villages (2024), Aslam bowled an over that went 4, 4, W, 4, W, 0. What is that?",
    options: ["Chaos", "Peak Bears", "2 wickets AND 3 fours in one over", "All of the above"],
    answer: 3,
    fact: "All of the above. 12 runs, 2 wickets, 3 boundaries. Entertainment value: 10/10."
  },

  // ═════════ CAREER RECORDS (both seasons) ═════════
  {
    type: "mc", vibe: "honor",
    q: "Fewest wides of any Bear who bowled 5+ overs (both seasons combined)?",
    options: ["Haroon Khan", "Abdullah Kobir", "Aarib Siddiqui", "Abdullah Fidai"],
    answer: 1,
    fact: "Abdullah Kobir: 3 wides in 9.2 overs across two seasons. The rest of the team: 183. The spinner stays accurate."
  },
  {
    type: "mc", vibe: "honor",
    q: "Most FOURS across both league seasons?",
    options: ["Aslam Hasib", "Ali Maan & Hadi Syed (tied)", "Abdullah Fidai", "Tahsan Hasan"],
    answer: 1,
    fact: "Ali Maan and Hadi Syed, 10 each. Hasib Uncle had 8, Fidai 7. Two seasons, and our leaders have 10. Ten."
  },
  {
    type: "mc", vibe: "honor",
    q: "Most SIXES across both league seasons?",
    options: ["Aarib Siddiqui", "Hadi Syed", "Mohsin Zulfiqar", "Tahsan Hasan"],
    answer: 0,
    fact: "Aarib Siddiqui: 5, all in 2024. Hadi has 4. The whole team hit 3 in all of 2025."
  },
  {
    type: "mc", vibe: "honor",
    q: "Most WICKETS across both league seasons?",
    options: ["Aslam Hasib", "Haroon Khan", "Aarib Siddiqui", "Ahsan Zulfiqar"],
    answer: 1,
    fact: "Haroon Khan: 12 (5 + 7). Hasib Uncle took 9 in just one season. Aarib and Ahsan have 9 each."
  },
  {
    type: "mc", vibe: "honor",
    q: "Most RUNS across both league seasons?",
    options: ["Aslam Hasib", "Ali Maan", "Hadi Syed", "Aarib Siddiqui"],
    answer: 2,
    fact: "Hadi Syed: 79 (57 + 22). Hasib Uncle 65, Ali Maan 58. Our all-time leading run-scorer has… 79. Bradman is shaking."
  },

  // ═════════ WHO AM I? ═════════
  {
    type: "who", vibe: "roast",
    q: "WHO AM I? Team's best bowler, 179 points in 2025… and I bat at a strike rate of 28.",
    options: ["Abdullah Kobir", "Haroon Khan", "Mafaaz Siddiqui", "Zayn Ullah"],
    answer: 1,
    fact: "Haroon Khan. Bowling: elite. Batting: buffering…"
  },
  {
    type: "who", vibe: "roast",
    q: "WHO AM I? 2025: decent with the bat… and 30 wides + 8 no-balls with the ball.",
    options: ["Abdullah Fidai", "Ahsan Zulfiqar", "Hadi Syed", "Zohair Hussain"],
    answer: 0,
    fact: "Abdullah Fidai. Takes runs with the bat, gives nearly all of them back with the ball."
  },
  {
    type: "who", vibe: "roast",
    q: "WHO AM I? 2024: 3 matches, 4 runs, -15 points. A record that may never be broken.",
    options: ["Zayn Ullah", "Humza Fawwaz", "Talal Ashraf", "Farzaan Siddiqui"],
    answer: 2,
    fact: "Talal Ashraf. Came back in 2025 and scored 9 in one innings, so: growth."
  },
  {
    type: "who", vibe: "roast",
    q: "WHO AM I? Golden duck vs Phantoms. Bowled the last over we lost vs Phantoms. Then top-scored in 2025.",
    options: ["Ali Maan", "Tahsan Hasan", "Mohsin Zulfiqar", "Ahsan Zulfiqar"],
    answer: 0,
    fact: "Ali Maan. A complicated legacy. Mostly villain, recently hero."
  },
  {
    type: "who", vibe: "roast",
    q: "WHO AM I? Most wides on the team in 2024… and most sixes on the team in 2024.",
    options: ["Aarib Siddiqui", "Hadi Syed", "Mohsin Zulfiqar", "Aslam Hasib"],
    answer: 0,
    fact: "Aarib Siddiqui: 27 wides, 5 sixes. Agent of chaos in every department."
  },
  {
    type: "who", vibe: "honor",
    q: "WHO AM I? 2024 MVP, most runs AND most wickets, jersey #10.",
    options: ["Hadi Syed", "Aslam Hasib", "Aarib Siddiqui", "Mohsin Zulfiqar"],
    answer: 1,
    fact: "Aslam Hasib. The Bears' one-man department."
  },
];

// Short bios for the "who are you?" picker — shown on the results screen.
const PLAYERS = {
  "Aarib Siddiqui": "27 wides AND 5 sixes in 2024. Top scorer in THE win. Agent of chaos.",
  "Abdallah Chandasir": "One 2025 game: 4 overs, 21 runs, 2 wickets, 2 catches. Possibly the most respectable Bear per minute played.",
  "Abdullah Fidai": "43 runs in 2025… and 38 wides/no-balls in 9 overs. The ultimate give-and-take.",
  "Abdullah Kobir": "The only real spinner. 2024: zero runs, led the fielding. 2025: the Bears' only Man of the Match. Also: 19 runs in one practice over.",
  "Ahad Saiyed": "Practice legend. Mysterious. Cameo king.",
  "Ahsan Zulfiqar": "Only Bear with a 4-wicket league haul, and owner of the highest score in Bears history: 28. Also the 2025 captain. Responsible for all of this.",
  "Ali Maan": "Golden duck vs Phantoms, bowled the last over vs Phantoms… then top run-scorer of 2025. Redemption.",
  "Aslam Hasib": "HASIB UNCLE. The undisputed GOAT. Trained us, then carried us: 2024 MVP, 459 points, 65 runs, 9 wickets, Man of the Match. Jersey #10.",
  "Farzaan Siddiqui": "1* off 20 balls. Strike rate 5.00. The human forward-defensive.",
  "Hadi Syed": "Keeper. 24 off 10 in THE win. Averaged 28.5 in 2024. Actually good at cricket, somehow on this team.",
  "Haroon Khan": "THE TEST CRICKETER. 3 wickets in one over vs Phantoms, 2025 points leader… bats at strike rate 28 in a T20.",
  "Humza Fawwaz": "ONE HIT WONDER. Rarely showed up, rarely scored, but that ONE shot lives forever. Also coined 'Walmart ka Bumrah'.",
  "Isa Saiyed": "Practice appearances only. A Bear of mystery.",
  "Mafaaz Siddiqui": "KAPTAAN SAAB. The OG captain. The ONLY Bear to ever bowl Abhiram, the league's best batter. 3 wickets in one over. (Just keep the cameras away.)",
  "Mohsin Zulfiqar": "Hit 2 sixes vs Phantoms… then bowled 4 wides in a row in the same game. Pure cinema.",
  "Rayyan Salman": "Fastest bowler on the team. Aims for the head, not the stumps. -5 points in 2025, 8 wides in 2 overs. Batters fear him for the wrong reasons.",
  "Tahsan Hasan": "Actually a baseball player. Strike rate 166 in 2025, also 3 ducks. Swings for the fences every single ball.",
  "Talal Ashraf": "-15 points in 2024. Holder of the team's most unbreakable record.",
  "Wasim Mansoor": "One practice game, 1 over for 5 runs. Better economy than most of the regulars.",
  "Zayn Ullah": "Actually a baseball player. 9 runs off 30 balls in 2025, still waiting for a pitch in his strike zone.",
  "Zohair Hussain": "3 overs, 47 runs vs Bulldogs. But 2 wickets! And a direct-hit run out. He's fine.",
  "Just a fan": "Didn't play. Still somehow had a better season than Talal.",
};
