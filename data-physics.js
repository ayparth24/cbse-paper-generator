/* CBSE Class 12 Physics question bank. m = marks, a = answer (index for MCQ). */
window.QB = window.QB || [];
var P = function(ch,m,q,o,a){ var x={s:"phy",ch:ch,m:m,q:q}; if(Array.isArray(o)){x.o=o;x.a=a;} else {x.a=o;} window.QB.push(x); };

P("Electric Charges and Fields",1,"Do barabar aur opposite point charges +q aur -q ke beech ke midpoint par net electric field kitna hota hai?",["Zero","kq/a², +q ki taraf","2kq/a², -q ki taraf","kq/4a², +q ki taraf"],2);
P("Electric Charges and Fields",1,"Ek charge q cube ke centre par rakha hai. Cube ke ek face se nikalne wala electric flux kitna hai?",["q/ε₀","q/6ε₀","q/3ε₀","Zero"],1);
P("Electric Charges and Fields",1,"Electric flux ka SI unit kya hai?",["N C⁻¹","N m² C⁻¹","N m C⁻¹","C m⁻²"],1);
P("Electric Charges and Fields",2,"Electric dipole moment ko define karo aur iska SI unit likho.","p = q × 2a, direction -q se +q ki taraf. SI unit coulomb metre (C m).");
P("Electric Charges and Fields",2,"Static electric field lines closed loops kyun nahi banati?","Electrostatic field conservative hai, closed loop par net work zero hota hai. Closed field line ka matlab hota ki loop par work non-zero, jo contradiction hai.");
P("Electric Charges and Fields",3,"Electric dipole ke axial point par electric field ka expression derive karo (r >> a ke liye).","E = (1/4πε₀) × 2pr/(r² - a²)². Short dipole ke liye E ≈ 2kp/r³, direction dipole moment ke along.");
P("Electric Charges and Fields",3,"Gauss law ka statement likho aur infinite plane sheet of charge ke paas electric field nikaalo.","Gauss law: closed surface se net flux = q_enclosed/ε₀. Plane sheet ke liye pillbox lene par 2EA = σA/ε₀, to E = σ/2ε₀, sheet ke perpendicular dono taraf.");
P("Electric Charges and Fields",5,"Gauss law se uniformly charged thin spherical shell ke liye electric field nikaalo: (i) shell ke andar, (ii) shell ke bahar. E vs r ka graph bhi banao.","Andar (r < R): q_enclosed = 0 to E = 0. Bahar (r ≥ R): E = kQ/r². Graph: andar zero, r = R par maximum kQ/R², phir 1/r² ki tarah girta hai.");
P("Electric Charges and Fields",5,"Do point charges +4 µC aur -4 µC 0.2 m door hain. (i) dipole moment, (ii) unke beech ke midpoint par electric field nikaalo.","p = q × 2a = 4×10⁻⁶ × 0.2 = 8×10⁻⁷ C m. Midpoint par E = 2kq/a² = 2×9×10⁹×4×10⁻⁶/0.01 = 7.2×10⁶ N/C, -q ki taraf.");

