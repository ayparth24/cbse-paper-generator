/* CBSE Class 10 Mathematics question bank. m = marks, a = answer (index for MCQ). */
window.QB = window.QB || [];
var T10 = function(ch,m,q,o,a){ var x={s:"mat10",ch:ch,m:m,q:q}; if(Array.isArray(o)){x.o=o;x.a=a;} else {x.a=o;} window.QB.push(x); };

/* ---------- Real Numbers ---------- */
T10("Real Numbers",1,"HCF(12, 18) kya hai?",["6","3","36","2"],0);
T10("Real Numbers",1,"Jis number ka prime factorisation 2² × 3 × 5 hai, wo number kaun sa hai?",["60","30","120","45"],0);
T10("Real Numbers",1,"Nimn me se kaun sa number irrational hai?",["√2","0.25","3/4","√9"],0);
T10("Real Numbers",2,"HCF aur LCM ka relation likho aur 12 aur 18 ke liye verify karo.","HCF × LCM = pehla number × doosra number. 12 = 2²×3, 18 = 2×3². HCF = 6, LCM = 36. 6 × 36 = 216 aur 12 × 18 = 216. Verify ho gaya.");
T10("Real Numbers",3,"Siddh karo ki 3√2 ek irrational number hai.","Maano 3√2 rational hai, yaani 3√2 = p/q (q ≠ 0, p aur q coprime). To √2 = p/(3q), jo rational hota. Par √2 irrational hai, ye contradiction hai. Isliye 3√2 irrational hai.");
T10("Real Numbers",4,"Ek bagiche me 96 aam ke ped aur 404 neem ke ped hain. Malik chahta hai ki dono tarah ke ped barabar rows me lagein aur har row me ek hi tarah ke ped hon. Ek row me kitne ped lagenge?","HCF(96, 404) nikaalo: 96 = 2^5 × 3 aur 404 = 2² × 101, to HCF = 4. Isliye har row me 4 ped lagenge: 24 rows aam ke aur 101 rows neem ke.");
T10("Real Numbers",5,"Siddh karo ki √2 irrational hai, aur isse dikhao ki 5 - √2 bhi irrational hai.","Maano √2 = p/q coprime. To 2q² = p², isliye p² even hai aur p bhi even. p = 2m rakho: 2q² = 4m² → q² = 2m², to q bhi even. Par p aur q dono even hain, jo coprime hone ka contradiction hai. Isliye √2 irrational hai. Ab agar 5 - √2 rational hota to √2 = 5 - (rational), jo rational hota. Par √2 irrational hai, isliye 5 - √2 irrational hai.");

/* ---------- Polynomials ---------- */
T10("Polynomials",1,"x² - 5x + 6 ke zeroes ka sum kya hai?",["5","-5","6","-6"],0);
T10("Polynomials",1,"2x² - 8 ke zeroes kaun se hain?",["2 aur -2","4 aur -4","2 aur 4","0 aur 4"],0);
T10("Polynomials",1,"Agar alpha aur beta, x² - 3x + 2 ke zeroes hain to alpha × beta kya hai?",["2","3","-2","1"],0);
T10("Polynomials",2,"Ek quadratic polynomial likho jiske zeroes 3 aur -2 hain.","Sum = 1 aur product = -6. Polynomial: x² - (sum)x + product = x² - x - 6.");
T10("Polynomials",3,"Agar alpha aur beta, x² - 5x + 6 ke zeroes hain to 1/alpha + 1/beta nikaalo.","Sum = 5, product = 6. 1/alpha + 1/beta = (alpha + beta)/(alpha × beta) = 5/6.");
T10("Polynomials",4,"Ek gend ka path h(x) = -2x² + 8x se diya jata hai (x metre me). Gend ki maximum height aur wo doori batao jahan wo zameen par giregi.","Maximum height vertex par: x = -b/2a = 8/4 = 2 m, to h = -8 + 16 = 8 m. Zameen par girne ke liye h = 0: -2x(x - 4) = 0 → x = 0 ya x = 4. Isliye gend 4 m door giregi.");
T10("Polynomials",5,"3x² - 10x + 3 ke zeroes nikaalo aur unke sum aur product ko verify karo.","3x² - 9x - x + 3 = 0 → 3x(x - 3) - 1(x - 3) = 0 → (3x - 1)(x - 3) = 0. Zeroes: 1/3 aur 3. Sum = 10/3 = -b/a, product = 1 = c/a. Dono verify ho gaye.");

