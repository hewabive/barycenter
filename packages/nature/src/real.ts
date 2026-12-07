const FLOAT = new Float64Array(1);
const WORDS = new Int32Array(FLOAT.buffer);
const HIGH = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1 ? 1 : 0;
const LOW = 1 - HIGH;

const SPLIT = 134217729;
const SHIFT = 6755399441055744;
const TWO_54 = 18014398509481984;
const TWO_MINUS_26 = 1.4901161193847656e-8;
const TWO_MINUS_27 = 7.450580596923828e-9;
const TWO_MINUS_54 = 5.551115123125783e-17;
const TWO_1023 = 8.98846567431158e307;
const TWO_MINUS_64 = 5.421010862427522e-20;
const TWO_TO_LEAST = -1074;
const TWO_TO_MOST = 1023;
const TWO_TO = new Float64Array(TWO_TO_MOST - TWO_TO_LEAST + 1);
TWO_TO[-TWO_TO_LEAST] = 1;
for (let power = 1; power <= TWO_TO_MOST; power++) {
  TWO_TO[power - TWO_TO_LEAST] = 2 * TWO_TO[power - 1 - TWO_TO_LEAST];
}
for (let power = -1; power >= TWO_TO_LEAST; power--) {
  TWO_TO[power - TWO_TO_LEAST] = TWO_TO[power + 1 - TWO_TO_LEAST] / 2;
}
const TWO_MINUS_120 = 7.52316384526264e-37;
const TWO_500 = 3.273390607896142e150;
const TWO_MINUS_500 = 3.054936363499605e-151;
const TWO_600 = 4.149515568880993e180;
const TWO_MINUS_600 = 2.409919865102884e-181;
const TWO_900 = 8.452712498170644e270;
const TWO_MINUS_900 = 1.1830521861667747e-271;

const PI = Math.PI;
const PI_LOW = 1.2246467991473532e-16;
const HALF_PI = PI / 2;
const HALF_PI_LOW = PI_LOW / 2;
const QUARTER_PI = PI / 4;
const THREE_QUARTER_PI = 2.356194490192345;
const TWO_OVER_PI = 0.6366197723675814;
const HALF_PI_PARTS = [
  1.5707963267341256, 6.077100506303966e-11, 2.0222662487111665e-21, 8.4784276603689e-32,
];
const [HALF_PI_1, HALF_PI_2, HALF_PI_3, HALF_PI_4] = HALF_PI_PARTS;
const TWO_OVER_PI_BITS = BigInt(
  "0xa2f9836e4e441529fc2757d1f534ddc0db6295993c439041fe5163abdebbc561b7246e3a424dd2e006492eea09d1921cfe1deb1cb129a73ee88235f52ebb4484e99c7026b45f7e413991d639835339f49c845f8bbdf9283b1ff897ffde05980fef2f118b5a0a6d1f6d367ecf27cb09b74f463f669e5fea2d7527bac7ebe5f17b3d0739f78a5292ea6bfb5fb11f8d5d0856033046fc7b",
);
const FAR_BITS = 120n;
const FAR_MASK = (1n << FAR_BITS) - 1n;
const FAR_HALF = 1n << (FAR_BITS - 1n);
const FAR_WHOLE = 1n << FAR_BITS;
const NEAR_REACH = 1048576;

const LN2_HIGH = 0.6931471805598903;
const LN2_LOW = 5.497923018708371e-14;
const LN2 = Math.LN2;
const [INV_LN2_HIGH, INV_LN2_LOW] = [Math.LOG2E, 2.0355273740931033e-17];
const [INV_LN10_HIGH, INV_LN10_LOW] = [Math.LOG10E, 1.098319650216765e-17];