P("Electrostatic Potential and Capacitance",1,"Equipotential surface par charge ko move karne me kiya gaya work kitna hota hai?",["Zero","Maximum","Negative","Distance par depend karta hai"],0);
P("Electrostatic Potential and Capacitance",1,"Capacitor me stored energy ka expression kaunsa hai?",["Q/2C","Q²/2C","Q²C/2","2C/Q²"],1);
P("Electrostatic Potential and Capacitance",1,"Dielectric constant K wali slab parallel plate capacitor ke andar daalne par capacitance kya ho jati hai?",["K guna","1/K guna","Wahi rehti hai","K² guna"],0);
P("Electrostatic Potential and Capacitance",2,"Equipotential surface kya hoti hai? Iski ek property likho.","Jis surface ke har point par electric potential barabar ho. Field lines is surface ke perpendicular hoti hain, isliye surface par charge move karne me work zero.");
P("Electrostatic Potential and Capacitance",2,"2 µF aur 3 µF ke do capacitors series me jode gaye hain. Equivalent capacitance nikaalo.","1/C = 1/2 + 1/3 = 5/6, to C = 1.2 µF.");
P("Electrostatic Potential and Capacitance",3,"Parallel plate capacitor ki capacitance ka expression derive karo. Dielectric slab daalne par kya change hota hai?","Plates par +Q aur -Q, field E = σ/ε₀ = Q/(ε₀A), V = Ed = Qd/(ε₀A), to C = ε₀A/d. Dielectric bharne par C = Kε₀A/d, yaani K guna.");
P("Electrostatic Potential and Capacitance",3,"Charge q ko zero potential se V tak charge karne me kitna work hota hai? Energy ka expression nikaalo.","dW = V dq = (q/C)dq. Integrate karne par W = Q²/2C = ½CV² = ½QV.");
P("Electrostatic Potential and Capacitance",5,"Dielectric slab insert karne par capacitance, charge, potential aur energy par kya asar hota hai? Battery connected aur battery disconnected, dono case samjhao.","Battery connected (V constant): C K guna, Q K guna, energy ½CV² K guna. Battery disconnected (Q constant): C K guna, V 1/K guna, energy Q²/2C 1/K guna.");
P("Electrostatic Potential and Capacitance",5,"Ek isolated charged sphere ki capacitance derive karo aur parallel plate capacitor ki energy density ka expression nikaalo.","Isolated sphere: V = kQ/R, to C = Q/V = 4πε₀R. Energy density u = energy/volume = ½ε₀E².");

P("Current Electricity",1,"Drift velocity v_d, current I aur cross-section A ke beech ka relation kaunsa hai?",["I = neAv_d","I = neA/v_d","I = nA/ev_d","I = eAv_d/n"],0);
P("Current Electricity",1,"Metallic conductor ka temperature badhane par uski resistance kya hoti hai?",["Badh jati hai","Ghat jati hai","Wahi rehti hai","Pehle ghatti phir badhti hai"],0);
P("Current Electricity",1,"Kirchhoff ka junction rule kis conservation law par based hai?",["Charge conservation","Energy conservation","Momentum conservation","Mass conservation"],0);
P("Current Electricity",2,"Resistivity ka SI unit kya hai aur ye kin cheezon par depend karti hai?","SI unit ohm metre (Ω m). Ye material aur temperature par depend karti hai, conductor ki length ya area par nahi.");
P("Current Electricity",2,"4 Ω aur 6 Ω ke do resistors parallel me jode gaye hain. Equivalent resistance nikaalo.","1/R = 1/4 + 1/6 = 5/12, to R = 2.4 Ω.");
P("Current Electricity",3,"Ohm ka law likho. V-I graph se resistance kaise nikaalte hain?","Constant temperature par V ∝ I, yaani V = IR. V-I graph ka slope resistance deta hai (R = V/I).");
P("Current Electricity",3,"Ek cell jiska emf ε aur internal resistance r hai, R se connected hai. Terminal potential difference ka expression derive karo.","I = ε/(R + r), terminal voltage V = IR = ε - Ir. Isse V < ε hota hai jab current flow ho raha ho.");
P("Current Electricity",5,"Wheatstone bridge ka principle likho aur balance condition derive karo.","Four resistances P, Q, R, S bridge ki tarah lage hain, beech me galvanometer. Balance par galvanometer me current zero: P/Q = R/S. Derivation: dono branches ka potential same rakhne se ye ratio milta hai.");
P("Current Electricity",5,"Metre bridge me 10 Ω resistance left gap me hai aur balance point 40 cm par milta hai. Unknown resistance nikaalo.","Balance par R/S = l/(100 - l), to 10/S = 40/60, S = 10 × 60/40 = 15 Ω.");

