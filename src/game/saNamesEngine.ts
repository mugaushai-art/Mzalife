export type CulturalTradition =
  | 'sepedi'
  | 'setswana'
  | 'sesotho'
  | 'isizulu'
  | 'isixhosa'
  | 'xitsonga'
  | 'tshivenda'
  | 'siswati'
  | 'isindebele'
  | 'afrikaans'
  | 'english'
  | 'cape_malay'
  | 'sa_indian'
  | 'multicultural';

export type NameGender = 'Male' | 'Female' | 'Neutral';
export type GenerationCohort = 'elder' | 'adult' | 'youth';

export interface NameEntry {
  name: string;
  gender: NameGender;
  tradition: CulturalTradition;
  cohort: 'traditional' | 'contemporary' | 'timeless';
}

export interface SurnameEntry {
  surname: string;
  tradition: CulturalTradition;
}

const RAW_FIRST_NAMES: Record<
  CulturalTradition,
  { Female: string[]; Male: string[]; Neutral: string[] }
> = {
  sepedi: {
    Female: [
      'Thabiso', 'Mpho', 'Puleng', 'Mmapula', 'Mmakgabo', 'Mmabatho', 'Mokgadi', 'Mohlago',
      'Mathapelo', 'Matlakala', 'Mahlodi', 'Mahlatse', 'Mapula', 'Masego', 'Mashego', 'Mologadi',
      'Mmakosha', 'Mmatlou', 'Mmakwena', 'Mmaphefo', 'Nakedi', 'Nare', 'Nomsa', 'Nthabiseng',
      'Ntlogeleng', 'Paballo', 'Pheladi', 'Phophi', 'Phuti', 'Raisibe', 'Refilwe', 'Rethabile',
      'Sebotse', 'Sekgabo', 'Selloane', 'Seipati', 'Tebogo', 'Thandiwe', 'Tshepiso', 'Tshwarelo',
      'Lebogang', 'Lethabo', 'Lerato', 'Lesedi', 'Kelebogile', 'Kgalalelo', 'Kgomotso', 'Khutso',
      'Kgaogelo', 'Kganya', 'Koketso', 'Boitumelo', 'Bokang', 'Bontle', 'Dimakatso', 'Dikeledi',
      'Dipuo', 'Goitseone', 'Itumeleng', 'Kabelo', 'Kagiso', 'Katlego', 'Keabetswe', 'Kedibone',
      'Keitumetse', 'Keneilwe', 'Kgabo', 'Kgotso', 'Kobedi', 'Lebone', 'Leratang', 'Lindiwe',
      'Mabatho', 'Madikgomo', 'Magdeline', 'Makgabo', 'Makhosazana', 'Malose', 'Mamello', 'Manoko',
      'Mantwa', 'Marang', 'Masechaba', 'Mathe', 'Mathilde', 'Matome', 'Mmaditsela', 'Mmakgomo',
    ],
    Male: [
      'Thapelo', 'Kamogelo', 'Kgothatso', 'Tshegofatso', 'Lesiba', 'Mahlomola', 'Makgoba', 'Malatji',
      'Maphutha', 'Mashudu', 'Matsobane', 'Mokone', 'Mokgokong', 'Molefe', 'Molepo', 'Mookgo',
      'Mothiba', 'Motlatso', 'Motsamai', 'Mpumelelo', 'Ngoako', 'Noko', 'Nokoane', 'Olebogeng',
      'Phetogo', 'Pholo', 'Potego', 'Ramokone', 'Rammopo', 'Raseboka', 'Ratau', 'Rethabile',
      'Sebola', 'Sekgobela', 'Sekhukhune', 'Selby', 'Sello', 'Seretse', 'Setshaba', 'Thabane',
      'Thabo', 'Thapelo-Matome', 'Thekiso', 'Thulani', 'Tlou', 'Tsepo', 'Tshiamo', 'Tshepo',
      'Tumelo', 'Tumisho', 'Bafana', 'Boikanyo', 'Bokamoso', 'Bongani', 'Chiloane', 'Dikgang',
      'Dingaan', 'Ditiro', 'Dumisani', 'Frank', 'Gomolemo', 'Itireleng', 'Karabo', 'Keaobaka',
      'Kgaugelo', 'Kgolofelo', 'Kgotsofatso', 'Khotsong', 'Kwena', 'Lebogang-Junior', 'Ledimo',
      'Lehlohonolo', 'Lereko', 'Lesetja', 'Letlhogonolo', 'Mabitsi', 'Madimetja', 'Mahlogonolo',
      'Makgalemele', 'Makwena', 'Mampuru', 'Mankge', 'Mantji', 'Mapogo', 'Marumo', 'Masilo',
      'Mathetsa', 'Matime', 'Mmatli', 'Modise', 'Mogale', 'Mogau', 'Mohale', 'Mohlala',
    ],
    Neutral: [
      'Khutšo', 'Phatudi', 'Mokgobo', 'Matlou', 'Mahlaku', 'Mogologolo', 'Morwa', 'Napo',
      'Phetolo', 'Reabetswe', 'Sego', 'Sephora', 'Serurubele', 'Tshepi', 'Kamo', 'Kgaolo',
    ],
  },
  setswana: {
    Female: [
      'Amogelang', 'Atlegang', 'Babalwa', 'Banyana', 'Boipelo', 'Boitshepo', 'Bonolo', 'Botlhale',
      'Dintle', 'Duduetsang', 'Gaone', 'Gomolemo-Rose', 'Goitsemang', 'Gosego', 'Ikageng', 'Ikgopoleng',
      'Ina', 'Itseng', 'Kaboyamodimo', 'Kaone', 'Keamogetse', 'Kebonye', 'Kefilwe', 'Keitumetse-Joy',
      'Kelebogile-Pearl', 'Kemo', 'Kenalemang', 'Keneilwe-Grace', 'Keorapetse', 'Kgalalelo-Hope',
      'Kgaugelo-Anne', 'Kgomotso-Faith', 'Khanyisile', 'Khumo', 'Kitso', 'Laone', 'Lebogang-May',
      'Lesego', 'Letlhogonolo-Buhle', 'Lorato', 'Malebogo', 'Masego-Grace', 'Matshidiso', 'Mbali',
      'Mmabatho-Rose', 'Mmakgosi', 'Mmapula-Naledi', 'Mmasechaba', 'Modiegi', 'Mogatsakgotla',
      'Molaodi', 'Monnye', 'Mooketsi', 'Morongwa', 'Mosalakgotla', 'Motlagomang', 'Motlalepula',
      'Motshabi', 'Naledi', 'Neo', 'Nkagisang', 'Nnyana', 'Oarabile', 'Oatile', 'Obakeng',
      'Odirile', 'Olebile', 'Omphile', 'Onalenna', 'One', 'Ontiretse', 'Oratile', 'Otsile',
      'Palesa', 'Peo', 'Phatsimo', 'Poloko', 'Refilwe-Kagiso', 'Reabetswe-Eve', 'Rebone', 'Rorisang',
      'Sefatlho', 'Segomotso', 'Seipati-Mae', 'Sethunya', 'Tefo', 'Thato', 'Tlotlo', 'Tshenolo',
    ],
    Male: [
      'Aobakwe', 'Atang', 'Bafedile', 'Bakang', 'Bakgatla', 'Baruti', 'Batho', 'Bino',
      'Boikanyo-Lee', 'Boikhutso', 'Boitshoko', 'Bokamoso-King', 'Bonang', 'Botshelo', 'Dineo',
      'Diphetogo', 'Ditshwanelo', 'Gaolathe', 'Gape', 'Gopolang', 'Ipeleng', 'Kabelo-Tshepo',
      'Kagiso-Prince', 'Kamogelo-Thato', 'Kao', 'Karabo-Seth', 'Katlego-Bane', 'Kealeboga',
      'Keamogetswe', 'Keagile', 'Kebafilwe', 'Kefentse', 'Keletso', 'Kemone', 'Keoagile',
      'Keabetswe-Cole', 'Kgosi', 'Kgosiemang', 'Kgositsile', 'Kgotla', 'Khumoetsile', 'Kobamelo',
      'Kopano', 'Kutlwano', 'Lefika', 'Legae', 'Leka', 'Lekgotla', 'Lemogang', 'Letlotlo',
      'Loago', 'Maitumelo', 'Makgetho', 'Mmoloki', 'Moagi', 'Moalosi', 'Modiri', 'Moemedi',
      'Moeng', 'Mogapi', 'Mogomotsi', 'Moisakamo', 'Mokgweetsi', 'Molatlhegi', 'Mompati',
      'Monametsi', 'Montshiwa', 'Mooki', 'Mookodi', 'Moremogolo', 'Moroane', 'Moruti',
      'Motheo', 'Mothusi', 'Motlatsi', 'Mpho-Gift', 'Ntshepe', 'Oaitse', 'Oarona', 'Ofentse',
      'Olebogeng-Max', 'Omolemo', 'Onkarabile', 'Onkemetse', 'Phenyo', 'Pule', 'Rapula',
    ],
    Neutral: [
      'Kabo', 'Kagisano', 'Kitso-Lee', 'Lesedi-Neo', 'Maitseo', 'Maru', 'Mekgwa', 'Molaetsa',
      'Morafe', 'Mosepele', 'Omphemetse', 'Pelo', 'Ratang', 'Sego-Grace', 'Tiro', 'Tshepo-Jay',
    ],
  },
  sesotho: {
    Female: [
      'Bohlale', 'Bontle-Lebo', 'Dikeledi-Hope', 'Dineo-Grace', 'Hlalefang', 'Itumeleng-Sky',
      'Kamohelo', 'Karabelo', 'Keletso-Fay', 'Keneuoe', 'Khabane', 'Khahliso', 'Khauhelo',
      'Khotso-Joy', 'Lebone-Eve', 'Lerato-Faith', 'Lesedi-Mae', 'Letlotlo-Claire', 'Limpho',
      'Lineo', 'Lintle', 'Liteboho', 'Mabatho-Lea', 'Mabatso', 'Makhabane', 'Makhotso',
      'Malefetsane', 'Maletsoela', 'Malineo', 'Mamello-Joy', 'Mampoi', 'Manthabiseng', 'Mantsho',
      'Mapaseka', 'Maphoka', 'Maserole', 'Mathabo', 'Mathebe', 'Matlala', 'Matokelo',
      'Matseliso', 'Matshediso', 'Meisi', 'Mmathabo', 'Mmatshepo', 'Moferefere', 'Mokete',
      'Moleboheng', 'Moratuoa', 'Morena-Rose', 'Moselantja', 'Motselisi', 'Naledi-Lee', 'Nthati',
      'Ntsoaki', 'Ntswaki', 'Palesa-Dawn', 'Phoka', 'Pulane', 'Relebohile', 'Rethabile-May',
      'Sebabatso', 'Seithati', 'Senate', 'Sentsho', 'Tankiso', 'Teboho', 'Thakane',
      'Thato-Lee', 'Tlhokomelo', 'Tsepiso', 'Tshepang', 'Tsholofelo', 'Tsietsi', 'Tsireletso',
    ],
    Male: [
      'Bohlokwa', 'Bokang-Zane', 'Hlompho', 'Kamohelo-Rex', 'Karabelo-Max', 'Katleho', 'Keoagile-Dan',
      'Kgotso-Paul', 'Khanya', 'Khoabane', 'Khotso', 'Leballo', 'Lebohang', 'Lehakoe',
      'Lehlohonolo-Sam', 'Lekhetho', 'Lelingoana', 'Lepheana', 'Lesia', 'Letlatsa', 'Letsie',
      'Letsika', 'Likotsi', 'Lira', 'Litaba', 'Mabitle', 'Mafa', 'Mahlomola-Rex',
      'Makalo', 'Makhaola', 'Makoanyane', 'Malebo', 'Malefane', 'Malie', 'Mofokeng',
      'Mohapi', 'Mohau', 'Mohato', 'Mohlomi', 'Mokhachane', 'Mokhele', 'Mokheseng',
      'Molapo', 'Molefi', 'Moleko', 'Molise', 'Monare', 'Monyane', 'Mookho',
      'Morapeli', 'Morena', 'Moshoeshoe', 'Motaung', 'Mothibeli', 'Motlatsi-Joel', 'Motsamai-Cole',
      'Mpaki', 'Mpho-Luke', 'Nkoanyane', 'Nkuebe', 'Ntsane', 'Paseka', 'Pheello',
      'Phello', 'Pitso', 'Pule-Mark', 'Rantsho', 'Raphoka', 'Retsepile', 'Sechaba',
      'Seeiso', 'Sekhonyana', 'Sello-Ray', 'Sentso', 'Tau', 'Thabiso-Cole', 'Thabo-Mpho',
      'Thapelo-Neo', 'Theko', 'Thulo', 'Tlali', 'Tlotliso', 'Tseliso', 'Tshepo-Roy',
    ],
    Neutral: [
      'Hlaselo', 'Kabelo-Sky', 'Khothatso', 'Khotsofalang', 'Leruo', 'Makhetha', 'Mpho-Star',
      'Ntshebeng', 'Paballo-Lee', 'Phepheng', 'Sebolelo', 'Sefako', 'Thabang', 'Tlotlo-Jean',
    ],
  },
  isizulu: {
    Female: [
      'Amahle', 'Andiswa', 'Anele', 'Asanda', 'Ayanda', 'Buhle', 'Busisiwe', 'Duduzile',
      'Fikile', 'Gugu', 'Gugulethu', 'Hlengiwe', 'Jabulile', 'Khanyisile-N', 'Khethiwe', 'Khosi',
      'Lihle', 'Lindiwe', 'Londeka', 'Londisizwe', 'Lungi', 'Lungile', 'Makhosi', 'Mbali',
      'Minenhle', 'Mpho-Z', 'Nandi', 'Ncamisile', 'Nelly', 'Nelisiwe', 'Nhlakanipho', 'Nokubonga',
      'Nokukhanya', 'Nokuthula', 'Nokwanda', 'Noluthando', 'Nolwazi', 'Nomagugu', 'Nomakhosi',
      'Nomathemba', 'Nomcebo', 'Nompumelelo', 'Nomsa-Z', 'Nomusa', 'Nomvula', 'Nonhle',
      'Nonhlanhla', 'Nonkululeko', 'Nontobeko', 'Nontsikelelo', 'Nosipho', 'Nothando', 'Noxolo',
      'Ntokozo', 'Ntombifuthi', 'Ntombizodwa', 'Ntombi', 'Phindile', 'Phumla', 'Phumelele',
      'Precious-N', 'Qondile', 'Samkelisiwe', 'Sanelisiwe', 'Sbahle', 'Sebenzile', 'Sibusisiwe',
      'Silindile', 'Simphiwe', 'Sindisiwe', 'Sinenhlanhla', 'Siphesihle', 'Sithembile', 'Sithokozile',
      'Slindile', 'Sne', 'Snqobile', 'Sphumelele', 'Sthembiso', 'Thabisa', 'Thandeka',
      'Thandi', 'Thandiwe-Z', 'Thandolwethu', 'Thembi', 'Thembeka', 'Thembisile', 'Thobeka',
      'Thulisile', 'Zama', 'Zandile', 'Zanele', 'Zinhle', 'Zodwa', 'Zukiswa',
    ],
    Male: [
      'Andile', 'Banele', 'Bhekinkosi', 'Bhekisisa', 'Bhekithemba', 'Bheki', 'Bhekuzalo',
      'Bongani', 'Bonginkosi', 'Bongumusa', 'Buhle-M', 'Busani', 'Celimpilo', 'Dumisani-Z',
      'Fana', 'Fezile', 'Gcinokuhle', 'Hlengani', 'Jabulani', 'Khetha', 'Khulekani',
      'Khumbulani', 'Langalibalele', 'Lindani', 'Lindokuhle', 'Lunga', 'Lungelo', 'Lungisani',
      'Mandla', 'Mandlenkosi', 'Mcebisi', 'Mduduzi', 'Melusi', 'Menzi', 'Mfanafuthi',
      'Mfundo', 'Mgijima', 'Minenhle-M', 'Mlungisi', 'Mncedisi', 'Mpendulo', 'Mpilenhle',
      'Mpumelelo-Z', 'Msizi', 'Mthokozisi', 'Mthunzi', 'Musa', 'Mvuselelo', 'Mxolisi',
      'Mziwakhe', 'Mzukisi', 'Nhlakanipho-Z', 'Njabulo', 'Nkosinathi', 'Nkosingiphile', 'Nkosikhona',
      'Nkululeko', 'Nqubeko', 'Nathi', 'Ndabenhle', 'Nduduzo', 'Ndumiso', 'Nhlanhla',
      'Nkazimulo', 'Philani', 'Phila', 'Phumlani', 'Qiniso', 'Sabelo', 'Sandile',
      'Sbonelo', 'Sbusiso', 'Senzo', 'Sibusiso', 'Sifiso', 'Sihle', 'Simiso',
      'Simphiwe-Z', 'Sinqobile-M', 'Siphamandla', 'Siphesihle-M', 'Sipho', 'Siyabonga', 'Siyanda',
      'Sizwe', 'Skhumbuzo', 'Smangaliso', 'Sphesihle', 'Sthembiso-Z', 'Thabani', 'Thamsanqa',
      'Thando', 'Themba', 'Thembinkosi', 'Thobani', 'Thulani-Z', 'Vusi', 'Vusumuzi',
      'Wiseman', 'Xolani', 'Zamani', 'Zenzele', 'Zwelithini', 'Zweli',
    ],
    Neutral: [
      'Ayabonga', 'Bayanda', 'Khanya-Z', 'Lwandle', 'Mvelo', 'Ndalo', 'Nhliziyo', 'Okuhle',
      'Olwethu', 'Senzokuhle', 'Sithembiso-N', 'Thandokuhle', 'Uminathi', 'Unathi', 'Zibusiso',
    ],
  },
  isixhosa: {
    Female: [
      'Akhona', 'Alizwa', 'Amahle-X', 'Asemahle', 'Asiphe', 'Athabile', 'Avile', 'Awonke',
      'Ayakha', 'Azola', 'Babalwa-X', 'Bongani-F', 'Bulelwa', 'Chuma', 'Esethu', 'Fezeka',
      'Funeka', 'Hlumelo', 'Inam', 'Indiphile', 'Iviwe', 'Khanya-X', 'Khanyisa', 'Kholosa',
      'Lihle-X', 'Lilitha', 'Lindelwa', 'Liyabona', 'Liyema', 'Lonwabo-F', 'Lulama', 'Luthando',
      'Mandisa', 'Mihlali', 'Mivuyo', 'Nandipha', 'Ncedisa', 'Ncinci', 'Ncumisa', 'Nobantu',
      'Nobesuthu', 'Nobomi', 'Nolufefe', 'Noluvuyo', 'Nolutho', 'Nomakhwezi', 'Nomfundo',
      'Nomhle', 'Nomsa-X', 'Nomthandazo', 'Nomvuyo', 'Nondumiso', 'Nonkosi', 'Nontle',
      'Nosipho-X', 'Nosizwe', 'Novuyo', 'Noxolo-X', 'Nozipho', 'Ntsiki', 'Nwabisa',
      'Nyaniso', 'Olwethu-F', 'Onele', 'Onke', 'Oyama', 'Phumeza', 'Phumza',
      'Qaqamba', 'Sange', 'Siphokazi', 'Siphosethu', 'Sisanda', 'Sisipho', 'Sivuyile',
      'Thandiswa', 'Thembakazi', 'Thobeka-X', 'Unathi-F', 'Vuyelwa', 'Vuyokazi', 'Xoliswa',
      'Yanga', 'Yibanathi', 'Yolanda-X', 'Zikhona', 'Zintle', 'Ziyanda', 'Zizo', 'Zukiswa-X',
    ],
    Male: [
      'Abongile', 'Akhona-M', 'Alungile', 'Anathi', 'Andile-X', 'Aphiwe', 'Asavela', 'Asanda-M',
      'Athi', 'Avuyile', 'Ayabulela', 'Azande', 'Babalwa-M', 'Bandile', 'Bonginkosi-X', 'Bonga',
      'Bulelani', 'Bulumko', 'Chulumanco', 'Daluxolo', 'Dumisani-X', 'Emihle', 'Fezile-X',
      'Hlumelo-M', 'Imibongo', 'Inathi', 'Khanyisani', 'Khanya-M', 'Khaya', 'Khayelihle',
      'Kholisile', 'Kwezi', 'Langa', 'Lihle-M', 'Linamandla', 'Lisakhanya', 'Liyema-M',
      'Loyiso', 'Lubabalo', 'Lukanyo', 'Lukhanyo', 'Lumkile', 'Lunga-X', 'Lungile-M',
      'Luyanda', 'Luyolo', 'Lwando', 'Lwazi', 'Madoda', 'Makhaya', 'Malibongwe',
      'Mandlenkosi-X', 'Mbulelo', 'Mcebisi-X', 'Mkhululi', 'Mncedisi-X', 'Mnikelo', 'Monde',
      'Monwabisi', 'Mpendulo-X', 'Mpumelelo-X', 'Mthobeli', 'Mvelisi', 'Mzamo', 'Mzoxolo',
      'Nceba', 'Ndoda', 'Nkosana', 'Nkosi', 'Ntsikelelo', 'Ntsika', 'Odwa',
      'Okuhle-M', 'Ongezwa', 'Phakamani', 'Phathisani', 'Phelo', 'Phila-X', 'Qhawe',
      'Sakhiwo', 'Sandiso', 'Sazi', 'Sibusiso-X', 'Sikhumbuzo', 'Simamkele', 'Sinovuyo',
      'Siphosethu-M', 'Siseko', 'Sivuyise', 'Siyabulela', 'Siyamthanda', 'Siyanda-X', 'Siyavuya',
      'Sobantu', 'Sonwabile', 'Thabo-X', 'Thembinkosi-X', 'Thobani-X', 'Unathi-M', 'Uviwe',
      'Viwe', 'Vuyani', 'Vuyisile', 'Vuyo', 'Xola', 'Xolani-X', 'Xolile', 'Zuko', 'Zukisa',
    ],
    Neutral: [
      'Avela', 'Imitha', 'Kamva', 'Likhona', 'Lisolethu', 'Lwandle-X', 'Mihla', 'Mkhitha',
      'Mzi', 'Nika', 'Ntsako', 'Ona', 'Phumelelo', 'Sanda', 'Sive', 'Zimkhitha',
    ],
  },
  xitsonga: {
    Female: [
      'Amukelani', 'Basani', 'Chiedza', 'Dzunisani', 'Gavaza', 'Hlamarisa', 'Hlenga', 'Hlengani-F',
      'Hlulani', 'Khanyisa-T', 'Khensani', 'Khombo', 'Konanani', 'Kurhula', 'Langutani', 'Lulama-T',
      'Mahlori', 'Makhanani', 'Masingita', 'Mihloti', 'Mikhenso', 'Mikhongelo', 'Mikateko', 'Mpfumo',
      'Mpfuxelelo', 'Ndzalama', 'Ndzalo', 'Nhlalala', 'Nhlengelo', 'Nomsa-T', 'Nsovo', 'Nsuku',
      'Ntsako-F', 'Ntsakelo', 'Ntsandza', 'Ntsumi', 'Nyiko', 'Pfukani', 'Pfunekani', 'Phumzile-T',
      'Rhandzu', 'Rhulani', 'Rirhandzu', 'Risenga', 'Rivalani', 'Rivoningo', 'Sasekani', 'Sasavona',
      'Shilombe', 'Shivon', 'Siyanda-T', 'Switsakelo', 'Tintswalo', 'Tsakani', 'Tshama', 'Tsundzuka',
      'Vongani', 'Vukona', 'Vutivi', 'Vutomi', 'Vuxaka', 'Xihlovo', 'Xikwembu', 'Xiluva',
      'Xinghana', 'Xinkwana', 'Xitshembiso', 'Xixaka', 'Yinhla', 'Zinhle-T',
    ],
    Male: [
      'Akanani', 'Amukelani-M', 'Baloyi', 'Bongani-T', 'Chauke', 'Dzunisani-M', 'Fumani', 'Gidion',
      'Hatani', 'Hlamulo', 'Hlulani-M', 'Hobyani', 'Khombo-M', 'Kulekani', 'Kulani', 'Kurhula-M',
      'Languta', 'Mabasa', 'Magezi', 'Mahlori-M', 'Makamu', 'Maluleke', 'Mandla-T', 'Manukelani',
      'Masingita-M', 'Mathevula', 'Mbavhalelo', 'Mbhazima', 'Mhani', 'Mikateko-M', 'Mkhacani',
      'Mkhombo', 'Miyelani', 'Mpfumo-M', 'Mpondweni', 'Mthombeni', 'Muhlari', 'Mukansi', 'Munene',
      'Musa-T', 'Mzamani', 'Ndabezitha', 'Ndzalama-M', 'Nghunghunyani', 'Nhlamulo', 'Nkhensani-M',
      'Nkosinathi-T', 'Nsuku-M', 'Ntsako-M', 'Ntshuxeko', 'Nyiko-M', 'Pfuxelelo', 'Pfunani',
      'Rhulani-M', 'Ringani', 'Ripfumelo', 'Risenga-M', 'Ritshuri', 'Rivoningo-M', 'Rixile',
      'Saseka', 'Shikwembu', 'Shimange', 'Shipalana', 'Shivambu', 'Sihlangu', 'Tiko',
      'Tinyiko', 'Tirhani', 'Tsakani-M', 'Tshamiseka', 'Tsundzukani', 'Vukosi', 'Vutlhari',
      'Vutomi-M', 'Xikombiso', 'Xilombe', 'Xipikiri', 'Xitsundzuxo', 'Xiyimo',
    ],
    Neutral: [
      'Khensani-N', 'Lwandle-T', 'Ndzalo-N', 'Nsovo-N', 'Pfumelo', 'Rirhandzu-N', 'Rivoningo-N',
      'Tintswalo-N', 'Vuhle', 'Vukosi-N', 'Vutivi-N', 'Xihluke',
    ],
  },
  tshivenda: {
    Female: [
      'Adivhaho', 'Anza', 'Dakalo', 'Denga', 'Divhani', 'Elelwani', 'Fhatuwani', 'Fulufhelo',
      'Funzani', 'Humbelani', 'Khathutshelo', 'Khonani', 'Khorommbi', 'Khubvi', 'Livhuwani', 'Lufuno',
      'Lugisani', 'Maanda', 'Makhadzi', 'Mashudu-V', 'Matodzi', 'Mavhungu', 'Mbudzeni', 'Mulalo',
      'Mulisa', 'Munyadziwa', 'Murangi', 'Murendeni', 'Musandiwa', 'Mutshidzi', 'Mutshekwa',
      'Ndivhuho', 'Ndivhuwo', 'Ndovhaho', 'Ndwakhulu', 'Nengwe', 'Ntambudzeni', 'Ntevhe', 'Nyadzani',
      'Nyambeni', 'Pfarelo', 'Phathutshedzo', 'Phophi-V', 'Pfuluwani', 'Rabelani', 'Rendani',
      'Rinae', 'Rofhiwa', 'Rolivhuwa', 'Ronewa', 'Rotondwa', 'Rudzi', 'Shonisani', 'Tenda',
      'Tendani', 'Thabelo', 'Thakhani', 'Thanyani', 'Thendo', 'Thovhedzo', 'Tshilidzi',
      'Tshililo', 'Tshimangadzo', 'Tshifhiwa', 'Tshinetise', 'Tsholofelo-V', 'Uvhona', 'Vhugala',
      'Vhumatshelo', 'Vhuhwavho', 'Vhuhulu', 'Vhutali', 'Zwivhuya', 'Zwonaka',
    ],
    Male: [
      'Adivhaho-M', 'Alilali', 'Andani', 'Azwindini', 'Dakalo-M', 'Dambudzo', 'Dzivhuluwani',
      'Edzisani', 'Fhatuwani-M', 'Fulufhelo-M', 'Fungisani', 'Gundo', 'Hulisani', 'Khathu',
      'Khathutshelo-M', 'Khorommbi-M', 'Khuliso', 'Khumbelo', 'Lavhelani', 'Limbikani', 'Lindelani',
      'Livhuwani-M', 'Lufuno-M', 'Lugisani-M', 'Lutendo', 'Maanda-M', 'Mabudu', 'Makhado',
      'Mmbangiseni', 'Mpho-V', 'Mudau', 'Mufamadi', 'Mugivhi', 'Mukhethwa', 'Mulalo-M',
      'Mulimisi', 'Mulondo', 'Munei', 'Munzhedzi', 'Murendeni-M', 'Mushe', 'Mutshutshu',
      'Ndadzi', 'Ndivhuho-M', 'Nditsheni', 'Nemavhola', 'Netshituni', 'Nndwakhulu', 'Ntanganedzeni',
      'Ntsieni', 'Pfariso', 'Phathu', 'Phumudzo', 'Rambuda', 'Ramudzuli', 'Ravhulali',
      'Rendani-M', 'Rofhiwa-M', 'Rolivhuwa-M', 'Rudzani', 'Shandukani', 'Takalani', 'Tendani-M',
      'Thabelo-M', 'Thakhani-M', 'Thembuluwo', 'Thendo-M', 'Thinavhuyo', 'Thivhulawi', 'Tshifhiwa-M',
      'Tshilidzi-M', 'Tshimangadzo-M', 'Tshimbiluni', 'Tshisikhawe', 'Tshivenḓa', 'Vhuhwavho-M',
      'Vhudzani', 'Vhutshilo', 'Zwothe',
    ],
    Neutral: [
      'Fulufhedzani', 'Lufuno-N', 'Mulalo-N', 'Ndivho', 'Phathutshedzo-N', 'Rendani-N', 'Rinae-N',
      'Ronewa-N', 'Tendani-N', 'Thendo-N', 'Tshilidzi-N', 'Vhugala-N',
    ],
  },
  siswati: {
    Female: [
      'Ayanda-S', 'Bhekisisa-F', 'Bongiwe', 'Buhle-S', 'Busisiwe-S', 'Cebile', 'Cebsile', 'Dudu',
      'Fikile-S', 'Futhi', 'Gcebile', 'Gcinile', 'Hlengiwe-S', 'Jabulile-S', 'Khetsiwe', 'Khosi-S',
      'LaMamba', 'LaNdlovu', 'Lindiwe-S', 'Lomgcibelo', 'Lomkhosi', 'Lomvula', 'Londiwe-S',
      'Lungile-S', 'Make', 'Makhosazana-S', 'Mbali-S', 'Ncamisile-S', 'Ncobile', 'Nelisiwe-S',
      'Nokuthula-S', 'Nomcebo-S', 'Nomfundo-S', 'Nompumelelo-S', 'Nomsa-S', 'Nonhlanhla-S',
      'Nontsikelelo-S', 'Nosipho-S', 'Nothando-S', 'Ntombifuthi-S', 'Phindile-S', 'Phumla-S',
      'Phumsile', 'Samkelisiwe-S', 'Sanele', 'Sebenzile-S', 'Setsembiso', 'Sibongile',
      'Sibusisiwe-S', 'Sihle-F', 'Simangele', 'Simphiwe-S', 'Sindiswa', 'Siphesihle-S',
      'Sisanda-S', 'Sithembile-S', 'Tengetile', 'Thabile', 'Thabitha', 'Thandeka-S', 'Thandiwe-S',
      'Thembi-S', 'Thembisile-S', 'Thobile', 'Thulisile-S', 'Tsandzekile', 'Zanele-S', 'Zinhle-S',
    ],
    Male: [
      'Bandile-S', 'Bhekinkosi-S', 'Bhekumuzi', 'Bongani-S', 'Bonginkosi-S', 'Celukwazi',
      'Dlamini-Boy', 'Dumisani-S', 'Fana-S', 'Fezile-S', 'Gabsile', 'Jabulani-S', 'Khetsa',
      'Khulekani-S', 'Lindani-S', 'Lomakhosi', 'Lunga-S', 'Lungelo-S', 'Makhosonkhe', 'Mandla-S',
      'Mancoba', 'Mbuso', 'Mduduzi-S', 'Melusi-S', 'Menzi-S', 'Mfanafuthi-S', 'Mfundo-S',
      'Mhlonishwa', 'Mlungisi-S', 'Mncedisi-S', 'Mpendulo-S', 'Mpumelelo-S', 'Msizi-S',
      'Mswati', 'Mthokozisi-S', 'Musa-S', 'Mxolisi-S', 'Ndabenhle-S', 'Nduduzo-S', 'Ndumiso-S',
      'Nhlanhla-S', 'Njabulo-S', 'Nkosinathi-S', 'Nkosingiphile-S', 'Nkululeko-S', 'Philani-S',
      'Phumlani-S', 'Sabelo-S', 'Sandile-S', 'Sbonelo-S', 'Sibusiso-S', 'Sifiso-S', 'Sihle-S',
      'Simphiwe-M', 'Sipho-S', 'Siyabonga-S', 'Siyanda-S', 'Sizwe-S', 'Sobhuza', 'Thabani-S',
      'Themba-S', 'Thembinkosi-S', 'Thulani-S', 'Velaphi', 'Vusi-S', 'Wandile', 'Xolani-S',
      'Zwelakhe', 'Zweli-S',
    ],
    Neutral: [
      'Banele-S', 'Colani', 'Khanya-S', 'Lwandle-S', 'Nhlakanipho-S', 'Ntokozo-S', 'Sanele-N',
      'Sithembiso-S', 'Thando-S', 'Ziyanda-S',
    ],
  },
  isindebele: {
    Female: [
      'Amahle-N', 'Bongani-Nd', 'Buhle-N', 'Busisiwe-N', 'Dikeledi-N', 'Duduzile-N', 'Fikile-N',
      'Gugu-N', 'Hlengiwe-N', 'Jabulile-N', 'Khethiwe-N', 'Khosi-N', 'Lindiwe-N', 'Lungile-N',
      'Makhosazana-N', 'Mbali-N', 'Nandi-N', 'Nokuthula-N', 'Nokwanda-N', 'Nompumelelo-N',
      'Nomsa-N', 'Nomvula-N', 'Nonhlanhla-N', 'Nosipho-N', 'Nothando-N', 'Noxolo-N',
      'Ntombikayise', 'Ntombizodwa-N', 'Phindile-N', 'Phumelele-N', 'Sibongile-N', 'Sindisiwe-N',
      'Sithembile-N', 'Thabile-N', 'Thandeka-N', 'Thandi-N', 'Thembi-N', 'Thembisile-N',
      'Thobeka-N', 'Zodwa-N', 'Zanele-N', 'Zinhle-N',
    ],
    Male: [
      'Bhekinkosi-N', 'Bheki-N', 'Bongani-N', 'Bonginkosi-N', 'Dumisani-N', 'Jabulani-N',
      'Khulekani-N', 'Lindani-N', 'Lungelo-N', 'Mabhoko', 'Mahlangu-Boy', 'Mandla-N',
      'Mayisha', 'Mduduzi-N', 'Melusi-N', 'Mfanafuthi-N', 'Mlungisi-N', 'Mncedisi-N',
      'Mthokozisi-N', 'Musa-N', 'Mxolisi-N', 'Ndabenhle-N', 'Ndumiso-N', 'Nhlanhla-N',
      'Njabulo-N', 'Nkosinathi-N', 'Nkululeko-N', 'Nyabela', 'Philani-N', 'Sabelo-N',
      'Sandile-N', 'Sibusiso-N', 'Sifiso-N', 'Sipho-N', 'Siyabonga-N', 'Sizwe-N',
      'Skhumbuzo-N', 'Thabani-N', 'Themba-N', 'Thembinkosi-N', 'Thulani-N', 'Vusi-N', 'Xolani-N',
    ],
    Neutral: [
      'Ayanda-N', 'Buhle-Nd', 'Khanya-Nd', 'Mvelo-N', 'Ntokozo-N', 'Simphiwe-N', 'Thando-N',
      'Zibusiso-N',
    ],
  },
  afrikaans: {
    Female: [
      'Annelize', 'Anri', 'Anuschka', 'Berna', 'Bianca', 'Carike', 'Carina', 'Carmel',
      'Chané', 'Chantelle', 'Charlene', 'Charmaine', 'Christelle', 'Dalene', 'Danelle', 'Delia',
      'Denise', 'Elize', 'Elmarie', 'Elsabé', 'Elzette', 'Estelle', 'Estie', 'Erika',
      'Francoise', 'Gerda', 'Griet', 'Hanlie', 'Hannelie', 'Heleen', 'Hester', 'Ilze',
      'Ineke', 'Inge', 'Jana', 'Janine', 'Janke', 'Johanna', 'Jolene', 'Karen',
      'Karin', 'Karla', 'Karien', 'Kirsten', 'Lara', 'Leandri', 'Lené', 'Liezl',
      'Lize', 'Lindi', 'Lorraine', 'Louisa', 'Magda', 'Marelize', 'Maretha', 'Marietjie',
      'Marike', 'Marilize', 'Mariska', 'Mariza', 'Marlene', 'Martie', 'Melanie', 'Mia',
      'Mieke', 'Minette', 'Monique', 'Nadia', 'Nadine', 'Nanette', 'Nicolene', 'Nienke',
      'Odette', 'Petra', 'Renata', 'René', 'Riana', 'Ronel', 'Roosmarie', 'Salomé',
      'Sanet', 'Sannet', 'Sarie', 'Sonette', 'Sonja', 'Suné', 'Susanna', 'Suzaan',
      'Tania', 'Tanya', 'Tersia', 'Tessa', 'Trudie', 'Wilma', 'Yolandé', 'Zelda', 'Zané',
    ],
    Male: [
      'Adriaan', 'Albert', 'André', 'Andries', 'Anton', 'Arno', 'Barend', 'Bennie',
      'Bernard', 'Bertus', 'Boet', 'Bram', 'Branden', 'Christiaan', 'Christo', 'Cobus',
      'Coenraad', 'Corné', 'Cornelis', 'Danie', 'Daniël', 'Dawid', 'Deon', 'Dewald',
      'Dirk', 'Du Toit', 'Eduard', 'Eben', 'Emil', 'Ernst', 'Etienne', 'Fanie',
      'Ferdinand', 'Francois', 'Frans', 'Frederik', 'Gerrit', 'Gideon', 'Gert', 'Gustav',
      'Hannes', 'Hardus', 'Heinrich', 'Hendrik', 'Hennie', 'Herman', 'Hugo', 'Jacques',
      'Jaco', 'Jan', 'Jannie', 'Jean', 'Johan', 'Johannes', 'Jordaan', 'Josua',
      'Jurgens', 'Karel', 'Kobus', 'Koos', 'Lodewyk', 'Lourens', 'Louis', 'Lukas',
      'Marais', 'Marius', 'Marthinus', 'Matthys', 'Morne', 'Morné', 'Nico', 'Nicolaas',
      'Paul', 'Petrus', 'Pieter', 'Piet', 'Quintin', 'Riaan', 'Rikus', 'Roelof',
      'Ruan', 'Rudolf', 'Schalk', 'Sarel', 'Stefan', 'Stephanus', 'Tiaan', 'Tian',
      'Tobias', 'Tjaart', 'Uys', 'Willem', 'Wikus', 'Wouter', 'Wynand', 'Zander',
    ],
    Neutral: [
      'Alex-ZA', 'Chris', 'Dani', 'Jaden', 'Jean-Luc', 'Jo', 'Kaya-A', 'Lou',
      'Mica', 'Niel', 'Reece', 'Reni', 'Robin', 'Sam-ZA', 'Stevie', 'Zan',
    ],
  },
  english: {
    Female: [
      'Abigail', 'Alice', 'Amber', 'Amelia', 'Amy', 'Bethany', 'Bronwyn', 'Caitlin',
      'Camille', 'candice', 'Caroline', 'Catherine', 'Charlotte', 'Chloe', 'Claire', 'Courtney',
      'Danielle', 'Deborah', 'Eleanor', 'Elizabeth', 'Emily', 'Emma', 'Erin', 'Evelyn',
      'Fiona', 'Gabriella', 'Gemma', 'Georgia', 'Grace', 'Hannah', 'Hayley', 'Heather',
      'Helen', 'Holly', 'Imogen', 'Isabel', 'Isabella', 'Jade', 'Jessica', 'Joanna',
      'Julia', 'Juliet', 'Katherine', 'Kayla', 'Kelly', 'Kerry', 'Kimberly', 'Laura',
      'Lauren', 'Leah', 'Lillian', 'Lily', 'Lucy', 'Madison', 'Megan', 'Melissa',
      'Michelle', 'Natalie', 'Natasha', 'Nicola', 'Nicole', 'Olivia', 'Paige', 'Patricia',
      'Rachel', 'Rebecca', 'Robyn', 'Rose', 'Ruby', 'Samantha', 'Sarah', 'Savannah',
      'Scarlett', 'Shannon', 'Sienna', 'Sophia', 'Sophie', 'Stephanie', 'Summer', 'Tammy',
      'Tayla', 'Taylor', 'Tracy', 'Vanessa', 'Victoria', 'Wendy', 'Whitney', 'Zoe',
    ].map((n) => n.charAt(0).toUpperCase() + n.slice(1)),
    Male: [
      'Aaron', 'Adam', 'Aidan', 'Alexander', 'Andrew', 'Anthony', 'Arthur', 'Ashley',
      'Austin', 'Benjamin', 'Blake', 'Bradley', 'Brandon', 'Brendan', 'Brett', 'Brian',
      'Bryce', 'Caleb', 'Callum', 'Cameron', 'Carl', 'Chad', 'Charles', 'Christian',
      'Christopher', 'Clayton', 'Cole', 'Connor', 'Craig', 'Dale', 'Damian', 'Daniel',
      'Darren', 'David', 'Dean', 'Declan', 'Derek', 'Devon', 'Dominic', 'Douglas',
      'Dylan', 'Edward', 'Elliot', 'Ethan', 'Evan', 'Felix', 'Finn', 'Gareth',
      'Gavin', 'Geoffrey', 'George', 'Graham', 'Grant', 'Gregory', 'Harry', 'Henry',
      'Hugh', 'Ian', 'Isaac', 'Jack', 'Jacob', 'James', 'Jason', 'Jeffrey',
      'Jeremy', 'Jonathan', 'Jordan', 'Joseph', 'Joshua', 'Julian', 'Justin', 'Keith',
      'Kenneth', 'Kevin', 'Kyle', 'Lawrence', 'Liam', 'Logan', 'Lucas', 'Luke',
      'Malcolm', 'Marcus', 'Mark', 'Martin', 'Matthew', 'Michael', 'Mitchell', 'Nathan',
      'Neil', 'Nicholas', 'Noah', 'Oliver', 'Oscar', 'Owen', 'Patrick', 'Peter',
      'Philip', 'Raymond', 'Richard', 'Robert', 'Ross', 'Russell', 'Ryan', 'Samuel',
      'Scott', 'Sean', 'Sebastian', 'Shane', 'Shaun', 'Simon', 'Stephen', 'Steven',
      'Stuart', 'Thomas', 'Timothy', 'Trevor', 'Tyler', 'Victor', 'Vincent', 'Wesley',
      'William', 'Zachary',
    ],
    Neutral: [
      'Alex', 'Avery', 'Bailey', 'Blair', 'Brooklyn', 'Casey', 'Charlie', 'Dakota',
      'Drew', 'Eden', 'Ellis', 'Emerson', 'Finley', 'Frankie', 'Harley', 'Harper',
      'Hayden', 'Jamie', 'Jesse', 'Morgan', 'Parker', 'Peyton', 'Quinn', 'Riley',
      'River', 'Rowan', 'Sage', 'Skylar', 'Spencer',
    ],
  },
  cape_malay: {
    Female: [
      'Aaliah', 'Aamina', 'Aisha', 'Amani', 'Amiera', 'Anisa', 'Asma', 'Azeema',
      'Bilqees', 'Chantelle-C', 'Cheslin-F', 'Chloé-M', 'Daniella', 'Farah', 'Farieda', 'Fatima',
      'Fauzia', 'Gadija', 'Ghairoeniesa', 'Hafsa', 'Halima', 'Hanaa', 'Humayra', 'Imaan',
      'Inaaya', 'Jameela', 'Jasmin', 'Kauthar', 'Khadija', 'Kulsum', 'Laila', 'Latifa',
      'Layla', 'Leila', 'Madeeha', 'Maariya', 'Mariam', 'Marwah', 'Muneera', 'Muniera',
      'Naadirah', 'Nabeela', 'Nadia-CM', 'Nafeesa', 'Naima', 'Najma', 'Nasreen', 'Nazeema',
      'Nuraan', 'Qaadirah', 'Raeesah', 'Rahma', 'Rasha', 'Rashida', 'Rayhaanah', 'Rehana',
      'Riedwaanah', 'Rukeya', 'Saabirah', 'Saadiqa', 'Sabiha', 'Sadiya', 'Sakeena', 'Salma',
      'Salwa', 'Sameera', 'Samira', 'Shaaista', 'Shafieka', 'Shakira', 'Shamielah', 'Shanaaz',
      'Shireen', 'Soraya', 'Sumaya', 'Taahirah', 'Tasneem', 'Tauriqah', 'Wafaa', 'Wahida',
      'Yasmin', 'Yumna', 'Zahira', 'Zahraa', 'Zainab', 'Zakiya', 'Zuleikha', 'Zulfa',
    ],
    Male: [
      'Aadil', 'Aakif', 'Aamir', 'Abdurahman', 'Achmat', 'Adiel', 'Adnaan', 'Akeel',
      'Al-Amin', 'Ali', 'Ameer', 'Ameen', 'Ammar', 'Anwar', 'Aqeel', 'Ashraf',
      'Ashwin', 'Aziz', 'Bilal', 'Cassiem', 'Cheslin', 'Danyaal', 'Dawood', 'Ebrahim',
      'Eesa', 'Faheem', 'Faisal', 'Faizel', 'Farhaan', 'Fuad', 'Gamat', 'Goolam',
      'Haashim', 'Hakeem', 'Hamza', 'Haroon', 'Hassan', 'Hishaam', 'Hussein', 'Ibraheem',
      'Idris', 'Ighsaan', 'Ikraam', 'Imraan', 'Irfan', 'Ismaeel', 'Ismail', 'Junaid',
      'Kamaal', 'Kareem', 'Kashief', 'Keegan', 'Khalid', 'Luqmaan', 'Maahir', 'Mahdi',
      'Mikaeel', 'Mogamat', 'Moosa', 'Mubarak', 'Muhammad', 'Muneer', 'Mustapha', 'Nabeel',
      'Nadeem', 'Naeem', 'Nasier', 'Nazeem', 'Nizaam', 'Omar', 'Qaasim', 'Raashid',
      'Rafeeq', 'Rashaad', 'Rashied', 'Razeen', 'Riaz', 'Riedwaan', 'Riyaad', 'Saadiq',
      'Salie', 'Sameer', 'Shafiek', 'Shakeel', 'Shameeg', 'Shamiel', 'Sharief', 'Suhail',
      'Sulaiman', 'Taahir', 'Tarek', 'Tariq', 'Tauriq', 'Toyer', 'Umar', 'Usman',
      'Waleed', 'Wasim', 'Yaseen', 'Yunus', 'Yusuf', 'Zaaid', 'Zaheer', 'Zain',
      'Zakariya', 'Ziyaad', 'Zubair',
    ],
    Neutral: [
      'Amani-CM', 'Noor', 'Rayan', 'Raza', 'Saboor', 'Shams', 'Taj', 'Zaki',
    ],
  },
  sa_indian: {
    Female: [
      'Aarti', 'Aayushi', 'Aditi', 'Alisha', 'Ananya', 'Anjali', 'Anushka', 'Archana',
      'Arundhati', 'Ashika', 'Ashna', 'Ayesha', 'Bhavana', 'Chhaya', 'Deepa', 'Deepika',
      'Devika', 'Divya', 'Farida', 'Gayatri', 'Geeta', 'Harshita', 'Heena', 'Hema',
      'Indira', 'Ishani', 'Jaya', 'Jyoti', 'Kajal', 'Kalpana', 'Kamala', 'Kareena',
      'Karishma', 'Kavita', 'Keerthi', 'Kiran', 'Komal', 'Kripa', 'Lakshmi', 'Lata',
      'Lavanya', 'Leela', 'Madhuri', 'Malini', 'Manisha', 'Meena', 'Meera', 'Mira',
      'Nandini', 'Neha', 'Nidhi', 'Nikita', 'Nilam', 'Nisha', 'Padma', 'Pallavi',
      'Parvati', 'Payal', 'Pooja', 'Prachi', 'Pragya', 'Preeti', 'Prerna', 'Priya',
      'Priyanka', 'Radha', 'Ragini', 'Rajeshwari', 'Rashmi', 'Rekha', 'Renu', 'Reshma',
      'Revathi', 'Riya', 'Rohini', 'Roshni', 'Rukmini', 'Sadhana', 'Sakshi', 'Saloni',
      'Sangeeta', 'Sanjana', 'Sapna', 'Sarita', 'Saroj', 'Seema', 'Shalini', 'Shanthi',
      'Sheetal', 'Shilpa', 'Shivani', 'Shraddha', 'Shreya', 'Shruti', 'Simran', 'Sita',
      'Smita', 'Sneha', 'Sonal', 'Sonia', 'Sudha', 'Sujata', 'Sunita', 'Supriya',
      'Sushma', 'Swati', 'Tanvi', 'Tara', 'Trisha', 'Urmila', 'Usha', 'Vaishali',
      'Vandana', 'Varsha', 'Vasudha', 'Veena', 'Vidya', 'Vinita', 'Yamini', 'Zoya',
    ],
    Male: [
      'Aarav', 'Abhay', 'Abhishek', 'Aditya', 'Ajay', 'Akash', 'Akhil', 'Akshay',
      'Alok', 'Aman', 'Amar', 'Amit', 'Amol', 'Anand', 'Anil', 'Anirudh',
      'Anish', 'Ankit', 'Ankur', 'Anshul', 'Anupam', 'Arjun', 'Arnav', 'Arun',
      'Arvind', 'Ashish', 'Ashok', 'Ashwin-I', 'Avinash', 'Ayush', 'Bharat', 'Bhaskar',
      'Brijesh', 'Chandan', 'Chetan', 'Chirag', 'Darshan', 'Deepak', 'Dev', 'Deven',
      'Devendra', 'Dhanush', 'Dheeraj', 'Dinesh', 'Dipak', 'Gaurav', 'Gautam', 'Girish',
      'Gopal', 'Govind', 'Harish', 'Harsh', 'Hemant', 'Hitesh', 'Indrajit', 'Ishaan',
      'Jagdish', 'Jai', 'Jaideep', 'Jatin', 'Jayesh', 'Jitendra', 'Kabir', 'Kailash',
      'Kamal', 'Karan', 'Kartik', 'Keshav', 'Kiran-M', 'Kishan', 'Krishna', 'Kunal',
      'Lakshman', 'Lalit', 'Lokesh', 'Madan', 'Madhav', 'Mahesh', 'Manish', 'Manoj',
      'Mayank', 'Mihir', 'Milind', 'Mohan', 'Mohit', 'Mukesh', 'Nagesh', 'Nakul',
      'Narendra', 'Naresh', 'Naveen', 'Neeraj', 'Nikhil', 'Nilesh', 'Niraj', 'Nitin',
      'Omkar', 'Pankaj', 'Parag', 'Paresh', 'Parth', 'Pavan', 'Prabhu', 'Pradeep',
      'Prakash', 'Pranav', 'Prashant', 'Pratap', 'Pratik', 'Prem', 'Puneet', 'Rahul',
      'Raj', 'Rajan', 'Rajeev', 'Rajendra', 'Rajesh', 'Rajiv', 'Rakesh', 'Ram',
      'Ramesh', 'Ranbir', 'Randeep', 'Ranjit', 'Ravi', 'Ravindra', 'Rishi', 'Rohan',
      'Rohit', 'Sachin', 'Sagar', 'Sahil', 'Sandeep', 'Sanjay', 'Sanjeev', 'Santosh',
      'Sarvesh', 'Satish', 'Satyam', 'Saurabh', 'Shankar', 'Shantanu', 'Sharad', 'Shashi',
      'Shekhar', 'Shiva', 'Shivam', 'Shreyas', 'Siddharth', 'Sohan', 'Somesh', 'Sourav',
      'Srikant', 'Srinivas', 'Subhash', 'Sudhir', 'Sujit', 'Suman', 'Sumit', 'Sunil',
      'Sunny', 'Suraj', 'Suresh', 'Surya', 'Sushil', 'Swapnil', 'Tarun', 'Tejas',
      'Uday', 'Umesh', 'Utkarsh', 'Vaibhav', 'Varun', 'Vasant', 'Vedant', 'Venkat',
      'Vicky', 'Vijay', 'Vikas', 'Vikram', 'Vimal', 'Vinay', 'Vineet', 'Vinod',
      'Vipin', 'Virendra', 'Vishal', 'Vishnu', 'Vivek', 'Yash', 'Yogesh', 'Yuvraj',
    ],
    Neutral: [
      'Aadi', 'Akshat', 'Arya', 'Darsh', 'Deva', 'Harsha', 'Jaya-N', 'Kiran-N',
      'Kriya', 'Mani', 'Nila', 'Ojas', 'Prem-N', 'Saanvi', 'Shakti', 'Suman-N',
    ],
  },
  multicultural: {
    Female: [
      'Aria', 'Aurora', 'Aya', 'Bianca-M', 'Celine', 'Chiara', 'Dalia', 'Elena',
      'Eliana', 'Esme', 'Eva', 'Gabrielle', 'Giselle', 'Ines', 'Iris', 'Isla',
      'Kiara', 'Klara', 'Lana', 'Lia', 'Lina', 'Lucia', 'Luna', 'Maia',
      'Mila', 'Nadia-M', 'Naomi', 'Nia', 'Noa', 'Nora', 'Nova', 'Paloma',
      'Rhea', 'Rosa', 'Sana', 'Sara', 'Selena', 'Serena', 'Sofia', 'Solana',
      'Sora', 'Stella', 'Talia', 'Tara-M', 'Valentina', 'Vera', 'Zara', 'Zuri',
    ],
    Male: [
      'Adrian', 'Andre-M', 'Angelo', 'Antonio', 'Bruno', 'Carlos', 'Cristiano', 'Dante',
      'Darius', 'Diego', 'Elias', 'Emilio', 'Enzo', 'Fabian', 'Fernando', 'Gabriel',
      'Hugo-M', 'Ivan', 'Joaquim', 'Jonas', 'Kairo', 'Kenji', 'Kian', 'Leo',
      'Leonardo', 'Lorenzo', 'Luca', 'Manuel', 'Marco', 'Mateo', 'Matteo', 'Miguel',
      'Milo', 'Nico-M', 'Nikolai', 'Orlando', 'Pedro', 'Rafael', 'Rami', 'Ricardo',
      'Rio', 'Roman', 'Santiago', 'Sergio', 'Stefan-M', 'Tariq-M', 'Theo', 'Tiago',
      'Tomas', 'Xavier', 'Zion',
    ],
    Neutral: [
      'Amani-M', 'Ariel', 'Ash', 'Bowie', 'Cruz', 'Indigo', 'Jude', 'Kai',
      'Mika', 'Noel', 'Ocean', 'Onyx', 'Phoenix', 'Remy', 'Sasha', 'Shiloh',
      'Skye', 'Sol', 'Zen',
    ],
  },
};

