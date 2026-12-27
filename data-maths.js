/* CBSE Class 12 Mathematics question bank. m = marks, a = answer (index for MCQ). */
window.QB = window.QB || [];
var M = function(ch,m,q,o,a){ var x={s:"maths",ch:ch,m:m,q:q}; if(Array.isArray(o)){x.o=o;x.a=a;} else {x.a=o;} window.QB.push(x); };

M("Relations and Functions",1,"Set A me 2 elements aur set B me 3 elements hain. A se B tak kitne relations ban sakte hain?",["64","32","9","6"],0);
M("Relations and Functions",1,"f: R → R, f(x) = x² kaisa function hai?",["Na one-one na onto","One-one aur onto dono","One-one par onto nahi","Onto par one-one nahi"],0);
M("Relations and Functions",1,"Relation R = {(1,2),(2,3)} ka domain kya hai?",["{1,2}","{2,3}","{1,2,3}","{1,3}"],0);
M("Relations and Functions",2,"Siddh karo ki f(x) = 2x + 3 ek one-one function hai.","Maano f(x₁) = f(x₂) → 2x₁ + 3 = 2x₂ + 3 → x₁ = x₂. Isliye f one-one hai.");
M("Relations and Functions",2,"Set {1,2,3} se {1,2,3,4} tak kitne one-one functions ban sakte hain?","4P3 = 4 × 3 × 2 = 24.");
M("Relations and Functions",3,"A = R - {3} par f(x) = 2x/(x-3) liya gaya hai. Dikhao ki f one-one hai.","f(x₁) = f(x₂) → 2x₁/(x₁-3) = 2x₂/(x₂-3) → x₁x₂ - 3x₁ = x₁x₂ - 3x₂ → x₁ = x₂. Isliye one-one.");
M("Relations and Functions",5,"f(x) = (4x+3)/(6x-4) ka inverse nikaalo aur dikhao ki f⁻¹ = f.","y = (4x+3)/(6x-4) → 6xy - 4y = 4x + 3 → x(6y-4) = 4y+3 → x = (4y+3)/(6y-4). To f⁻¹(y) = (4y+3)/(6y-4), jo f hi hai.");

M("Inverse Trigonometric Functions",1,"sin⁻¹(1/2) ka principal value kya hai?",["π/6","π/3","5π/6","π/2"],0);
M("Inverse Trigonometric Functions",1,"tan⁻¹1 + tan⁻¹2 + tan⁻¹3 ka value kya hai?",["π","π/2","π/4","0"],0);
M("Inverse Trigonometric Functions",1,"cos⁻¹(-1/2) ka principal value kya hai?",["2π/3","π/3","π/6","5π/6"],0);
M("Inverse Trigonometric Functions",2,"sin⁻¹(sin 2π/3) ka value nikaalo.","sin(2π/3) = sin(π/3) = √3/2, aur π/3 principal range me hai, to answer π/3.");
M("Inverse Trigonometric Functions",2,"tan⁻¹(1/2) + tan⁻¹(1/3) ka value nikaalo.","tan⁻¹[(1/2 + 1/3)/(1 - 1/6)] = tan⁻¹[(5/6)/(5/6)] = tan⁻¹1 = π/4.");
M("Inverse Trigonometric Functions",3,"Siddh karo: tan⁻¹(1/2) + tan⁻¹(1/3) = π/4.","Formula tan⁻¹x + tan⁻¹y = tan⁻¹[(x+y)/(1-xy)] lagao: (1/2+1/3)/(1-1/6) = 1, to tan⁻¹1 = π/4.");
M("Inverse Trigonometric Functions",5,"Siddh karo: sin⁻¹(3/5) + sin⁻¹(8/17) = sin⁻¹(77/85).","sin A = 3/5, cos A = 4/5; sin B = 8/17, cos B = 15/17. sin(A+B) = (3/5)(15/17) + (4/5)(8/17) = 45/85 + 32/85 = 77/85.");