P("Moving Charges and Magnetism",1,"Ek straight current-carrying wire se r door par magnetic field kitna hota hai?",["μ₀I/2πr","μ₀I/4πr","μ₀I/2r²","μ₀Ir/2π"],0);
P("Moving Charges and Magnetism",1,"Charged particle uniform magnetic field ke perpendicular move kare to uska path kaisa hota hai?",["Circle","Straight line","Parabola","Ellipse"],0);
P("Moving Charges and Magnetism",1,"Cyclotron in me se kis particle ko accelerate nahi kar sakta?",["Proton","Alpha particle","Neutron","Deuteron"],2);
P("Moving Charges and Magnetism",2,"Ampere ka circuital law likho.","∮B·dl = μ₀I_enclosed, yaani closed loop ke along B ka line integral us loop se guzarne wale net current ke μ₀ guna ke barabar hota hai.");
P("Moving Charges and Magnetism",2,"Moving coil galvanometer ki sensitivity kaise badhayi ja sakti hai?","Sensitivity = NAB/k. Turns N badhao, coil ka area A badhao, ya restoring torque per unit twist k ghatao (spring patli karo).");
P("Moving Charges and Magnetism",3,"Biot-Savart law se ek lambi straight current-carrying conductor ke paas magnetic field ka expression nikaalo.","dB = (μ₀/4π)(I dl sinθ)/r². Conductor ke perpendicular distance r par integrate karne se B = μ₀I/2πr, direction right-hand thumb rule se.");
P("Moving Charges and Magnetism",3,"Lorentz force likho aur velocity selector ka principle samjhao.","F = q(E + v × B). Velocity selector me E aur B perpendicular hote hain; jab qE = qvB, yaani v = E/B, tab particle bina deflect hue nikalta hai.");
P("Moving Charges and Magnetism",5,"Moving coil galvanometer ka construction aur working likho. Ammeter aur voltmeter me ise kaise convert karte hain?","Coil N turns, area A, field B me latki hai; current se torque NIAB, spring se restoring torque kφ. Balance par φ = (NAB/k)I, to deflection current ke proportional. Ammeter: parallel me chhota shunt resistance. Voltmeter: series me bada resistance.");
P("Moving Charges and Magnetism",5,"Ampere circuital law se ek lambi solenoid ke andar magnetic field ka expression derive karo.","Rectangular Ampere loop se: B × l = μ₀ × n l I, to B = μ₀nI. Solenoid ke andar field uniform hota hai aur bahar lagbhag zero.");

P("Magnetism and Matter",1,"In me se kaunsa material magnetic field se weakly repel hota hai?",["Diamagnetic","Paramagnetic","Ferromagnetic","Antiferromagnetic"],0);
P("Magnetism and Matter",1,"Diamagnetic material ki magnetic susceptibility kaisi hoti hai?",["Chhoti aur negative","Chhoti aur positive","Badi aur positive","Zero"],0);
P("Magnetism and Matter",1,"Earth ke field ka horizontal component B_H aur dip angle δ ho to total field B kya hoga?",["B_H cos δ","B_H / cos δ","B_H sin δ","B_H tan δ"],1);
P("Magnetism and Matter",2,"Curie law likho.","Paramagnetic material ke liye susceptibility χ ∝ 1/T, yaani temperature badhne par magnetism ghat jati hai.");
P("Magnetism and Matter",2,"Hysteresis loop ka area kya darshata hai?","Ek complete magnetisation cycle me material ke per unit volume hone wala energy loss (heat) darshata hai.");
P("Magnetism and Matter",3,"Bar magnet ko uniform magnetic field me rakhne par torque aur potential energy ka expression likho.","τ = mB sinθ, direction m × B ke along. Potential energy U = -mB cosθ, minimum -mB jab magnet field ke along ho.");
P("Magnetism and Matter",3,"Magnetic field lines ki teen properties likho.","Ye closed loops banati hain (magnet ke andar S se N), bahar N se S, ek doosre ko kabhi cross nahi karti, aur jahan lines dense hoti hain wahan field strong hota hai.");
P("Magnetism and Matter",5,"Short bar magnet ke axial aur equatorial position par magnetic field ka expression nikaalo aur ratio batao.","Axial: B = μ₀ 2m/(4π r³), equator ke along. Equatorial: B = μ₀ m/(4π r³), magnet ke opposite. Ratio axial : equatorial = 2 : 1.");