const RAW_SURNAMES: Record<CulturalTradition, string[]> = {
  sepedi: [
    'Mothapo', 'Matlala', 'Chiloane', 'Mohlala', 'Mashabela', 'Mphahlele', 'Mogashoa', 'Kgatla',
    'Ledwaba', 'Lekganyane', 'Mabapa', 'Mabena', 'Mabitsela', 'Mabotja', 'Mabula', 'Madiba',
    'Mafa-P', 'Magabane', 'Magagula', 'Mahlako', 'Mahlo', 'Maake', 'Maila', 'Maja',
    'Makgatho', 'Makgoba', 'Makhafola', 'Makinta', 'Makola', 'Makwela', 'Malaka', 'Malapane',
    'Malatji', 'Maleka', 'Malema', 'Malete', 'Maledimo', 'Mallela', 'Mampane', 'Mampa',
    'Manamela', 'Manganyi', 'Mankga', 'Maphanga', 'Maphopha', 'Maphoto', 'Maponya', 'Maraba',
    'Maremane', 'Maribana', 'Maroga', 'Marokane', 'Maropeng', 'Masemola', 'Mashego-P', 'Mashiane',
    'Mashile', 'Mashilo', 'Mashishi', 'Masilela', 'Masipa', 'Masoga', 'Masondo', 'Mathabatha',
    'Mathebula-P', 'Mathibela', 'Matjila', 'Matlou', 'Matome-S', 'Matsena', 'Matsepe', 'Matshoge',
    'Maubane', 'Mawasha', 'Mawela', 'Mayimele', 'Mmamabolo', 'Mmekwa', 'Mnisi-P', 'Modiba',
    'Modika', 'Modipa', 'Moeng-P', 'Mogale-P', 'Mogano', 'Mogoba', 'Mogotsi', 'Mohale-P',
    'Mohuba', 'Mojapelo', 'Mojela', 'Mokgokong', 'Mokgotho', 'Mokone-P', 'Mokwena-P', 'Molapo-P',
    'Molekoa', 'Molepo', 'Moloantoa', 'Moloko', 'Moloto', 'Monama', 'Mongalo', 'Mongwe',
    'Monyela', 'Mooketsi-P', 'Moraba', 'Moraka', 'Moremi', 'Moroane-P', 'Morudu', 'Mosala',
    'Mosehla', 'Mosima', 'Motaung-P', 'Mothiba', 'Mothibi', 'Motlanthe', 'Motsepe', 'Motshegwa',
    'Mphela', 'Mphogo', 'Mthimunye', 'Nchabeleng', 'Ndala', 'Ngoepe', 'Nkuna-P', 'Nkadimeng',
    'Ntsoane', 'Phaahla', 'Phala', 'Phasha', 'Phetla', 'Phoku', 'Phuthi', 'Pila',
    'Rabotapi', 'Rachuene', 'Rahlaga', 'Rakgoadi', 'Rakoma', 'Ramaboea', 'Ramabulana', 'Ramagoma',
    'Ramakgopa', 'Ramalata', 'Ramaphosa', 'Ramaru', 'Ramatlhodi', 'Rambau', 'Rammutla', 'Ramokgopa',
    'Ramolotja', 'Ramothwala', 'Rampedi', 'Ramphisa', 'Raphadu', 'Rapholo', 'Rasebotsa', 'Ratladi',
    'Sebela', 'Sebola-S', 'Sedibeng', 'Sefako-P', 'Segabutla', 'Segooa', 'Sekgobela', 'Sekgothe',
    'Sekhukhune', 'Sekoati', 'Seleka', 'Selepe', 'Seloba', 'Semela', 'Semenya', 'Senona',
    'Sepeng', 'Seroka', 'Setati', 'Setlhake', 'Shaku', 'Shilabye', 'Thaba', 'Thobakgale',
    'Thobejane', 'Tlhako', 'Tladi', 'Tloubatla', 'Tshehla', 'Tshikovhi', 'Tsotetsi-P',
  ],
  setswana: [
    'Molefe', 'Modise', 'Kgosi-S', 'Mogotsi-T', 'Botshelo-T', 'Bapela', 'Bantsi', 'Baruti-S',
    'Boikhutso-S', 'Bojosi', 'Chabane', 'Diale', 'Dikgale', 'Dikobe', 'Dipico', 'Ditlhake',
    'Ditsele', 'Gabanakgosi', 'Gaboutloeloe', 'Gae', 'Gaolathe-S', 'Gare', 'Goitsemodimo', 'Itumeleng-S',
    'Kalaote', 'Kalane', 'Kebaabetswe', 'Kebe', 'Kebonang', 'Keetile', 'Kelebonye', 'Kenosi',
    'Kgabi', 'Kgari', 'Kgathi', 'Kgaile', 'Kgobokwe', 'Kgokong', 'Kgomanyane', 'Kgosietsile',
    'Kgotleng', 'Khubamang', 'Khumalo-T', 'Kobedi-S', 'Koloi', 'Koma', 'Kopano-S', 'Kotsi',
    'Kuala', 'Leburu', 'Lecoge', 'Leepile', 'Legodi', 'Lekgetho', 'Lekoko', 'Lekoma',
    'Lentswe', 'Lesedi-S', 'Lesejane', 'Lesetedi', 'Letebele', 'Lethoko', 'Letlape', 'Letsholo',
    'Loeto', 'Mabote', 'Mabua', 'Madikwe', 'Madisa', 'Maema', 'Mafoko', 'Magano',
    'Magosi', 'Mahoko', 'Mahuma', 'Maine', 'Makaba', 'Makgalemele', 'Makgetla', 'Makgothi',
    'Makhele', 'Makobe', 'Makopo', 'Malefo', 'Malete-T', 'Mankge-T', 'Mankwe', 'Manyeneng',
    'Maoto', 'Mapanzule', 'Maphalala', 'Mariri', 'Marumo-S', 'Maselwa', 'Maseko-T', 'Masike',
    'Masilo-S', 'Masire', 'Masisi', 'Masogo', 'Mataboge', 'Matebesi', 'Matlho', 'Matlhoko',
    'Matong', 'Matshego', 'Matsheka', 'Matshidiso-S', 'Matsile', 'Matsobane-S', 'Merafe', 'Mhlanga-T',
    'Mmereki', 'Mmutle', 'Moabi', 'Moagi-S', 'Moalosi-S', 'Moatshe', 'Modikwa', 'Modimakwane',
    'Modirwa', 'Modisane', 'Modisenyane', 'Moeng-T', 'Moepi', 'Moeti', 'Mogae', 'Mogale-T',
    'Mogapi-S', 'Mogatusi', 'Mogome', 'Mogorosi', 'Mokae', 'Mokgadi-S', 'Mokgatle', 'Mokgoro',
    'Mokgwathi', 'Mokhothu', 'Mokobi', 'Mokone-T', 'Mokotedi', 'Mokoto', 'Mokubung', 'Molale',
    'Molao', 'Molatedi', 'Molebatsi', 'Molefhe', 'Molekane', 'Molobye', 'Moloi-T', 'Molokwane',
    'Molosiwa', 'Mompati-S', 'Monageng', 'Monareng', 'Mongale', 'Monnakgotla', 'Montsho', 'Monwe',
    'Mooki-S', 'Moopelo', 'Morake', 'Moreki', 'Moremi-S', 'Moretlwe', 'Moroka', 'Morule',
    'Mosarwa', 'Moselesele', 'Moseki', 'Mosiane', 'Mosikare', 'Mosimane', 'Mosweu', 'Mothabi',
    'Mothatego', 'Mothudi', 'Mothusi-S', 'Motlhagodi', 'Motlhabi', 'Motlhabane', 'Motlhamme', 'Motlogelwa',
    'Motshegare', 'Motsumi', 'Motswaledi', 'Mpai', 'Mphafe', 'Mpolokeng', 'Nakedi-S', 'Nawa',
    'Nchocho', 'Nkomo-T', 'Noge', 'Ntlhaile', 'Ntshekisang', 'Ntuane', 'Obuseng', 'Odirile-S',
    'Olebile-S', 'Paledi', 'Phakedi', 'Phaladi', 'Pheko', 'Phiri', 'Phoi', 'Phokela',
    'Phologolo', 'Pitse', 'Plaatjie', 'Podile', 'Pule-T', 'Rabaji', 'Rabotsho', 'Radibe',
    'Radipitse', 'Rakhudu', 'Ramagaga', 'Ramakhubedu', 'Ramathibe', 'Rammika', 'Ramokgadi', 'Ramontsho',
    'Ramotsisi', 'Rampou', 'Rantao', 'Rantsane', 'Rathebe', 'Ratlou', 'Seabi', 'Sebako',
    'Sebego', 'Sebele', 'Sebetwane', 'Sebogodi', 'Sechele', 'Sedimo', 'Sedumedi', 'Seema',
    'Sefularo', 'Segale', 'Segokgo', 'Sehularo', 'Sejake', 'Sekati', 'Sekgoma', 'Sekgwama',
    'Sekoto', 'Sekwati', 'Selaledi', 'Selebogo', 'Seleke', 'Sello-T', 'Sennye', 'Senthumole',
    'Senwedi', 'Seoke', 'Sephiri', 'Seretse-S', 'Setlhare', 'Setlogelo', 'Setshedi', 'Setshwaelo',
    'Sibanda-T', 'Taolo', 'Tau-S', 'Tauetsile', 'Tawana', 'Tefo-S', 'Thaele', 'Thaga',
    'Thipe', 'Thobega', 'Tiro-S', 'Tladi-T', 'Tlhabane', 'Tlhoaele', 'Tlhobolo', 'Tshabang',
    'Tshabadira', 'Tshekedi', 'Tshiamo-S', 'Tshukudu', 'Tshwane', 'Tsimane', 'Tumelo-S',
  ],
  sesotho: [
    'Mokoena', 'Mofokeng', 'Motaung', 'Moloi', 'Moshoeshoe-S', 'Motloung', 'Nhlapo', 'Ntuli-S',
    'Chabedi', 'Chaka', 'Chere', 'Dlamini-S', 'Foko', 'Hlabana', 'Hlalele', 'Hlongwane-S',
    'Hlophe-S', 'Jankie', 'Jobo', 'Kabi', 'Kalake', 'Kele', 'Khabane-S', 'Khaketla',
    'Khampepe', 'Khatleli', 'Khetsi', 'Khoabane-S', 'Khoali', 'Khoele', 'Khoza-S', 'Khulu',
    'Khumalo-S', 'Koali', 'Koatja', 'Kobe', 'Koenane', 'Kolisang', 'Komane', 'Kompi',
    'Koneshe', 'Kotele', 'Lebajoa', 'Lebeko', 'Lebesa', 'Lebona', 'Lechaba', 'Lefoka',
    'Lefu', 'Lehana', 'Lehata', 'Lehloenya', 'Lekalakala', 'Lekau', 'Lekena', 'Lekgetha',
    'Lekhooa', 'Lekoekoe', 'Lekota', 'Lengoasa', 'Lenono', 'Lephoto', 'Lepolesa', 'Leratoli',
    'Lesaoana', 'Lesia-S', 'Lesole', 'Lesupi', 'Leteba', 'Letela', 'Lethena', 'Letima',
    'Letlala', 'Letlatsa-S', 'Letoao', 'Letooane', 'Letsaba', 'Letsela', 'Letsie-S', 'Letsoela',
    'Liphapang', 'Litlhakanyane', 'Mabaso-S', 'Mabena-S', 'Mabilo', 'Mabitle-S', 'Mabote-S', 'Mabula-S',
    'Machaba', 'Machabe', 'Machaea', 'Maduna', 'Maema-S', 'Mafa', 'Mafane', 'Mafantiri',
    'Mafatshe', 'Mafereka', 'Mafisa', 'Mafura', 'Mahao', 'Mahase', 'Mahe', 'Mahlaha',
    'Mahlangu-S', 'Mahlatsi', 'Mahloane', 'Mahole', 'Mahooana', 'Mahosi', 'Maimane', 'Majake',
    'Majara', 'Majoe', 'Makakane', 'Makara', 'Makatile', 'Makeka', 'Makepe', 'Makgothi-S',
    'Makhabane', 'Makhetha-S', 'Makhobalo', 'Makhooa', 'Makoko', 'Makoro', 'Makoa', 'Makoanyane-S',
    'Malefane-S', 'Maleke', 'Malie-S', 'Maliehe', 'Malimabe', 'Maloka', 'Malope', 'Malotle',
    'Maluke', 'Mamoepa', 'Manaka', 'Mangope', 'Manonyane', 'Mantsho-S', 'Manyeli', 'Maoela',
    'Mapena', 'Mapeshoane', 'Mapetla', 'Maphalla', 'Maphathe', 'Maphisa', 'Maphoi', 'Maphoma',
    'Maraisane', 'Marake', 'Mariti', 'Marole', 'Marumo-Se', 'Masakala', 'Maseli', 'Masenya',
    'Masheane', 'Masilo-Se', 'Masitise', 'Masoeu', 'Masoabi', 'Masole', 'Masupha', 'Matabane',
    'Matamane', 'Matete', 'Mathaba', 'Mathe', 'Mathibeli', 'Matlali', 'Matlanyane', 'Matli',
    'Matlole', 'Matobo', 'Matobako', 'Matola', 'Matsaba', 'Matsau', 'Matseletsele', 'Matsoarelle',
    'Matsoha', 'Matsoso', 'Mbatha-S', 'Mda', 'Metsing', 'Mofammere', 'Mofelehetsi', 'Mofolo',
    'Mohale-S', 'Mohapeloa', 'Mohapi-S', 'Mohau-S', 'Mohato-S', 'Moiloa', 'Mokatja', 'Mokeki',
    'Mokhele-S', 'Mokhesi', 'Mokhitli', 'Mokhoele', 'Mokhosi', 'Mokhothu-S', 'Mokhutsoane', 'Mokoatle',
    'Mokoma', 'Mokone-S', 'Mokorotlo', 'Mokotjo', 'Mokotla', 'Molapo-S', 'Molebatsi-S', 'Molefi-S',
    'Moleko-S', 'Moleleki', 'Moleli', 'Moletsane', 'Moloisane', 'Molotsi', 'Monaheng', 'Monare-S',
    'Monethi', 'Montsi', 'Monyake', 'Monyane-S', 'Moqhaka', 'Morabe', 'Morai', 'Morapeli-S',
    'Moremi-Se', 'Moroke', 'Morolong', 'Moruthane', 'Mosala-S', 'Mosebi', 'Mosebo', 'Moseme',
    'Mosese', 'Mosia', 'Mosiuoa', 'Mosoeu', 'Mosola', 'Mosotho', 'Mota', 'Motanyane',
    'Motebang', 'Motete', 'Mothae', 'Mothebe', 'Motheo-S', 'Mothibe', 'Mothibeli-S', 'Mothobi',
    'Motikoane', 'Motjolopane', 'Motlalentoa', 'Motlatsi-S', 'Motopi', 'Motsamai-S', 'Motseki', 'Motsieloa',
    'Motsitsi', 'Motsumi-S', 'Mpeli', 'Mphahlele-S', 'Mphanya', 'Mphethi', 'Mpholo', 'Mpiti',
    'Mpota', 'Mqwathi', 'Mthembu-S', 'Ncholu', 'Ndlovu-S', 'Neko', 'Ngcobo-S', 'Ngubane-S',
    'Nkhabu', 'Nkhahle', 'Nkhasi', 'Nkhelo', 'Nkhereanye', 'Nkhoma', 'Nkone', 'Nkosi-S',
    'Ntaote', 'Nthako', 'Nthathakane', 'Nthejane', 'Ntlama', 'Ntlhakana', 'Ntloana', 'Ntoi',
    'Ntsane-S', 'Ntsasa', 'Ntsebeza', 'Ntsele', 'Ntsihlele', 'Ntsoele', 'Ntsukunyane', 'Nyabela-S',
    'Nyokana', 'Panyane', 'Peete', 'Phakisi', 'Phakoe', 'Phalatsi', 'Phamotse', 'Phate',
    'Pheko-S', 'Phetla-S', 'Phohleli', 'Pholo-S', 'Phooko', 'Phosholi', 'Pita', 'Pitso-S',
    'Poone', 'Posholi', 'Potsane', 'Qacha', 'Qheku', 'Qhotsokoane', 'Raboroko', 'Raboshabane',
    'Radebe-S', 'Rakhetla', 'Rakhoboko', 'Rakotsoane', 'Ralitapole', 'Ramabolu', 'Ramafikeng', 'Ramahloko',
    'Ramakau', 'Ramakatane', 'Ramakoro', 'Ramalefane', 'Ramantsi', 'Ramapepe', 'Ramarothole', 'Ramashamole',
    'Ramathe', 'Ramatseliso', 'Rambuda-S', 'Rammoko', 'Ramohapi', 'Ramoholi', 'Ramokhele', 'Ramokhoase',
    'Ramokoena', 'Ramokotjo', 'Ramolise', 'Ramollo', 'Ramonate', 'Ramone', 'Ramonono', 'Ramosoeu',
    'Ramothamo', 'Ramotsabi', 'Rampai', 'Rampeta', 'Rampou-S', 'Rantekoa', 'Ranthako', 'Rantsho-S',
    'Rantsi', 'Ranyali', 'Raphiri', 'Rapitse', 'Rasekoai', 'Rasephei', 'Rasethuntsa', 'Ratau-S',
    'Rathebe-S', 'Ratsiu', 'Ratsomo', 'Seabata', 'Sebatana', 'Sebeko', 'Sebeleko', 'Sebeso',
    'Sebetela', 'Seboko', 'Sebolao', 'Sebotsa', 'Sechaba-S', 'Seeiso-S', 'Sefako-S', 'Sefali',
    'Sefuthi', 'Seisa', 'Sekaleli', 'Sekese', 'Sekete', 'Sekhonyana-S', 'Sekhoto', 'Sekhukhune-S',
    'Sekoati-S', 'Sekoli', 'Sekonyela', 'Sekopo', 'Sekoto-S', 'Sello-Se', 'Selomane', 'Seme',
    'Senatla', 'Senekal', 'Senoko', 'Sentso-S', 'Seoli', 'Sepetla', 'Sephaka', 'Sephula',
    'Serobanyane', 'Seroke', 'Seseane', 'Setai', 'Setene', 'Setilo', 'Setlaba', 'Setlogelo-S',
    'Seturumane', 'Shabangu-S', 'Shale', 'Shata', 'Sibi', 'Sithole-S', 'Soko', 'Tabane',
    'Taelo', 'Takalimane', 'Taole', 'Tau-Se', 'Thabane-S', 'Thamae', 'Thatho', 'Thejane',
    'Theko-S', 'Theoha', 'Thibeli', 'Thinyane', 'Thobejane-S', 'Thoka', 'Thokoa', 'Thulo-S',
    'Tiheli', 'Tlali-S', 'Tlalinyane', 'Tlanya', 'Tlebere', 'Tlhakudi', 'Tlhapane', 'Tlhoaela',
    'Tlhomola', 'Tloome', 'Tsabedze', 'Tsamaiso', 'Tsatsi', 'Tsebe', 'Tsekoa', 'Tselane',
    'Tsepane', 'Tsepe', 'Tshabalala', 'Tshehlana', 'Tshilo', 'Tshukudu-S', 'Tsilo', 'Tsimatsima',
    'Tsiu', 'Tsotetsi', 'Tsukulu', 'Tumo', 'Zwane-S',
  ],
  isizulu: [
    'Dlamini', 'Ndlovu', 'Khumalo', 'Nkosi', 'Zungu', 'Zulu', 'Buthelezi', 'Ngcobo',
    'Mthembu', 'Sithole', 'Zwane', 'Mkhize', 'Shabalala', 'Ntuli', 'Mabaso', 'Maseko',
    'Mbatha', 'Mchunu', 'Mdluli', 'Mnguni', 'Mhlongo', 'Mkhwanazi', 'Msibi', 'Mtshali',
    'Nxumalo', 'Ngubane', 'Nkomo', 'Nkabinde', 'Ncube', 'Ndaba', 'Ndebele', 'Ndlela',
    'Ngwenya', 'Nhlapho', 'Nsele', 'Nzuza', 'Cele', 'Gumede', 'Gwala', 'Hadebe',
    'Hlatshwayo', 'Hlongwa', 'Hlongwane', 'Jele', 'Khoza', 'Kheswa', 'Kubheka', 'Kunene',
    'Langa', 'Luthuli', 'Mabena-Z', 'Mabika', 'Mabizela', 'Mabuza', 'Madlala', 'Madondo',
    'Madonsela', 'Magubane', 'Magwaza', 'Mahlambi', 'Majola', 'Makhanya', 'Makhathini', 'Makoba',
    'Malaza', 'Malevu', 'Malinga', 'Manana', 'Manqele', 'Manyathi', 'Mapalala', 'Maphumulo',
    'Masango', 'Mashaba', 'Mashinini', 'Masikane', 'Masilela-Z', 'Masondo-Z', 'Masuku', 'Mathenjwa',
    'Mathebula-Z', 'Mathunjwa', 'Mavimbela', 'Mavundla', 'Mavuso', 'Mayisela', 'Mazibuko', 'Mbambo',
    'Mbanjwa', 'Mbhele', 'Mbonambi', 'Mbuyazi', 'Mbuyisa', 'Mcambi', 'Mdakane', 'Mdlalose',
    'Meyiwa', 'Mfeka', 'Mgabi', 'Mhlanga', 'Mhlophe', 'Miya', 'Mkhabela', 'Mkhaliphi',
    'Mkhize-D', 'Mkhonta', 'Mkhwebane', 'Mlaba', 'Mlambo', 'Mlotshwa', 'Mncube', 'Mncwabe',
    'Mndebele', 'Mngadi', 'Mngomezulu', 'Mntambo', 'Mntungwa', 'Mnyandu', 'Modise-Z', 'Mokoena-Z',
    'Moloi-Z', 'Mpila', 'Mpofu', 'Mpungose', 'Mseleku', 'Mshengu', 'Msimang', 'Msimango',
    'Msomi', 'Msweli', 'Mthabela', 'Mthanti', 'Mthethwa', 'Mthimkhulu', 'Mthiyane', 'Mtolo',
    'Mvelase', 'Mvubu', 'Mwandla', 'Myeni', 'Myeza', 'Mzila', 'Mzimela', 'Mzobe',
    'Mzolo', 'Ncala', 'Ndabandaba', 'Ndimande', 'Ndlazi', 'Ndlozi', 'Nduli', 'Ndunakazi',
    'Ndwandwe', 'Nene', 'Ngema', 'Ngcemu', 'Ngidi', 'Ngobese', 'Ngqulunga', 'Nhliziyo',
    'Njoko', 'Nkomonde', 'Nkonyane', 'Nkosi-Z', 'Nkwanyana', 'Nondaba', 'Ntombela', 'Ntshangase',
    'Ntshingila', 'Ntshiza', 'Nyathi', 'Nyembe', 'Nyide', 'Nzama', 'Nzimande', 'Phakathi',
    'Phiri-Z', 'Phungula', 'Qoma', 'Qwabe', 'Radebe', 'Sangweni', 'Seme-Z', 'Shabangu',
    'Shandu', 'Shange', 'Shelembe', 'Shezi', 'Shiba', 'Shongwe', 'Sibeko', 'Sibiya',
    'Sikhakhane', 'Simelane', 'Sishi', 'Sithole-Z', 'Siyaya', 'Sokhela', 'Sosibo', 'Thabede',
    'Thabethe', 'Thela', 'Thomo', 'Thwala', 'Tshabalala-Z', 'Vilakazi', 'Xaba', 'Xulu',
    'Yende', 'Zama', 'Zikalala', 'Zikhali', 'Zondi', 'Zuma',
  ],
  isixhosa: [
    'Mbeki', 'Mandela', 'Sisulu', 'Tambo', 'Biko', 'Hani', 'Mxenge', 'Goniwe',
    'Sobukwe', 'Mda-X', 'Masekela', 'Makeba', 'Ngcuka', 'Zuma-X', 'Tutu', 'Mabhida',
    'Dlodlo', 'Faku', 'Gaba', 'Gcina', 'Gcilishe', 'Gqwetha', 'Gwagwa', 'Gwebu',
    'Gxabhashe', 'Holomisa', 'Jwara', 'Kani', 'Kasibe', 'Kawa', 'Kgositsile-X', 'Klaas',
    'Kobese', 'Kona', 'Khumalo-X', 'Langa-X', 'Loliwe', 'Lubelwana', 'Lujabe', 'Lusu',
    'Mabandla', 'Mabizela-X', 'Mabombo', 'Mabuza-X', 'Macozoma', 'Madikizela', 'Madlingozi', 'Madondo-X',
    'Mafuya', 'Magadla', 'Magangeni', 'Magqaza', 'Magubane-X', 'Mahashe', 'Mahlamvu', 'Mahlathi',
    'Majola-X', 'Makanda', 'Makaula', 'Makeleni', 'Makhanya-X', 'Makhele-X', 'Maki', 'Makinana',
    'Makwetu', 'Malindi', 'Maliwa', 'Malotana', 'Mamase', 'Mampofu', 'Mandla-X', 'Mangcu',
    'Mangxola', 'Maninjwa', 'Mankazana', 'Manxeba', 'Manyi', 'Maqoma', 'Mara', 'Marais-X',
    'Mase', 'Mashologu', 'Masiza', 'Matanzima', 'Mathebula-X', 'Mathews', 'Mathiso', 'Matomela',
    'Matsiliza', 'Matyhila', 'Mavuso-X', 'Maxongo', 'Mayekiso', 'Mayoli', 'Mazibuko-X', 'Mazwai',
    'Mba', 'Mbekeni', 'Mbembe', 'Mbewu', 'Mbhele-X', 'Mbiko', 'Mbobo', 'Mbongo',
    'Mboya', 'Mbuli', 'Mbuthuma', 'Mcetywa', 'Mdaka', 'Mdledle', 'Mdluli-X', 'Mdontsotso',
    'Memani', 'Mfenyana', 'Mfikili', 'Mgijima-X', 'Mgqibelo', 'Mgudlwa', 'Mgwebi', 'Mhlauli',
    'Mhlekwa', 'Mjamba', 'Mji', 'Mjoli', 'Mkhatshwa', 'Mkhonto', 'Mkhosi', 'Mkhulisi',
    'Mkhwanazi-X', 'Mlamli', 'Mlonzi', 'Mlonyeni', 'Mngadi-X', 'Mngoma', 'Mngqibisa', 'Mnguni-X',
    'Mnyaka', 'Mnyande', 'Mnyazi', 'Moerane', 'Mokhele-X', 'Mokitimi', 'Mokone-X', 'Molapo-X',
    'Mompati-X', 'Moni', 'Mpahlwa', 'Mpambani', 'Mpande', 'Mpanza', 'Mpati', 'Mpengesi',
    'Mphahlwa', 'Mphelo', 'Mpondo', 'Mpofu-X', 'Mpshe', 'Mputa', 'Mqcaba', 'Mqhayi',
    'Mqoboli', 'Mqulo', 'Msengana', 'Msibi-X', 'Msila', 'Msindo', 'Msizi-X', 'Mthabela-X',
    'Mthembu-X', 'Mthimkhulu-X', 'Mti', 'Mtikitiki', 'Mtiya', 'Mtoba', 'Mtshemla', 'Mtshizana',
    'Mtwana', 'Mvambo', 'Mvubu-X', 'Mvula', 'Mxakaza', 'Myataza', 'Myeza-X', 'Mzamo-X',
    'Mzimba', 'Mzolo-X', 'Mzukwa', 'Ncapai', 'Ncedo', 'Ncwana', 'Ndaba-X', 'Ndabeni',
    'Ndala-X', 'Ndamase', 'Ndebele-X', 'Ndlela-X', 'Ndlovu-X', 'Ndondo', 'Ndongeni', 'Ndovela',
    'Ndzondelelo', 'Ndzube', 'Ngaba', 'Ngaka', 'Ngcayisa', 'Ngcobo-X', 'Ngconde', 'Ngcukana',
    'Ngesi', 'Ngoma', 'Ngqeleni', 'Ngqengelele', 'Ngqungquthela', 'Ngubane-X', 'Ngwenya-X', 'Nhlapo-X',
    'Nkabinde-X', 'Nkampule', 'Nkayi', 'Nkomo-X', 'Nkosi-X', 'Nkwinti', 'Nokwe', 'Nombembe',
    'Nomvete', 'Nondabula', 'Nongxa', 'Nonkonyana', 'Ntloko', 'Ntlonze', 'Ntonga', 'Ntsebeza-X',
    'Ntshinga', 'Ntshona', 'Ntuli-X', 'Ntwana', 'Nxumalo-X', 'Nyanga', 'Nyathi-X', 'Nyawuza',
    'Nyembezi', 'Nyoka', 'Nzima', 'Nzimande-X', 'Oliphant-X', 'Pama', 'Pandor-X', 'Pato',
    'Pefile', 'Phakathi-X', 'Phalo', 'Phathekile', 'Phiri-X', 'Piliso', 'Plaatjie-X', 'Poni',
    'Poswa', 'Qaba', 'Qampi', 'Qeqe', 'Qina', 'Qoma-X', 'Qubeka', 'Radebe-X',
    'Ralarala', 'Rama', 'Rasmeni', 'Rubusana', 'Rula', 'Saba', 'Saliwa', 'Sandile-X',
    'Sangoni', 'Sauti', 'Sawula', 'Schultz-X', 'Sebe', 'Seme-X', 'Senne', 'Shabalala-X',
    'Sibanda-X', 'Sibiya-X', 'Sigcau', 'Sigcawu', 'Sigenu', 'Sigila', 'Sigwebela', 'Sihlahla',
    'Sikhosana', 'Siko', 'Sikwebu', 'Silwana', 'Simama', 'Sinama', 'Sinuka', 'Siqwana',
    'Sishuba', 'Sithole-X', 'Siwisa', 'Skosana', 'Skweyiya', 'Sobetha', 'Soga', 'Sokhela-X',
    'Sokupa', 'Solani', 'Sondlo', 'Songca', 'Sono', 'Sotshongaye', 'Soyizwapi', 'Stofile',
    'Tabata', 'Taliwe', 'Tandwa', 'Tekani', 'Tenza', 'Thabethe-X', 'Thelejane', 'Themba-X',
    'Thinta', 'Thobela', 'Titi', 'Titus-X', 'Tiyo', 'Tofile', 'Toli', 'Tom',
    'Tonjeni', 'Tose', 'Tshabalala-X', 'Tshaka', 'Tshangana', 'Tshandu', 'Tshatshu', 'Tshezi',
    'Tshiki', 'Tshisa', 'Tshiwula', 'Tshona', 'Tshongo', 'Tshwete', 'Tsotsi', 'Tyali',
    'Tyhali', 'Tyholo', 'Tyopo', 'Tywabi', 'Vena', 'Vilikazi', 'Vundla', 'Vuso',
    'Wana', 'Williams-X', 'Xaba-X', 'Xaki', 'Xamlashe', 'Xaso', 'Xego', 'Xengxe',
    'Xhanti', 'Xhego', 'Xhosana', 'Xilishe', 'Ximiya', 'Xolo', 'Xulu-X', 'Yako',
    'Yalo', 'Yawa', 'Yengeni', 'Yoyo', 'Zantsi', 'Zibi', 'Zikali', 'Zikhali-X',
    'Zilwa', 'Zitha', 'Zituta', 'Zokufa', 'Zondeki', 'Zondi-X', 'Zono', 'Zote',
    'Zukulu', 'Zwane-X', 'Zwelenkosi',
  ],
  xitsonga: [
    'Baloyi', 'Chauke', 'Maluleke', 'Mabasa', 'Hlongwane-T', 'Shivambu', 'Nkuna', 'Mathebula',
    'Bila', 'Chabalala', 'Chavani', 'Chiluvane', 'Chueu', 'Dhlamini-T', 'Dludlu', 'Golele',
    'Gumbi', 'Hlabane', 'Hlathi', 'Hlekani', 'Hlengani', 'Hlungwani', 'Hobyani-S', 'Jele-T',
    'Khosa', 'Khumalo-T', 'Kubayi', 'Lubisi', 'Mabaso-T', 'Mabunda', 'Mabuyakhulu', 'Macheke',
    'Machimana', 'Macuacua', 'Madonsela-T', 'Magoda', 'Mahlaule', 'Mahlo-T', 'Maholobela', 'Mahumani',
    'Makamu-S', 'Makhubele', 'Makhuvha', 'Makhuvele', 'Makondo', 'Makwakwa', 'Malatji-T', 'Maluleka',
    'Mambane', 'Mandlazi', 'Manganyi-T', 'Mangena', 'Manhique', 'Manyike', 'Mapanga', 'Maphanga-T',
    'Maphophe', 'Mapimele', 'Marivate', 'Mashele', 'Mashego-T', 'Mashaba-T', 'Mashimbye', 'Masia',
    'Masinge', 'Masingi', 'Maswanganyi', 'Mathe-T', 'Mathevula-S', 'Mathonsi', 'Mathye', 'Matsane',
    'Matsenjwa', 'Mavasa', 'Mavunda', 'Mavundza', 'Mayimele-T', 'Mazive', 'Mbalati', 'Mbhiza',
    'Mbhombi', 'Mboweni', 'Mdluli-T', 'Mhango', 'Mhlarhi', 'Mhlongo-T', 'Miyambo', 'Mkhacani-S',
    'Mkhansi', 'Mkhari', 'Mkhombo-S', 'Mkhonto-T', 'Mlombo', 'Mndlovu', 'Mnisi', 'Mokoena-T',
    'Mokone-T', 'Monyela-T', 'Mpenyana', 'Mpfumo-S', 'Mpondweni-S', 'Mthombeni-S', 'Mthombothi', 'Muchavi',
    'Mudau-T', 'Muhlari-S', 'Mukansi-S', 'Mukwevho-T', 'Mulamula', 'Munghana', 'Munisi', 'Mushwana',
    'Muyambo', 'Mvelase-T', 'Myambo', 'Mzamani-S', 'Ndlovu-T', 'Ngobeni', 'Ngomane', 'Ngoveni',
    'Ngwenya-T', 'Nhlangwini', 'Nhlapo-T', 'Nkhwashu', 'Nkomo-Ts', 'Nkosi-T', 'Nkwinika', 'Nondaba-T',
    'Ntshani', 'Ntuli-T', 'Nukeri', 'Nxumalo-T', 'Nyalungu', 'Nyathi-T', 'Nyingwa', 'Nzimande-T',
    'Phakula', 'Phiri-T', 'Rikhotso', 'Ringani-S', 'Risenga-S', 'Risimati', 'Rixile-S', 'Sambo',
    'Semenya-T', 'Shabangu-T', 'Shibambo', 'Shibambu', 'Shiburi', 'Shihlangu', 'Shikwambana', 'Shilabye-T',
    'Shimange-S', 'Shipalana-S', 'Shiviti', 'Shongwe-T', 'Siaga', 'Sibiya-T', 'Sikhosana-T', 'Simango',
    'Simbine', 'Sithole-T', 'Siweya', 'Sonke', 'Sono-T', 'Sunduza', 'Thabethe-T', 'Thobela-T',
    'Thomo-T', 'Thovhakale', 'Tiva', 'Tivana', 'Tlakula', 'Ubisi', 'Valoyi', 'Vukea',
    'Vuma', 'Xaba-T', 'Xihlomulo', 'Xilowa', 'Ximba', 'Xulu-T', 'Zitha-T', 'Zwane-T',
  ],
  tshivenda: [
    'Mudau', 'Mulaudzi', 'Netshiavha', 'Ndou', 'Mukwevho', 'Mapholi', 'Makhado', 'Munyai',
    'Baloyi-V', 'Bvumbi', 'Davhana', 'Dzebu', 'Gumani', 'Khakhu', 'Khorommbi-S', 'Kutama',
    'Ligege', 'Lishivha', 'Lukhele-V', 'Luvhengo', 'Mabasa-V', 'Mabuda', 'Mabudu-S', 'Madima',
    'Madzivhandila', 'Madzunye', 'Mafela', 'Magadze', 'Magadzi', 'Magoro', 'Magwaba', 'Mahosi-V',
    'Makatu', 'Makhumisani', 'Makhuvha-V', 'Makuya', 'Malada', 'Maligana', 'Malima', 'Malinga-V',
    'Maluleke-V', 'Mamatho', 'Mamburu', 'Mamphwe', 'Manavhela', 'Mandiwana', 'Mangoma', 'Mアニ',
    'Manyaga', 'Mapanzule-V', 'Maphaha', 'Maphosa', 'Mapila', 'Maraga', 'Marandela', 'Maringa',
    'Marole-V', 'Masakona', 'Mashamba', 'Mashau', 'Mashila', 'Masia-V', 'Masindi', 'Masuka',
    'Maswime', 'Matamela', 'Matamba', 'Mathe-V', 'Mathebula-V', 'Mathivha', 'Matidza', 'Matodzi-S',
    'Matsa', 'Matshavha', 'Matsheka-V', 'Matshinyatsimbi', 'Mavhandu', 'Mavhungu-S', 'Mbedzi', 'Mbewe-V',
    'Mbilwi', 'Mbodi', 'Mbulaheni', 'Mbulungeni', 'Mphaphuli', 'Mphigalale', 'Mphephu', 'Mubva',
    'Mudzanani', 'Mudzuli', 'Mufamadi-S', 'Mugeri', 'Mugivhi-S', 'Mugwena', 'Muhali', 'Mukhithi',
    'Mukondeleli', 'Mukosi', 'Mukovhi', 'Mulambilu', 'Mulanga', 'Mulatwa', 'Muleya', 'Mulima',
    'Mulovhedzi', 'Muluadzi', 'Mumbo', 'Munene-V', 'Mungoni', 'Munzhedzi-S', 'Mupfumi', 'Murathi',
    'Muremela', 'Muremi', 'Muronga', 'Murulana', 'Musetha', 'Mushaisano', 'Mushasha', 'Mushiana',
    'Musi', 'Musitha', 'Muswobi', 'Mutavhatsindi', 'Mutheiwana', 'Muthelo', 'Muthige', 'Mutoti',
    'Mutシャ', 'Mutsila', 'Mutshinyali', 'Mutshinya', 'Mutwanamba', 'Muvhango', 'Muvhulawa', 'Mvudi',
    'Ndwambi', 'Nefale', 'Nefolovhodwe', 'Nekhavhambe', 'Nelufule', 'Nelukau', 'Nelwamondo', 'Nemagovhani',
    'Nemakonde', 'Nemalale', 'Nemapate', 'Nemasisi', 'Nemavhola-S', 'Nemudzivhadi', 'Nemugumoni', 'Nemukula',
    'Nemurangoni', 'Nemutanzhela', 'Nengovhela', 'Nengwekhulu', 'Nephawe', 'Nepfumbada', 'Nesengani', 'Neshunzhi',
    'Nethengwe', 'Nethononda', 'Netshanzhe', 'Netshifhefhe', 'Netshikweta', 'Netshilaphala', 'Netshilindi', 'Netshimboni',
    'Netshiozwi', 'Netshirando', 'Netshisaulu', 'Netshitenzhe', 'Netshituni-S', 'Netshitungulwani', 'Netshivhambe', 'Netshivhera',
    'Nndwakhulu-S', 'Nndwambi', 'Nthai', 'Ntsandeni', 'Ntsieni-S', 'Nyadzani-S', 'Nyamande', 'Nyathi-V',
    'Phadziri', 'Phaswana', 'Phiphidi', 'Phophi-S', 'Radali', 'Radamba', 'Radzilani', 'Radzuma',
    'Ragimana', 'Raholane', 'Rakhuhu', 'Ralifeta', 'Raliphaswa', 'Ralushai', 'Ramabulana-S', 'Ramadi',
    'Ramadwa', 'Ramakuela', 'Ramalata-V', 'Ramaligela', 'Ramano', 'Ramantswana', 'Ramanyimi', 'Ramaano',
    'Ramaru-V', 'Ramasela', 'Ramatsea', 'Rambau-V', 'Rambiyana', 'Rambuda-V', 'Ramelatshana', 'Ramikosi',
    'Rammbuda', 'Ramogale', 'Ramovha', 'Ramudzuli-S', 'Ramufhufhi', 'Ramugondo', 'Ramuhashi', 'Ramukhuba',
    'Ramulongo', 'Ramunangi', 'Ramunenyiwa', 'Ramushwana', 'Ramuthaga', 'Randima', 'Ranganani', 'Rannditsheni',
    'Rantho', 'Ranyaoa', 'Rasila', 'Rasimphi', 'Ratshibvumo', 'Ratshikhopha', 'Ratshilumela', 'Ratshitanga',
    'Ratshivhanda', 'Ravele', 'Ravhudzulo', 'Ravhulali-S', 'Ravhura', 'Singo', 'Singwane', 'Siphugu',
    'Sithole-V', 'Tshikosi', 'Tshikovhi-V', 'Tshikwatamba', 'Tshilande', 'Tshililo-S', 'Tshimange', 'Tshimbiluni-S',
    'Tshingwalangwala', 'Tshinavhe', 'Tshipala', 'Tshisevhe', 'Tshishonga', 'Tshisikhawe-S', 'Tshiswaka', 'Tshitangano',
    'Tshitereke', 'Tshithuthuni', 'Tshivhase', 'Tshivhengwa', 'Tshiwela', 'Tshuma', 'Vhugala-S', 'Zitha-V',
  ].map((s) => s.replace(/[^\p{L}-]/gu, '')),
  siswati: [
    'Dlamini-Sw', 'Nkosi-Sw', 'Simelane-Sw', 'Mamba', 'Mabuza-Sw', 'Nkambule', 'Shongwe-Sw', 'Maseko-Sw',
    'Bhembe', 'Buhle-Sw', 'Dladla', 'Dube', 'Fakudze', 'Gama', 'Ginindza', 'Gumedze',
    'Hlatjwako', 'Hlophe-Sw', 'Khumalo-Sw', 'Kunene-Sw', 'Lukhele', 'Luphoko', 'Lushaba', 'Mabila',
    'Mabindisa', 'Mabuza-D', 'Madonsela-Sw', 'Magagula-Sw', 'Magongo', 'Mahlalela', 'Makhanya-Sw', 'Makhubu',
    'Malaza-Sw', 'Malindzisa', 'Malinga-Sw', 'Manana-Sw', 'Maseko-D', 'Masilela-Sw', 'Masina', 'Masuku-Sw',
    'Matsebula', 'Matsenjwa-Sw', 'Mavimbela-Sw', 'Mavuso-Sw', 'Mayisela-Sw', 'Maziya', 'Mbatha-Sw', 'Mbhamali',
    'Mbingo', 'Mbuyisa-Sw', 'Mdluli-Sw', 'Methula', 'Mgabhi', 'Mhlanga-Sw', 'Mhlongo-Sw', 'Mkhabela-Sw',
    'Mkhonta-Sw', 'Mkhwanazi-Sw', 'Mlambo-Sw', 'Mlotsa', 'Mndzebele', 'Mngomezulu-Sw', 'Mnisi-Sw', 'Mntimandze',
    'Mntshali-Sw', 'Mokoena-Sw', 'Motsa', 'Mpila-Sw', 'Msane', 'Msibi-Sw', 'Msimango-Sw', 'Msweli-Sw',
    'Mtfupha', 'Mthabela-Sw', 'Mthembu-Sw', 'Mthethwa-Sw', 'Mthimkhulu-Sw', 'Mtsetfwa', 'Myeni-Sw', 'Mziyako',
    'Ncongwane', 'Ndlangamandla', 'Ndlovu-Sw', 'Ndwandwe-Sw', 'Ngcamphalala', 'Ngcobo-Sw', 'Ngomane-Sw', 'Ngubane-Sw',
    'Ngwenya-Sw', 'Nhlabatsi', 'Nhlengethwa', 'Nkabinde-Sw', 'Nkonyane-Sw', 'Nkumane', 'Nkwanyana-Sw', 'Ndlazi-Sw',
    'Nsibandze', 'Ntshalintshali', 'Ntshangase-Sw', 'Ntuli-Sw', 'Nxumalo-Sw', 'Nyoni', 'Nzima-Sw', 'Phakathi-Sw',
    'Phiri-Sw', 'Sabela', 'Sacolo', 'Sangweni-Sw', 'Shabangu-Sw', 'Shiba-Sw', 'Sibandze', 'Sibanyoni',
    'Sibiya-Sw', 'Sifundza', 'Sihlongonyane', 'Sikhosana-Sw', 'Silombo', 'Simelane-D', 'Sithole-Sw', 'Sukati',
    'Thabede-Sw', 'Thwala-Sw', 'Tsabedze-Sw', 'Tshabalala-Sw', 'Vilakati', 'Vilane', 'Xaba-Sw', 'Zwane-Sw',
  ],
  isindebele: [
    'Mahlangu', 'Msiza', 'Skosana-Nd', 'Mthimunye-Nd', 'Ndebele-Nd', 'Mashiyane', 'Masilela-Nd', 'Ntuli-Nd',
    'Biyela-Nd', 'Buthelezi-Nd', 'Chauke-Nd', 'Dlamini-Nd', 'Hlatshwayo-Nd', 'Jiyane', 'Kabini', 'Khumalo-Nd',
    'Langa-Nd', 'Mabena', 'Mabhena', 'Mabika-Nd', 'Mabuza-Nd', 'Madonsela-Nd', 'Mahlangu-M', 'Mahlangu-N',
    'Makhabane-Nd', 'Makhanya-Nd', 'Malobola', 'Manana-Nd', 'Maphanga-Nd', 'Masango-Nd', 'Mashaba-Nd', 'Mashele-Nd',
    'Masilela-M', 'Masombuka', 'Masondo-Nd', 'Mathibela-Nd', 'Mathebula-Nd', 'Mavimbela-Nd', 'Mavuso-Nd', 'Mayisela-Nd',
    'Mazibuko-Nd', 'Mbatha-Nd', 'Mbhele-Nd', 'Mbonani', 'Mdluli-Nd', 'Mgidi', 'Mhlanga-Nd', 'Mkhabela-Nd',
    'Mkhize-Nd', 'Mkhwanazi-Nd', 'Mlambo-Nd', 'Mndebele-Nd', 'Mngomezulu-Nd', 'Mnguni-Nd', 'Mnyakeni', 'Mokoena-Nd',
    'Mokone-Nd', 'Moloi-Nd', 'Motha', 'Mpungose-Nd', 'Msibi-Nd', 'Mthabela-Nd', 'Mthembu-Nd', 'Mtsweni',
    'Mtungwa', 'Mvundla', 'Mzimela-Nd', 'Ndala-Nd', 'Ndimande-Nd', 'Ndlovu-Nd', 'Ngoma-Nd', 'Ngwenya-Nd',
    'Nhlapho-Nd', 'Nkabinde-Nd', 'Nkosi-Nd', 'Nondaba-Nd', 'Ntshingila-Nd', 'Ntuli-M', 'Nxumalo-Nd', 'Nzimande-Nd',
    'Phakathi-Nd', 'Radebe-Nd', 'Shabalala-Nd', 'Shabangu-Nd', 'Sibanyoni-Nd', 'Sibiya-Nd', 'Sikhosana-Nd', 'Simelane-Nd',
    'Sithole-Nd', 'Skhosana-Nd', 'Thabethe-Nd', 'Thwala-Nd', 'Tshabalala-Nd', 'Vilakazi-Nd', 'Xaba-Nd', 'Zwane-Nd',
  ],
  afrikaans: [
    'Botha', 'van der Merwe', 'Pretorius', 'Kruger', 'Venter', 'Steyn', 'Fourie', 'Nel',
    'du Plessis', 'du Toit', 'Coetzee', 'van Niekerk', 'van Zyl', 'Jacobs', 'Jansen', 'Joubert',
    'Le Roux', 'Lombard', 'Louw', 'Malan', 'Marais', 'Meyer', 'Muller', 'Olivier',
    'Oosthuizen', 'Pienaar', 'Potgieter', 'Prinsloo', 'Rademeyer', 'Retief', 'Roux', 'Schoeman',
    'Smit', 'Snyman', 'Swanepoel', 'Swart', 'Theron', 'van der Walt', 'van Dijk', 'van Heerden',
    'van Jaarsveld', 'van Rensburg', 'van Rooyen', 'van Schalkwyk', 'van Vuuren', 'van Wyk', 'Vermeulen', 'Viljoen',
    'Visagie', 'Visser', 'Vosloo', 'Wessels', 'Ackermann', 'Alberts', 'Aucamp', 'Badenhorst',
    'Barnard', 'Basson', 'Bekker', 'Bester', 'Bezuidenhout', 'Botes', 'Bredenkamp', 'Brits',
    'Bronkhorst', 'Bruwer', 'Burger', 'Buys', 'Cilliers', 'Claassen', 'Coetzer', 'Combrink',
    'Conradie', 'Crafford', 'Cronjé', 'de Beer', 'de Bruyn', 'de Jager', 'de Klerk', 'de Kock',
    'de Lange', 'de Villiers', 'de Vries', 'de Waal', 'de Wet', 'Delport', 'Diedericks', 'Dreyer',
    'du Preez', 'du Randt', 'Eksteen', 'Els', 'Engelbrecht', 'Erasmus', 'Esterhuizen', 'Ferreira',
    'Fick', 'Fouché', 'Geldenhuys', 'Gerber', 'Geyser', 'Goosen', 'Gouws', 'Greyling',
    'Grobbelaar', 'Grobler', 'Groenewald', 'Hattingh', 'Havenga', 'Hefer', 'Herbst', 'Heyns',
    'Hough', 'Hugo', 'Human', 'Janse van Rensburg', 'Jordaan', 'Kapp', 'Kemp', 'Keyser',
    'Kirsten', 'Kleynhans', 'Klopper', 'Knoetze', 'Kock', 'Kotzé', 'Kriel', 'Kriek',
    'Labuschagne', 'Lamprecht', 'Landsberg', 'Lategan', 'Laubscher', 'Lindeque', 'Loots', 'Lotter',
    'Lotz', 'Lubbe', 'Luttig', 'Maartens', 'Marx', 'Meintjes', 'Meiring', 'Minnaar',
    'Moolman', 'Mostert', 'Myburgh', 'Naudé', 'Neethling', 'Niemand', 'Nienaber', 'Nortjé',
    'Oberholzer', 'Odendaal', 'Opperman', 'Otto', 'Pelser', 'Pieters', 'Pieterse', 'Pohl',
    'Posthumus', 'Rabie', 'Ras', 'Rautenbach', 'Reyneke', 'Roets', 'Roos', 'Rossouw',
    'Scheepers', 'Scholtz', 'Schutte', 'Senekal', 'Serfontein', 'Sieberhagen', 'Slabbert', 'Smuts',
    'Snyders', 'Spies', 'Stander', 'Steenkamp', 'Strauss', 'Strydom', 'Taljaard', 'Terblanche',
    'Theunissen', 'Uys', 'van Aardt', 'van Aswegen', 'van Breda', 'van den Berg', 'van der Westhuizen', 'van Deventer',
    'van Eck', 'van Eeden', 'van Graan', 'van Loggerenberg', 'van Tonder', 'Veldman', 'Venter-J', 'Vivier',
    'Vogel', 'Vorster', 'Vos', 'Wagenaar', 'Wessels-J', 'Weyers', 'Wiese', 'Wolmarans', 'Zaayman',
  ],
  english: [
    'Smith', 'Jones', 'Williams', 'Taylor', 'Brown', 'Davies', 'Evans', 'Wilson',
    'Thomas', 'Roberts', 'Johnson', 'Lewis', 'Walker', 'Robinson', 'Wood', 'Thompson',
    'White', 'Watson', 'Jackson', 'Wright', 'Green', 'Harris', 'Cooper', 'King',
    'Lee', 'Martin', 'Clarke', 'James', 'Morgan', 'Hughes', 'Edwards', 'Hill',
    'Moore', 'Clark', 'Harrison', 'Scott', 'Young', 'Morris', 'Hall', 'Ward',
    'Turner', 'Carter', 'Phillips', 'Mitchell', 'Patel-E', 'Adams', 'Campbell', 'Anderson',
    'Allen', 'Cook', 'Bailey', 'Parker', 'Miller', 'Davis', 'Murphy', 'Price',
    'Bell', 'Baker', 'Griffiths', 'Kelly', 'Simpson', 'Marshall', 'Collins', 'Bennett',
    'Shaw', 'Ellis', 'Reynolds', 'Fisher', 'Chapman', 'Foster', 'Murray', 'Webb',
    'Palmer', 'Stevens', 'Cox', 'Mason', 'Hunter', 'Matthews', 'Grant', 'Gray',
    'Rose', 'Henderson', 'Kennedy', 'Hamilton', 'Graham', 'Stewart', 'Reid', 'Ross',
    'Russell', 'Wallace', 'Robertson', 'Thomson', 'Fraser', 'Duncan', 'Ferguson', 'MacDonald',
    'McKenzie', 'Gordon', 'Baxter', 'Boyd', 'Brooks', 'Butler', 'Cameron', 'Chapman-E',
    'Cunningham', 'Davidson', 'Dixon', 'Douglas', 'Elliott', 'Fletcher', 'Ford', 'Fox',
    'Gibson', 'Gilbert', 'Gordon-E', 'Hamilton-E', 'Harper', 'Harvey', 'Hawkins', 'Hayes',
    'Holmes', 'Howard', 'Hudson', 'Jenkins', 'knight', 'Lawrence', 'Lloyd', 'MacLeod',
    'Mason-E', 'McAllister', 'McCarthy', 'McDonald', 'McLean', 'McPherson', 'Mills', 'Mitchum',
    'Morrison', 'Nelson', 'Newman', 'Nicholson', 'O’Connor', 'Owen', 'Pearce', 'Pearson',
    'Perkins', 'Perry', 'Powell', 'Pritchard', 'Quinn', 'Richards', 'Richardson', 'Riley',
    'Rogers', 'Saunders', 'Simmonds', 'Spencer', 'Stanley', 'Stephens', 'Sutton', 'Thompson-E',
    'Thornton', 'Walsh', 'Walters', 'Warren', 'Watkins', 'Webster', 'Wells', 'West',
    'Wheeler', 'Whitehead', 'Whittaker', 'Wilkins', 'Wilkinson', 'Willis', 'Woods', 'Woolf',
  ].map((s) => (s === 'knight' ? 'Knight' : s)),
  cape_malay: [
    'Hendricks', 'Petersen', 'Davids', 'Abrahams', 'Arendse', 'Solomons', 'Isaacs', 'February',
    'September', 'April', 'October', 'November', 'Adams-CM', 'Allie', 'Ameer', 'Apollos',
    'Barends', 'Beukes', 'Booysen', 'Carelse', 'Carolissen', 'Cassiem-S', 'Cedras', 'Cloete',
    'Cornelius', 'Cupido', 'Daniels', 'Daries', 'de Vries-CM', 'Desai-CM', 'Domingo', 'Duarte',
    'Ebrahim-CM', 'Effendi', 'Esack', 'Fester', 'Fisher-CM', 'Fortuin', 'Fransman', 'Gaffoor',
    'Galant', 'Gallant', 'Geyer', 'Gordon-CM', 'Gouws-CM', 'Hector', 'Hermanus', 'Ismail-CM',
    'Jabaar', 'Jaffer', 'Jantjies', 'Johannes-CM', 'Johnson-CM', 'Joseph', 'Julies', 'Julius',
    'Kahn-CM', 'Kamalie', 'Kamish', 'Kana', 'Karriem', 'Kriel-CM', 'Lakay', 'Lakey',
    'le Roux-CM', 'Leon', 'Lesch', 'Lewis-CM', 'Links', 'Louw-CM', 'Malan-CM', 'Manuel-CM',
    'Marais-CM', 'Martin-CM', 'Matthews-CM', 'McKenzie-CM', 'Meyer-CM', 'Minnies', 'Mohamed', 'Moos',
    'Moses', 'Morkel', 'Muller-CM', 'Mustapha-S', 'Newman-CM', 'Noor-S', 'October-CM', 'Oliphant',
    'Omar-S', 'Paulse', 'Pedro-CM', 'Philander', 'Phillips-CM', 'Pietersen', 'Plaatjies', 'Pool',
    'Prince', 'Rademeyer-CM', 'Rawoot', 'Razaak', 'Rhoda', 'Roberts-CM', 'Roman-CM', 'Ruiters',
    'Saaiman', 'Salie-S', 'Samuels', 'Scholtz-CM', 'Schuller', 'Sedick', 'September-CM', 'Sharief-S',
    'Simons', 'Smal', 'Smith-CM', 'Soeker', 'Solomon', 'Stallenberg', 'Steenkamp-CM', 'Swartz',
    'Taliep', 'Thebus', 'Thomas-CM', 'Titus', 'Tobias-CM', 'van der Horst', 'van Harte', 'van Wyk-CM',
    'Veldman-CM', 'Vergotine', 'Vester', 'Visagie-CM', 'Waggie', 'Wentzel', 'White-CM', 'Willemse',
    'Williams-CM', 'Wyngaard', 'Ziervogel',
  ],
  sa_indian: [
    'Naidoo', 'Pillay', 'Govender', 'Moodley', 'Maharaj', 'Patel', 'Singh', 'Chetty',
    'Reddy', 'Naicker', 'Padayachee', 'Pather', 'Perumal', 'Moonsamy', 'Munsamy', 'Subramoney',
    'Soobramoney', 'Gounden', 'Ramsamy', 'Ramasamy', 'Veerasamy', 'Appalsamy', 'Gopal', 'Haripersad',
    'Ramlakan', 'Ramnarain', 'Ramphal', 'Rampersad', 'Sewpersad', 'Sewnarain', 'Sewraj', 'Balkisson',
    'Brijlal', 'Chander', 'Chohan', 'Desai', 'Dookhi', 'Ganga', 'Gangaram', 'Harilal',
    'Hiralal', 'Ismail', 'Jaggernath', 'Jeevan', 'Jivan', 'Jogee', 'Joshi', 'Kajee',
    'Kalan', 'Kalian', 'Kalloo', 'Karodia', 'Karrim', 'Kathrada', 'Khan', 'Khatri',
    'Kisten', 'Kooblal', 'Krishnamurthy', 'Lalla', 'Lalloo', 'Mahabeer', 'Mahadeo', 'Mahomed',
    'Makan', 'Manga', 'Manilal', 'Mansingh', 'Meer', 'Mehta', 'Mistry', 'Modi',
    'Moola', 'Moosa-I', 'Motala', 'Nadar', 'Nadasen', 'Naguran', 'Nana', 'Nanabhay',
    'Naran', 'Narsai', 'Nathoo', 'Nundkumar', 'Nundlal', 'Oosthuizen-I', 'Padiachy', 'Pahad',
    'Panday', 'Pandor', 'Parbhoo', 'Pargoo', 'Parshotam', 'Parsoo', 'Peer', 'Pema',
    'Persad', 'Poonan', 'Prabhakar', 'Prajapati', 'Prasad', 'Prem', 'Raghubir', 'Raghunandan',
    'Rajah', 'Rajcoomar', 'Rajkumar', 'Rajpal', 'Rajput', 'Ramachandran', 'Raman', 'Rambaran',
    'Ramchander', 'Ramcharan', 'Ramdayal', 'Ramdhani', 'Ramdial', 'Ramlall', 'Ramlugon', 'Ramnath',
    'Ramphal-I', 'Ramsaroop', 'Ranchod', 'Randeree', 'Rangila', 'Rao', 'Ratan', 'Rathod',
    'Rawat', 'Roopnarain', 'Rughubar', 'Sackaria', 'Seedat', 'Seepersad', 'Sen', 'Sewcharan',
    'Sewdass', 'Shaik', 'Sharma', 'Sheik', 'Shukla', 'Sookdeo', 'Sooklal', 'Sookraj',
    'Soomaroo', 'Subban', 'Suleman', 'Sunker', 'Surujpal', 'Tayob', 'Thakur', 'Vally',
    'Variava', 'Vassen', 'Vawda', 'Venter-I', 'Verma', 'Wadee', 'Yusuf-I', 'Zaveri',
  ],
  multicultural: [
    'Almeida', 'Alvarez', 'Banda', 'Camara', 'Cardoso', 'Castro', 'Chan', 'Chang',
    'Chen', 'Chisale', 'Correia', 'Costa', 'da Costa', 'da Silva', 'De Oliveira', 'Diallo',
    'dos Santos', 'Duarte-M', 'Fernandes', 'Ferreira-M', 'Figueiredo', 'Fonseca', 'Gomes', 'Goncalves',
    'Ho', 'Kamara', 'Katumba', 'Kim', 'Kone', 'Lopes', 'Machado', 'Mendes',
    'Mensah', 'Monteiro', 'Morais', 'Moyo', 'Mumba', 'Mwamba', 'Ndiaye', 'Neto',
    'Nogueira', 'Nsengiyumva', 'Nunes', 'Nyambe', 'Okafor', 'Oliveira', 'Osei', 'Pereira',
    'Phiri-M', 'Pinheiro', 'Pires', 'Ribeiro', 'Rodrigues', 'Semedo', 'Silva', 'Soares',
    'Sousa', 'Suleiman-M', 'Tan', 'Tavares', 'Teixeira', 'Traore', 'Vaz', 'Vieira',
    'Wang', 'Wong', 'Zhang', 'Zimba',
  ],
};