M("Matrices",1,"Agar A ek 3 × 3 symmetric matrix hai to A ka transpose kya hoga?",["A","-A","A⁻¹","0"],0);
M("Matrices",1,"(AB) ka transpose kis ke barabar hota hai?",["B'A'","A'B'","AB","BA"],0);
M("Matrices",1,"3 × 4 order wali matrix me kitne elements hote hain?",["12","7","9","16"],0);
M("Matrices",2,"A = [[1,2],[3,4]] ho to A + A' nikaalo.","A' = [[1,3],[2,4]], to A + A' = [[2,5],[5,8]].");
M("Matrices",2,"A = [[2,1],[3,4]] ho to |A| nikaalo.","|A| = 2×4 - 1×3 = 8 - 3 = 5.");
M("Matrices",3,"A = [[1,2],[4,3]] ho to A² nikaalo.","A² = [[1+8, 2+6],[4+12, 8+9]] = [[9,8],[16,17]].");
M("Matrices",5,"A = [[2,3],[1,2]]. Dikhao ki A² - 4A + I = 0 aur isse A⁻¹ nikaalo.","A² = [[7,12],[4,7]], 4A = [[8,12],[4,8]], to A² - 4A + I = [[0,0],[0,0]]. Isse A⁻¹ = 4I - A = [[2,-3],[-1,2]].");

M("Determinants",1,"3 × 3 matrix A ke liye |adj A| kis ke barabar hai?",["|A|²","|A|","|A|³","1/|A|"],0);
M("Determinants",1,"Agar 3 × 3 matrix A ka |A| = 5 ho to |2A| kitna hoga?",["40","10","20","5"],0);
M("Determinants",1,"[[1,2],[3,4]] ka determinant kya hai?",["-2","2","10","-10"],0);
M("Determinants",2,"Determinant nikaalo: [[2,3],[4,5]].","2×5 - 3×4 = 10 - 12 = -2.");
M("Determinants",2,"Agar [[x,2],[3,x]] = 4 ho to x ki value nikaalo.","x² - 6 = 4 → x² = 10 → x = ±√10.");
M("Determinants",3,"Siddh karo ki jis determinant ki koi do rows barabar hain wo zero hota hai.","Row interchange karne par determinant ka sign badalta hai, par barabar rows me interchange se matrix wahi rehta hai. To D = -D → 2D = 0 → D = 0.");
M("Determinants",5,"Matrix method se solve karo: x + 2y = 5, 2x + 3y = 8.","A = [[1,2],[2,3]], |A| = -1, A⁻¹ = [[-3,2],[2,-1]]. [x,y] = A⁻¹[5,8] = [1,2]. To x = 1, y = 2.");

M("Continuity and Differentiability",1,"sin(x²) ka derivative kya hai?",["2x cos(x²)","cos(x²)","2x sin(x²)","x² cos(x²)"],0);
M("Continuity and Differentiability",1,"log(sin x) ka derivative kya hai?",["cot x","tan x","1/sin x","cos x"],0);
M("Continuity and Differentiability",1,"Agar f, x = a par continuous hai to lim(x→a) f(x) kis ke barabar hai?",["f(a)","0","∞","f'(a)"],0);
M("Continuity and Differentiability",2,"f(x) = |x| ki x = 0 par continuity check karo.","Left limit = 0, right limit = 0, f(0) = 0. Teeno barabar hain, isliye f x = 0 par continuous hai.");
M("Continuity and Differentiability",2,"y = x^x ka derivative nikaalo.","log y = x log x → (1/y)dy/dx = log x + 1 → dy/dx = x^x(1 + log x).");
M("Continuity and Differentiability",3,"x² + y² = 25 se dy/dx nikaalo.","2x + 2y(dy/dx) = 0 → dy/dx = -x/y.");
M("Continuity and Differentiability",5,"f(x) = x² - 4x + 3 par [1,3] me Rolle ka theorem verify karo.","f continuous aur differentiable hai, f(1) = f(3) = 0. f'(c) = 2c - 4 = 0 → c = 2, jo (1,3) me hai. Theorem verified.");

