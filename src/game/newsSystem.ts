export type NewsCategory = 'Crime' | 'Funny' | 'Sport' | 'Celebs' | 'Weather' | 'World';

export type PSLTeamName =
  | 'Kaizer Chiefs'
  | 'Orlando Pirates'
  | 'Mamelodi Sundowns'
  | 'Bafana Bafana';

export const PSL_FAV_TEAMS: PSLTeamName[] = [
  'Kaizer Chiefs',
  'Orlando Pirates',
  'Mamelodi Sundowns',
  'Bafana Bafana',
];

export interface NewsArticle {
  id: string;
  category: NewsCategory;
  emoji: string;
  headline: string;
  body: string;
  townTag?: string;
  teamTag?: PSLTeamName;
  teamResult?: 'win' | 'lose';
  defaultHappinessDelta: number;
  isPersonal?: boolean;
}

export type TVChannelId = 'news' | 'movies' | 'soapie' | 'sports' | 'reality';

export interface TVShowOutcome {
  channel: TVChannelId;
  channelTitle: string;
  emoji: string;
  anchorIntro?: string;
  headline: string;
  body: string;
  happinessDelta: number;
  gossipNote?: string;
  newsArticle?: NewsArticle;
}

export const SA_NEWS_STORIES: NewsArticle[] = [
  // ================= CRIME (20) =================
  {
    id: 'n_crime_1',
    category: 'Crime',
    emoji: '🚨',
    headline: 'BREAKING: 3 kids robbed at taxi rank in Soweto',
    body: 'Full story: Commuters chased two tsotsis down Vilakazi Street after they grabbed school phones near the rank. Metro police increased morning patrols.',
    townTag: 'Soweto',
    defaultHappinessDelta: -4,
  },
  {
    id: 'n_crime_2',
    category: 'Crime',
    emoji: '🚨',
    headline: 'Man arrested for stealing 200 chickens in Limpopo',
    body: 'Full story: Police stopped an overloaded bakkie near Polokwane after feathers kept flying out the back window. The suspect claimed they were his "emotional support birds".',
    townTag: 'Limpopo',
    defaultHappinessDelta: 3,
  },
  {
    id: 'n_crime_3',
    category: 'Crime',
    emoji: '🚨',
    headline: 'SAPS catch man hiding drugs in loaf of bread',
    body: 'Full story: Officers at a roadblock got suspicious when a single loaf of Albany bread felt heavier than a brick. Suspect was cuffed before lunchtime.',
    townTag: 'Johannesburg',
    defaultHappinessDelta: -2,
  },
  {
    id: 'n_crime_4',
    category: 'Crime',
    emoji: '🚨',
    headline: 'Sandton car thief defeated by manual gearbox',
    body: 'Full story: Two hijackers jumped into a Polo outside a mall, stalled it three times, and ran away on foot shouting at the owner.',
    townTag: 'Sandton',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_crime_5',
    category: 'Crime',
    emoji: '🚨',
    headline: 'Pretoria copper thieves accidentally cut power to own hideout',
    body: 'Full story: Police followed a trail of dark houses straight to an abandoned garage where suspects were charging torches on a stolen generator.',
    townTag: 'Pretoria',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_crime_6',
    category: 'Crime',
    emoji: '🚨',
    headline: 'Shoplifter caught stuffing 14 steaks inside winter jacket in Durban',
    body: 'Full story: Security at Pavilion Mall noticed cold water dripping from his jeans in 30-degree heat. Suspect blamed "heavy sweating".',
    townTag: 'Durban',
    defaultHappinessDelta: 3,
  },
  {
    id: 'n_crime_7',
    category: 'Crime',
    emoji: '🚨',
    headline: 'Cape Town pickpocket returns phone after seeing bank balance',
    body: 'Full story: Victim got a WhatsApp saying "Sorry bro, you need this more than me" with R20 eWallet attached. Police still investigating.',
    townTag: 'Cape Town',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_crime_8',
    category: 'Crime',
    emoji: '🚨',
    headline: 'Spaza shop burglar falls asleep inside chip freezer',
    body: 'Full story: Shop owner opened at 5am in Tembisa and found the intruder snoring next to frozen Russians and ice lollies.',
    townTag: 'Township',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_crime_9',
    category: 'Crime',
    emoji: '🚨',
    headline: 'Fake traffic officer arrested trying to fine real Hawks detective',
    body: 'Full story: Conman demanded a "cold drink" of R200 on the N1 highway before realising the driver was an undercover senior commander.',
    townTag: 'Pretoria',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_crime_10',
    category: 'Crime',
    emoji: '🚨',
    headline: 'ATM scammers foiled by gogo wielding stainless steel umbrella',
    body: 'Full story: Two card-swappers tried tricking an 81-year-old in Alexandra before she chased them two blocks shouting in isiZulu.',
    townTag: 'Township',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_crime_11',
    category: 'Crime',
    emoji: '🚨',
    headline: 'Suspect tries to bribe SAPS constable with half-eaten Gatsby',
    body: 'Full story: Cape Flats patrol rejected the chips-and-polony peace offering and added obstruction of justice to the charge sheet.',
    townTag: 'Cape Town',
    defaultHappinessDelta: 2,
  },
  {
    id: 'n_crime_12',
    category: 'Crime',
    emoji: '🚨',
    headline: 'Gang of goats breaks into Rosebank boutique and eats R40k leather bags',
    body: 'Full story: Store staff locked the front door while six escaped farm goats chewed through designer straps like morning grass.',
    townTag: 'Sandton',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_crime_13',
    category: 'Crime',
    emoji: '🚨',
    headline: 'Man steals ambulance to drive himself to groove in Bloemfontein',
    body: 'Full story: Paramedics were stunned when sirens echoed outside a nightclub ten minutes later. Suspect parked right in VIP.',
    defaultHappinessDelta: -2,
  },
  {
    id: 'n_crime_14',
    category: 'Crime',
    emoji: '🚨',
    headline: 'Burglar leaves ID card and CV on kitchen table after heist',
    body: 'Full story: Homeowner in Midrand told SAPS: "At least he wanted a job too." Arrest took less than 25 minutes.',
    townTag: 'Johannesburg',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_crime_15',
    category: 'Crime',
    emoji: '🚨',
    headline: 'Cash-in-transit heist fails after van doors jam on speedbump',
    body: 'Full story: Armed guards waited safely inside while suspects argued in the street and fled empty-handed when sirens approached.',
    townTag: 'Soweto',
    defaultHappinessDelta: -3,
  },
  {
    id: 'n_crime_16',
    category: 'Crime',
    emoji: '🚨',
    headline: 'Phone snatcher climbs wrong tree, cornered by neighbourhood dogs',
    body: 'Full story: Mamelodi residents cheered as two boerboels kept watch under the avocado tree until SAPS brought a ladder.',
    townTag: 'Pretoria',
    defaultHappinessDelta: 3,
  },
  {
    id: 'n_crime_17',
    category: 'Crime',
    emoji: '🚨',
    headline: 'Two men arrested selling "invisible WiFi routers" at taxi rank',
    body: 'Full story: Victims paid R300 for empty plastic soap boxes wrapped in shiny foil with hand-drawn Vodacom stickers.',
    townTag: 'Township',
    defaultHappinessDelta: -3,
  },
  {
    id: 'n_crime_18',
    category: 'Crime',
    emoji: '🚨',
    headline: 'Robber gets stuck in fast-food drive-thru window overnight',
    body: 'Full story: Firefighters cut the steel frame at 6am while the suspect asked if he could still order a streetwise two.',
    townTag: 'Durban',
    defaultHappinessDelta: 3,
  },
  {
    id: 'n_crime_19',
    category: 'Crime',
    emoji: '🚨',
    headline: 'Illegal gold zama-zamas chased out of Sandton drainage pipe',
    body: 'Full story: Security noticed muddy footprints leading straight into a luxury estate garden. Six suspects were detained.',
    townTag: 'Sandton',
    defaultHappinessDelta: -3,
  },
  {
    id: 'n_crime_20',
    category: 'Crime',
    emoji: '🚨',
    headline: 'Taxi driver blocks getaway car on M1, hands keys to police',
    body: 'Full story: Commuters applauded as the Quantum driver boxed in a stolen SUV near Marlboro off-ramp during peak traffic.',
    townTag: 'Johannesburg',
    defaultHappinessDelta: 5,
  },

  // ================= FUNNY (22) =================
  {
    id: 'n_funny_1',
    category: 'Funny',
    emoji: '😂',
    headline: 'Woman wins R10 Million Lotto, says she will buy 100 cows',
    body: 'Full story: The lucky winner said she will also buy a house in Sandton and a new car for her mom. Neighbours suddenly claim to be her long-lost cousins.',
    townTag: 'Sandton',
    defaultHappinessDelta: -5,
  },
  {
    id: 'n_funny_2',
    category: 'Funny',
    emoji: '😂',
    headline: 'Man tries to pay lobola with Bitcoin, in-laws chase him',
    body: 'Full story: Uncles in KwaZulu-Natal demanded real cattle, yelling "Can we braai a USB stick?!" Groom promised to visit FNB on Monday.',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_funny_3',
    category: 'Funny',
    emoji: '😂',
    headline: 'Gogo wins R50k, says she will buy aircon for her shack',
    body: 'Full story: The 74-year-old from Orlando East said she is tired of summer heat and wants polar bear vibes while watching Muvhango.',
    townTag: 'Soweto',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_funny_4',
    category: 'Funny',
    emoji: '😂',
    headline: 'Man fakes own kidnapping to skip his girlfriend’s family lunch',
    body: 'Full story: Plot fell apart when she saw him eating ribs on a friend’s Instagram Live thirty minutes later.',
    townTag: 'Johannesburg',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_funny_5',
    category: 'Funny',
    emoji: '😂',
    headline: 'Soweto uncle goes viral after testing coffin size before funeral',
    body: 'Full story: He climbed inside at a showroom saying "Let me check legroom before my kids buy me a cheap box."',
    townTag: 'Soweto',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_funny_6',
    category: 'Funny',
    emoji: '😂',
    headline: 'Waiter hands R800 tip back after realising customer gave wrong PIN',
    body: 'Full story: Diner accidentally typed his ATM PIN as the tip amount on a R120 kota and wings bill.',
    townTag: 'Pretoria',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_funny_7',
    category: 'Funny',
    emoji: '😂',
    headline: 'Durban man divorces wife after she threw away his lucky braai tongs',
    body: 'Full story: He told family court those tongs survived seven World Cups and three load-shedding blackouts.',
    townTag: 'Durban',
    defaultHappinessDelta: 3,
  },
  {
    id: 'n_funny_8',
    category: 'Funny',
    emoji: '😂',
    headline: 'Church pastor caught using Uber Eats bag for Sunday collection',
    body: 'Full story: Congregants asked why the "Blessings Bag" smelled like peri-peri chicken and chips after service.',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_funny_9',
    category: 'Funny',
    emoji: '😂',
    headline: 'Guy puts "Fluent in Load Shedding" on Sandton corporate CV',
    body: 'Full story: HR manager laughed so hard she actually invited him for a Monday interview.',
    townTag: 'Sandton',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_funny_10',
    category: 'Funny',
    emoji: '😂',
    headline: 'Cat wins local ward election by mistake on spoilt ballot gag',
    body: 'Full story: Town mascot "Mr. Whiskers" received 412 write-in votes because residents said he sleeps less than councillors.',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_funny_11',
    category: 'Funny',
    emoji: '😂',
    headline: 'Man accidentally invites ex-girlfriend to his own lobola negotiations',
    body: 'Full story: Wrong WhatsApp group send caused five minutes of pure silence before uncles asked for extra brandy.',
    townTag: 'Township',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_funny_12',
    category: 'Funny',
    emoji: '😂',
    headline: 'Cape Town vegan sues braai master for "aggressive smoke inhalation"',
    body: 'Full story: Magistrate threw the case out after smelling boerewors from across the courtyard.',
    townTag: 'Cape Town',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_funny_13',
    category: 'Funny',
    emoji: '😂',
    headline: 'Student turns dorm room into 24-hour amagwinya bakery',
    body: 'Full story: Wits security ignored the oil smell because he handed free vetkoek to every night guard.',
    townTag: 'Johannesburg',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_funny_14',
    category: 'Funny',
    emoji: '😂',
    headline: 'Boyfriend proposes inside KFC drive-thru, gets free streetwise two',
    body: 'Full story: Staff cheered through the intercom while cars behind hooted the wedding march.',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_funny_15',
    category: 'Funny',
    emoji: '😂',
    headline: 'Taxi marshals launch "Quiet Morning Monday" — lasts 11 minutes',
    body: 'Full story: Peace broke when two drivers argued over who parked closer to the rank exit at 6:11am.',
    townTag: 'Township',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_funny_16',
    category: 'Funny',
    emoji: '😂',
    headline: 'Landlord installs coin-operated WiFi router in student flat',
    body: 'Full story: Tenants bypassed it in 20 minutes using the neighbour’s open hotspot named "FreeButSlow".',
    townTag: 'Pretoria',
    defaultHappinessDelta: 3,
  },
  {
    id: 'n_funny_17',
    category: 'Funny',
    emoji: '😂',
    headline: 'Man wears full suit to buy bread because "my ex works at Shoprite"',
    body: 'Full story: He carried two Checkers bags like a CEO and still paid with R10 coins.',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_funny_18',
    category: 'Funny',
    emoji: '😂',
    headline: 'Barber refuses to finish fade mid-cut after customer’s card declines',
    body: 'Full story: Guy walked home through Alexandra looking like half a mango until his cousin eWalleted R60.',
    townTag: 'Township',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_funny_19',
    category: 'Funny',
    emoji: '😂',
    headline: 'Pretoria mom locks WiFi password behind chore QR code',
    body: 'Full story: Kids washed every dish in 15 minutes flat once Netflix froze mid-episode.',
    townTag: 'Pretoria',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_funny_20',
    category: 'Funny',
    emoji: '😂',
    headline: 'Hiker calls mountain rescue after seeing a large dassie at Table Mountain',
    body: 'Full story: Tourist thought the rock rabbit was a "mutant beaver" guarding the cableway.',
    townTag: 'Cape Town',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_funny_21',
    category: 'Funny',
    emoji: '😂',
    headline: 'Man wins R25,000 at SunBet, spends R24,900 celebrating same night',
    body: 'Full story: He bought bottles for strangers in Rosebank and asked Uber driver for R100 change.',
    townTag: 'Johannesburg',
    defaultHappinessDelta: 3,
  },
  {
    id: 'n_funny_22',
    category: 'Funny',
    emoji: '😂',
    headline: 'Gogo creates TikTok account just to comment "Wear a jersey" on thirst traps',
    body: 'Full story: She gained 180k followers in one weekend after roasting shirtless Sandton gym bros.',
    townTag: 'Sandton',
    defaultHappinessDelta: 5,
  },

  // ================= SPORT (18) =================
  {
    id: 'n_sport_1',
    category: 'Sport',
    emoji: '⚽',
    headline: 'Kaizer Chiefs lose again, fans burn jerseys',
    body: 'Full story: Supporters stormed out of FNB Stadium in the 82nd minute after another own goal. Coach blamed "heavy grass".',
    teamTag: 'Kaizer Chiefs',
    teamResult: 'lose',
    townTag: 'Soweto',
    defaultHappinessDelta: -2,
  },
  {
    id: 'n_sport_2',
    category: 'Sport',
    emoji: '⚽',
    headline: 'Orlando Pirates sign new striker for R5 Million',
    body: 'Full story: Buccaneers unveiled the lightning-fast forward in Soweto as Happy People sang outside Orlando Stadium.',
    teamTag: 'Orlando Pirates',
    teamResult: 'win',
    townTag: 'Soweto',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_sport_3',
    category: 'Sport',
    emoji: '⚽',
    headline: 'Bafana Bafana win 1-0, whole country celebrates',
    body: 'Full story: A 90th-minute screamer sent taverns from Soweto to Cape Town into wild celebration all night.',
    teamTag: 'Bafana Bafana',
    teamResult: 'win',
    defaultHappinessDelta: 6,
  },
  {
    id: 'n_sport_4',
    category: 'Sport',
    emoji: '⚽',
    headline: 'Mamelodi Sundowns win 4-0 in Pretoria masterclass',
    body: 'Full story: Masandawana danced through midfield with 78% possession while Loftus fans waved yellow flags.',
    teamTag: 'Mamelodi Sundowns',
    teamResult: 'win',
    townTag: 'Pretoria',
    defaultHappinessDelta: 3,
  },
  {
    id: 'n_sport_5',
    category: 'Sport',
    emoji: '⚽',
    headline: 'Kaizer Chiefs stun rivals 2-0 in Soweto Derby thriller!',
    body: 'Full story: Amakhosi fans flooded streets with gold-and-black vuvuzelas after two second-half rockets.',
    teamTag: 'Kaizer Chiefs',
    teamResult: 'win',
    townTag: 'Soweto',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_sport_6',
    category: 'Sport',
    emoji: '⚽',
    headline: 'Orlando Pirates suffer shock 3-1 home defeat',
    body: 'Full story: Defensive blunders cost the Sea Robbers three points while visiting fans laughed from the top tier.',
    teamTag: 'Orlando Pirates',
    teamResult: 'lose',
    townTag: 'Soweto',
    defaultHappinessDelta: -2,
  },
  {
    id: 'n_sport_7',
    category: 'Sport',
    emoji: '⚽',
    headline: 'Springboks crush rivals by 30 points at Ellis Park!',
    body: 'Full story: Rassie smiled quietly in the coaches’ box as the Bomb Squad flattened every scrum on the pitch.',
    townTag: 'Johannesburg',
    defaultHappinessDelta: 6,
  },
  {
    id: 'n_sport_8',
    category: 'Sport',
    emoji: '⚽',
    headline: 'PSL referee loses whistle mid-match, uses mouth whistle instead',
    body: 'Full story: Players stopped confused until the fourth official sprinted over with a spare plastic whistle.',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_sport_9',
    category: 'Sport',
    emoji: '⚽',
    headline: 'Bafana Bafana concede late equaliser in heartbreak draw',
    body: 'Full story: Fans threw foam cups at TVs across Mzansi after a 94th-minute deflection killed the win.',
    teamTag: 'Bafana Bafana',
    teamResult: 'lose',
    defaultHappinessDelta: -5,
  },
  {
    id: 'n_sport_10',
    category: 'Sport',
    emoji: '⚽',
    headline: 'Mamelodi Sundowns upset 2-1 in late cup shock!',
    body: 'Full story: Underdogs parked two buses and scored a counter-attack winner in stoppage time.',
    teamTag: 'Mamelodi Sundowns',
    teamResult: 'lose',
    townTag: 'Pretoria',
    defaultHappinessDelta: 1,
  },
  {
    id: 'n_sport_11',
    category: 'Sport',
    emoji: '⚽',
    headline: 'Durban teenager dribbles 5 defenders in viral kasi tournament',
    body: 'Full story: PSL scouts flooded the touchline holding contracts after his rainbow flick embarrassed the keeper.',
    townTag: 'Durban',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_sport_12',
    category: 'Sport',
    emoji: '⚽',
    headline: 'Orlando Pirates smash 3-0 away win under stadium lights!',
    body: 'Full story: Two bicycle-kick attempts and a rocket free-kick left rival supporters speechless.',
    teamTag: 'Orlando Pirates',
    teamResult: 'win',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_sport_13',
    category: 'Sport',
    emoji: '⚽',
    headline: 'Proteas chase massive target in last-ball cricket nail-biter!',
    body: 'Full story: Six over long-on with 1 ball left had offices cheering instead of answering emails.',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_sport_14',
    category: 'Sport',
    emoji: '⚽',
    headline: 'Kaizer Chiefs keeper scores accidental goal from own box!',
    body: 'Full story: Wind carried his goal-kick 90 metres over the opposite keeper’s head. Fans forgot last week’s loss immediately.',
    teamTag: 'Kaizer Chiefs',
    teamResult: 'win',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_sport_15',
    category: 'Sport',
    emoji: '⚽',
    headline: 'Stray dog runs onto PSL pitch, dribbles ball better than striker',
    body: 'Full story: Commentators gave the Jack Russell "Man of the Match" after it dodged three security guards.',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_sport_16',
    category: 'Sport',
    emoji: '⚽',
    headline: 'Bafana qualify for major tournament after dramatic penalty shootout!',
    body: 'Full story: Goalkeeper saved two kicks in a row as cars hooted non-stop across every province.',
    teamTag: 'Bafana Bafana',
    teamResult: 'win',
    defaultHappinessDelta: 7,
  },
  {
    id: 'n_sport_17',
    category: 'Sport',
    emoji: '⚽',
    headline: 'Comrades Marathon runner stops mid-race to eat bunny chow',
    body: 'Full story: He still finished with a medal, telling reporters: "Chutney gave me extra horsepower on Polly Shorts."',
    townTag: 'Durban',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_sport_18',
    category: 'Sport',
    emoji: '⚽',
    headline: 'Cape Town boxer knocks opponent out in 9 seconds, thanks mom’s pap',
    body: 'Full story: Fight was shorter than the national anthem as fans blinked and missed the replay.',
    townTag: 'Cape Town',
    defaultHappinessDelta: 4,
  },

  // ================= CELEBS (16) =================
  {
    id: 'n_celeb_1',
    category: 'Celebs',
    emoji: '⭐',
    headline: "Local influencer buys Lamborghini, fans say 'Where did money come from?'",
    body: 'Full story: She posted "Hard work & manifestation ✨" while Twitter detectives noticed the number plate belonged to a Sandton dealership.',
    townTag: 'Sandton',
    defaultHappinessDelta: -2,
  },
  {
    id: 'n_celeb_2',
    category: 'Celebs',
    emoji: '⭐',
    headline: "Actor arrested at groove, says 'I was just dancing'",
    body: 'Full story: Soap opera star told police the VIP table fight broke out because someone stepped on his white Air Forces.',
    townTag: 'Johannesburg',
    defaultHappinessDelta: 3,
  },
  {
    id: 'n_celeb_3',
    category: 'Celebs',
    emoji: '⭐',
    headline: 'Amapiano DJ drops hit track recorded inside broken Quantum taxi',
    body: 'Full story: Engine rattling accidentally created the sickest log-drum rhythm of the year. Track hit 2M streams in 3 days.',
    townTag: 'Soweto',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_celeb_4',
    category: 'Celebs',
    emoji: '⭐',
    headline: 'Rapper flexes R500k cash stack — IRS / SARS slides into DMs',
    body: 'Full story: Two hours after his Instagram post, SARS tweeted "Lovely numbers, see you Monday morning 👀."',
    townTag: 'Sandton',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_celeb_5',
    category: 'Celebs',
    emoji: '⭐',
    headline: 'Reality star launches R900 bottled tap water from Midrand',
    body: 'Full story: Fans quickly checked the label and discovered the source was literally municipal pipe Zone 4.',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_celeb_6',
    category: 'Celebs',
    emoji: '⭐',
    headline: 'SA singer forgets lyrics at stadium concert, lets crowd sing 4 minutes',
    body: 'Full story: Nobody noticed because 50,000 fans screamed every word louder than the PA speakers.',
    townTag: 'Johannesburg',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_celeb_7',
    category: 'Celebs',
    emoji: '⭐',
    headline: 'TikTok couple breaks up live on stream over who ate last wing',
    body: 'Full story: 42,000 viewers watched her pack her ring light after discovering empty KFC bones in the bin.',
    defaultHappinessDelta: 3,
  },
  {
    id: 'n_celeb_8',
    category: 'Celebs',
    emoji: '⭐',
    headline: 'Celebrity chef caught ordering Nando’s at 11pm in disguise',
    body: 'Full story: Michelin-trained TV judge told fans: "Sometimes you just need hot quarter chicken and pap, leave me alone."',
    townTag: 'Cape Town',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_celeb_9',
    category: 'Celebs',
    emoji: '⭐',
    headline: 'Famous DJ falls asleep on decks — crowd cheers for 20-minute silence',
    body: 'Full story: Clubbers thought it was a deep avant-garde transition until security woke him up.',
    townTag: 'Pretoria',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_celeb_10',
    category: 'Celebs',
    emoji: '⭐',
    headline: 'Actress denies plastic surgery, blames "Pretoria tap water and prayer"',
    body: 'Full story: Mzansi memes exploded within minutes with screenshots of municipal water bills.',
    townTag: 'Pretoria',
    defaultHappinessDelta: 3,
  },
  {
    id: 'n_celeb_11',
    category: 'Celebs',
    emoji: '⭐',
    headline: 'Gospel singer buys shiny G-Wagon, names it "Blessed Wheels"',
    body: 'Full story: Half the comments praised his hustle while the other half asked for Sunday lunch money.',
    townTag: 'Durban',
    defaultHappinessDelta: 2,
  },
  {
    id: 'n_celeb_12',
    category: 'Celebs',
    emoji: '⭐',
    headline: 'Podcast bro cancelled after saying "R10k rent is cheap if you hustle"',
    body: 'Full story: Renters dragged him across Twitter for 48 hours straight until he deleted the episode.',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_celeb_13',
    category: 'Celebs',
    emoji: '⭐',
    headline: 'SA fashion designer makes dress strictly out of blue Checkers bags',
    body: 'Full story: Outfit sold for R45,000 in Cape Town while aunties noted they had six in the kitchen cupboard.',
    townTag: 'Cape Town',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_celeb_14',
    category: 'Celebs',
    emoji: '⭐',
    headline: 'Amapiano producer sued for sampling neighbour’s barking pitbull',
    body: 'Full story: Dog owner wants 15% royalties because the bark drops right before every chorus.',
    townTag: 'Soweto',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_celeb_15',
    category: 'Celebs',
    emoji: '⭐',
    headline: 'Soap star leaves wedding reception early to make load-shedding shift',
    body: 'Full story: Bride laughed as he changed out of his tuxedo to start the venue’s noisy diesel generator.',
    defaultHappinessDelta: 3,
  },
  {
    id: 'n_celeb_16',
    category: 'Celebs',
    emoji: '⭐',
    headline: 'YouTuber gives R1,000 to stranger — stranger turns out to be his landlord',
    body: 'Full story: Landlord smiled and said "Cool, that covers 10% of late fees for October."',
    defaultHappinessDelta: 4,
  },

  // ================= WEATHER / WEIRD (16) =================
  {
    id: 'n_wea_1',
    category: 'Weather',
    emoji: '🌧️',
    headline: 'Floods in Durban, man seen surfing on a door',
    body: 'Full story: Heavy rain turned Umgeni Road into a river as one brave local paddled past floating bins yelling "Cowabunga boet!"',
    townTag: 'Durban',
    defaultHappinessDelta: 3,
  },
  {
    id: 'n_wea_2',
    category: 'Weather',
    emoji: '🔥',
    headline: "Load shedding Stage 6 again, Eskom says 'Sorry'",
    body: 'Full story: Power cuts hit 10 hours a day nationwide. Citizens fired up charcoal braais and charged powerbanks at work.',
    defaultHappinessDelta: -5,
  },
  {
    id: 'n_wea_3',
    category: 'Weather',
    emoji: '👽',
    headline: "UFO seen over Pretoria, man says 'It was my drone'",
    body: 'Full story: Glowing green lights hovered over Union Buildings for 20 minutes before crashing into a jacaranda tree.',
    townTag: 'Pretoria',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_wea_4',
    category: 'Weather',
    emoji: '🌨️',
    headline: 'Freak snow hits Johannesburg — adults build tiny snowmen on bonnets',
    body: 'Full story: Kids missed maths class to throw three snowballs before the Gauteng sun melted everything by 10am.',
    townTag: 'Johannesburg',
    defaultHappinessDelta: 6,
  },
  {
    id: 'n_wea_5',
    category: 'Weather',
    emoji: '💨',
    headline: 'Cape Town wind blows away entire wedding marquee with cake inside',
    body: 'Full story: Guests chased flying chairs down Camps Bay beach while the DJ never stopped playing amapiano.',
    townTag: 'Cape Town',
    defaultHappinessDelta: 3,
  },
  {
    id: 'n_wea_6',
    category: 'Weather',
    emoji: '🐵',
    headline: 'Baboon gang raids Camps Bay mansion fridge, drinks expensive juice',
    body: 'Full story: Family hid upstairs while the alpha baboon casually peeled bananas on their marble kitchen island.',
    townTag: 'Cape Town',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_wea_7',
    category: 'Weather',
    emoji: '🔥',
    headline: '42°C heatwave hits Limpopo — eggs fry cleanly on taxi roof',
    body: 'Full story: Commuters stayed under trees sharing cold Fanta while mechanics wore oven gloves to open car doors.',
    townTag: 'Limpopo',
    defaultHappinessDelta: -3,
  },
  {
    id: 'n_wea_8',
    category: 'Weather',
    emoji: '🕳️',
    headline: 'Giant pothole in town turns into community swimming pool',
    body: 'Full story: Locals placed plastic chairs and umbrellas around the crater until the municipality finally sent tar.',
    townTag: 'Township',
    defaultHappinessDelta: 3,
  },
  {
    id: 'n_wea_9',
    category: 'Weather',
    emoji: '⚡',
    headline: 'Lightning hits power transformer — neighbourhood gets 4 days of quiet',
    body: 'Full story: Families actually talked face-to-face by candlelight and discovered neighbours’ real names.',
    defaultHappinessDelta: -2,
  },
  {
    id: 'n_wea_10',
    category: 'Weather',
    emoji: '🐍',
    headline: 'Giant python found sleeping under Sandton SUV bonnet',
    body: 'Full story: Snake catcher calmly lifted the 3-metre reptile out while three security guards climbed onto a dustbin.',
    townTag: 'Sandton',
    defaultHappinessDelta: 2,
  },
  {
    id: 'n_wea_11',
    category: 'Weather',
    emoji: '🌪️',
    headline: 'Hailstones size of oranges smash windshields across East Rand',
    body: 'Full story: Car owners ran outside dragging duvets, carpets, and mattresses to shield their beloved Golf GTIs.',
    townTag: 'Johannesburg',
    defaultHappinessDelta: -4,
  },
  {
    id: 'n_wea_12',
    category: 'Weather',
    emoji: '🦛',
    headline: 'Hippo spotted strolling calmly past Petrol Station at midnight',
    body: 'Full story: Pump attendant locked himself inside the pie warmer until the massive beast wandered back toward the river.',
    townTag: 'Limpopo',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_wea_13',
    category: 'Weather',
    emoji: '💡',
    headline: 'Shock announcement: ZERO load shedding for 7 whole days!',
    body: 'Full story: South Africans kept flicking light switches in disbelief and checking EskomSePush twice an hour.',
    defaultHappinessDelta: 7,
  },
  {
    id: 'n_wea_14',
    category: 'Weather',
    emoji: '🌊',
    headline: 'Giant jellyfish washes up on Durban beach, kids poke it with sticks',
    body: 'Full story: Marine biologists arrived to study it while beachgoers debated if it tastes good with peri-peri.',
    townTag: 'Durban',
    defaultHappinessDelta: 3,
  },
  {
    id: 'n_wea_15',
    category: 'Weather',
    emoji: '🦉',
    headline: 'Lost ostrich sprints down N1 highway faster than morning traffic',
    body: 'Full story: Dashcam footage showed the bird overtaking a rusty bakkie in the fast lane near Pretoria.',
    townTag: 'Pretoria',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_wea_16',
    category: 'Weather',
    emoji: '🌧️',
    headline: 'Three-day drizzle causes 4-hour traffic jam because nobody remembers brakes',
    body: 'Full story: Drivers across Gauteng crawled at 12km/h while radio hosts played slow jams to calm commuters.',
    townTag: 'Johannesburg',
    defaultHappinessDelta: -3,
  },

  // ================= WORLD & ECONOMY (16 -> Total 108!) =================
  {
    id: 'n_world_1',
    category: 'World',
    emoji: '🌍',
    headline: "New iPhone costs R50,000, South Africans say 'We will buy it anyway'",
    body: 'Full story: Apple Mall queues wrapped around three floors on launch morning as buyers financed phones over 36 months.',
    townTag: 'Sandton',
    defaultHappinessDelta: -2,
  },
  {
    id: 'n_world_2',
    category: 'World',
    emoji: '⛽',
    headline: 'Petrol price goes up again — taxis announce R2 fare hike',
    body: 'Full story: Commuters groaned nationwide while cyclists suddenly polished their rusty mountain bikes.',
    defaultHappinessDelta: -5,
  },
  {
    id: 'n_world_3',
    category: 'World',
    emoji: '🌍',
    headline: 'Petrol drops by R2.50 a litre — queues stretch around block!',
    body: 'Full story: Drivers cheered at Engen and Shell stations like Bafana just won the World Cup.',
    defaultHappinessDelta: 6,
  },
  {
    id: 'n_world_4',
    category: 'World',
    emoji: '🌍',
    headline: 'Cooking oil hits R95 — families treat 2L bottle like liquid gold',
    body: 'Full story: Moms across Mzansi warned kids: "Only two drops in the pan, we are frying with prayers!"',
    defaultHappinessDelta: -3,
  },
  {
    id: 'n_world_5',
    category: 'World',
    emoji: '🌍',
    headline: 'AI robot tries to make pap, burns kitchen in tech demo',
    body: 'Full story: Silicon Valley engineers fled while South African grandmothers shook their heads saying "Needs wooden spoon!"',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_world_6',
    category: 'World',
    emoji: '🌍',
    headline: 'Rand strengthens against the Dollar — holiday dreams briefly return',
    body: 'Full story: Finance bros popped champagne before remembering rent is still due on the 1st.',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_world_7',
    category: 'World',
    emoji: '🌍',
    headline: 'Checkers Sixty60 rider wins international speed-delivery medal',
    body: 'Full story: Teal scooter legend beat 40 countries by dodging potholes and arriving with ice-cold cooldrink.',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_world_8',
    category: 'World',
    emoji: '🌍',
    headline: 'Billionaire offers free Mars trip — Mzansi asks "Is there load shedding?"',
    body: 'Full story: Online poll showed 80% would go only if Spur opens a branch near the Mars crater.',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_world_9',
    category: 'World',
    emoji: '🌍',
    headline: 'Data prices drop 15% after public outcry over vanishing bundles',
    body: 'Full story: Students rejoiced as 1GB finally lasted longer than twelve minutes of TikTok scrolling.',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_world_10',
    category: 'World',
    emoji: '🌍',
    headline: 'Tourists fall in love with Soweto kota, declare it "best sandwich alive"',
    body: 'Full story: Food vloggers from London lined up in Orlando West for polony, chips, cheese, and extra atchar.',
    townTag: 'Soweto',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_world_11',
    category: 'World',
    emoji: '🌍',
    headline: 'Global tech outage crashes bank apps on payday Friday!',
    body: 'Full story: Shoppers froze at tills holding full trolleys while everyone whispered "Try tap again slowly."',
    defaultHappinessDelta: -4,
  },
  {
    id: 'n_world_12',
    category: 'World',
    emoji: '🌍',
    headline: 'SA braai spice wins "Best Flavour on Earth" food award in Paris',
    body: 'Full story: French judges tried shisanyama wors and immediately cancelled their afternoon diet.',
    defaultHappinessDelta: 6,
  },
  {
    id: 'n_world_13',
    category: 'World',
    emoji: '🌍',
    headline: 'New coffee chain sells R110 cup of rooibos — Twitter riots',
    body: 'Full story: Locals pointed out you can buy 80 Five Roses or Freshpak bags at Shoprite for R35.',
    townTag: 'Cape Town',
    defaultHappinessDelta: 3,
  },
  {
    id: 'n_world_14',
    category: 'World',
    emoji: '🌍',
    headline: 'Study reveals 92% of South Africans shout "Aye!" when lights return',
    body: 'Full story: Researchers confirmed the nationwide cheer happens even inside silent corporate boardrooms.',
    defaultHappinessDelta: 5,
  },
  {
    id: 'n_world_15',
    category: 'World',
    emoji: '🌍',
    headline: 'Famous shoe brand drops R8,000 sneakers looking dusty from factory',
    body: 'Full story: Township kids noted you can get the exact same style walking one block on gravel for free.',
    defaultHappinessDelta: 4,
  },
  {
    id: 'n_world_16',
    category: 'World',
    emoji: '🌍',
    headline: 'Mzansi named Friendliest Nation in global travel poll',
    body: 'Full story: Visitors praised strangers calling them "my friend", "my sister", and giving warm directions.',
    defaultHappinessDelta: 6,
  },
];