function cleanDisplayToken(raw: string): string {
  // Preserve human-readable cultural names without internal disambiguation suffixes
  return raw
    .replace(/-(P|T|S|Z|X|V|N|Sw|Nd|Se|Ts|CM|I|M|E|J|D|F|ZA|A)$/g, '')
    .trim();
}

export const SA_FIRST_NAME_ENTRIES: NameEntry[] = (() => {
  const seen = new Set<string>();
  const out: NameEntry[] = [];
  (Object.keys(RAW_FIRST_NAMES) as CulturalTradition[]).forEach((tradition) => {
    const pools = RAW_FIRST_NAMES[tradition];
    (['Female', 'Male', 'Neutral'] as NameGender[]).forEach((gender) => {
      for (const raw of pools[gender]) {
        const cleaned = cleanDisplayToken(raw);
        const key = cleaned.toLowerCase();
        if (!cleaned || seen.has(key)) continue;
        seen.add(key);
        out.push({
          name: cleaned,
          gender,
          tradition,
          cohort: cleaned.includes('-') ? 'contemporary' : 'timeless',
        });
      }
    });
  });
  return out;
})();

export const SA_FIRST_NAMES_UNIQUE: string[] = SA_FIRST_NAME_ENTRIES.map((e) => e.name);

export const SA_SURNAME_ENTRIES: SurnameEntry[] = (() => {
  const seen = new Set<string>();
  const out: SurnameEntry[] = [];
  (Object.keys(RAW_SURNAMES) as CulturalTradition[]).forEach((tradition) => {
    for (const raw of RAW_SURNAMES[tradition]) {
      const cleaned = cleanDisplayToken(raw);
      const key = cleaned.toLowerCase();
      if (!cleaned || seen.has(key)) continue;
      seen.add(key);
      out.push({ surname: cleaned, tradition });
    }
  });
  return out;
})();