P("Electromagnetic Induction",1,"Faraday ka law of induction ka expression kaunsa hai?",["ε = -dΦ/dt","ε = Φ/t²","ε = dΦ/dx","ε = -Φ dt"],0);
P("Electromagnetic Induction",1,"Lenz ka law kis conservation law ka result hai?",["Energy conservation","Charge conservation","Momentum conservation","Mass conservation"],0);
P("Electromagnetic Induction",1,"Self inductance ka SI unit kya hai?",["Henry","Weber","Tesla","Farad"],0);
P("Electromagnetic Induction",2,"Eddy currents kya hote hain? Inka ek use likho.","Badle hue magnetic flux se bulk conductor ke andar induced circulating currents. Induction furnace aur magnetic braking me kaam aate hain; energy loss ki tarah nuksan bhi karte hain.");
P("Electromagnetic Induction",2,"Mutual inductance ko define karo.","Do coils me se ek me current I₁ badalne par doosri me flux Φ₂ = M I₁. M mutual inductance hai, unit henry.");
P("Electromagnetic Induction",3,"Motional emf ka expression derive karo jab ek rod uniform magnetic field me v speed se move karti hai.","Rod ke free electrons par force qvB, rod ki length l par emf ε = Blv. Direction Fleming ke right-hand rule se milti hai.");
P("Electromagnetic Induction",3,"AC generator ka principle aur emf ka expression likho.","Coil uniform B me ω se ghoomti hai, flux Φ = NBA cos ωt, to ε = NBAω sin ωt. Ye sinusoidal alternating emf hai.");
P("Electromagnetic Induction",5,"Lambi solenoid ki self inductance derive karo aur stored energy ka expression nikaalo.","Solenoid me B = μ₀nI, flux linkage NΦ = (nl)(μ₀nI)(A) = μ₀n²AlI, to L = μ₀n²Al. Energy U = ½LI².");

P("Alternating Current",1,"Pure inductor me current voltage se kaisa rehta hai?",["π/2 lag karta hai","π/2 lead karta hai","In phase","π lag karta hai"],0);
P("Alternating Current",1,"Series LCR circuit me resonance par impedance kitna hota hai?",["Minimum, R ke barabar","Maximum, XL + XC","Zero","Infinity"],0);
P("Alternating Current",1,"Sine wave ka RMS value peak value ka kitna hota hai?",["1/√2 guna","√2 guna","2 guna","1/2 guna"],0);
P("Alternating Current",2,"Power factor kya hai? Wattless current kya hota hai?","Power factor = cos φ = R/Z. Jab circuit purely inductive ya capacitive ho (φ = 90°), average power zero hoti hai; current ko wattless current kehte hain.");
P("Alternating Current",2,"Transformer ka principle likho. Step-up transformer me turns ratio kaisa hota hai?","Mutual induction par based. Step-up me secondary turns primary se zyada: Vs/Vp = Ns/Np > 1.");
P("Alternating Current",3,"Series LCR circuit ka phasor diagram banao aur impedance ka expression nikaalo.","VL aur VC opposite hote hain, resultant (VL - VC). Isse Z = √(R² + (XL - XC)²) aur tan φ = (XL - XC)/R.");
P("Alternating Current",3,"Choke coil AC circuit me kyun use hota hai?","Iska inductance high aur resistance low hota hai, to AC current ko bina zyada power loss ke limit karta hai (XL = ωL).");
P("Alternating Current",5,"AC ko pure inductor ke through bhejne par current aur voltage ka relation, reactance aur power samjhao.","V = V₀ sin ωt, I = I₀ sin(ωt - π/2), yaani current π/2 lag karta hai. XL = ωL. Average power zero kyunki cos φ = 0.");
P("Alternating Current",5,"0.5 H inductor 50 Hz supply se juda hai aur applied voltage 220 V hai. Inductive reactance aur current nikaalo.","XL = 2πfL = 2π × 50 × 0.5 = 157 Ω. I = V/XL = 220/157 ≈ 1.4 A.");