export function buildPersonalNews(
  kind: 'prison' | 'fame' | 'lottery' | 'gang' | 'murder',
  playerName: string,
  detail?: string,
  town?: string
): NewsArticle {
  const shortName = playerName.split(' ')[0] || playerName;
  if (kind === 'murder') {
    const place = town || 'Soweto';
    return {
      id: `n_pers_murder_${Date.now()}`,
      category: 'Crime',
      emoji: '📰',
      isPersonal: true,
      townTag: place,
      headline: `BREAKING: Man killed in ${place}, suspect on the run`,
      body: `Full story: SAPS detectives rushed to ${place} after ${
        detail || 'a fatal street altercation'
      }. Witnesses say a masked suspect fled the scene on foot.`,
      defaultHappinessDelta: -5,
    };
  }
  if (kind === 'prison') {
    return {
      id: `n_pers_prison_${Date.now()}`,
      category: 'Crime',
      emoji: '🚨',
      isPersonal: true,
      headline: `BREAKING: ${playerName} sent to Kgosi Mampuru Prison!`,
      body: `Full story: Local resident ${playerName} was photographed entering SAPS custody after ${
        detail || 'a wild run-in with the law'
      }. Neighbours are shocked.`,
      defaultHappinessDelta: -5,
    };
  }
  if (kind === 'gang') {
    return {
      id: `n_pers_gang_${Date.now()}`,
      category: 'Crime',
      emoji: '😈',
      isPersonal: true,
      headline: `STREET ALERT: Rising crew figure ${shortName} linked to ${detail || 'local turf'}!`,
      body: `Full story: Crime desk reports say ${playerName} has been spotted running things on the block. Street talk is heating up fast.`,
      defaultHappinessDelta: 2,
    };
  }
  if (kind === 'lottery') {
    return {
      id: `n_pers_lotto_${Date.now()}`,
      category: 'Funny',
      emoji: '💰',
      isPersonal: true,
      headline: `MEGA WIN: ${playerName} cashes big in South Africa!`,
      body: `Full story: ${shortName} celebrated after ${detail || 'hitting a huge payout'}. Friends from Grade 4 suddenly texted "Hey big bro!"`,
      defaultHappinessDelta: 6,
    };
  }
  return {
    id: `n_pers_fame_${Date.now()}`,
    category: 'Celebs',
    emoji: '⭐',
    isPersonal: true,
    headline: `MZANSI STAR: ${playerName} goes viral across South Africa!`,
    body: `Full story: ${shortName} is trending #1 nationwide after ${
      detail || 'blowing up in entertainment and social media'
    }! Fans are chanting their name.`,
    defaultHappinessDelta: 6,
  };
}