export const SA_SURNAMES_UNIQUE: string[] = SA_SURNAME_ENTRIES.map((e) => e.surname);

export interface ProvinceTraditionWeights {
  provinceId: string;
  weights: Partial<Record<CulturalTradition, number>>;
}

const PROVINCE_TRADITION_WEIGHTS: Record<string, Partial<Record<CulturalTradition, number>>> = {
  gauteng: {
    sepedi: 12, setswana: 11, sesotho: 13, isizulu: 20, isixhosa: 9,
    xitsonga: 7, tshivenda: 4, siswati: 3, isindebele: 4, afrikaans: 7,
    english: 5, cape_malay: 1, sa_indian: 2, multicultural: 2,
  },
  western_cape: {
    afrikaans: 26, cape_malay: 24, isixhosa: 27, english: 15, multicultural: 6, sa_indian: 2,
  },
  kwazulu_natal: {
    isizulu: 68, sa_indian: 14, english: 10, isixhosa: 4, afrikaans: 2, multicultural: 2,
  },
  limpopo: {
    sepedi: 48, tshivenda: 20, xitsonga: 22, afrikaans: 4, isindebele: 3, setswana: 3,
  },
  eastern_cape: {
    isixhosa: 72, afrikaans: 12, english: 8, cape_malay: 5, sesotho: 3,
  },
  free_state: {
    sesotho: 64, afrikaans: 14, setswana: 9, isixhosa: 8, isizulu: 5,
  },
  north_west: {
    setswana: 64, afrikaans: 12, sesotho: 9, isixhosa: 8, sepedi: 4, xitsonga: 3,
  },
  mpumalanga: {
    siswati: 34, isizulu: 26, isindebele: 14, xitsonga: 12, sepedi: 8, afrikaans: 6,
  },
  northern_cape: {
    afrikaans: 38, setswana: 34, cape_malay: 16, isixhosa: 8, english: 4,
  },
};