P("Electromagnetic Waves",1,"Electromagnetic wave me electric aur magnetic field ke beech phase difference kitna hota hai?",["Zero","π/2","π","π/4"],0);
P("Electromagnetic Waves",1,"Vacuum me electromagnetic wave ki speed ka expression kaunsa hai?",["1/√(μ₀ε₀)","√(μ₀ε₀)","μ₀ε₀","1/(μ₀ε₀)"],0);
P("Electromagnetic Waves",1,"Displacement current ki concept kisne di?",["Maxwell","Faraday","Ampere","Hertz"],0);
P("Electromagnetic Waves",2,"Electromagnetic waves ki do properties likho.","Ye transverse hain (E ⊥ B ⊥ propagation), self-sustaining hain, vacuum me c = 3×10⁸ m/s se chalti hain, aur inhe charge ya medium ki zarurat nahi.");
P("Electromagnetic Waves",2,"Ek EM wave ka wavelength 300 m hai. Uski frequency nikaalo.","f = c/λ = 3×10⁸/300 = 1×10⁶ Hz = 1 MHz.");
P("Electromagnetic Waves",3,"Displacement current kya hai? Ampere-Maxwell law likho.","Capacitor ki plates ke beech badalte electric field se utpann current, I_d = ε₀ dΦ_E/dt. Law: ∮B·dl = μ₀(I_c + I_d).");
P("Electromagnetic Waves",3,"EM spectrum ko increasing frequency ke order me likho aur har band ka ek use batao.","Radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Use: radio broadcast, microwave oven, IR remote, vision, UV sterilisation, X-ray imaging, cancer therapy.");
P("Electromagnetic Waves",5,"EM wave ka source kya hai? Iski transverse nature aur energy density samjhao.","Source: accelerated charge. E aur B ek doosre ke perpendicular aur propagation ke perpendicular, in phase, E₀/B₀ = c. Energy density u = ½ε₀E² + B²/2μ₀, average intensity I = ½ε₀cE₀².");

P("Ray Optics and Optical Instruments",1,"Total internal reflection ki condition kya hai?",["Denser se rarer medium me jana aur critical angle se bada incidence","Rarer se denser medium me jana","Normal par incidence","Sirf glass me"],0);
P("Ray Optics and Optical Instruments",1,"Ek convex lens ki power +2 D hai. Uski focal length kitni hai?",["0.5 m","2 m","0.2 m","1 m"],0);
P("Ray Optics and Optical Instruments",1,"Myopia (near sightedness) ko theek karne ke liye kaunsa lens use hota hai?",["Concave lens","Convex lens","Cylindrical lens","Bifocal lens"],0);
P("Ray Optics and Optical Instruments",2,"Lens maker ka formula likho.","1/f = (n - 1)(1/R₁ - 1/R₂), jahan n lens ke material ka refractive index hai.");
P("Ray Optics and Optical Instruments",2,"Prism me deviation angle ka expression likho.","δ = i₁ + i₂ - A, aur A = r₁ + r₂. Minimum deviation par δm = 2i - A.");
P("Ray Optics and Optical Instruments",3,"Mirror formula aur magnification ka relation derive karo.","1/v + 1/u = 1/f (sign convention ke saath) aur m = -v/u = h'/h. Similar triangles se ye relation milta hai.");
P("Ray Optics and Optical Instruments",3,"Spherical surface par refraction ka formula likho aur ek application batao.","n₂/v - n₁/u = (n₂ - n₁)/R. Isi se lens maker formula aur lenses ki focal length nikalte hain.");
P("Ray Optics and Optical Instruments",5,"Compound microscope ka magnifying power derive karo.","M = m_o × m_e = (v_o/u_o)(1 + D/f_e) for near point. Object ko objective ke focus ke paas rakhne se bada inverted image banti hai.");
P("Ray Optics and Optical Instruments",5,"Astronomical telescope ka magnifying power aur length ka expression likho (relaxed eye).","M = f_o/f_e, length L = f_o + f_e. Objective ka focal length bada aur eyepiece ka chhota hota hai.");