/* ---------- Pair of Linear Equations in Two Variables ---------- */
T10("Pair of Linear Equations in Two Variables",1,"x + y = 5 aur x - y = 1 ka solution kya hai?",["(3, 2)","(2, 3)","(4, 1)","(1, 4)"],0);
T10("Pair of Linear Equations in Two Variables",1,"Linear equations ke pair ka solution kab nahi hota?",["Jab lines parallel hon","Jab lines intersect karein","Jab lines same hon","Jab dono positive hon"],0);
T10("Pair of Linear Equations in Two Variables",1,"2x + 3y = 7 me y = 1 rakho to x kya hoga?",["2","3","1","4"],0);
T10("Pair of Linear Equations in Two Variables",2,"a1/a2, b1/b2, c1/c2 ke ratios se consistency kaise check karte hain?","Agar a1/a2 ≠ b1/b2 to unique solution (consistent). Agar a1/a2 = b1/b2 ≠ c1/c2 to koi solution nahi (inconsistent, parallel lines). Agar a1/a2 = b1/b2 = c1/c2 to infinite solutions (same line).");
T10("Pair of Linear Equations in Two Variables",3,"Solve karo: 2x + y = 8 aur x - y = 1.","Dono equations jodo: 3x = 9 → x = 3. Phir x - y = 1 se y = 2. Solution: x = 3, y = 2.");
T10("Pair of Linear Equations in Two Variables",4,"Ek dukandar 2 pencils aur 3 pens ₹44 me bechta hai. 3 pencils aur 2 pens ₹41 me. Ek pencil aur ek pen ka daam nikaalo.","2p + 3q = 44 aur 3p + 2q = 41. Pehli ko 3 se aur doosri ko 2 se guna karo: 6p + 9q = 132, 6p + 4q = 82. Ghatao: 5q = 50 → q = 10. Phir 2p + 30 = 44 → p = 7. Pencil ₹7, pen ₹10.");
T10("Pair of Linear Equations in Two Variables",5,"Do numbers ka sum 35 hai aur difference 7 hai. Equations bana kar substitution method se solve karo.","x + y = 35, x - y = 7. Doosri se x = y + 7. Pehli me rakho: y + 7 + y = 35 → 2y = 28 → y = 14. To x = 21. Numbers 21 aur 14 hain. Check: 21 + 14 = 35, 21 - 14 = 7.");

/* ---------- Quadratic Equations ---------- */
T10("Quadratic Equations",1,"x² - 7x + 12 ke roots kaun se hain?",["3 aur 4","-3 aur -4","2 aur 6","1 aur 12"],0);
T10("Quadratic Equations",1,"ax² + bx + c = 0 ke real roots hone ki condition kya hai?",["b² - 4ac ≥ 0","b² - 4ac < 0","b² + 4ac = 0","b = 0"],0);
T10("Quadratic Equations",1,"(x - 2)² = 9 ke roots kya hain?",["5 aur -1","5 aur 1","3 aur -3","2 aur 9"],0);
T10("Quadratic Equations",2,"Check karo ki x² + 4x + 4 = 0 ke real roots hain ya nahi.","D = b² - 4ac = 16 - 16 = 0. Kyunki D = 0 hai, dono roots real aur barabar hain: x = -2, -2.");
T10("Quadratic Equations",3,"x² - 5x + 6 = 0 ko factorisation se solve karo.","x² - 3x - 2x + 6 = 0 → x(x - 3) - 2(x - 3) = 0 → (x - 3)(x - 2) = 0. Roots: x = 3 aur x = 2.");
T10("Quadratic Equations",4,"Ek aayat ki lambai chaudai se 3 m zyada hai aur uska area 180 m² hai. Uske dimensions nikaalo.","Chaudai = w, lambai = w + 3. w(w + 3) = 180 → w² + 3w - 180 = 0 → (w + 15)(w - 12) = 0. w = 12 (negative nahi ho sakta). To chaudai 12 m aur lambai 15 m.");
T10("Quadratic Equations",5,"Ek train 360 km ki doori ek hi speed se tay karti hai. Agar speed 5 km/h zyada hoti to 48 minute kam lagte. Train ki speed nikaalo.","360/v - 360/(v + 5) = 48/60 = 4/5. Cross multiply: 360(v + 5) - 360v = (4/5)v(v + 5) → 1800 = (4/5)(v² + 5v) → 2250 = v² + 5v → v² + 5v - 2250 = 0. v = (-5 + √(25 + 9000))/2 = (-5 + 95)/2 = 45. Speed 45 km/h.");