const INTERNATIONAL_NAME_POOLS: Record<
  string,
  { countryName: string; Female: string[]; Male: string[]; surnames: string[] }
> = {
  NGA: { countryName: 'Nigeria', Female: ['Chioma', 'Amina', 'Tolu', 'Ifeoma', 'Zainab', 'Adaeze'], Male: ['Chinedu', 'Emeka', 'Tunde', 'Olumide', 'Ibrahim', 'Kelechi'], surnames: ['Okafor', 'Adeyemi', 'Balogun', 'Eze', 'Bello', 'Nwosu'] },
  KEN: { countryName: 'Kenya', Female: ['Wanjiku', 'Akinyi', 'Amina', 'Njeri', 'Faith', 'Chebet'], Male: ['Kamau', 'Ochieng', 'Kipchoge', 'Mwangi', 'Otieno', 'Mutua'], surnames: ['Kamau', 'Odhiambo', 'Kariuki', 'Wanjala', 'Kibet', 'Njoroge'] },
  GBR: { countryName: 'United Kingdom', Female: ['Charlotte', 'Amelia', 'Olivia', 'Eleanor', 'Freya', 'Poppy'], Male: ['Oliver', 'George', 'Arthur', 'Harry', 'Edward', 'Charlie'], surnames: ['Bennett', 'Fletcher', 'Harrison', 'Whitaker', 'Reynolds', 'Carter'] },
  USA: { countryName: 'United States', Female: ['Madison', 'Savannah', 'Harper', 'Maya', 'Lauren', 'Chloe'], Male: ['Ethan', 'Marcus', 'Jordan', 'Logan', 'Caleb', 'Tyler'], surnames: ['Brooks', 'Hayes', 'Washington', 'Miller', 'Foster', 'Sullivan'] },
  BRA: { countryName: 'Brazil', Female: ['Camila', 'Beatriz', 'Mariana', 'Larissa', 'Juliana', 'Helena'], Male: ['Gabriel', 'Rafael', 'Lucas', 'Matheus', 'Thiago', 'Bruno'], surnames: ['Silva', 'Oliveira', 'Santos', 'Pereira', 'Costa', 'Rodrigues'] },
  IND: { countryName: 'India', Female: ['Ananya', 'Diya', 'Kavya', 'Meera', 'Riya', 'Saanvi'], Male: ['Aarav', 'Vivaan', 'Rohan', 'Aditya', 'Kabir', 'Siddharth'], surnames: ['Sharma', 'Verma', 'Iyer', 'Deshmukh', 'Kulkarni', 'Malhotra'] },
  JPN: { countryName: 'Japan', Female: ['Aoi', 'Hina', 'Yui', 'Sakura', 'Mei', 'Haruka'], Male: ['Haruto', 'Ren', 'Sota', 'Kenji', 'Kaito', 'Takumi'], surnames: ['Sato', 'Suzuki', 'Takahashi', 'Tanaka', 'Watanabe', 'Kobayashi'] },
  DEU: { countryName: 'Germany', Female: ['Hannah', 'Sophia', 'Lena', 'Mia', 'Lukas-F', 'Clara'].filter((x) => !x.includes('-')), Male: ['Lukas', 'Jonas', 'Felix', 'Maximilian', 'Leon', 'Paul'], surnames: ['Müller', 'Schmidt', 'Schneider', 'Fischer', 'Weber', 'Hoffmann'] },
};