P("Wave Optics",1,"Young double slit experiment me fringe width ka expression kaunsa hai?",["λD/d","λd/D","λDd","dD/λ"],0);
P("Wave Optics",1,"Polarisation of light kya prove karta hai?",["Light transverse hai","Light longitudinal hai","Light particle hai","Light ki speed constant hai"],0);
P("Wave Optics",1,"Single slit diffraction me central maximum ki width, secondary maxima se kaisi hoti hai?",["Do guna chaudi","Aadhi","Barabar","Chaar guna"],0);
P("Wave Optics",2,"Coherent sources kya hote hain?","Aise sources jinki frequency same ho aur phase difference time ke saath constant rahe; inhi se stable interference pattern banta hai.");
P("Wave Optics",2,"YDSE me fringe width kaise badhayi ja sakti hai?","β = λD/d. Wavelength λ badhao, slit se screen ki doori D badhao, ya slits ke beech doori d ghatao.");
P("Wave Optics",3,"YDSE me kisi point par path difference aur fringe position ka relation nikaalo.","Bright fringe: path difference = nλ, position y = nλD/d. Dark fringe: (2n-1)λ/2, y = (2n-1)λD/2d.");
P("Wave Optics",3,"Single slit diffraction me central maximum ki width ka expression nikaalo.","Pehle minimum par a sinθ = λ. Chhote θ ke liye θ = λ/a, to screen par central maximum ki width 2Dλ/a.");
P("Wave Optics",5,"YDSE ka interference pattern samjhao aur intensity distribution ka expression nikaalo.","Do coherent waves milne par I = I₁ + I₂ + 2√(I₁I₂) cos φ. Equal intensities par I = 4I₀cos²(φ/2), to bright aur dark fringes alternate karti hain.");

P("Dual Nature of Radiation and Matter",1,"Photoelectric effect me stopping potential kis par depend karta hai?",["Incident light ki frequency par","Light ki intensity par","Metal ki motai par","Exposure time par"],0);
P("Dual Nature of Radiation and Matter",1,"de Broglie wavelength ka expression kaunsa hai?",["λ = h/p","λ = hp","λ = p/h","λ = h/p²"],0);
P("Dual Nature of Radiation and Matter",1,"Work function ka practical unit kya hai?",["Electron volt","Joule second","Newton","Watt"],0);
P("Dual Nature of Radiation and Matter",2,"Threshold frequency kya hai?","Minimum frequency jisse neeche photoelectrons bilkul emit nahi hote, chahe intensity kitni bhi ho. hν₀ = φ₀.");
P("Dual Nature of Radiation and Matter",2,"Einstein ki photoelectric equation likho.","hν = φ₀ + K_max, yaani K_max = hν - hν₀. Isse pata chalta hai ki K_max sirf frequency par depend karta hai.");
P("Dual Nature of Radiation and Matter",3,"Photoelectric effect ke do observations likho jo wave theory se explain nahi hote.","(1) Threshold frequency ka hona - isse neeche koi emission nahi. (2) K_max frequency par depend karta hai, intensity par nahi. (3) Emission instant hota hai, koi time lag nahi.");
P("Dual Nature of Radiation and Matter",3,"de Broglie hypothesis likho aur electron ke liye wavelength ka formula nikaalo.","Har moving particle ke saath wave judi hoti hai, λ = h/p. Electron ke liye accelerate voltage V par λ = h/√(2meV) ≈ 12.27/√V Å.");
P("Dual Nature of Radiation and Matter",5,"K_max aur frequency ke graph se stopping potential aur work function kaise nikaalte hain? Explain karo.","Graph straight line hai, slope h, x-intercept ν₀, y-intercept -φ₀. Stopping potential eV₀ = hν - φ₀, to V₀ vs ν bhi straight line hoti hai jiska slope h/e.");