/* ---------- Arithmetic Progressions ---------- */
T10("Arithmetic Progressions",1,"AP 3, 7, 11, ... ka common difference kya hai?",["4","3","7","-4"],0);
T10("Arithmetic Progressions",1,"AP ka nth term ka formula kya hai?",["a + (n - 1)d","a + nd","n/2 (2a + d)","a - (n - 1)d"],0);
T10("Arithmetic Progressions",1,"AP 2, 5, 8, ... ka 10th term kya hai?",["29","32","26","30"],0);
T10("Arithmetic Progressions",2,"Kisi AP ka 5th term 14 aur 8th term 23 hai. Common difference nikaalo.","a + 4d = 14, a + 7d = 23. Ghatao: 3d = 9 → d = 3. Phir a = 14 - 12 = 2.");
T10("Arithmetic Progressions",3,"AP 7, 11, 15, ... ke pehle 20 terms ka sum nikaalo.","a = 7, d = 4, n = 20. S = n/2 [2a + (n - 1)d] = 10 [14 + 76] = 10 × 90 = 900.");
T10("Arithmetic Progressions",4,"Ek seedhi ke 15 steps hain. Pehla step zameen se 10 cm uncha hai aur har agla step pichhle se 5 cm zyada. Sabse upar wale step ki unchaai zameen se kitni hai?","AP: a = 10, d = 5, n = 15. Sum = 15/2 [20 + 14 × 5] = 7.5 × 90 = 675 cm. Yaani 6.75 m.");
T10("Arithmetic Progressions",5,"AP 5, 8, 11, ... ke kitne terms ka sum 440 hoga?","a = 5, d = 3. n/2 [10 + 3(n - 1)] = 440 → n(3n + 7) = 880 → 3n² + 7n - 880 = 0. n = (-7 + √(49 + 10560))/6 = (-7 + 103)/6 = 16. Isliye 16 terms ka sum 440 hoga.");

/* ---------- Triangles ---------- */
T10("Triangles",1,"Do similar triangles ki corresponding sides ka ratio 2:3 hai. Unke areas ka ratio kya hoga?",["4:9","2:3","3:2","8:27"],0);
T10("Triangles",1,"Basic Proportionality Theorem kis condition me lagta hai?",["Triangle ki ek side ke parallel khinchi gayi line par","Circle ke tangent par","Square ke diagonal par","Sirf right triangle me"],0);
T10("Triangles",1,"Pythagoras theorem kis triangle me lagta hai?",["Right angled triangle","Equilateral triangle","Isosceles triangle","Har triangle me"],0);
T10("Triangles",2,"Similar triangles ki do properties likho.","Corresponding angles barabar hote hain, aur corresponding sides ka ratio barabar (proportional) hota hai. Areas ka ratio sides ke ratio ke square ke barabar hota hai.");
T10("Triangles",3,"Triangle ABC me DE || BC hai. AD = 3 cm, DB = 5 cm aur AE = 4.5 cm. EC nikaalo.","BPT se AD/DB = AE/EC → 3/5 = 4.5/EC → EC = (4.5 × 5)/3 = 7.5 cm.");
T10("Triangles",4,"Ek 6 m unche khambhe ki chhaya 4 m lambi hai. Usi samay ek ped ki chhaya 10 m hai. Ped ki unchaai nikaalo.","Dono triangles similar hain (same elevation angle). h/10 = 6/4 → h = 15 m. Ped 15 m uncha hai.");
T10("Triangles",5,"Converse of Pythagoras theorem siddh karo aur ek example do.","Diya hai: BC² = AB² + AC². Ek naya triangle A'B'C' banao jisme A' par 90° ho, A'B' = AB aur A'C' = AC. Pythagoras se B'C'² = AB² + AC² = BC², to B'C' = BC. SSS congruence se dono triangles congruent hain, isliye angle A = 90°. Example: 6, 8, 10 sides wala triangle right angled hai kyunki 100 = 36 + 64.");