export function computeNewsPersonalEffect(
  article: NewsArticle,
  opts: { birthplace?: string; city?: string; favTeam?: PSLTeamName }
): { happinessDelta: number; personalNote?: string } {
  let delta = article.defaultHappinessDelta;
  const notes: string[] = [];

  const town = article.townTag?.toLowerCase();
  const matchesTown =
    Boolean(town) &&
    ((opts.birthplace && opts.birthplace.toLowerCase().includes(town!)) ||
      (opts.city && opts.city.toLowerCase().includes(town!)));

  if (matchesTown && !article.isPersonal) {
    const townDelta = article.category === 'Crime' || article.category === 'Weather' ? -5 : 5;
    delta += townDelta > 0 ? 3 : -3;
    notes.push(
      `Happened near your hood (${article.townTag})! (${townDelta > 0 ? '+' : ''}${townDelta} vibe)`
    );
  }

  if (article.teamTag && opts.favTeam && article.teamTag === opts.favTeam) {
    if (article.teamResult === 'win') {
      delta = Math.max(delta, 7);
      notes.push(`Your favourite team ${opts.favTeam} WON! 🔥`);
    } else if (article.teamResult === 'lose') {
      delta = Math.min(delta, -6);
      notes.push(`Your favourite team ${opts.favTeam} LOST! Heartbreak 💔`);
    }
  }

  const clamped = Math.max(-8, Math.min(8, delta));
  return {
    happinessDelta: clamped,
    personalNote: notes.length > 0 ? notes.join(' · ') : undefined,
  };
}