const STEPS_PER_LN2 = 92.33248261689366;
const STEP_HIGH = 0.010830424696223417;
const STEP_LOW = 2.572804622327669e-14;
const STEP_HALF = 0.0054;
const EXP_MOST = 709.8;
const EXP_LEAST = -746;
const WHOLE_POWER_MOST = 8;
const [EXP_2, EXP_3, EXP_4, EXP_5, EXP_6] = [
  0.5, 0.16666666666657853, 0.041666666666611556, 0.008333342009442444, 0.0013888921435876963,
];
const TWO_TO_STEP_HIGH = [
  1,
  1.0108892860517005,
  1.0218971486541166,
  1.0330248790212284,
  1.0442737824274138,
  1.0556451783605572,
  1.0671404006768237,
  1.0787607977571199,
  1.0905077326652577,
  1.102382583307841,
  1.1143867425958924,
  1.1265216186082418,
  1.1387886347566916,
  1.1511892299529827,
  1.1637248587775775,
  1.1763969916502812,
  1.189207115002721,
  1.202156731452703,
  1.215247359980469,
  1.22848053610687,
  1.241857812073484,
  1.255380757024691,
  1.2690509571917332,
  1.2828700160787783,
  1.2968395546510096,
  1.3109612115247644,
  1.3252366431597413,
  1.339667524053303,
  1.3542555469368927,
  1.3690024229745905,
  1.383909881963832,
  1.3989796725383112,
  Math.SQRT2,
  1.42961333839197,
  1.4451808069770467,
  1.460917794180647,
  1.4768261459394993,
  1.4929077282912648,
  1.5091644275934228,
  1.5255981507445384,
  1.5422108254079407,
  1.559004400237837,
  1.5759808451078865,
  1.593142151342267,
  1.6104903319492543,
  1.6280274218573478,
  1.645755478153965,
  1.6636765803267364,
  1.681792830507429,
  1.7001063537185235,
  1.718619298122478,
  1.7373338352737062,
  1.7562521603732995,
  1.7753764925265212,
  1.7947090750031072,
  1.8142521755003989,
  1.8340080864093424,
  1.8539791250833855,
  1.8741676341103,
  1.8945759815869656,
  1.9152065613971474,
  1.9360617934922943,
  1.9571441241754002,
  1.978456026387951,
];
const TWO_TO_STEP_LOW = [
  0, -1.5234778603368577e-17, 5.109225028973444e-17, 7.600838874027088e-18, 8.551889705537965e-17,
  1.759325738772092e-18, -7.899853966841582e-17, -6.656660436056593e-17, -3.046782079812471e-17,
  5.2660368715706944e-17, 1.0410278456845571e-16, 5.165856758795457e-17, 8.912812676025408e-17,
  3.250710218863827e-17, 3.8292048369240935e-17, 5.554203254218079e-17, 3.982015231465646e-17,
  6.644981499252301e-17, -7.712630692681488e-17, -1.89878163130253e-17, 4.658027591836937e-17,
  -6.7113898212968784e-18, 2.667932131342186e-18, 1.713594918243561e-17, 2.5382502794888315e-17,
  -7.181536135519454e-17, -2.8587312100388614e-17, 8.927282594831732e-17, 7.70094837980299e-17,
  9.593797919118849e-17, -6.770511658794786e-17, -9.614213209051323e-17, -9.667293313452913e-17,
  -1.2031642489053655e-17, -3.0237581349939873e-17, -5.600377186075216e-17, -3.483994556892796e-17,
  1.4192920154284036e-17, -1.016455327754295e-16, -1.1024941712342561e-16, 7.949834809697621e-17,
  3.7812070533575275e-17, -1.0136916471278304e-17, -1.0094406542311964e-16, 2.4707192569797888e-17,
  -6.712955084707084e-17, -1.0125679913674773e-16, 5.8909926967131e-17, 8.199010020581497e-17,
  -8.0237193703977e-18, -1.851380418263111e-17, 3.164389299292957e-17, 2.960140695448873e-17,
  6.429731796556572e-17, 1.8227458427912087e-17, -9.969531538920349e-17, 3.283107224245627e-17,
  9.761887490727594e-17, -6.122763413004143e-17, 3.4034035352165297e-17, -1.0619946056195963e-16,
  1.0332385960676326e-16, 8.960767791036668e-17, 4.0388753109278167e-17,
];