/* ---------- Coordinate Geometry ---------- */
T10("Coordinate Geometry",1,"Point (3, -4) kis quadrant me hota hai?",["IV","I","II","III"],0);
T10("Coordinate Geometry",1,"Do points ke beech ki doori ka formula kya hai?",["√((x2 - x1)² + (y2 - y1)²)","(x2 - x1) + (y2 - y1)","√((x2 + x1)² + (y2 + y1)²)","|x2 - x1|"],0);
T10("Coordinate Geometry",1,"(2, 3) aur (4, 7) ka midpoint kya hai?",["(3, 5)","(6, 10)","(2, 4)","(3, 7)"],0);
T10("Coordinate Geometry",2,"(0, 5) aur (-5, 0) ke beech ki doori nikaalo.","d = √((0 + 5)² + (5 - 0)²) = √(25 + 25) = √50 = 5√2 ≈ 7.07 units.");
T10("Coordinate Geometry",3,"Dikhao ki (1, 7), (4, 2), (-1, -1) aur (-4, 4) ek square ke vertices hain.","AB = √(9 + 25) = √34, BC = √(25 + 9) = √34, CD = √(9 + 25) = √34, DA = √(25 + 9) = √34. Chaaron sides barabar. Diagonals: AC = √(4 + 64) = √68, BD = √(64 + 4) = √68, barabar hain. Isliye ye square hai.");
T10("Coordinate Geometry",4,"Ek park ke teen kone A(1, 1), B(5, 1) aur C(5, 4) hain. Chautha kona D nikaalo taaki ABCD ek aayat bane, aur park ka area batao.","Aayat me opposite vertices ke midpoints same hote hain. AC ka midpoint (3, 2.5) = BD ka midpoint. To D = (2×3 - 5, 2×2.5 - 1) = (1, 4). Area = 4 × 3 = 12 square units.");
T10("Coordinate Geometry",5,"Point P(x, y) A(1, 3) aur B(5, 1) se barabar door hai. Dikhao ki 2x - y = 4, aur P(2, 0) ke liye distances verify karo.","PA² = PB² → (x - 1)² + (y - 3)² = (x - 5)² + (y - 1)² → x² - 2x + 1 + y² - 6y + 9 = x² - 10x + 25 + y² - 2y + 1 → 8x - 4y = 16 → 2x - y = 4. P(2, 0) ke liye 4 - 0 = 4, sahi. PA = √(1 + 9) = √10 aur PB = √(9 + 1) = √10, dono barabar.");