P("Atoms",1,"Bohr model me angular momentum ka quantisation condition kaunsa hai?",["mvr = nh/2π","mvr = nh","mvr = h/2πn","mvr = n²h"],0);
P("Atoms",1,"Hydrogen atom ki ground state energy -13.6 eV hai. First excited state ki energy kitni hai?",["-3.4 eV","-6.8 eV","-1.51 eV","-13.6 eV"],0);
P("Atoms",1,"Lyman series kis region me aati hai?",["Ultraviolet","Visible","Infrared","X-ray"],0);
P("Atoms",2,"Bohr ke model ke do postulates likho.","(1) Electron sirf unhi orbits me ghoomta hai jahan angular momentum nh/2π ka integral multiple ho, aur wahan energy radiate nahi karta. (2) Transition par energy difference hν ke roop me nikalta ya absorb hota hai.");
P("Atoms",2,"Rydberg formula likho.","1/λ = R(1/n₁² - 1/n₂²), R = 1.097×10⁷ m⁻¹.");
P("Atoms",3,"Bohr model se hydrogen ke pehle orbit ki radius derive karo.","Coulomb force = centripetal: ke²/r² = mv²/r, plus mvr = nh/2π. Isse r = n²h²ε₀/πme², pehle orbit ke liye r₁ ≈ 0.53 Å.");
P("Atoms",3,"Energy level diagram banao aur Balmer series ke lines samjhao.","n = 2 par aane wale transitions (3→2, 4→2, 5→2) visible Balmer lines dete hain: 656 nm, 486 nm, 434 nm. Energy difference hν ke barabar hota hai.");
P("Atoms",5,"Bohr model se hydrogen atom ki energy ka expression derive karo aur iski limits batao.","E = -13.6/n² eV. Derivation: total energy = -ke²/2r aur r = n²h²ε₀/πme². Limits: sirf single electron atoms ke liye, electron ka wave nature ignore karta hai, fine structure explain nahi karta.");

P("Nuclei",1,"Nucleus ki density kis par depend karti hai?",["Mass number par nahi, lagbhag constant rehti hai","Mass number ke proportional","A² ke proportional","1/A ke proportional"],0);
P("Nuclei",1,"Binding energy per nucleon kis nucleus ke paas sabse zyada hai?",["Fe-56","U-238","H-1","He-4"],0);
P("Nuclei",1,"Kisi radioactive sample ki half life 20 min hai. 1 hour baad kitna fraction bachega?",["1/8","1/4","1/2","1/16"],0);
P("Nuclei",2,"Mass defect kya hai?","Nucleus ka actual mass uske protons aur neutrons ke alag alag masses ke sum se kam hota hai; ye difference mass defect hai, jo binding energy me convert hota hai (E = Δm c²).");
P("Nuclei",2,"Binding energy curve se fission aur fusion dono kyun energy dete hain?","Middle mass ke nuclei (Fe ke paas) ki binding energy per nucleon sabse zyada hoti hai. Heavy nucleus ka fission aur light nucleus ka fusion dono ko middle ki taraf le jate hain, to energy release hoti hai.");
P("Nuclei",3,"Radioactive decay ka law likho aur half life se relation nikaalo.","dN/dt = -λN, to N = N₀e^(-λt). Half life T = ln2/λ = 0.693/λ.");
P("Nuclei",3,"Alpha, beta aur gamma decay ki ek ek property likho.","Alpha: helium nucleus, charge +2e, penetrating power sabse kam. Beta: electron ya positron, charge -e/+e, beech ki penetration. Gamma: photon, charge zero, penetration sabse zyada.");
P("Nuclei",5,"Nuclear fission aur fusion ko binding energy curve ki madad se samjhao aur ek ek example do.","Fission: U-235 + neutron se Ba + Kr + 3 neutrons, ~200 MeV. Fusion: deuterium + tritium se He-4 + neutron, ~17.6 MeV. Dono me product ki BE per nucleon zyada hoti hai, isliye energy nikalta hai.");