function weightedPick<T extends string>(weights: Partial<Record<T, number>>, rng = Math.random): T {
  const entries = Object.entries(weights) as [T, number][];
  const total = entries.reduce((sum, [, w]) => sum + (w ?? 0), 0);
  if (total <= 0) return entries[0][0];
  let roll = rng() * total;
  for (const [k, w] of entries) {
    roll -= w ?? 0;
    if (roll <= 0) return k;
  }
  return entries[entries.length - 1][0];
}

export function raceToTraditionPool(race?: string): CulturalTradition[] {
  switch (race) {
    case 'White':
      return ['afrikaans', 'english', 'multicultural'];
    case 'Coloured':
      return ['cape_malay', 'afrikaans', 'english', 'multicultural'];
    case 'Indian':
      return ['sa_indian', 'cape_malay', 'english'];
    case 'Asian':
      return ['multicultural', 'english'];
    case 'Black':
    default:
      return [
        'isizulu', 'isixhosa', 'sepedi', 'setswana', 'sesotho',
        'xitsonga', 'tshivenda', 'siswati', 'isindebele',
      ];
  }
}

export function inferTraditionFromName(fullName: string): CulturalTradition {
  const parts = fullName.trim().split(/\s+/);
  const first = parts[0]?.toLowerCase() ?? '';
  const last = parts[parts.length - 1]?.toLowerCase() ?? '';
  const sur = SA_SURNAME_ENTRIES.find((s) => s.surname.toLowerCase() === last);
  if (sur) return sur.tradition;
  const fst = SA_FIRST_NAME_ENTRIES.find((f) => f.name.toLowerCase() === first);
  return fst?.tradition ?? 'isizulu';
}