/* ---------- Introduction to Trigonometry ---------- */
T10("Introduction to Trigonometry",1,"sin 30° ka value kya hai?",["1/2","√3/2","1/√2","1"],0);
T10("Introduction to Trigonometry",1,"tan 45° ka value kya hai?",["1","0","√3","1/√3"],0);
T10("Introduction to Trigonometry",1,"sin²θ + cos²θ kis ke barabar hai?",["1","0","2","sin 2θ"],0);
T10("Introduction to Trigonometry",2,"Agar sin θ = 3/5 hai to cos θ aur tan θ nikaalo.","sin θ = 3/5, to opposite 3 aur hypotenuse 5. Adjacent = √(25 - 9) = 4. cos θ = 4/5 aur tan θ = 3/4.");
T10("Introduction to Trigonometry",3,"Siddh karo: sin θ/(1 + cos θ) + (1 + cos θ)/sin θ = 2 cosec θ.","LHS = [sin²θ + (1 + cos θ)²] / [sin θ (1 + cos θ)] = [sin²θ + 1 + 2cos θ + cos²θ] / [sin θ (1 + cos θ)] = (2 + 2cos θ) / [sin θ (1 + cos θ)] = 2(1 + cos θ) / [sin θ (1 + cos θ)] = 2/sin θ = 2 cosec θ.");
T10("Introduction to Trigonometry",4,"Ek 10 m lambi seedhi deewar se 6 m door rakhi hai. Seedhi zameen se kitne angle par hai?","cos θ = base/hypotenuse = 6/10 = 3/5 = 0.6. θ = cos⁻¹(0.6) ≈ 53°. Yaani seedhi zameen se lagbhag 53° ke angle par hai.");
T10("Introduction to Trigonometry",5,"Siddh karo: (1 + cot θ - cosec θ)(1 + tan θ + sec θ) = 2.","Pehle bracket ko sin aur cos me likho: (1 + cos/sin - 1/sin) = (sin + cos - 1)/sin. Doosra: (1 + sin/cos + 1/cos) = (cos + sin + 1)/cos. Multiply: [(sin + cos) - 1][(sin + cos) + 1] / (sin θ cos θ) = [(sin + cos)² - 1]/(sin θ cos θ) = [1 + 2 sin θ cos θ - 1]/(sin θ cos θ) = 2 sin θ cos θ/(sin θ cos θ) = 2.");

/* ---------- Some Applications of Trigonometry ---------- */
T10("Some Applications of Trigonometry",1,"45° elevation par 10 m door se ek minar ki unchaai kitni hogi?",["10 m","20 m","5 m","10√3 m"],0);
T10("Some Applications of Trigonometry",1,"Angle of depression kis line se naapa jata hai?",["Horizontal line se neeche","Horizontal line se upar","Vertical line se","Zameen se seedha"],0);
T10("Some Applications of Trigonometry",1,"Agar tan θ = √3 hai to θ kya hai?",["60°","30°","45°","90°"],0);
T10("Some Applications of Trigonometry",2,"Ek 1.5 m uncha ladka minar se 30 m door khada hai. Uska elevation angle 45° hai. Minar ki unchaai nikaalo.","tan 45° = h/30 → h = 30 m (ladke ki aankh ke level se). Minar ki total unchaai = 30 + 1.5 = 31.5 m.");
T10("Some Applications of Trigonometry",3,"Ek hawai jahaz 3000 m ki unchaai par ud raha hai. Zameen par ek point se uska elevation angle 60° hai. Point ki horizontal doori nikaalo.","tan 60° = 3000/d → √3 = 3000/d → d = 3000/√3 = 1000√3 ≈ 1732 m.");
T10("Some Applications of Trigonometry",4,"Ek 20 m unchi building ki chhat se ek car ka angle of depression 30° hai. Car building se kitni door hai?","tan 30° = 20/d → 1/√3 = 20/d → d = 20√3 ≈ 34.6 m.");
T10("Some Applications of Trigonometry",5,"Ek minar ke base se 4 m aur 9 m door do points se minar ke top ka elevation complementary angles hain. Minar ki unchaai nikaalo.","Maano ek angle θ aur doosra 90° - θ. tan θ = h/4 aur tan(90° - θ) = h/9. Kyunki tan θ × tan(90° - θ) = 1, to (h/4)(h/9) = 1 → h² = 36 → h = 6 m.");