const LOG_OFFSET = 0x3fe67000;
const [LOG_3, LOG_4, LOG_5, LOG_6, LOG_7, LOG_8] = [
  0.3333333333333339, -0.24999999999961622, 0.19999999988419925, -0.16666670229602207,
  0.14286360599853415, -0.12423707931400771,
];
const LOG_SCALE = [
  1.421875, 1.4140625, 1.40625, 1.3984375, 1.390625, 1.3828125, 1.375, 1.3671875, 1.359375,
  1.3515625, 1.34375, 1.34375, 1.3359375, 1.328125, 1.3203125, 1.3125, 1.3046875, 1.296875,
  1.2890625, 1.2890625, 1.28125, 1.2734375, 1.265625, 1.2578125, 1.2578125, 1.25, 1.2421875,
  1.234375, 1.234375, 1.2265625, 1.21875, 1.2109375, 1.2109375, 1.203125, 1.1953125, 1.1875, 1.1875,
  1.1796875, 1.171875, 1.171875, 1.1640625, 1.15625, 1.15625, 1.1484375, 1.140625, 1.140625,
  1.1328125, 1.125, 1.125, 1.1171875, 1.109375, 1.109375, 1.1015625, 1.1015625, 1.09375, 1.0859375,
  1.0859375, 1.078125, 1.078125, 1.0703125, 1.0703125, 1.0625, 1.0546875, 1.0546875, 1.046875,
  1.046875, 1.0390625, 1.0390625, 1.03125, 1.03125, 1.0234375, 1.0234375, 1.015625, 1.015625,
  1.0078125, 1.0078125, 1, 0.9921875, 0.984375, 0.9765625, 0.96875, 0.9609375, 0.95703125,
  0.94921875, 0.94140625, 0.93359375, 0.92578125, 0.921875, 0.9140625, 0.90625, 0.90234375,
  0.89453125, 0.890625, 0.8828125, 0.875, 0.87109375, 0.86328125, 0.859375, 0.8515625, 0.84765625,
  0.84375, 0.8359375, 0.83203125, 0.82421875, 0.8203125, 0.81640625, 0.80859375, 0.8046875,
  0.80078125, 0.796875, 0.7890625, 0.78515625, 0.78125, 0.77734375, 0.76953125, 0.765625,
  0.76171875, 0.7578125, 0.75390625, 0.75, 0.74609375, 0.73828125, 0.734375, 0.73046875, 0.7265625,
  0.72265625, 0.71875, 0.71484375,
];
const LOG_OF_SCALE_HIGH = [
  -0.35197642315711164, -0.3464667673461008, -0.34092658697068146, -0.3353555419212171,
  -0.32975328637257917, -0.32411946865431673, -0.31845373111855224, -0.31275571000378477,
  -0.30702503529482783, -0.3012613305781997, -0.2954642128938758, -0.2954642128938758,
  -0.28963329258294834, -0.28376817313073843, -0.27786845100354185, -0.2719337154835557,
  -0.2659635484972114, -0.25995752443691345, -0.25391520998095984, -0.25391520998095984,
  -0.2478361639045943, -0.2417199368871934, -0.23556607131286, -0.22937410106487732,
  -0.22937410106487732, -0.22314355131425145, -0.21687393830052315, -0.21056476910735,
  -0.21056476910735, -0.2042155414287663, -0.19782574332998593, -0.19139485299956505,
  -0.19139485299956505, -0.18492233849406148, -0.17840765747291698, -0.17185025692674571,
  -0.17185025692674571, -0.16524957289539088, -0.15860503017665906, -0.15860503017665906,
  -0.15191604202573217, -0.14518200984457508, -0.14518200984457508, -0.13840232285906495,
  -0.13157635778861732, -0.13157635778861732, -0.1247034785010328, -0.11778303565643,
  -0.11778303565643, -0.11081436634026431, -0.10379679368156758, -0.10379679368156758,
  -0.09672962645845473, -0.09672962645845473, -0.08961215868976069, -0.08244366921098845,
  -0.08244366921098845, -0.07522342123752424, -0.07522342123752424, -0.06795066190852594,
  -0.06795066190852594, -0.06062462181648698, -0.053244514518837605, -0.053244514518837605,
  -0.0458095360313564, -0.0458095360313564, -0.03831886430202758, -0.03831886430202758,
  -0.03077165866670839, -0.03077165866670839, -0.023167059281604452, -0.023167059281604452,
  -0.015504186535963527, -0.015504186535963527, -0.0077821404420319595, -0.0077821404420319595, 0,
  0.007843177460927109, 0.01574835696806076, 0.023716526617363343, 0.03174869831468641,
  0.039845908547249564, 0.04391923393473007, 0.05211600113898385, 0.060380510988807146,
  0.06871389254797577, 0.07711730334449385, 0.08134563945395712, 0.08985632912185793,
  0.09844007281321865, 0.10275973395778237, 0.11145544092528326, 0.11583181552509814,
  0.12464244520720058, 0.13353139262449076, 0.1380056730195065, 0.14701474296180095,
  0.151549898127314, 0.16068238169054894, 0.16528009093917717, 0.16989903679541385,
  0.17920142945763473, 0.1838852787700489, 0.1933193110035063, 0.19806991376208316,
  0.20284319251481975, 0.21245865121409224, 0.21730127569003344, 0.2221674653410446,
  0.22705745063535687, 0.2369097470784709, 0.24187253642048745, 0.2468600779316148,
  0.25187261975497677, 0.26197371574153294, 0.2670627852489815, 0.2721778859158803,
  0.27731928541629713, 0.28248725557477883, 0.28768207245184385, 0.29290401643288533,
  0.3034304294199046, 0.30873548164959175, 0.3140688276250785, 0.3194307707663029,
  0.3248216194012912, 0.33024168687052224, 0.3356912916381134,
];
const LOG_OF_SCALE_LOW = [
  -6.654491643324795e-14, -1.077574303757264e-13, 8.82452633212564e-14, 7.925157831386559e-14,
  1.1118671389559323e-13, 1.0475750058776541e-13, 1.7625431312172662e-14, -1.1211800740360982e-13,
  -8.403156304792425e-14, 3.7923164802093147e-14, 3.993416384387844e-14, 3.993416384387844e-14,
  -9.43339818951269e-14, 9.3834172236637e-14, 8.554360006566322e-14, -8.604306772808733e-14,
  7.343591369867797e-14, -1.2621729398885316e-14, -3.600176732637335e-15, -3.600176732637335e-15,
  1.3029797173308663e-14, 4.8230289429940886e-14, 9.30945949519689e-14, 3.149265065191484e-14,
  3.149265065191484e-14, 4.169796584527195e-14, -9.120937249914984e-14, 3.6507188831790577e-16,
  3.6507188831790577e-16, 7.540916511956189e-14, 6.604544877082384e-14, -6.440856150696892e-14,
  -6.440856150696892e-14, 4.9485167661250996e-14, 9.86835038673495e-14, 8.649239607212071e-14,
  8.649239607212071e-14, 8.372091099235912e-14, 2.0472357800461955e-14, 2.0472357800461955e-14,
  -1.0980754099855238e-13, 7.718001336828099e-14, 7.718001336828099e-14, -5.4183331379008994e-14,
  -1.0195735223708473e-13, -1.0195735223708473e-13, 7.556920687451337e-14, 4.654729747598445e-14,
  4.654729747598445e-14, -2.5799991283069902e-14, -7.598636597194141e-14, -7.598636597194141e-14,
  -9.638067658552277e-14, -9.638067658552277e-14, 7.355770219435029e-14, -8.614512936087814e-14,
  -8.614512936087814e-14, -6.329065958724544e-14, -6.329065958724544e-14, 1.8195060030168815e-14,
  1.8195060030168815e-14, 5.213620639136504e-14, 2.532168943117445e-14, 2.532168943117445e-14,
  6.219834199475792e-14, 6.219834199475792e-14, -1.0902154302203302e-13, -1.0902154302203302e-13,
  -4.529814257790929e-14, -4.529814257790929e-14, 7.007359704310036e-14, 7.007359704310036e-14,
  -1.7274567499706107e-15, -1.7274567499706107e-15, -2.298941004620351e-14, -2.298941004620351e-14,
  0, 9.878410481031469e-14, 7.840703382506278e-14, -4.730054772033249e-14, -1.0610652735224087e-13,
  -4.9893776716773285e-14, 1.0541743854342862e-13, 3.0171021061886944e-14, 1.0033424888676119e-13,
  7.603386951772729e-14, -6.255850200176405e-14, -4.713370778300984e-15, 3.1218748807418837e-15,
  3.3871241029241416e-14, -1.3438406228830954e-14, 3.957125899799804e-14, 2.3568822182038756e-14,
  7.601671269852866e-14, 3.1859736349078334e-14, -6.278619479555556e-14, 8.710783796122478e-15,
  -1.1307104809870373e-13, -7.547106028244807e-14, -7.424679100316254e-14, -1.6376276414097503e-14,
  7.626153677429339e-14, 8.84637355812087e-14, -1.0320443688698849e-14, 1.0634128304268335e-14,
  -6.827661787185498e-14, 1.0115944196590467e-13, -5.204008743405884e-14, 1.0970699320566433e-13,
  -1.078736749871691e-14, -1.1318526912023687e-13, -7.252318953240293e-16, -8.899851356560444e-14,
  9.331234677945918e-14, 4.102651071698446e-14, 6.371947269815667e-14, -6.465103064005256e-14,
  -6.279055732660844e-14, -1.0190482133505088e-13, -6.292357389008195e-14, 4.727452940514406e-14,
  1.548345993498083e-14, 2.1522127491642888e-14, -1.0263280755261064e-13, 5.834357420090924e-14,
  -5.351646604259541e-14, 5.4612144489920215e-14, 2.8136969901227338e-14,
];