P("Semiconductor Electronics",1,"p-n junction ko forward bias karne par depletion layer ki width kya hoti hai?",["Kam ho jati hai","Badh jati hai","Wahi rehti hai","Zero ho jati hai"],0);
P("Semiconductor Electronics",1,"Zener diode ka main use kya hai?",["Voltage regulation","Current amplification","Rectification","Oscillation"],0);
P("Semiconductor Electronics",1,"50 Hz AC ke full wave rectifier ka output ripple frequency kitni hoti hai?",["100 Hz","50 Hz","25 Hz","200 Hz"],0);
P("Semiconductor Electronics",2,"Intrinsic aur extrinsic semiconductor me kya difference hai?","Intrinsic me koi doping nahi hoti, electron aur hole ki sankhya barabar. Extrinsic me pentavalent (n-type) ya trivalent (p-type) impurity milane se conductivity badh jati hai.");
P("Semiconductor Electronics",2,"Half wave rectifier me output ki ripple frequency input se kaise related hai?","Half wave me output frequency input ke barabar hoti hai (50 Hz in, 50 Hz out), kyunki aadha cycle block ho jata hai.");
P("Semiconductor Electronics",3,"p-n junction kaise banta hai? Depletion region samjhao.","p aur n type ko jodne par electrons n se p me diffuse karte hain, ions ka charged region banta hai jise depletion layer kehte hain. Isme built-in potential barrier hota hai jo further diffusion rokta hai.");
P("Semiconductor Electronics",3,"Zener diode ko voltage regulator ki tarah kaise use karte hain? Circuit banao.","Zener ko reverse bias me series resistance ke saath load ke parallel lagate hain. Breakdown ke baad voltage lagbhag constant Vz rehta hai, chahe input ya load badle.");
P("Semiconductor Electronics",5,"Full wave rectifier ka working waveforms ke saath samjhao aur efficiency ka expression likho.","Centre-tap transformer + do diodes: dono half cycles me current load se ek hi direction me jata hai, to output 100 Hz ripple deta hai. Efficiency η = 0.812 (81.2%) maximum.");

P("Alternating Current",4,"Case study: Ek transformer 220 V supply se 22 V par bulb jalata hai. Primary me 1000 turns hain. (i) Secondary turns kitne honge? (ii) Step-down kyun kehlata hai? (iii) Ideal transformer me power ka kya hota hai?","(i) Ns/Np = Vs/Vp = 22/220 = 1/10, to Ns = 100 turns. (ii) Secondary voltage kam hai, isliye step-down. (iii) Ideal transformer me input power = output power, VpIp = VsIs.");
P("Ray Optics and Optical Instruments",4,"Case study: Ek student simple microscope me 10 cm focal length ka convex lens use karta hai. (i) Object lens se kitni door rakhe? (ii) Magnification near point par? (iii) Image kaisi banti hai?","(i) Object focal length ke andar, yaani 10 cm se kam doori par. (ii) M = 1 + D/f = 1 + 25/10 = 3.5. (iii) Virtual, erect aur enlarged image lens ke usi taraf banti hai jis taraf object hai.");
P("Current Electricity",4,"Case study: Ghar ki wiring me 5 A ka fuse aur 220 V supply hai. (i) Kitne watt ka appliance us circuit par laga sakte hain? (ii) Fuse series me kyun lagta hai? (iii) Short circuit hone par kya hota hai?","(i) P = VI = 220 × 5 = 1100 W. (ii) Series me lagta hai taaki poora current usse guzare aur zyada current par pighal kar circuit tod de. (iii) Resistance lagbhag zero ho jati hai, current bahut badh jata hai aur fuse ud jata hai.");