export function pickNextNews(
  usedIds: string[],
  opts: { birthplace?: string; city?: string; favTeam?: PSLTeamName }
): {
  article: NewsArticle;
  nextUsedIds: string[];
  happinessDelta: number;
  personalNote?: string;
} {
  let pool = SA_NEWS_STORIES.filter((n) => !usedIds.includes(n.id));
  let nextUsed = [...usedIds];
  if (pool.length === 0) {
    pool = [...SA_NEWS_STORIES];
    nextUsed = [];
  }
  const article = pool[Math.floor(Math.random() * pool.length)];
  nextUsed.push(article.id);
  const { happinessDelta, personalNote } = computeNewsPersonalEffect(article, opts);
  return { article, nextUsedIds: nextUsed, happinessDelta, personalNote };
}

const TV_MOVIES = [
  {
    headline: 'Nollywood Drama: "My Wife Is My Cousin?!"',
    body: 'You watch a wild Nollywood drama — A rich businessman finds out at the altar that his bride is actually his uncle’s long-lost daughter! 😱',
  },
  {
    headline: 'Mzansi Action: "Soweto Bullet"',
    body: 'An ex-taxi boss jumps off a moving train in Alexandra to rescue his kidnapped brother. Explosions shake your speakers!',
  },
  {
    headline: 'Romantic Comedy: "Lobola Impossible"',
    body: 'A broke city boy pretends to own 40 prize cattle using Photoshop until a real herd stamps through the yard!',
  },
  {
    headline: 'Sci-Fi Classic: "District 9 Remastered"',
    body: 'Classic Jozi alien sci-fi keeps you glued to the couch eating warm popcorn.',
  },
  {
    headline: 'Hollywood Thriller: "Heist in Sandton"',
    body: 'Six hackers try draining a Sandton vault before Stage 4 load shedding cuts their WiFi!',
  },
  {
    headline: 'Horror Night: "The Haunted Spaza"',
    body: 'You jump out of your seat when the freezer door slams open at midnight in a tense township thriller.',
  },
];