const [SIN_3, SIN_5, SIN_7, SIN_9, SIN_11, SIN_13] = [
  -0.1666666666666663, 0.00833333333332184, -0.0001984126982935853, 2.7557313538516178e-6,
  -2.5050734389711844e-8, 1.5895433324417965e-10,
];
const [COS_4, COS_6, COS_8, COS_10, COS_12, COS_14] = [
  0.041666666666666595, -0.0013888888888873342, 2.480158728900208e-5, -2.755731421703884e-7,
  2.0875705396017522e-9, -1.1358749238551365e-11,
];
const [ATAN_3, ATAN_5, ATAN_7, ATAN_9] = [
  -0.3333333333333276, 0.1999999999428065, -0.14285696577551452, 0.11089508153301864,
];
const ATAN_STEPS = 16;
const ATAN_OF_STEP_HIGH = [
  0, 0.06241880999595735, 0.12435499454676144, 0.18534794999569476, 0.24497866312686414,
  0.3028848683749714, 0.35877067027057225, 0.4124104415973873, 0.4636476090008061,
  0.5123894603107377, 0.5585993153435624, 0.6022873461349642, 0.6435011087932844,
  0.6823165548747481, 0.7188299996216245, 0.7531512809621944, 0.7853981633974483,
];
const ATAN_OF_STEP_LOW = [
  0, -1.5490756308295046e-18, -3.1253241424539383e-18, 4.180692268843079e-18,
  1.0698755618734451e-17, -1.1010827903001369e-17, -2.4623815582638635e-17, -1.587652227770689e-17,
  2.2698777452961687e-17, -2.5462781472855804e-17, -5.4556305485916264e-18, 2.950430737228402e-17,
  1.5834785051444286e-17, 6.943223671560008e-18, -2.1478388444456983e-17, -2.4256934659182068e-17,
  3.061616997868383e-17,
];
const [CBRT_0, CBRT_1, CBRT_2, CBRT_3, CBRT_4] = [
  0.5069793623686996, 0.7181539807449616, -0.30061160113581387, 0.08609136513102489,
  -0.010603899461119785,
];
const CBRT_OF_TWO = [1, 1.2599210498948732, 1.5874010519681996];
const CBRT_TARGET = [1, 2, 4];

const SINH_FAR = 22;
const TANH_FAR = 22;
const EXPM1_LEAST = -40;
const EXPM1_FAR = 40;
const ACOSH_FAR = 268435456;

const TAIL = new Float64Array(1);
let quadrant = 0;

function productTail(a: number, b: number, product: number): number {
  const splitA = SPLIT * a;
  const aHigh = splitA - (splitA - a);
  const aLow = a - aHigh;
  const splitB = SPLIT * b;
  const bHigh = splitB - (splitB - b);
  const bLow = b - bHigh;
  return aHigh * bHigh - product + aHigh * bLow + aLow * bHigh + aLow * bLow;
}

function sumTail(a: number, b: number, sum: number): number {
  const bVirtual = sum - a;
  return a - (sum - bVirtual) + (b - bVirtual);
}

function twoTo(power: number): number {
  return TWO_TO[power - TWO_TO_LEAST];
}

function scaled(value: number, power: number): number {
  if (power > TWO_TO_MOST) {
    return value * TWO_1023 * twoTo(power - TWO_TO_MOST);
  }
  if (power < TWO_TO_LEAST) {
    return value * twoTo(power + 64) * TWO_MINUS_64;
  }
  return value * twoTo(power);
}

function expOf(high: number, low: number, power: number): number {
  const steps = high * STEPS_PER_LN2 + SHIFT - SHIFT;
  const exact = high - steps * STEP_HIGH;
  const shifted = steps * STEP_LOW;
  const reduced = exact - shifted;
  const square = reduced * reduced;
  const curve =
    reduced +
    square * (EXP_2 + reduced * EXP_3 + square * (EXP_4 + reduced * EXP_5 + square * EXP_6));
  const fit = curve + (exact - reduced - shifted + low) * (1 + curve);
  const whole = steps | 0;
  const step = whole & 63;
  const base = TWO_TO_STEP_HIGH[step];
  return scaled(base + (TWO_TO_STEP_LOW[step] + base * fit), (whole >> 6) + power);
}