/* ---------- Circles ---------- */
T10("Circles",1,"Circle ke tangent aur uske point par radius ke beech ka angle kya hota hai?",["90°","45°","60°","180°"],0);
T10("Circles",1,"Circle ke bahar ek point se kitne tangents khinche ja sakte hain?",["2","1","0","Anant"],0);
T10("Circles",1,"Bahar ke ek point se khinche do tangents ki lambai kaisi hoti hai?",["Barabar","Alag-alag","Parallel","Perpendicular"],0);
T10("Circles",2,"Tangent aur secant me difference likho.","Tangent circle ko sirf ek point par chhooti hai. Secant circle ko do points par kaatti hai. Tangent ka point of contact ek hi hota hai, secant ke do intersection points hote hain.");
T10("Circles",3,"Point P se circle par PA aur PB tangents hain. PA = 8 cm aur OP = 10 cm. Circle ka radius nikaalo.","Tangent point par radius perpendicular hota hai, isliye triangle OAP right angled hai. OA² = OP² - PA² = 100 - 64 = 36 → OA = 6 cm.");
T10("Circles",4,"Ek 5 cm radius wale circle ke centre se 13 cm door ek point se tangent ki lambai nikaalo.","Tangent point par radius perpendicular hota hai: l² = d² - r² = 169 - 25 = 144 → l = 12 cm.");
T10("Circles",5,"Siddh karo ki bahari point se circle par khinchi gayi do tangents ki lambai barabar hoti hai.","Diya: P bahar ka point hai, PA aur PB tangents hain. OA ⊥ PA aur OB ⊥ PB (radius tangent par perpendicular). Triangle OAP aur OBP me OA = OB (same circle ke radius), OP common hai, aur dono right angled hain. RHS congruence se dono triangles congruent hain, isliye PA = PB.");

/* ---------- Areas Related to Circles ---------- */
T10("Areas Related to Circles",1,"Circle ka area ka formula kya hai?",["πr²","2πr","πd","2πr²"],0);
T10("Areas Related to Circles",1,"θ angle wale sector ka area kya hota hai?",["(θ/360) πr²","(θ/180) πr²","2πr","πr²θ"],0);
T10("Areas Related to Circles",1,"14 cm radius wale circle ka circumference kya hai (π = 22/7)?",["88 cm","44 cm","154 cm","176 cm"],0);
T10("Areas Related to Circles",2,"7 cm radius wale circle ka area nikaalo (π = 22/7).","Area = πr² = (22/7) × 49 = 154 cm².");
T10("Areas Related to Circles",3,"10 cm radius wale circle me 90° ke sector ka area nikaalo (π = 3.14).","Area = (θ/360) πr² = (90/360) × 3.14 × 100 = 78.5 cm².");
T10("Areas Related to Circles",4,"Ek bagiche me 21 m radius ka gol ghaas ka maidan hai. Uske beech me 7 m radius ka gol phoolon ka bed hai. Ghaas wale hisse ka area nikaalo (π = 22/7).","Bada area = (22/7) × 441 = 1386 m². Chhota = (22/7) × 49 = 154 m². Ghaas ka area = 1386 - 154 = 1232 m².");
T10("Areas Related to Circles",5,"Ek cycle ke pahiye ki radius 35 cm hai. 500 chakkar me cycle kitni doori tay karegi (km me)?","Ek chakkar me doori = circumference = 2 × (22/7) × 35 = 220 cm. 500 chakkar = 500 × 220 = 110000 cm = 1100 m = 1.1 km.");

/* ---------- Surface Areas and Volumes ---------- */
T10("Surface Areas and Volumes",1,"Cylinder ka curved surface area kya hota hai?",["2πrh","πr²h","2πr²","πrl"],0);
T10("Surface Areas and Volumes",1,"Cone ka volume formula kya hai?",["(1/3) πr²h","πr²h","(4/3) πr³","2πrh"],0);
T10("Surface Areas and Volumes",1,"Sphere ka volume kya hota hai?",["(4/3) πr³","4πr²","πr³","(1/3) πr³"],0);
T10("Surface Areas and Volumes",2,"7 cm radius aur 10 cm unche cylinder ka volume nikaalo (π = 22/7).","Volume = πr²h = (22/7) × 49 × 10 = 1540 cm³.");
T10("Surface Areas and Volumes",3,"12 cm unche aur 5 cm radius wale cone ka volume nikaalo (π = 3.14).","Volume = (1/3) πr²h = (1/3) × 3.14 × 25 × 12 = 314 cm³.");
T10("Surface Areas and Volumes",4,"6 cm side wale ek ghan (cube) me se 2 cm radius ka sabse bada gol goomba (hemisphere) nikaal diya gaya. Bacha hua volume nikaalo (π = 3.14).","Cube ka volume = 6³ = 216 cm³. Hemisphere = (2/3) πr³ = (2/3) × 3.14 × 8 = 16.75 cm³. Bacha hua volume = 216 - 16.75 = 199.25 cm³.");
T10("Surface Areas and Volumes",5,"21 cm unche aur 6 cm radius wale cylinder ko pighla kar 4.2 cm diameter ki goliyan (spheres) banayi gayi hain. Kitni goliyan banengi?","Cylinder ka volume = (22/7) × 36 × 21 = 2376 cm³. Ek goli ka radius 2.1 cm, volume = (4/3)(22/7)(2.1)³ = 38.808 cm³. Goliyan = 2376/38.808 ≈ 61.2. Isliye 61 goliyan banengi.");

