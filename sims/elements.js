// Element data for Prapulla's Alchemy simulations.
// Relative atomic masses are IUPAC abridged values rounded to 1 d.p.; [n] = mass number of a long-lived isotope.
const ELEMENTS = (() => {
  const names = "Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon Potassium Calcium Scandium Titanium Vanadium Chromium Manganese Iron Cobalt Nickel Copper Zinc Gallium Germanium Arsenic Selenium Bromine Krypton Rubidium Strontium Yttrium Zirconium Niobium Molybdenum Technetium Ruthenium Rhodium Palladium Silver Cadmium Indium Tin Antimony Tellurium Iodine Xenon Caesium Barium Lanthanum Cerium Praseodymium Neodymium Promethium Samarium Europium Gadolinium Terbium Dysprosium Holmium Erbium Thulium Ytterbium Lutetium Hafnium Tantalum Tungsten Rhenium Osmium Iridium Platinum Gold Mercury Thallium Lead Bismuth Polonium Astatine Radon Francium Radium Actinium Thorium Protactinium Uranium Neptunium Plutonium Americium Curium Berkelium Californium Einsteinium Fermium Mendelevium Nobelium Lawrencium Rutherfordium Dubnium Seaborgium Bohrium Hassium Meitnerium Darmstadtium Roentgenium Copernicium Nihonium Flerovium Moscovium Livermorium Tennessine Oganesson".split(" ");
  const syms = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ");
  const ar = "1.0 4.0 6.9 9.0 10.8 12.0 14.0 16.0 19.0 20.2 23.0 24.3 27.0 28.1 31.0 32.1 35.5 39.9 39.1 40.1 45.0 47.9 50.9 52.0 54.9 55.8 58.9 58.7 63.5 65.4 69.7 72.6 74.9 79.0 79.9 83.8 85.5 87.6 88.9 91.2 92.9 96.0 [98] 101.1 102.9 106.4 107.9 112.4 114.8 118.7 121.8 127.6 126.9 131.3 132.9 137.3 138.9 140.1 140.9 144.2 [145] 150.4 152.0 157.3 158.9 162.5 164.9 167.3 168.9 173.0 175.0 178.5 180.9 183.8 186.2 190.2 192.2 195.1 197.0 200.6 204.4 207.2 209.0 [209] [210] [222] [223] [226] [227] 232.0 231.0 238.0".split(" ");
  const GAS = new Set(["H", "He", "N", "O", "F", "Ne", "Cl", "Ar", "Kr", "Xe", "Rn"]), LIQ = new Set(["Br", "Hg"]);
  const NONMET = new Set(["H", "C", "N", "O", "P", "S", "Se"]), METALLOID = new Set(["B", "Si", "Ge", "As", "Sb", "Te"]);
  function pos(z) { // [row, col]; rows 1-7 main table, 9 lanthanides, 10 actinides
    if (z === 1) return [1, 1]; if (z === 2) return [1, 18];
    if (z <= 10) { const i = z - 3; return [2, i < 2 ? i + 1 : i + 11]; }
    if (z <= 18) { const i = z - 11; return [3, i < 2 ? i + 1 : i + 11]; }
    if (z <= 36) return [4, z - 18]; if (z <= 54) return [5, z - 36];
    if (z <= 56) return [6, z - 54]; if (z <= 71) return [9, z - 57 + 3];
    if (z <= 86) return [6, z - 68]; if (z <= 88) return [7, z - 86];
    if (z <= 103) return [10, z - 89 + 3]; return [7, z - 100];
  }
  function shells(z) { // shell occupancy by Madelung filling, with the Cr and Cu exceptions (used for Z <= 36)
    if (z > 36) return null;
    const order = [[1, 2], [2, 2], [2, 6], [3, 2], [3, 6], [4, 2], [3, 10], [4, 6]];
    const sh = [0, 0, 0, 0]; let left = z;
    for (const [n, cap] of order) { const t = Math.min(cap, left); sh[n - 1] += t; left -= t; if (!left) break; }
    if (z === 24 || z === 29) { sh[2] += 1; sh[3] -= 1; }
    return sh.filter((x) => x > 0);
  }
  return syms.map((s, i) => {
    const z = i + 1, [row, col] = pos(z);
    const group = row >= 9 ? null : col;
    const period = row === 9 ? 6 : row === 10 ? 7 : row;
    let cat;
    if (row === 9) cat = "lanthanide"; else if (row === 10) cat = "actinide";
    else if (col === 18) cat = "noble"; else if (col === 17) cat = "halogen";
    else if (NONMET.has(s)) cat = "nonmetal"; else if (METALLOID.has(s)) cat = "metalloid";
    else if (col === 1) cat = "alkali"; else if (col === 2) cat = "alkaline"; else if (col >= 3 && col <= 12) cat = "transition"; else cat = "metal";
    const state = z >= 104 ? "unknown" : GAS.has(s) ? "gas" : LIQ.has(s) ? "liquid" : "solid";
    return { z, sym: s, name: names[i], ar: ar[i] || "synthetic", row, col, group, period, cat, state, shells: shells(z) };
  });
})();
const CATS = {
  alkali: ["#E07A3F", "#fff", "Alkali metals"], alkaline: ["#F4B183", "#0F1F2F", "Alkaline earth metals"], transition: ["#BFD9F0", "#1D4F8A", "Transition metals"],
  lanthanide: ["#C9E3D6", "#0F1F2F", "Lanthanides"], actinide: ["#E5D3EA", "#0F1F2F", "Actinides"], metal: ["#DCEBF7", "#1D4F8A", "Other metals"],
  metalloid: ["#2E9AA6", "#fff", "Metalloids"], nonmetal: ["#2FA36B", "#fff", "Other non-metals"], halogen: ["#7A5C99", "#fff", "Halogens"], noble: ["#F2B544", "#0F1F2F", "Noble gases"],
};
// Shell filling used in MYP / IGCSE diagrams for the first 20 elements: 2, 8, 8, 2
function simpleShells(e) { const caps = [2, 8, 8, 2], out = []; let left = e; for (const c of caps) { if (left <= 0) break; const t = Math.min(c, left); out.push(t); left -= t; } if (left > 0) out.push(left); return out; }