const TV_SOAPIES = [
  {
    headline: 'Skeem Saam: Pretty gets caught cheating!',
    body: 'Skeem Saam drops a wild cliffhanger as Pretty walks straight into Lehasa at the wrong restaurant!',
  },
  {
    headline: 'Uzalo: MaNgcobo slaps Nkunzi!',
    body: 'Drama explodes in KwaMashu when MaNgcobo finds Nkunzi’s secret safe key in his jacket pocket!',
  },
  {
    headline: 'Generations: Karabo finds out the truth!',
    body: 'Tau’s secret boardroom betrayal explodes live on screen right before the credits roll!',
  },
  {
    headline: 'Scandal!: Quinton drops the DNA envelope!',
    body: 'Your jaw drops as the whole family screams when the test results read 0.0% match!',
  },
  {
    headline: 'The River: Lindiwe hides the diamond!',
    body: 'Lindiwe threatens half of Refilwe while wearing sunglasses indoors at night!',
  },
  {
    headline: 'Muvhango: Chief Azwindini calls urgent council!',
    body: 'Royal palace tension hits boiling point as two wives face off in the courtyard!',
  },
];

const TV_REALITY = [
  {
    headline: 'Big Brother Mzansi: Stealing Food Eviction!',
    body: 'Big Brother shocks the house — Someone gets evicted on live TV for hiding six chicken drumsticks under their pillow!',
  },
  {
    headline: 'Idols SA: Golden Ticket Meltdown!',
    body: 'A contestant sings completely off-key in a gold tuxedo and Somizi falls off his chair laughing!',
  },
  {
    headline: 'Date My Family: Mom Rejects Suitors!',
    body: 'A picky guy complains about the rice temperature and gets roasted cleanly by three sisters!',
  },
  {
    headline: 'Uyajola 9/9: Cheater Caught at Kota Spot!',
    body: 'Jub Jub arrives with cameras rolling as a boyfriend hides behind a blue Checkers trolley!',
  },
  {
    headline: 'Come Dine With Me SA: Burnt Pap!',
    body: 'Host serves cold chops at 11pm and still expects a 10/10 score from four furious guests!',
  },
];