export function pickTraditionForProvince(provinceId?: string, race?: string): CulturalTradition {
  if (race) {
    const allowed = raceToTraditionPool(race);
    const provWeights = provinceId ? PROVINCE_TRADITION_WEIGHTS[provinceId] : undefined;
    if (provWeights) {
      const subset: Partial<Record<CulturalTradition, number>> = {};
      for (const t of allowed) {
        subset[t] = Math.max(1, provWeights[t] ?? 2);
      }
      return weightedPick(subset);
    }
    return allowed[Math.floor(Math.random() * allowed.length)];
  }
  const provWeights = provinceId ? PROVINCE_TRADITION_WEIGHTS[provinceId] : PROVINCE_TRADITION_WEIGHTS.gauteng;
  return weightedPick(provWeights ?? PROVINCE_TRADITION_WEIGHTS.gauteng);
}

export const ALL_FIRST_NAMES = SA_FIRST_NAMES_UNIQUE;
export const ALL_SA_SURNAMES = SA_SURNAMES_UNIQUE;

export function traditionToRace(tradition: CulturalTradition): 'Black' | 'Coloured' | 'Indian' | 'White' | 'Asian' {
  switch (tradition) {
    case 'afrikaans':
    case 'english':
      return 'White';
    case 'cape_malay':
      return 'Coloured';
    case 'sa_indian':
      return 'Indian';
    case 'multicultural':
      return Math.random() < 0.35 ? 'Coloured' : Math.random() < 0.25 ? 'Asian' : 'Black';
    default:
      return 'Black';
  }
}