export function exp(x: number): number {
  if (x < EXP_MOST) {
    return x > EXP_LEAST ? expOf(x, 0, 0) : 0;
  }
  return Number.isNaN(x) ? NaN : Infinity;
}

function expm1Of(x: number): number {
  const size = Math.abs(x);
  if (size < STEP_HALF) {
    const curve = x * x * (EXP_2 + x * (EXP_3 + x * (EXP_4 + x * (EXP_5 + x * EXP_6))));
    const sum = x + curve;
    TAIL[0] = sumTail(x, curve, sum);
    return sum;
  }
  if (x > EXPM1_FAR) {
    TAIL[0] = 0;
    return exp(x);
  }
  const steps = x * STEPS_PER_LN2 + SHIFT - SHIFT;
  const exact = x - steps * STEP_HIGH;
  const carried = -steps * STEP_LOW;
  const reduced = exact + carried;
  const reducedLow = exact - reduced + carried;
  const curve =
    reduced *
      reduced *
      (EXP_2 + reduced * (EXP_3 + reduced * (EXP_4 + reduced * (EXP_5 + reduced * EXP_6)))) +
    reducedLow;
  const whole = steps | 0;
  const step = whole & 63;
  const scale = twoTo(whole >> 6);
  const base = TWO_TO_STEP_HIGH[step];
  const raised = base * reduced;
  const raisedTail = productTail(base, reduced, raised);
  const lead = scale * base;
  const first = lead - 1;
  const firstTail = sumTail(lead, -1, first);
  const added = scale * raised;
  const second = first + added;
  const tail =
    firstTail +
    sumTail(first, added, second) +
    scale * (raisedTail + base * curve + TWO_TO_STEP_LOW[step] * (1 + reduced + curve));
  const result = second + tail;
  TAIL[0] = second - result + tail;
  return result;
}

export function expm1(x: number): number {
  if (!(x > EXPM1_LEAST)) {
    return Number.isNaN(x) ? NaN : -1;
  }
  return Math.abs(x) < TWO_MINUS_54 ? x : expm1Of(x);
}

function logOf(x: number): number {
  FLOAT[0] = x;
  let high = WORDS[HIGH];
  let value = x;
  let shift = 0;
  if (high < 0x00100000) {
    value = x * TWO_54;
    FLOAT[0] = value;
    high = WORDS[HIGH];
    shift = -54;
  }
  const offset = high - LOG_OFFSET;
  const power = offset >> 20;
  const index = (offset >> 13) & 127;
  const fraction = value * twoTo(-power);
  const fractionHigh = fraction + 512 - 512;
  const fractionLow = fraction - fractionHigh;
  const scale = LOG_SCALE[index];
  const reduced = scale * fractionHigh - 1 + scale * fractionLow;
  const whole = power + shift;
  const lead = whole * LN2_HIGH + LOG_OF_SCALE_HIGH[index];
  const square = reduced * reduced;
  const fit =
    LOG_3 +
    reduced * LOG_4 +
    square * (LOG_5 + reduced * LOG_6) +
    square * square * (LOG_7 + reduced * LOG_8);
  const first = lead + reduced;
  const tail =
    sumTail(lead, reduced, first) +
    (whole * LN2_LOW + LOG_OF_SCALE_LOW[index] + square * (reduced * fit - 0.5));
  TAIL[0] = tail;
  return first;
}

export function log(x: number): number {
  if (x > 0 && x < Infinity) {
    return logOf(x) + TAIL[0];
  }
  if (x === 0) {
    return -Infinity;
  }
  return x === Infinity ? Infinity : NaN;
}

export function log1p(x: number): number {
  if (!(x > -1)) {
    return x === -1 ? -Infinity : NaN;
  }
  if (x === Infinity) {
    return Infinity;
  }
  if (Math.abs(x) < TWO_MINUS_54) {
    return x;
  }
  const sum = 1 + x;
  const tail = sumTail(1, x, sum);
  const high = logOf(sum);
  return high + (TAIL[0] + tail / sum);
}

function scaledLog(x: number, high: number, low: number): number {
  if (x > 0 && x < Infinity) {
    const value = logOf(x);
    const product = value * high;
    return product + (productTail(value, high, product) + (TAIL[0] * high + value * low));
  }
  if (x === 0) {
    return -Infinity;
  }
  return x === Infinity ? Infinity : NaN;
}

export function log2(x: number): number {
  return scaledLog(x, INV_LN2_HIGH, INV_LN2_LOW);
}

export function log10(x: number): number {
  return scaledLog(x, INV_LN10_HIGH, INV_LN10_LOW);
}

function wholePower(x: number, y: number): number {
  let product = 1;
  let base = x;
  for (let left = Math.abs(y) | 0; left > 0; left >>= 1) {
    if ((left & 1) === 1) {
      product *= base;
    }
    if (left > 1) {
      base *= base;
    }
  }
  return y < 0 ? 1 / product : product;
}