/* ---------- Statistics ---------- */
T10("Statistics",1,"Class 0-10 ka class mark kya hai?",["5","10","0","15"],0);
T10("Statistics",1,"Mean ka direct method formula kya hai?",["Σfx / Σf","Σf / Σx","Σx / n²","Σfx"],0);
T10("Statistics",1,"Mode ke formula me kaun sa term aata hai?",["f1 - f0","Mean","Median","Range"],0);
T10("Statistics",2,"Mean aur median me difference likho.","Mean sabhi observations ke sum ko unki ginti se baant kar milta hai aur outliers se prabhavit hota hai. Median observations ko order me rakh kar beech ki value hoti hai aur outliers se kam prabhavit hoti hai.");
T10("Statistics",3,"Data 2, 4, 4, 6, 8 ka mean aur median nikaalo.","Mean = (2 + 4 + 4 + 6 + 8)/5 = 24/5 = 4.8. Order me beech ki value (teesri) = 4, isliye median 4 hai.");
T10("Statistics",4,"Class 0-10: 5 students, 10-20: 8, 20-30: 12, 30-40: 5. Mean nikaalo.","Class marks: 5, 15, 25, 35. Σf = 30. fx = 25, 120, 300, 175 → Σfx = 620. Mean = 620/30 ≈ 20.67.");
T10("Statistics",5,"Data: 0-10: 4, 10-20: 6, 20-30: 10, 30-40: 8, 40-50: 2. Median nikaalo.","Σf = 30, isliye median n/2 = 15th observation hoga. Cumulative frequency: 4, 10, 20, 28, 30. Median class 20-30 hai (cf 10 se 20). Median = 20 + [(15 - 10)/10] × 10 = 25.");

/* ---------- Probability ---------- */
T10("Probability",1,"Ek dice phenkne par 6 aane ki probability kya hai?",["1/6","1/3","1/2","6"],0);
T10("Probability",1,"Probability ki value kis range me hoti hai?",["0 se 1","-1 se 1","0 se 100","1 se 10"],0);
T10("Probability",1,"Ek sikka do baar uchhalne par do head aane ki probability kya hai?",["1/4","1/2","1/3","2/4"],0);
T10("Probability",2,"Ek thaili me 3 laal aur 5 neeli gend hain. Laal gend nikalne ki probability nikaalo.","Total gend = 8, laal = 3. Probability = 3/8.");
T10("Probability",3,"52 patton ke deck se ek card nikaala gaya. Uske face card hone ki probability nikaalo.","Face cards = 12 (4 ace nahi, J, Q, K har suit me 3). Probability = 12/52 = 3/13.");
T10("Probability",4,"Ek dabbe me 1 se 20 tak numbered tickets hain. Ek ticket nikaala gaya. (i) even number, (ii) 3 ka multiple aane ki probability nikaalo.","Total 20 tickets. Even numbers 10 hain, isliye probability = 10/20 = 1/2. 3 ke multiples: 3, 6, 9, 12, 15, 18 = 6, isliye probability = 6/20 = 3/10.");
T10("Probability",5,"Do dice ek saath phenke jaate hain. (i) sum 7, (ii) sum 11, (iii) sum 12 aane ki probability nikaalo.","Total outcomes = 36. Sum 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6 → 6/36 = 1/6. Sum 11: (5,6),(6,5) = 2 → 2/36 = 1/18. Sum 12: (6,6) = 1 → 1/36.");