M("Application of Derivatives",1,"y = x² ke (2,4) par tangent ka slope kya hai?",["4","2","8","1"],0);
M("Application of Derivatives",1,"f(x) = x³ - 3x ka local maximum kis point par hai?",["x = -1","x = 1","x = 0","x = 3"],0);
M("Application of Derivatives",1,"Agar f'(x) > 0 kisi interval me ho to us interval me f kaisa hota hai?",["Increasing","Decreasing","Constant","Maximum"],0);
M("Application of Derivatives",2,"f(x) = x² - 4x + 6 kis interval me increasing hai?","f'(x) = 2x - 4 > 0 → x > 2. To (2, ∞) par increasing.");
M("Application of Derivatives",2,"x³ - 3x² + 1 ke critical points nikaalo.","f'(x) = 3x² - 6x = 3x(x-2) = 0 → x = 0 aur x = 2.");
M("Application of Derivatives",3,"f(x) = x³ - 3x² + 1 ke local maximum aur minimum ki values nikaalo.","f(0) = 1 local maximum, f(2) = 8 - 12 + 1 = -3 local minimum.");
M("Application of Derivatives",5,"36 cm lambi taar se ek aayat banaya jata hai. Uska maximum area nikaalo.","2(l+b) = 36 → l+b = 18. Area A = l(18-l), dA/dl = 18 - 2l = 0 → l = 9, b = 9. Maximum area = 81 cm².");

M("Integrals",1,"∫(1/x) dx kya hai?",["log|x| + C","1/x² + C","x log x + C","-1/x² + C"],0);
M("Integrals",1,"∫sin x dx kya hai?",["-cos x + C","cos x + C","sin x + C","-sin x + C"],0);
M("Integrals",1,"∫dx/(1 + x²) kya hai?",["tan⁻¹x + C","log(1+x²) + C","sin⁻¹x + C","1/(1+x²) + C"],0);
M("Integrals",2,"∫(2x + 3) dx nikaalo.","x² + 3x + C.");
M("Integrals",2,"∫dx/(x² + 4) nikaalo.","(1/2)tan⁻¹(x/2) + C.");
M("Integrals",3,"∫x e^x dx nikaalo (by parts).","u = x, dv = e^x dx → x e^x - ∫e^x dx = (x - 1)e^x + C.");
M("Integrals",5,"Evaluate karo: ∫₀^(π/2) sin x/(1 + cos²x) dx.","cos x = t, -sin x dx = dt. Limits 1 se 0: ∫₀¹ dt/(1+t²) = [tan⁻¹t]₀¹ = π/4.");

M("Application of Integrals",1,"Circle x² + y² = a² se ghire kshetra ka area kya hai?",["πa²","2πa","πa²/2","4πa²"],0);
M("Application of Integrals",1,"y = x², x-axis aur x = 0 se x = 1 ke beech ka area kitna hai?",["1/3","1/2","1","2/3"],0);
M("Application of Integrals",1,"y = x², x-axis, x = 0 se x = 2 ke beech ka area kitna hai?",["8/3","4","2","16/3"],0);
M("Application of Integrals",2,"y = x² aur x-axis ke beech x = 0 se x = 2 tak ka area nikaalo.","∫₀² x² dx = [x³/3]₀² = 8/3 square units.");
M("Application of Integrals",2,"x² + y² = 9 se ghire region ka area nikaalo.","πr² = π × 9 = 9π square units.");
M("Application of Integrals",3,"y² = 4x aur x = 3 ke beech ka area nikaalo (first quadrant).","y = 2√x, area = ∫₀³ 2√x dx = [4/3 x^(3/2)]₀³ = 4√3 square units.");
M("Application of Integrals",5,"y² = 4x aur x² = 4y ke beech ka area nikaalo.","Intersection (0,0) aur (4,4). Area = ∫₀⁴(2√x - x²/4)dx = [4/3 x^(3/2) - x³/12]₀⁴ = 32/3 - 16/3 = 16/3 square units.");