function edgePower(x: number, y: number): number {
  if (y === 0) {
    return 1;
  }
  if (Number.isNaN(x) || Number.isNaN(y)) {
    return NaN;
  }
  const size = Math.abs(x);
  if (y === Infinity || y === -Infinity) {
    if (size === 1) {
      return NaN;
    }
    return size > 1 === y > 0 ? Infinity : 0;
  }
  const whole = Math.floor(y) === y;
  const odd = whole && Math.abs(y % 2) === 1;
  if (size === 0 || size === Infinity) {
    const negative = x < 0 || 1 / x < 0;
    const grows = (size === 0) === y < 0;
    if (negative && odd) {
      return grows ? -Infinity : -0;
    }
    return grows ? Infinity : 0;
  }
  if (!whole) {
    return NaN;
  }
  const result = powerOf(size, y);
  return odd ? -result : result;
}

function powerOf(x: number, y: number): number {
  if (x > 0 && x < Infinity && y - y === 0) {
    if ((y <= WHOLE_POWER_MOST && y >= -WHOLE_POWER_MOST && Math.floor(y) === y) || x === 1) {
      return wholePower(x, y);
    }
    const first = logOf(x);
    const value = first + TAIL[0];
    const low = first - value + TAIL[0];
    const high = y * value;
    if (high > EXP_LEAST && high < -EXP_LEAST) {
      return expOf(high, productTail(y, value, high) + y * low, 0);
    }
    return high > 0 ? Infinity : 0;
  }
  return edgePower(x, y);
}

export function pow(x: number, y: number): number {
  if (y === 2) {
    return x * x;
  }
  if (y === 3) {
    return x * x * x;
  }
  if (y === 4) {
    const square = x * x;
    return square * square;
  }
  if (y === 0.5) {
    return x === -Infinity ? Infinity : x === 0 ? 0 : Math.sqrt(x);
  }
  return powerOf(x, y);
}

export function cbrt(x: number): number {
  const size = Math.abs(x);
  if (size === 0 || !(size < Infinity)) {
    return x;
  }
  FLOAT[0] = size;
  let high = WORDS[HIGH];
  let value = size;
  let shift = 0;
  if (high < 0x00100000) {
    value = size * TWO_54;
    FLOAT[0] = value;
    high = WORDS[HIGH];
    shift = -18;
  }
  const power = (high >> 20) - 1023;
  const third = Math.floor(power / 3);
  const left = power - 3 * third;
  const fraction = value * twoTo(-power);
  const target = fraction * CBRT_TARGET[left];
  let root =
    CBRT_OF_TWO[left] *
    (CBRT_0 + fraction * (CBRT_1 + fraction * (CBRT_2 + fraction * (CBRT_3 + fraction * CBRT_4))));
  root -= (root * root * root - target) / (3 * root * root);
  const square = root * root;
  const squareTail = productTail(root, root, square);
  const cube = root * square;
  const cubeTail = productTail(root, square, cube);
  const residual = cube - target + (cubeTail + root * squareTail);
  root -= residual / (3 * square);
  const result = root * twoTo(third + shift);
  return x < 0 ? -result : result;
}

function reducedNear(x: number): number {
  const steps = x * TWO_OVER_PI + SHIFT - SHIFT;
  quadrant = (steps | 0) & 3;
  const first = x - steps * HALF_PI_1;
  const second = steps * HALF_PI_2;
  const difference = first - second;
  const differenceTail = sumTail(first, -second, difference);
  const tail = differenceTail - (steps * HALF_PI_3 + steps * HALF_PI_4);
  const result = difference + tail;
  TAIL[0] = sumTail(difference, tail, result);
  return result;
}

function reducedFar(x: number): number {
  FLOAT[0] = x;
  const high = WORDS[HIGH];
  const low = WORDS[LOW];
  const power = ((high >>> 20) & 0x7ff) - 1075;
  const whole = (BigInt((high & 0x000fffff) | 0x00100000) << 32n) | BigInt(low >>> 0);
  const kept = ((whole * TWO_OVER_PI_BITS) >> BigInt(1080 - power)) & ((FAR_WHOLE << 2n) - 1n);
  let part = kept & FAR_MASK;
  let turns = Number(kept >> FAR_BITS);
  if (part >= FAR_HALF) {
    part -= FAR_WHOLE;
    turns += 1;
  }
  const partHigh = Number(part);
  const partLow = Number(part - BigInt(partHigh));
  const share = partHigh * TWO_MINUS_120;
  const shareLow = partLow * TWO_MINUS_120;
  const product = share * HALF_PI;
  const productLow =
    productTail(share, HALF_PI, product) + (share * HALF_PI_LOW + shareLow * HALF_PI);
  const result = product + productLow;
  const resultLow = product - result + productLow;
  const negative = (high & 0x80000000) !== 0;
  quadrant = (negative ? 4 - (turns & 3) : turns) & 3;
  TAIL[0] = negative ? -resultLow : resultLow;
  return negative ? -result : result;
}

function reduced(x: number): number {
  return Math.abs(x) < NEAR_REACH ? reducedNear(x) : reducedFar(x);
}

function sinOf(r: number, low: number): number {
  const square = r * r;
  const cube = square * r;
  const fit = SIN_5 + square * (SIN_7 + square * (SIN_9 + square * (SIN_11 + square * SIN_13)));
  return r + (cube * SIN_3 + (cube * square * fit + low * (1 - 0.5 * square)));
}

function cosOf(r: number, low: number): number {
  const square = r * r;
  const half = 0.5 * square;
  const lead = 1 - half;
  const fit =
    COS_4 +
    square * (COS_6 + square * (COS_8 + square * (COS_10 + square * (COS_12 + square * COS_14))));
  return (
    lead + (1 - lead - half + (square * square * fit - (0.5 * productTail(r, r, square) + r * low)))
  );
}