export interface GeneratedPersonIdentity {
  firstName: string;
  middleName?: string;
  surname: string;
  nickname?: string;
  fullName: string;
  tradition: CulturalTradition;
  race: 'Black' | 'Coloured' | 'Indian' | 'White' | 'Asian';
  originCountry: string;
  isInternational: boolean;
}

const NICKNAME_PREFIXES: Record<string, string[]> = {
  default: ['Tee', 'Kay', 'Jay', 'Dee', 'Mshoza', 'Bozza', 'Bra', 'Sisi'],
  isizulu: ['Mngani', 'Ndlondlo', 'Sgebengu', 'Mshana', 'Mkhulu'],
  afrikaans: ['Boet', 'Sussie', 'Ouboet', 'Tannie', 'Kallie'],
  cape_malay: ['Bru', 'Aunty', 'Moegie', 'Gatiep', 'Tannie'],
};

export function generateSouthAfricanPersonName(opts: {
  gender: 'Male' | 'Female' | 'Neutral';
  race?: string;
  provinceId?: string;
  tradition?: CulturalTradition;
  cohort?: GenerationCohort;
  familySurname?: string;
  forcedSurname?: string;
  allowInternational?: boolean;
  includeMiddleName?: boolean;
  allowDoubleBarrel?: boolean;
  existingFullNames?: Set<string>;
}): GeneratedPersonIdentity {
  if (opts.allowInternational && Math.random() < 0.09 && opts.gender !== 'Neutral') {
    return generateInternationalPersonName({ gender: opts.gender });
  }
  const tradition = opts.tradition ?? pickTraditionForProvince(opts.provinceId, opts.race);
  const firstPool = SA_FIRST_NAME_ENTRIES.filter(
    (e) =>
      e.tradition === tradition &&
      (e.gender === opts.gender || e.gender === 'Neutral')
  );
  const fallbackFirsts =
    firstPool.length > 0
      ? firstPool
      : SA_FIRST_NAME_ENTRIES.filter((e) => e.gender === opts.gender || e.gender === 'Neutral');

  const surnamePool = SA_SURNAME_ENTRIES.filter((s) => s.tradition === tradition);
  const fallbackSurnames = surnamePool.length > 0 ? surnamePool : SA_SURNAME_ENTRIES;

  let firstName = fallbackFirsts[Math.floor(Math.random() * fallbackFirsts.length)].name;
  const fixedSurname = opts.forcedSurname ?? opts.familySurname;
  let surname =
    fixedSurname && fixedSurname.trim()
      ? fixedSurname.trim()
      : fallbackSurnames[Math.floor(Math.random() * fallbackSurnames.length)].surname;

  // Generational bias: elders slightly favour timeless traditional roots, youth allow double-barrel/modern
  if (opts.allowDoubleBarrel && !fixedSurname && Math.random() < 0.08) {
    const secondSur = SA_SURNAME_ENTRIES[Math.floor(Math.random() * SA_SURNAME_ENTRIES.length)].surname;
    if (secondSur !== surname) surname = `${surname}-${secondSur}`;
  }

  let middleName: string | undefined;
  if (opts.includeMiddleName ?? Math.random() < 0.22) {
    const midCandidate = fallbackFirsts[Math.floor(Math.random() * fallbackFirsts.length)].name;
    if (midCandidate !== firstName) middleName = midCandidate;
  }

  let fullName = middleName ? `${firstName} ${middleName} ${surname}` : `${firstName} ${surname}`;

  // Avoid colliding with existing active NPC names in same save
  if (opts.existingFullNames) {
    let attempts = 0;
    while (opts.existingFullNames.has(fullName.toLowerCase()) && attempts < 12) {
      firstName = fallbackFirsts[Math.floor(Math.random() * fallbackFirsts.length)].name;
      if (!fixedSurname) {
        surname = fallbackSurnames[Math.floor(Math.random() * fallbackSurnames.length)].surname;
      }
      fullName = `${firstName} ${surname}`;
      attempts++;
    }
  }

  const nickPool = NICKNAME_PREFIXES[tradition] ?? NICKNAME_PREFIXES.default;
  const nickname = Math.random() < 0.18 ? nickPool[Math.floor(Math.random() * nickPool.length)] : undefined;
  const validRaces = ['Black', 'Coloured', 'Indian', 'White', 'Asian'] as const;
  const resolvedRace =
    opts.race && (validRaces as readonly string[]).includes(opts.race)
      ? (opts.race as GeneratedPersonIdentity['race'])
      : traditionToRace(tradition);

  return {
    firstName,
    middleName,
    surname,
    nickname,
    fullName,
    tradition,
    race: resolvedRace,
    originCountry: 'South Africa',
    isInternational: false,
  };
}

export function generateInternationalPersonName(opts: {
  gender: 'Male' | 'Female';
  countryCode?: string;
}): GeneratedPersonIdentity {
  const keys = Object.keys(INTERNATIONAL_NAME_POOLS);
  const code = opts.countryCode && INTERNATIONAL_NAME_POOLS[opts.countryCode]
    ? opts.countryCode
    : keys[Math.floor(Math.random() * keys.length)];
  const pool = INTERNATIONAL_NAME_POOLS[code];
  const fList = opts.gender === 'Female' ? pool.Female : pool.Male;
  const firstName = fList[Math.floor(Math.random() * fList.length)];
  const surname = pool.surnames[Math.floor(Math.random() * pool.surnames.length)];
  const resolvedRace: GeneratedPersonIdentity['race'] =
    code === 'NGA' || code === 'KEN'
      ? 'Black'
      : code === 'IND'
      ? 'Indian'
      : code === 'JPN'
      ? 'Asian'
      : code === 'BRA'
      ? 'Coloured'
      : 'White';
  return {
    firstName,
    surname,
    fullName: `${firstName} ${surname}`,
    tradition: 'multicultural',
    race: resolvedRace,
    originCountry: pool.countryName,
    isInternational: true,
  };
}

export function getNameDatasetCounts(): { firstNames: number; surnames: number } {
  return {
    firstNames: SA_FIRST_NAMES_UNIQUE.length,
    surnames: SA_SURNAMES_UNIQUE.length,
  };
}