M("Differential Equations",1,"(d²y/dx²)³ + (dy/dx)² = 0 ka order kya hai?",["2","3","1","5"],0);
M("Differential Equations",1,"dy/dx + y = e^x ka integrating factor kya hai?",["e^x","e^-x","x","log x"],0);
M("Differential Equations",1,"dy/dx = (1+y²)/(1+x²) ka general solution kya hai?",["tan⁻¹y = tan⁻¹x + C","y = x + C","log y = log x + C","y² = x² + C"],0);
M("Differential Equations",2,"dy/dx = (1+y²)/(1+x²) ko solve karo.","dy/(1+y²) = dx/(1+x²) → tan⁻¹y = tan⁻¹x + C.");
M("Differential Equations",2,"dy/dx + 2y = e^-x ko solve karo.","IF = e^(2x): y e^(2x) = ∫e^x dx = e^x + C → y = e^-x + C e^(-2x).");
M("Differential Equations",3,"dy/dx - y/x = x² ko solve karo.","IF = e^(-∫dx/x) = 1/x. y/x = ∫x dx = x²/2 + C → y = x³/2 + Cx.");
M("Differential Equations",5,"Ek differential equation ka order aur degree nikaalo: (dy/dx)³ + 2y = x², aur uski family batao.","Order 1, degree 3. Ye first order ODE hai, solution me ek arbitrary constant hoga.");

M("Vector Algebra",1,"Vector 2i + 3j + 6k ke along unit vector kya hai?",["(2i+3j+6k)/7","(2i+3j+6k)/11","2i+3j+6k","(i+j+k)/3"],0);
M("Vector Algebra",1,"Agar a·b = 0 ho to a aur b kaisa relation rakhte hain?",["Perpendicular","Parallel","Equal","Opposite"],0);
M("Vector Algebra",1,"|a × b| kis ke barabar hai?",["|a||b| sin θ","|a||b| cos θ","a·b","|a| + |b|"],0);
M("Vector Algebra",2,"a = i + j, b = i - j. a·b nikaalo.","1×1 + 1×(-1) = 0, to vectors perpendicular hain.");
M("Vector Algebra",2,"a = 2i + 3j, b = i + j. a ka b par projection nikaalo.","a·b = 5, |b| = √2, projection = 5/√2.");
M("Vector Algebra",3,"Teen points A(1,2,3), B(2,-1,4), C(4,5,-1) se banne wale triangle ka area nikaalo.","AB = (1,-3,1), AC = (3,3,-4). AB × AC = (9,7,12). Area = ½√(81+49+144) = ½√274.");

M("Three Dimensional Geometry",1,"Points (1,2,3) aur (4,5,6) ko milane wali line ke direction ratios kya hain?",["(3,3,3)","(5,7,9)","(1,1,1)","(-3,-3,-3)"],0);
M("Three Dimensional Geometry",1,"x-axis ke direction cosines kya hain?",["(1,0,0)","(0,1,0)","(0,0,1)","(1,1,1)"],0);
M("Three Dimensional Geometry",1,"Point (1,2,3) ki plane 2x - 3y + 6z - 14 = 0 se doori kitni hai?",["0","1","2","7"],0);
M("Three Dimensional Geometry",2,"Lines jinke direction ratios (1,2,2) aur (2,-1,2) hain, unke beech ka angle nikaalo.","cos θ = (2 - 2 + 4)/(3×3) = 4/9 → θ = cos⁻¹(4/9).");
M("Three Dimensional Geometry",2,"Point (1,2,3) se guzarne wali aur normal (2,-1,2) wali plane ka equation likho.","2(x-1) - 1(y-2) + 2(z-3) = 0 → 2x - y + 2z = 6.");
M("Three Dimensional Geometry",3,"Point (2,1,-1) ki plane 3x - 4y + 12z = 3 se doori nikaalo.","d = |6 - 4 - 12 - 3|/√(9+16+144) = 13/13 = 1 unit.");