export function sin(x: number): number {
  const size = Math.abs(x);
  if (size < QUARTER_PI) {
    return size < TWO_MINUS_27 ? x : sinOf(x, 0);
  }
  if (!(size < Infinity)) {
    return NaN;
  }
  const r = reduced(x);
  const low = TAIL[0];
  switch (quadrant) {
    case 0:
      return sinOf(r, low);
    case 1:
      return cosOf(r, low);
    case 2:
      return -sinOf(r, low);
    default:
      return -cosOf(r, low);
  }
}

export function cos(x: number): number {
  const size = Math.abs(x);
  if (size < QUARTER_PI) {
    return size < TWO_MINUS_27 ? 1 : cosOf(x, 0);
  }
  if (!(size < Infinity)) {
    return NaN;
  }
  const r = reduced(x);
  const low = TAIL[0];
  switch (quadrant) {
    case 0:
      return cosOf(r, low);
    case 1:
      return -sinOf(r, low);
    case 2:
      return -cosOf(r, low);
    default:
      return sinOf(r, low);
  }
}

function atanNear(z: number, zLow: number): number {
  const steps = z * ATAN_STEPS + SHIFT - SHIFT;
  const step = steps | 0;
  let t = z;
  let tLow = zLow;
  if (step > 0) {
    const centre = steps / ATAN_STEPS;
    const top = z - centre;
    const product = z * centre;
    const productLow = productTail(z, centre, product) + zLow * centre;
    const bottom = 1 + product;
    const bottomLow = sumTail(1, product, bottom) + productLow;
    t = top / bottom;
    const back = t * bottom;
    tLow = (top - back - productTail(t, bottom, back) - t * bottomLow + zLow) / bottom;
  }
  const square = t * t;
  const lead = ATAN_OF_STEP_HIGH[step];
  const first = lead + t;
  const tail =
    sumTail(lead, t, first) +
    (ATAN_OF_STEP_LOW[step] +
      tLow +
      t * square * (ATAN_3 + square * (ATAN_5 + square * (ATAN_7 + square * ATAN_9))));
  const result = first + tail;
  TAIL[0] = first - result + tail;
  return result;
}

function atanOf(z: number, zLow: number): number {
  if (z <= 1) {
    return atanNear(z, zLow);
  }
  if (z > TWO_54) {
    TAIL[0] = HALF_PI_LOW - 1 / z;
    return HALF_PI;
  }
  const inverse = 1 / z;
  const back = inverse * z;
  const inverseLow = (1 - back - productTail(inverse, z, back) - inverse * zLow) / z;
  const near = atanNear(inverse, inverseLow);
  const nearLow = TAIL[0];
  const result = HALF_PI - near;
  const tail = sumTail(HALF_PI, -near, result) + (HALF_PI_LOW - nearLow);
  const sum = result + tail;
  TAIL[0] = result - sum + tail;
  return sum;
}

function fromHalfTurn(angle: number, angleLow: number): number {
  const result = PI - angle;
  const tail = sumTail(PI, -angle, result) + (PI_LOW - angleLow);
  const sum = result + tail;
  TAIL[0] = result - sum + tail;
  return sum;
}

export function atan(x: number): number {
  const size = Math.abs(x);
  if (size < TWO_MINUS_27 || Number.isNaN(x)) {
    return x;
  }
  const angle = atanOf(size, 0);
  return x < 0 ? -angle : angle;
}

export function atan2(y: number, x: number): number {
  if (Number.isNaN(x) || Number.isNaN(y)) {
    return NaN;
  }
  const below = y < 0 || 1 / y < 0;
  const behind = x < 0 || 1 / x < 0;
  if (y === 0) {
    return behind ? (below ? -PI : PI) : y;
  }
  const height = Math.abs(y);
  const width = Math.abs(x);
  if (width === 0) {
    return below ? -HALF_PI : HALF_PI;
  }
  if (width === Infinity || height === Infinity) {
    const angle =
      width === Infinity
        ? height === Infinity
          ? behind
            ? THREE_QUARTER_PI
            : QUARTER_PI
          : behind
            ? PI
            : 0
        : HALF_PI;
    return below ? -angle : angle;
  }
  const most = Math.max(height, width);
  const scale = most > TWO_900 ? TWO_MINUS_600 : most < TWO_MINUS_900 ? TWO_600 : 1;
  const steep = height > width;
  const top = (steep ? width : height) * scale;
  const bottom = (steep ? height : width) * scale;
  const ratio = top / bottom;
  const back = ratio * bottom;
  const ratioLow = (top - back - productTail(ratio, bottom, back)) / bottom;
  let angle = atanNear(ratio, ratioLow);
  let angleLow = TAIL[0];
  if (steep) {
    const turned = HALF_PI - angle;
    const tail = sumTail(HALF_PI, -angle, turned) + (HALF_PI_LOW - angleLow);
    angle = turned + tail;
    angleLow = turned - angle + tail;
  }
  if (behind) {
    angle = fromHalfTurn(angle, angleLow);
  }
  return below ? -angle : angle;
}

function rootOfOneLess(size: number): number {
  const square = size * size;
  const left = 1 - square;
  const leftLow = sumTail(1, -square, left) - productTail(size, size, square);
  const root = Math.sqrt(left);
  const back = root * root;
  TAIL[0] = (left - back - productTail(root, root, back) + leftLow) / (2 * root);
  return root;
}

