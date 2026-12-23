/* Red Thread — the pictures, drawn flat. The loom (loom.js) weaves them.
 *
 * Rules every picture follows
 *   - Light comes from the left and low. The right side of a form is its shadow colour.
 *   - Colours come from DYE. Red is only ever you. Raven is only ever them.
 *   - Nothing thinner than about 2.5 units, or the loom loses it.
 */
(function () {
  "use strict";
  var DYE = {
    fleece: "#ECE8DC", fleece2: "#C9C6BA", grey: "#8E928F", grey2: "#5E6768",
    raven: "#12181C", raven2: "#232D33", night: "#16232B", night2: "#1F323D",
    woad: "#2F6283", woad2: "#1F435B", sky: "#8DB2BE", sky2: "#B9CFD0",
    red: "#E2432F", red2: "#A62B22",
    rust: "#9A4A22", rust2: "#6E3115", weld: "#E0B23C", weld2: "#B98722",
    green: "#2F6B55", green2: "#1E4A3C", moss: "#5F8250",
    lichen: "#74386A", lichen2: "#4C2246",
    walnut: "#4A3527", walnut2: "#2F2119", oak: "#8A6340", oak2: "#64452B", pine: "#C49A66",
    skin: "#DDA37F", skin2: "#B4775A", skin3: "#8F5842", wrong: "#8FF2CC"
  };
  var D = DYE;
  var p = function (d, f, x) { return '<path d="' + d + '" fill="' + f + '"' + (x || "") + "/>"; };
  var g = function (pts, f, x) { return '<polygon points="' + pts + '" fill="' + f + '"' + (x || "") + "/>"; };
  var l = function (d, c, w, x) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="butt" stroke-linejoin="round"' + (x || "") + "/>"; };
  var r = function (x, y, w, h, f, e) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (e || "") + "/>"; };
  var o = function (x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"' + (e || "") + "/>"; };
  var at = function (x, y, s, body, rot) { return '<g transform="translate(' + x + " " + y + ") scale(" + (Array.isArray(s) ? s.join(" ") : s) + ")" + (rot ? " rotate(" + rot + ")" : "") + '">' + body + "</g>"; };
  var fade = function (id, stops, x2, y2) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (x2 || 0) + '" y2="' + (y2 === undefined ? 1 : y2) + '">' + stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"/>'; }).join("") + "</linearGradient>";
  };
  var svg = function (w, h, body, box) { return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="' + (box || "0 0 " + w + " " + h) + '" preserveAspectRatio="xMidYMid slice">' + body + "</svg>"; };
  /* the same numbers every time */
  var dice = function (s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; };

  /* ═════════════════════════════ CAPTAINS ═════════════════════════════
     300 x 420. The head sits in the top 260, so a wide crop still works.   */

  function thorgrim() {
    var bg = "<defs>" + fade("tk", [[0, "#6E9BAB"], [.62, "#C3D5D3"]]) + "</defs>" + r(0, 0, 300, 420, "url(#tk)") +
      g("0,236 40,214 86,226 120,206 190,222 236,200 300,218 300,262 0,262", "#E9EEEA") + g("40,214 58,232 50,262 0,262 0,236", "#F7F7F0") + g("236,200 262,226 250,262 300,262 300,218", "#AFC6CA") +
      r(0, 252, 300, 170, D.woad) + r(0, 262, 300, 6, "#6C9DB0") + r(0, 290, 300, 8, D.woad2) +
      /* the fluke */
      g("262,254 256,206 238,190 220,186 234,176 254,178 266,188 280,174 300,170 300,184 282,196 274,212 276,254", D.raven2) + g("266,188 280,174 300,170 300,184 282,196 274,212 276,254 268,254", D.raven);
    var harpoon = at(33, 0, 1, l("M250,430 L236,64", D.oak2, 11) + l("M246,430 L232,64", D.pine, 4) +
      g("233,76 220,38 230,2 244,38 240,76", "#E4E7E1") + g("230,2 244,38 240,76 236,76", "#7F8B8D") + g("222,42 204,66 224,56", "#E4E7E1") + r(227, 68, 18, 9, D.red) + r(228, 82, 18, 9, D.red) + r(228, 96, 18, 9, D.red2));
    var body = p("M-6,430 L8,300 Q24,250 84,232 L218,232 Q276,250 292,300 L308,430Z", "#33454C") + p("M150,232 L218,232 Q276,250 292,300 L308,430 L150,430Z", "#1F2E35") +
      g("60,244 84,232 118,430 84,430", "#48606A");
    /* the harpoon line, coiled over one shoulder: his red thread */
    var line = [0, 1, 2, 3, 4].map(function (i) { var d = "M" + (44 + i * 13) + "," + (246 - i * 3) + " C" + (70 + i * 12) + "," + (352 - i * 8) + " " + (170 + i * 8) + "," + (408 - i * 14) + " " + (306) + "," + (404 - i * 24); return l(d, "#4B1712", 13) + l(d, i % 2 ? "#C5382A" : D.red, 8.5); }).join("") + l("M268,68 Q300,150 276,232 Q266,262 292,300", D.red, 5);
    var hood = p("M150,8 Q82,10 66,84 Q54,150 70,214 Q92,246 150,250 Q208,246 230,214 Q246,150 234,84 Q218,10 150,8Z", D.walnut) + p("M150,8 Q218,10 234,84 Q246,150 230,214 Q208,246 150,250Z", D.walnut2) +
      l("M96,30 Q78,70 76,120", "#6A4E3A", 5);
    var rim = "", N = 26, i, a, R;
    for (i = 0; i <= N; i++) { a = Math.PI * (1.12 - 1.24 * i / N) * 1; R = i % 2 ? 1.0 : 1.2; rim += (150 + Math.cos(a) * 66 * R).toFixed(1) + "," + (122 - Math.sin(a) * 76 * R).toFixed(1) + " "; }
    var fur = g(rim + "214,190 86,190", "#CFC8B8");
    var face = p("M100,96 Q104,66 150,62 Q196,66 200,96 L202,150 L176,186 L124,186 L98,150Z", D.skin) + p("M150,62 Q196,66 200,96 L202,150 L176,186 L150,186Z", D.skin2) +
      g("104,120 126,124 122,146 102,148", "#E9B694") + g("150,104 138,146 150,154", "#EDBD9C") + g("150,104 163,146 150,154", D.skin3) +
      /* brow and eyes */
      g("102,96 144,107 146,118 104,109", "#D8D7CC") + g("198,96 156,107 154,118 196,109", "#8D9793") +
      g("110,116 140,121 134,128 112,124", "#F4F0E4") + g("190,116 160,121 166,128 188,124", "#CFCBBE") + r(121, 117.5, 8, 9, "#2C6E93") + r(171, 117.5, 8, 9, "#1D4C68") +
      l("M108,132 L132,136", D.skin2, 3) + l("M192,132 L168,136", D.skin3, 3);
    var beard = p("M97,134 L88,206 L104,262 L128,300 L150,318 L172,300 L196,262 L212,206 L203,134 L190,164 L166,158 L150,164 L134,158 L110,164Z", "#DAD9CE") +
      p("M150,164 L166,158 L190,164 L203,134 L212,206 L196,262 L172,300 L150,318Z", "#9AA5A3") +
      [[112, 176, 116, 262], [128, 192, 130, 288], [142, 200, 144, 304]].map(function (q) { return l("M" + q[0] + "," + q[1] + " L" + q[2] + "," + q[3], "#B2B4AA", 4); }).join("") +
      [[188, 176, 184, 262], [172, 192, 170, 288], [158, 200, 156, 304]].map(function (q) { return l("M" + q[0] + "," + q[1] + " L" + q[2] + "," + q[3], "#738180", 4); }).join("") +
      g("150,152 112,170 98,204 116,198 142,176 150,172", "#F3F1E6") + g("150,152 188,170 202,204 184,198 158,176 150,172", "#B9C0BB") + g("139,178 161,178 150,186", "#5B2E24") +
      r(138, 276, 24, 10, D.weld) + r(150, 276, 12, 10, D.weld2) +
      /* ice in the beard */
      g("98,204 104,226 108,200", "#FFFFFF") + g("112,200 117,220 122,194", "#FFFFFF") + g("190,200 195,222 200,202", "#DCEBEE");
    return bg + body + line + hood + fur + face + beard + harpoon;
  }

  function thora() {
    var stripes = "", i;
    for (i = 0; i < 7; i++) stripes += p("M" + (i * 48 - 40) + ",-10 Q" + (i * 54 - 74) + ",210 " + (i * 48 - 24) + ",430 L" + (i * 48) + ",430 Q" + (i * 54 - 48) + ",210 " + (i * 48 - 14) + ",-10Z", i % 2 ? "#4E8A72" : "#DCDDD0");
    var bg = r(0, 0, 300, 420, "#B7C7BC") + stripes + p("M214,-10 Q262,200 220,430 L310,430 L310,-10Z", "#8FA79C", ' opacity=".55"') + l("M-10,74 Q150,54 310,82", D.oak2, 7);
    var scarf = p("M196,74 Q250,58 304,86 L304,112 Q258,92 222,118 L196,110Z", D.woad) + p("M200,108 Q250,112 292,152 L276,170 Q240,134 198,134Z", D.woad2);
    var body = p("M24,430 L38,300 Q50,262 112,246 L190,246 Q250,262 264,300 L280,430Z", D.fleece) + p("M150,246 L190,246 Q250,262 264,300 L280,430 L150,430Z", D.fleece2) +
      g("84,300 218,300 232,430 70,430", D.green) + g("150,300 218,300 232,430 150,430", D.green2) + r(86, 262, 12, 44, D.green) + r(202, 262, 12, 44, D.green2) +
      l("M84,303 L218,303", D.weld, 6);
    var neck = g("126,196 174,196 180,252 150,268 120,252", D.skin2) + g("150,200 174,196 180,252 150,268", D.skin3);
    /* two oval brooches and a string of glass beads */
    var brooch = o(92, 302, 15, 19, D.weld2) + o(90, 299, 9, 12, D.weld) + o(208, 302, 15, 19, "#8E6718") + o(206, 299, 9, 12, D.weld2) +
      [["#3E86A8", 112, 318], ["#F2EFE4", 125, 325], ["#D7A32E", 138, 329], ["#3E86A8", 151, 330], ["#F2EFE4", 164, 329], ["#4C9A7C", 177, 325], ["#D7A32E", 189, 318]].map(function (b) { return o(b[1], b[2], 6.4, 6.4, b[0]); }).join("");
    var hair = p("M150,40 Q92,42 86,112 L84,176 Q92,196 108,190 L112,110 L188,110 L194,190 Q210,196 216,172 L214,112 Q208,42 150,40Z", "#A5642A") + p("M150,40 Q208,42 214,112 L216,172 Q210,196 194,190 L188,110 L150,110Z", "#74421B");
    var braid = [0, 1, 2, 3, 4, 5].map(function (k) { var y = 190 + k * 21, x = 92 - k * 2.5; return g((x - 13) + "," + y + " " + (x + 2) + "," + (y - 9) + " " + (x + 13) + "," + (y + 5) + " " + (x + 1) + "," + (y + 22), k % 2 ? "#8A5222" : "#C27C38"); }).join("") + r(70, 312, 18, 8, D.fleece);
    var face = p("M106,98 Q112,74 150,72 Q188,74 194,98 L192,150 L172,194 L150,206 L128,194 L108,150Z", "#EDBB98") + p("M150,72 Q188,74 194,98 L192,150 L172,194 L150,206Z", "#C68A68") +
      g("112,140 130,146 128,168 114,156", "#F2A98A") + g("150,112 141,152 150,159", "#F8D2B4") + g("150,112 160,152 150,159", "#A9694C") +
      g("110,113 142,110 142,117 112,120", "#8A5222") + g("190,111 158,110 158,117 188,119", "#5E3414") +
      /* one eye open, the other narrowed along the needle */
      g("114,127 126,121 141,128 126,134", "#FBF7EC") + r(122.5, 122, 8.5, 11, "#2B6A52") + g("112,125 126,118 143,127 126,123", "#4A2A14") +
      g("158,130 188,127 187,133 159,134", "#4A2A14") +
      g("134,177 150,173 166,176 150,185", "#B0473D") + l("M133,177 L167,176", "#7B2D27", 2.6);
    var kerchief = p("M150,24 Q84,28 82,104 Q110,72 150,70 Q190,72 218,104 Q216,28 150,24Z", D.woad) + p("M150,24 Q216,28 218,104 Q190,72 150,70Z", D.woad2) + l("M88,92 Q112,62 150,60 Q188,62 212,92", D.fleece, 4) + l("M104,46 Q122,34 146,34", "#5E93AF", 5);
    /* the needle and her red thread */
    var hand = p("M196,430 L206,330 Q214,304 236,296 L262,300 L276,330 L286,430Z", D.fleece2) + g("212,306 218,268 230,250 246,248 258,262 262,300 238,316", "#E6B08C") + g("240,250 258,262 262,300 244,308", "#BC7F60") + g("214,276 236,262 240,272 220,288", "#F2C6A6");
    var needle = l("M228,268 L250,112", "#F6F1DF", 6.5) + l("M231,268 L252.5,114", "#B8AE92", 2.5) + o(248.5, 122, 2.6, 5.5, D.green2) +
      l("M248,122 Q286,150 270,196 Q252,236 286,250 Q312,262 296,300", D.red, 5) + l("M248,122 Q196,150 214,214 Q226,262 176,290 Q110,330 120,430", D.red, 5);
    return bg + scarf + hair + body + neck + face + kerchief + braid + brooch + hand + needle;
  }

  function eirikur() {
    var bg = "<defs>" + fade("ek", [[0, "#1B1430"], [.5, "#5A2A52"], [.8, "#C2673B"], [1, "#E7A648"]]) + "</defs>" + r(0, 0, 300, 420, "url(#ek)") +
      /* hall posts, and faces of light from the fire below */
      r(20, 0, 26, 420, "#2A1626") + r(20, 0, 7, 420, "#8A4336") + r(258, 0, 30, 420, "#21111E") + r(258, 0, 7, 420, "#6E3432") + g("0,0 300,0 300,26 150,58 0,26", "#1A0F1C");
    var hairBack = p("M170,38 Q242,36 246,120 Q250,200 262,262 Q230,284 190,270 L158,180Z", "#8A4A2A") + p("M212,50 Q242,66 246,120 Q250,200 262,262 Q246,276 222,274 L214,150Z", "#55291A");
    var body = p("M40,430 Q52,318 112,268 L160,244 L226,238 Q284,262 300,330 L306,430Z", D.lichen) + p("M190,240 L226,238 Q284,262 300,330 L306,430 L214,430Z", D.lichen2) +
      p("M96,282 Q140,250 176,236 L236,232 Q268,240 280,262 L246,290 Q190,276 150,300 L116,318Z", "#B9AC98") + p("M206,234 L236,232 Q268,240 280,262 L246,290 L212,282Z", "#7D7164") +
      l("M120,430 Q130,350 150,304", "#8F5285", 6) + o(150, 304, 13, 13, D.weld2) + o(148, 302, 7, 7, D.weld);
    var neck = g("152,190 206,182 214,246 168,260 148,246", D.skin2) + g("180,188 206,182 214,246 186,254", D.skin3);
    /* a profile, looking left, singing */
    var face = p("M122,74 Q140,46 180,48 Q214,58 214,110 L208,176 Q196,206 168,212 L138,214 L126,204 L130,192 L142,186 L132,178 L122,176 L124,166 L112,160 L116,150 L98,142 L114,110 L112,96Z", "#E4AA84") +
      p("M176,48 Q214,58 214,110 L208,176 Q196,206 168,212 L156,213 L166,160 L160,110Z", "#B7785A") +
      g("142,186 132,178 122,176 128,190", "#5A1F22") + g("112,96 142,92 148,100 114,106", "#33252A") + g("120,116 142,113 140,122 126,125", "#FBF3E2") + r(122, 114, 8, 10, "#3B2A4A") + g("118,112 146,108 146,114 118,117", "#33252A") +
      g("98,142 116,150 126,146 114,130", "#F3C6A2") + "" +
      p("M126,204 L130,192 L142,186 L164,172 L186,150 L206,150 L206,182 Q194,214 166,226 L136,226Z", "#7E4227") + p("M186,150 L206,150 L206,182 Q194,214 166,226 L160,226 L178,190Z", "#55291A") + g("114,166 142,168 160,160 150,176 134,178 124,172", "#8A4A2A") + r(140, 214, 12, 26, "#7E4227") + r(139, 226, 14, 7, D.weld);
    var hair = p("M114,84 Q122,30 178,28 Q240,34 246,116 L248,236 Q232,250 214,240 Q204,200 196,176 Q184,150 186,118 Q172,86 144,80Z", "#A35A32") + p("M206,38 Q240,56 246,116 L248,236 Q236,246 224,244 Q220,150 206,96Z", "#6B3620") + l("M194,106 Q206,170 222,236", "#C57A46", 5) + l("M132,60 Q156,40 190,44", "#C57A46", 6) + l("M114,86 Q164,66 244,112", D.weld, 6.5);
    /* a gull on the shoulder */
    var gull = p("M232,232 Q214,214 224,190 Q232,176 246,180 L262,178 L250,190 Q262,206 290,214 L304,206 L300,226 Q272,246 246,242Z", "#F4F1E7") + p("M246,206 Q268,206 302,222 Q276,238 250,234Z", "#8D979A") + g("290,214 304,206 302,222", D.raven) + g("224,190 208,196 226,198", D.weld) + o(234, 188, 2.8, 2.8, D.raven) + l("M250,240 L248,256 M260,240 L260,256", D.weld2, 3.5);
    /* his words: the red thread */
    var words = l("M124,184 Q88,176 74,196 Q60,220 88,226 Q116,228 104,198 Q92,172 58,170 Q22,172 30,206 Q40,236 70,250 Q104,262 88,286 Q66,304 46,282 Q30,256 62,238 Q92,220 66,150 Q48,108 76,96 Q104,92 92,122 Q74,148 40,136 Q6,122 -10,146", D.red, 6.5);
    return bg + hairBack + neck + body + face + hair + gull + words;
  }

  /* ═════════════════════════ CREW AND VILLAGERS ═════════════════════════
     100 x 100. One head, many people.                                        */
  function head(q) {
    q = Object.assign({ bg: D.woad2, skin: "#DDA37F", dark: "#A96F53", hair: "#7A5230", hair2: "#523519", cloth: D.grey2, cloth2: D.night2, style: "short", beard: 0, hat: "", prop: "" }, q);
    var s = r(0, 0, 100, 100, q.bg);
    if (q.style === "long") s += p("M50,14 Q22,16 22,50 L20,88 L80,88 L78,50 Q78,16 50,14Z", q.hair) + p("M50,14 Q78,16 78,50 L80,88 L50,88Z", q.hair2);
    s += (q.back || "") + p("M4,104 Q8,78 36,72 L64,72 Q92,78 96,104Z", q.cloth) + p("M50,72 L64,72 Q92,78 96,104 L50,104Z", q.cloth2) + g("41,62 59,62 61,76 50,82 39,76", q.dark);
    s += p("M31,40 Q32,24 50,23 Q68,24 69,40 L67,56 L58,69 L42,69 L33,56Z", q.skin) + p("M50,23 Q68,24 69,40 L67,56 L58,69 L50,69Z", q.dark);
    s += g("33,40 47,42 47,46 33,44", q.hair2) + g("67,40 53,42 53,46 67,44", q.hair2) + g("36,47 46,47 45,51 37,51", "#FAF5E8") + g("64,47 54,47 55,51 63,51", "#DCD5C4") + r(40, 47, 3.6, 4.4, D.raven) + r(57, 47, 3.6, 4.4, D.raven) + g("50,44 46,56 50,58", "#F2C4A3") + l("M44,62.5 L56,62.5", "#7B3A30", 2.4);
    if (q.beard) s += p("M31,48 L33,66 L42," + (74 + q.beard) + " L50," + (80 + q.beard) + " L58," + (74 + q.beard) + " L67,66 L69,48 L62,59 L50,57 L38,59Z", q.hair) + p("M50,57 L62,59 L69,48 L67,66 L58," + (74 + q.beard) + " L50," + (80 + q.beard) + "Z", q.hair2) + l("M45,63.5 L55,63.5", "#5A241E", 2.6);
    if (q.style === "short" || q.style === "long") s += p("M50,14 Q24,16 27,46 Q34,32 50,31 Q66,32 73,46 Q76,16 50,14Z", q.hair) + p("M50,14 Q76,16 73,46 Q66,32 50,31Z", q.hair2);
    if (q.hat === "kerchief") s += p("M50,10 Q20,13 24,48 Q34,30 50,29 Q66,30 76,48 Q80,13 50,10Z", q.hatc || D.fleece) + p("M50,10 Q80,13 76,48 Q66,30 50,29Z", q.hatc2 || D.fleece2);
    if (q.hat === "cap") s += p("M50,6 Q24,12 26,40 L74,40 Q76,12 50,6Z", q.hatc || D.rust) + p("M50,6 Q76,12 74,40 L50,40Z", q.hatc2 || D.rust2) + r(23, 34, 54, 8, "#CFC8B8");
    if (q.hat === "helm") s += p("M50,4 Q25,14 27,42 L73,42 Q75,14 50,4Z", "#8D9A9D") + p("M50,4 Q75,14 73,42 L50,42Z", "#5B696D") + g("46,38 54,38 53,56 47,56", "#6F7D80") + r(25, 36, 50, 6, "#B9C2C1");
    if (q.hat === "hood") s += p("M50,6 Q14,12 18,60 L28,76 Q24,34 50,28 Q76,34 72,76 L82,60 Q86,12 50,6Z", q.hatc || D.green) + p("M50,6 Q86,12 82,60 L72,76 Q76,34 50,28Z", q.hatc2 || D.green2);
    return s + (q.front || "");
  }
  var PEOPLE = {
    navigator: { bg: D.woad, hat: "hood", hatc: D.woad2, hatc2: "#142E40", hair: "#C9B48C", hair2: "#8D7850", beard: 2, cloth: D.woad2, cloth2: "#142E40", back: o(82, 22, 9, 9, D.weld) },
    shipwright: { bg: "#7A5A3A", style: "short", hair: "#B8562A", hair2: "#7C3415", beard: 10, cloth: D.oak2, cloth2: D.walnut, back: l("M84,104 L84,20", D.pine, 6) + g("70,16 98,20 96,40 80,32", "#B9C2C1") },
    bowmaster: { bg: D.green, style: "long", hair: "#D9B65C", hair2: "#A07C2A", cloth: D.walnut, cloth2: D.walnut2, back: l("M88,-4 Q70,50 88,104", D.oak, 5) + l("M88,-4 L88,104", D.fleece, 2.2) },
    healer: { bg: "#8A7F66", hat: "kerchief", style: "long", hair: "#8B8983", hair2: "#5E5C58", cloth: D.fleece, cloth2: D.fleece2, skin: "#D49A78", dark: "#A06A50", front: l("M78,100 L84,70", D.moss, 4) + o(86, 66, 7, 9, D.moss) + o(78, 74, 6, 7, "#7FA36A") },
    trader: { bg: D.lichen2, hat: "cap", hatc: D.weld, hatc2: D.weld2, hair: "#3A2A24", hair2: "#211712", beard: 4, skin: "#C48C62", dark: "#8F5F40", cloth: D.lichen, cloth2: D.lichen2 },
    seer: { bg: "#2A2438", hat: "hood", hatc: D.raven2, hatc2: D.raven, style: "long", hair: D.fleece, hair2: D.grey, skin: "#CFA78F", dark: "#97705C", cloth: D.raven2, cloth2: D.raven },
    smith: { bg: "#6E2F18", style: "short", hair: "#2B211E", hair2: "#17110F", beard: 8, skin: "#C58A66", dark: "#8A583D", cloth: D.walnut, cloth2: D.walnut2, back: r(0, 60, 100, 40, "#D9762B") },
    logger: { bg: D.moss, hat: "cap", hatc: D.green, hatc2: D.green2, style: "long", hair: "#B5722E", hair2: "#74421B", cloth: D.oak, cloth2: D.oak2 },
    keeper: { bg: D.night2, hat: "hood", hatc: D.grey, hatc2: D.grey2, beard: 14, hair: D.fleece, hair2: D.grey, cloth: D.grey2, cloth2: D.night },
    raider: { bg: D.raven, hat: "helm", beard: 8, hair: "#3A2F2A", hair2: "#1E1815", cloth: D.raven2, cloth2: "#0B0F12", skin: "#B98A70", dark: "#7E5745" },
    archer: { bg: D.raven, hat: "hood", hatc: D.raven2, hatc2: "#0B0F12", cloth: D.raven2, cloth2: "#0B0F12", hair: "#5B4A38", hair2: "#3A2E22", skin: "#B98A70", dark: "#7E5745" }
  };

  /* ═══════════════════════════════ SHIPS ═══════════════════════════════
     640 x 460, seen from the side. The five areas stay in the same places.   */
  function ship(q) {
    q = Object.assign({ hull: D.raven2, hull2: D.raven, sail: D.fleece, sail2: D.raven, kind: "stripes", shields: [D.grey, D.weld, D.grey2], head: 1, furled: 0, oars: 1, crew: 1, flip: 0 }, q);
    var s = "", i, x, y;
    /* rigging, mast, sail */
    s += l("M320,40 L96,262 M320,40 L548,262", "#0D1215", 2.6) + r(314, 24, 12, 280, D.oak2) + r(314, 24, 5, 280, D.oak);
    if (!q.furled) {
      var top = 66, L = 168, W = 304, n = 8, sail = "";
      var edge = function (k, yy) { var u = k / n; return yy === 0 ? (L + W * u) : (L - 14 + (W + 28) * u + 18); };
      for (i = 0; i < n; i++) sail += p("M" + edge(i, 0) + "," + top + " Q" + (edge(i, 0) - 14 + 34 * (i / n)) + ",160 " + edge(i, 1) + ",252 L" + edge(i + 1, 1) + ",252 Q" + (edge(i + 1, 0) - 14 + 34 * ((i + 1) / n)) + ",160 " + edge(i + 1, 0) + "," + top + "Z", q.kind === "stripes" ? (i % 2 ? q.sail2 : q.sail) : q.sail);
      if (q.kind === "diamonds") for (i = 0; i < 4; i++) for (y = 0; y < 3; y++) { x = 214 + i * 74 + (y % 2) * 16; sail += g(x + "," + (82 + y * 58) + " " + (x + 26) + "," + (108 + y * 58) + " " + x + "," + (134 + y * 58) + " " + (x - 26) + "," + (108 + y * 58), q.sail2); }
      if (q.kind === "beast") sail += p("M236,206 Q222,150 268,136 Q300,128 322,152 L352,128 L392,116 L374,134 L412,140 L378,152 Q372,176 342,178 Q366,196 398,190 Q376,218 338,206 Q306,196 300,178 Q276,178 280,206 Q284,226 262,228 Q240,226 236,206Z", q.sail2) + o(374, 130, 4, 4, q.sail);
      s += "<g>" + sail + p("M420,66 Q470,160 478,252 L500,252 Q500,160 472,66Z", "#000", ' opacity=".22"') + "</g>" + r(156, 58, 328, 10, D.oak2);
      s += l("M172,252 L132,288 M500,252 L524,288", "#0D1215", 2.6);
    } else s += r(156, 58, 328, 10, D.oak2) + p("M164,66 Q320,100 476,66 L476,80 Q320,120 164,80Z", q.sail);
    /* people */
    if (q.crew) for (i = 0; i < 9; i++) { x = 176 + i * 36; if (Math.abs(x - 320) < 12) continue; s += o(x, 276, 8, 9, i % 3 ? "#A77A60" : "#7E5745") + p("M" + (x - 10) + ",274 Q" + x + ",256 " + (x + 10) + ",274Z", i % 2 ? D.grey : D.grey2) + r(x - 12, 284, 24, 20, i % 2 ? D.raven2 : D.walnut2); }
    if (q.crew) for (i = 0; i < 4; i++) s += l("M" + (196 + i * 74) + ",300 L" + (206 + i * 74) + ",216", D.oak, 3.4) + g((206 + i * 74) + ",200 " + (211 + i * 74) + ",220 " + (202 + i * 74) + ",220", "#C9D0CE");
    /* hull: a long low crescent, with raised ends */
    s += p("M44,176 Q34,150 62,140 Q50,160 66,182 Q88,262 156,290 L484,290 Q556,262 574,178 Q578,150 562,120 Q600,140 598,182 Q590,300 500,366 Q470,384 420,386 L220,386 Q170,384 140,366 Q56,304 44,176Z", q.hull);
    s += p("M110,336 Q200,356 320,356 Q440,356 532,334 Q516,354 500,366 Q470,384 420,386 L220,386 Q170,384 140,366 Q124,354 110,336Z", q.hull2);
    s += l("M96,304 Q200,328 320,328 Q440,328 546,304", q.line || "#3A474E", 3.4) + l("M116,336 Q200,352 320,352 Q440,352 524,336", q.line || "#3A474E", 3) + l("M130,282 L510,282", q.trim || D.oak, 6);
    if (q.head) s += p("M574,178 Q580,140 562,116 Q556,96 576,84 Q600,74 626,88 L640,86 L632,98 L640,106 L614,108 Q600,112 604,136 L598,182Z", q.hull) + o(596, 92, 3.4, 3.4, D.weld) + g("566,110 548,104 562,98", q.hull) + g("564,126 546,124 560,116", q.hull);
    /* shields */
    for (i = 0; i < 10; i++) { x = 158 + i * 36; var c = q.shields[i % q.shields.length]; s += o(x, 300, 17, 17, "#0D1215") + o(x, 300, 14.5, 14.5, c) + (i % 2 ? p("M" + x + ",285.5 A14.5,14.5 0 0 1 " + x + ",314.5Z", "#0D1215", ' opacity=".45"') : l("M" + (x - 13) + ",300 L" + (x + 13) + ",300 M" + x + ",287 L" + x + ",313", "#0D1215", 3.4, ' opacity=".55"')) + o(x, 300, 4.6, 4.6, "#C3CAC8"); }
    if (q.oars) for (i = 0; i < 7; i++) { x = 172 + i * 48; s += l("M" + x + ",330 L" + (x - 34) + ",416", D.pine, 4.4) + l("M" + (x - 30) + ",404 L" + (x - 40) + ",430", D.oak, 8); }
    return q.flip ? '<g transform="translate(640 0) scale(-1 1)">' + s + "</g>" : s;
  }
  var SHIPS = {
    you: { hull: D.oak, hull2: D.oak2, line: D.walnut, trim: D.weld, sail: D.fleece, sail2: D.red, shields: [D.red, D.fleece, D.weld] },
    reavers: { sail: "#CFC9B8", sail2: D.raven, kind: "stripes" },
    bowmen: { sail: "#A79F8A", sail2: D.raven2, kind: "diamonds", hull: "#2E3A40", shields: [D.grey2, D.grey] },
    oath: { sail: "#3A4348", sail2: "#CFC9B8", kind: "beast", shields: [D.raven2, D.grey, D.raven2] },
    monks: { sail: "#B9B19C", sail2: "#8E8672", kind: "plain", head: 0, hull: "#4B463F", hull2: "#2F2B26", shields: [D.grey, "#6E6757"] }
  };

  window.Art = { DYE: DYE, k: { p: p, g: g, l: l, r: r, o: o, at: at, fade: fade, svg: svg, dice: dice }, thorgrim: thorgrim, thora: thora, eirikur: eirikur, head: head, PEOPLE: PEOPLE, ship: ship, SHIPS: SHIPS };
})();