M("Linear Programming",1,"Linear programming me feasible region kaisa hota hai?",["Convex","Concave","Circle","Always unbounded"],0);
M("Linear Programming",1,"Objective function kis type ka hota hai?",["Linear","Quadratic","Cubic","Exponential"],0);
M("Linear Programming",1,"Optimal solution (agar exist kare) kahan milta hai?",["Feasible region ke corner points par","Region ke centre par","Origin par hamesha","Kisi bhi point par"],0);
M("Linear Programming",2,"Feasible region aur optimal solution ko define karo.","Feasible region: saari constraints ko satisfy karne wale points ka set. Optimal solution: jis point par objective function ka max ya min milta hai.");
M("Linear Programming",2,"Maximise Z = 3x + 2y subject to x + y ≤ 4, x ≥ 0, y ≥ 0. Maximum value batao.","Corner points (0,0), (4,0), (0,4): Z = 0, 12, 8. Maximum 12 at (4,0).");
M("Linear Programming",3,"Maximise Z = 3x + 2y subject to x + y ≤ 4, x ≤ 2, x ≥ 0, y ≥ 0.","Corner points (0,0), (2,0), (2,2), (0,4): Z = 0, 6, 10, 8. Maximum 10 at (2,2).");
M("Linear Programming",5,"Maximise Z = 5x + 3y subject to 2x + y ≤ 10, x + 3y ≤ 15, x, y ≥ 0.","Corner points (0,0), (5,0), (3,4), (0,5): Z = 0, 25, 27, 15. Maximum 27 at (3,4).");

M("Probability",1,"Conditional probability P(A|B) ka formula kya hai?",["P(A∩B)/P(B)","P(A∩B)/P(A)","P(A)P(B)","P(A∪B)/P(B)"],0);
M("Probability",1,"Do dice phenkne par sum 7 aane ki probability kitni hai?",["1/6","1/12","7/36","1/9"],0);
M("Probability",1,"Agar A aur B independent hain to P(A∩B) kya hoga?",["P(A)P(B)","P(A)+P(B)","0","P(A|B)"],0);
M("Probability",2,"P(A) = 0.3, P(B) = 0.6 aur A, B independent hain. P(A∪B) nikaalo.","0.3 + 0.6 - 0.3×0.6 = 0.9 - 0.18 = 0.72.");
M("Probability",2,"Ek fair coin 3 baar uchhala jata hai. Exactly 2 heads aane ki probability nikaalo.","3C2 (1/2)²(1/2) = 3/8.");
M("Probability",3,"Urn I me 2 white 3 red, Urn II me 3 white 2 red hain. Ek urn chun kar ek ball nikala, wo white nikla. P(Urn I | white) nikaalo.","P(W) = ½(2/5) + ½(3/5) = ½. P(I|W) = (½ × 2/5)/½ = 2/5 = 0.4.");
M("Probability",5,"Bayes theorem se solve karo: Box A me 3 white 2 black, Box B me 2 white 4 black. Ek box chun kar white ball nikli. Probability ki wo Box A se aayi.","P(W) = ½(3/5) + ½(2/6) = 0.3 + 0.1667 = 7/15. P(A|W) = (3/10)/(7/15) = 9/14 ≈ 0.643.");

M("Matrices",4,"Case study: Ek dukaan do products bechti hai. Matrix P = [[20, 30],[40, 50]] me rows shops aur columns products ki daily sale hai, aur rate matrix R = [[10],[15]] hai (₹ me). (i) Sales ka total revenue matrix kya hoga? (ii) Shop 1 ka total revenue nikaalo.","(i) P × R = [[20×10 + 30×15],[40×10 + 50×15]] = [[650],[1150]]. (ii) Shop 1 ka revenue ₹650.");
M("Probability",4,"Case study: Ek test me kisi bimari ke hone ki probability 0.01 hai. Test positive aane ki probability bimari hone par 0.9 aur na hone par 0.02 hai. (i) Bayes theorem likho. (ii) Test positive aane ki total probability?","(i) P(A|B) = P(B|A)P(A)/P(B). (ii) P(+) = 0.9×0.01 + 0.02×0.99 = 0.009 + 0.0198 = 0.0288.");

M("Application of Derivatives",4,"Case study: Ek company ke x units banane par total cost C(x) = 0.005x³ - 0.02x² + 30x + 5000 rupaye hai. (i) marginal cost kaise nikaalenge? (ii) x = 100 par marginal cost batao. (iii) marginal cost ka matlab kya hai?","(i) C'(x) = 0.015x² - 0.04x + 30. (ii) C'(100) = 150 - 4 + 30 = 176 rupaye per unit. (iii) Marginal cost ek extra unit banane ka lagbhag kharch batata hai.");