export function asin(x: number): number {
  const size = Math.abs(x);
  if (!(size <= 1)) {
    return NaN;
  }
  if (size < TWO_MINUS_26) {
    return x;
  }
  if (size === 1) {
    return x > 0 ? HALF_PI : -HALF_PI;
  }
  const root = rootOfOneLess(size);
  const rootLow = TAIL[0];
  const ratio = size / root;
  const back = ratio * root;
  const ratioLow = (size - back - productTail(ratio, root, back) - ratio * rootLow) / root;
  const angle = atanOf(ratio, ratioLow);
  return x < 0 ? -angle : angle;
}

export function acos(x: number): number {
  const size = Math.abs(x);
  if (!(size <= 1)) {
    return NaN;
  }
  if (size === 0) {
    return HALF_PI;
  }
  if (size === 1) {
    return x > 0 ? 0 : PI;
  }
  const root = rootOfOneLess(size);
  const rootLow = TAIL[0];
  const ratio = root / size;
  const back = ratio * size;
  const ratioLow = (root - back - productTail(ratio, size, back) + rootLow) / size;
  const angle = atanOf(ratio, ratioLow);
  return x < 0 ? fromHalfTurn(angle, TAIL[0]) : angle;
}

function quotientTail(
  top: number,
  topLow: number,
  bottom: number,
  bottomLow: number,
  ratio: number,
): number {
  const back = ratio * bottom;
  return (top - back - productTail(ratio, bottom, back) + topLow - ratio * bottomLow) / bottom;
}

export function cosh(x: number): number {
  const size = Math.abs(x);
  if (size < TWO_MINUS_27) {
    return Number.isNaN(x) ? NaN : 1;
  }
  if (size < SINH_FAR) {
    const grown = expm1Of(size);
    const grownLow = TAIL[0];
    const whole = 1 + grown;
    const wholeLow = sumTail(1, grown, whole) + grownLow;
    const inverse = 1 / whole;
    const inverseLow = quotientTail(1, 0, whole, wholeLow, inverse);
    const sum = whole + inverse;
    return 0.5 * (sum + (sumTail(whole, inverse, sum) + wholeLow + inverseLow));
  }
  return size < EXP_MOST + 1 ? expOf(size, 0, -1) : Number.isNaN(x) ? NaN : Infinity;
}

export function sinh(x: number): number {
  const size = Math.abs(x);
  if (size < TWO_MINUS_27 || Number.isNaN(x)) {
    return x;
  }
  let result: number;
  if (size < SINH_FAR) {
    const grown = expm1Of(size);
    const grownLow = TAIL[0];
    const whole = 1 + grown;
    const wholeLow = sumTail(1, grown, whole) + grownLow;
    const ratio = grown / whole;
    const ratioLow = quotientTail(grown, grownLow, whole, wholeLow, ratio);
    const sum = grown + ratio;
    result = 0.5 * (sum + (sumTail(grown, ratio, sum) + grownLow + ratioLow));
  } else {
    result = size < EXP_MOST + 1 ? expOf(size, 0, -1) : Infinity;
  }
  return x < 0 ? -result : result;
}

export function tanh(x: number): number {
  const size = Math.abs(x);
  if (size < TWO_MINUS_27 || Number.isNaN(x)) {
    return x;
  }
  let result = 1;
  if (size < TANH_FAR) {
    const grown = expm1Of(2 * size);
    const grownLow = TAIL[0];
    const bottom = grown + 2;
    const bottomLow = sumTail(grown, 2, bottom) + grownLow;
    const ratio = grown / bottom;
    result = ratio + quotientTail(grown, grownLow, bottom, bottomLow, ratio);
  }
  return x < 0 ? -result : result;
}

export function acosh(x: number): number {
  if (!(x > 1)) {
    return x === 1 ? 0 : NaN;
  }
  if (x > ACOSH_FAR) {
    return x === Infinity ? Infinity : logOf(x) + (TAIL[0] + LN2);
  }
  const over = x - 1;
  const after = x + 1;
  const product = over * after;
  const productLow = productTail(over, after, product) + over * sumTail(x, 1, after);
  const root = Math.sqrt(product);
  const back = root * root;
  const rootLow = (product - back - productTail(root, root, back) + productLow) / (2 * root);
  if (x > 2) {
    const sum = x + root;
    const sumLow = sumTail(x, root, sum) + rootLow;
    const high = logOf(sum);
    return high + (TAIL[0] + sumLow / sum);
  }
  const sum = over + root;
  const sumLow = sumTail(over, root, sum) + rootLow;
  const whole = 1 + sum;
  const wholeLow = sumTail(1, sum, whole) + sumLow;
  const high = logOf(whole);
  return high + (TAIL[0] + wholeLow / whole);
}

export function hypot(a: number, b: number, c = 0): number {
  const sizeA = Math.abs(a);
  const sizeB = Math.abs(b);
  const sizeC = Math.abs(c);
  if (sizeA === Infinity || sizeB === Infinity || sizeC === Infinity) {
    return Infinity;
  }
  const most = Math.max(sizeA, sizeB, sizeC);
  if (Number.isNaN(most)) {
    return NaN;
  }
  if (most === 0) {
    return 0;
  }
  const scale = most > TWO_500 ? TWO_MINUS_600 : most < TWO_MINUS_500 ? TWO_600 : 1;
  const x = sizeA * scale;
  const y = sizeB * scale;
  const z = sizeC * scale;
  return Math.sqrt(x * x + y * y + z * z) / scale;
}