const SABC_ANCHORS = [
  'Good evening, this is SABC News with Noxolo...',
  'Welcome to eNCA Live from Johannesburg...',
  'Breaking hour on Newzroom Afrika...',
];

export function generateTVBroadcast(
  channel: TVChannelId,
  usedNewsIds: string[],
  opts: { birthplace?: string; city?: string; favTeam?: PSLTeamName }
): { broadcast: TVShowOutcome; nextUsedNewsIds: string[] } {
  if (channel === 'news') {
    const picked = pickNextNews(usedNewsIds, opts);
    const anchor = SABC_ANCHORS[Math.floor(Math.random() * SABC_ANCHORS.length)];
    return {
      broadcast: {
        channel: 'news',
        channelTitle: 'SABC / News Channel',
        emoji: '📰',
        anchorIntro: anchor,
        headline: `${picked.article.emoji} ${picked.article.headline}`,
        body: `${picked.article.body}${picked.personalNote ? ` (${picked.personalNote})` : ''}`,
        happinessDelta: picked.happinessDelta,
        newsArticle: picked.article,
      },
      nextUsedNewsIds: picked.nextUsedIds,
    };
  }

  if (channel === 'movies') {
    const mov = TV_MOVIES[Math.floor(Math.random() * TV_MOVIES.length)];
    return {
      broadcast: {
        channel: 'movies',
        channelTitle: 'Mzansi Magic Movies',
        emoji: '🎬',
        headline: mov.headline,
        body: mov.body,
        happinessDelta: 10,
      },
      nextUsedNewsIds: usedNewsIds,
    };
  }

  if (channel === 'soapie') {
    const soap = TV_SOAPIES[Math.floor(Math.random() * TV_SOAPIES.length)];
    const hasGossip = Math.random() < 0.65;
    return {
      broadcast: {
        channel: 'soapie',
        channelTitle: 'SA Soapies & Drama',
        emoji: '📺',
        headline: soap.headline,
        body: soap.body,
        happinessDelta: 10,
        gossipNote: hasGossip
          ? 'Your cousin / friend is obsessed with this episode — gave you hot gossip (+5% Relationship)!'
          : undefined,
      },
      nextUsedNewsIds: usedNewsIds,
    };
  }

  if (channel === 'sports') {
    const teams: PSLTeamName[] = [
      'Kaizer Chiefs',
      'Orlando Pirates',
      'Mamelodi Sundowns',
      'Bafana Bafana',
    ];
    const otherClubs = ['SuperSport Utd', 'Cape Town City', 'Stellenbosch FC', 'AmaZulu'];
    const home = opts.favTeam ?? teams[Math.floor(Math.random() * teams.length)];
    const away = otherClubs[Math.floor(Math.random() * otherClubs.length)];
    const homeGoals = Math.floor(Math.random() * 4);
    const awayGoals = Math.floor(Math.random() * 3);
    const won = homeGoals > awayGoals;
    const draw = homeGoals === awayGoals;
    return {
      broadcast: {
        channel: 'sports',
        channelTitle: 'SuperSport PSL Live',
        emoji: '⚽',
        headline: `FULL TIME: ${home} ${homeGoals} - ${awayGoals} ${away}`,
        body: won
          ? `What a thriller! ${home} smashed ${away} ${homeGoals}-${awayGoals} with a late rocket! Stadium went crazy! 🔥`
          : draw
          ? `Tight 90 minutes ended ${homeGoals}-${awayGoals} — both keepers pulled off wild saves.`
          : `Ouch! ${away} upset ${home} ${awayGoals}-${homeGoals} on live TV — fans are fuming! 😤`,
        happinessDelta: won ? 10 : draw ? 4 : -4,
      },
      nextUsedNewsIds: usedNewsIds,
    };
  }

  const real = TV_REALITY[Math.floor(Math.random() * TV_REALITY.length)];
  return {
    broadcast: {
      channel: 'reality',
      channelTitle: 'Reality TV Channel',
      emoji: '🎤',
      headline: real.headline,
      body: real.body,
      happinessDelta: 5,
    },
    nextUsedNewsIds: usedNewsIds,
  };
}
