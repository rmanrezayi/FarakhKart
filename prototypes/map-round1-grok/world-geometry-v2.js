/**
 * FARAKHKART world geometry v2 — task FK-MAP-003
 * Independent of world-geometry.js. Coordinates are world units on a 4096 x 2048 plane.
 * Equator is Y = 1024. No renderer, routes, movement, or saves.
 * Silhouettes: northwest cape and southern bay, northeast gulf, elongated southwest,
 * medium southeast with an eastern spur. Two southern archipelagos.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.FarakhKartWorldGeometryV2 = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  var WIDTH = 4096;
  var HEIGHT = 2048;
  var EQUATOR_Y = 1024;

  var continents = [
  {
    "id": "continent_nw",
    "region": "northwest",
    "ring": [
      [
        311,
        587
      ],
      [
        312,
        523
      ],
      [
        354,
        476
      ],
      [
        382,
        432
      ],
      [
        422,
        398
      ],
      [
        455,
        346
      ],
      [
        516,
        338
      ],
      [
        573,
        309
      ],
      [
        636,
        304
      ],
      [
        702,
        274
      ],
      [
        774,
        287
      ],
      [
        844,
        297
      ],
      [
        911,
        321
      ],
      [
        956,
        283
      ],
      [
        1014,
        296
      ],
      [
        1071,
        309
      ],
      [
        1116,
        347
      ],
      [
        1175,
        375
      ],
      [
        1202,
        433
      ],
      [
        1235,
        481
      ],
      [
        1254,
        536
      ],
      [
        1296,
        588
      ],
      [
        1300,
        640
      ],
      [
        1350,
        670
      ],
      [
        1405,
        715
      ],
      [
        1450,
        770
      ],
      [
        1490,
        820
      ],
      [
        1515,
        875
      ],
      [
        1550,
        920
      ],
      [
        1592,
        948
      ],
      [
        1540,
        930
      ],
      [
        1490,
        900
      ],
      [
        1430,
        865
      ],
      [
        1370,
        835
      ],
      [
        1310,
        815
      ],
      [
        1260,
        825
      ],
      [
        1215,
        875
      ],
      [
        1180,
        920
      ],
      [
        1145,
        940
      ],
      [
        1116,
        947
      ],
      [
        1088,
        995
      ],
      [
        1048,
        1033
      ],
      [
        1035,
        1099
      ],
      [
        979,
        1136
      ],
      [
        932,
        1165
      ],
      [
        876,
        1170
      ],
      [
        815,
        1164
      ],
      [
        774,
        1118
      ],
      [
        745,
        1158
      ],
      [
        705,
        1187
      ],
      [
        645,
        1195
      ],
      [
        602,
        1153
      ],
      [
        566,
        1190
      ],
      [
        516,
        1204
      ],
      [
        465,
        1175
      ],
      [
        448,
        1118
      ],
      [
        415,
        1070
      ],
      [
        396,
        1016
      ],
      [
        354,
        963
      ],
      [
        362,
        896
      ],
      [
        332,
        839
      ],
      [
        328,
        776
      ],
      [
        290,
        731
      ],
      [
        294,
        673
      ],
      [
        295,
        628
      ]
    ]
  },
  {
    "id": "continent_ne",
    "region": "northeast",
    "ring": [
      [
        1949,
        934
      ],
      [
        1908,
        896
      ],
      [
        1870,
        850
      ],
      [
        1825,
        805
      ],
      [
        1795,
        760
      ],
      [
        1810,
        720
      ],
      [
        1880,
        715
      ],
      [
        1944,
        671
      ],
      [
        1996,
        637
      ],
      [
        2026,
        590
      ],
      [
        2074,
        559
      ],
      [
        2110,
        511
      ],
      [
        2167,
        497
      ],
      [
        2219,
        459
      ],
      [
        2277,
        434
      ],
      [
        2331,
        388
      ],
      [
        2402,
        387
      ],
      [
        2470,
        364
      ],
      [
        2542,
        364
      ],
      [
        2616,
        356
      ],
      [
        2683,
        387
      ],
      [
        2744,
        365
      ],
      [
        2808,
        356
      ],
      [
        2879,
        357
      ],
      [
        2933,
        403
      ],
      [
        2994,
        424
      ],
      [
        3042,
        465
      ],
      [
        3102,
        489
      ],
      [
        3136,
        543
      ],
      [
        3180,
        586
      ],
      [
        3214,
        637
      ],
      [
        3260,
        682
      ],
      [
        3261,
        746
      ],
      [
        3257,
        804
      ],
      [
        3230,
        856
      ],
      [
        3271,
        894
      ],
      [
        3277,
        950
      ],
      [
        3306,
        985
      ],
      [
        3323,
        1028
      ],
      [
        3309,
        1076
      ],
      [
        3261,
        1090
      ],
      [
        3203,
        1086
      ],
      [
        3152,
        1059
      ],
      [
        3116,
        1107
      ],
      [
        3058,
        1121
      ],
      [
        3001,
        1104
      ],
      [
        2949,
        1075
      ],
      [
        2915,
        1126
      ],
      [
        2855,
        1137
      ],
      [
        2795,
        1125
      ],
      [
        2745,
        1090
      ],
      [
        2710,
        1138
      ],
      [
        2652,
        1153
      ],
      [
        2594,
        1136
      ],
      [
        2542,
        1106
      ],
      [
        2509,
        1157
      ],
      [
        2449,
        1168
      ],
      [
        2389,
        1156
      ],
      [
        2339,
        1121
      ],
      [
        2281,
        1107
      ],
      [
        2246,
        1059
      ],
      [
        2202,
        1025
      ],
      [
        2167,
        981
      ],
      [
        2143,
        1031
      ],
      [
        2089,
        1043
      ],
      [
        2050,
        1021
      ],
      [
        2027,
        981
      ],
      [
        1978,
        974
      ]
    ]
  },
  {
    "id": "continent_sw",
    "region": "southwest",
    "ring": [
      [
        336,
        1300
      ],
      [
        370,
        1270
      ],
      [
        415,
        1275
      ],
      [
        462,
        1289
      ],
      [
        504,
        1315
      ],
      [
        554,
        1343
      ],
      [
        568,
        1399
      ],
      [
        596,
        1444
      ],
      [
        603,
        1498
      ],
      [
        630,
        1543
      ],
      [
        623,
        1596
      ],
      [
        614,
        1643
      ],
      [
        593,
        1685
      ],
      [
        590,
        1734
      ],
      [
        548,
        1760
      ],
      [
        541,
        1801
      ],
      [
        514,
        1834
      ],
      [
        550,
        1862
      ],
      [
        553,
        1908
      ],
      [
        583,
        1936
      ],
      [
        603,
        1972
      ],
      [
        584,
        2014
      ],
      [
        538,
        2022
      ],
      [
        491,
        2030
      ],
      [
        445,
        2017
      ],
      [
        393,
        2008
      ],
      [
        361,
        1967
      ],
      [
        323,
        1932
      ],
      [
        296,
        1888
      ],
      [
        250,
        1855
      ],
      [
        242,
        1799
      ],
      [
        214,
        1751
      ],
      [
        207,
        1695
      ],
      [
        180,
        1644
      ],
      [
        188,
        1587
      ],
      [
        186,
        1532
      ],
      [
        197,
        1478
      ],
      [
        194,
        1423
      ],
      [
        232,
        1384
      ],
      [
        243,
        1348
      ],
      [
        272,
        1325
      ],
      [
        297,
        1295
      ]
    ]
  },
  {
    "id": "continent_se",
    "region": "southeast",
    "ring": [
      [
        2606,
        1414
      ],
      [
        2643,
        1354
      ],
      [
        2709,
        1332
      ],
      [
        2779,
        1298
      ],
      [
        2854,
        1280
      ],
      [
        2922,
        1241
      ],
      [
        2999,
        1259
      ],
      [
        3075,
        1266
      ],
      [
        3144,
        1301
      ],
      [
        3218,
        1316
      ],
      [
        3268,
        1373
      ],
      [
        3325,
        1413
      ],
      [
        3371,
        1466
      ],
      [
        3442,
        1491
      ],
      [
        3475,
        1559
      ],
      [
        3518,
        1603
      ],
      [
        3537,
        1663
      ],
      [
        3526,
        1722
      ],
      [
        3475,
        1756
      ],
      [
        3428,
        1799
      ],
      [
        3371,
        1828
      ],
      [
        3310,
        1886
      ],
      [
        3226,
        1890
      ],
      [
        3157,
        1920
      ],
      [
        3082,
        1921
      ],
      [
        3003,
        1923
      ],
      [
        2937,
        1880
      ],
      [
        2871,
        1851
      ],
      [
        2813,
        1807
      ],
      [
        2742,
        1782
      ],
      [
        2709,
        1714
      ],
      [
        2657,
        1672
      ],
      [
        2626,
        1611
      ],
      [
        2567,
        1580
      ],
      [
        2544,
        1518
      ],
      [
        2516,
        1491
      ],
      [
        2502,
        1456
      ],
      [
        2513,
        1404
      ],
      [
        2564,
        1394
      ],
      [
        2592,
        1391
      ]
    ]
  }
];
  var islands = [
  {
    "id": "island_arch_w1",
    "region": "central-south",
    "ring": [
        [1522, 1536],
        [1568, 1508],
        [1621, 1529],
        [1646, 1579],
        [1611, 1632],
        [1554, 1643],
        [1512, 1597]
    ]
  },
  {
    "id": "island_arch_w2",
    "region": "central-south",
    "ring": [
        [1748, 1618],
        [1795, 1591],
        [1853, 1615],
        [1877, 1669],
        [1836, 1724],
        [1778, 1710],
        [1737, 1663]
    ]
  },
  {
    "id": "island_arch_w3",
    "region": "central-south",
    "ring": [
        [1548, 1777],
        [1596, 1746],
        [1654, 1770],
        [1681, 1825],
        [1637, 1879],
        [1579, 1865],
        [1538, 1818]
    ]
  },
  {
    "id": "island_arch_w4",
    "region": "central-south",
    "ring": [
        [1810, 1849],
        [1858, 1822],
        [1917, 1853],
        [1934, 1907],
        [1889, 1959],
        [1831, 1945],
        [1800, 1894]
    ]
  },
  {
    "id": "island_arch_e1",
    "region": "southeast-archipelago",
    "ring": [
        [3648, 1578],
        [3695, 1551],
        [3753, 1575],
        [3777, 1629],
        [3736, 1684],
        [3678, 1670],
        [3637, 1623]
    ]
  },
  {
    "id": "island_arch_e2",
    "region": "southeast-archipelago",
    "ring": [
        [3827, 1741],
        [3874, 1714],
        [3932, 1741],
        [3952, 1798],
        [3905, 1851],
        [3848, 1838],
        [3821, 1788]
    ]
  },
  {
    "id": "island_arch_e3",
    "region": "southeast-archipelago",
    "ring": [
        [3627, 1804],
        [3674, 1777],
        [3732, 1804],
        [3752, 1859],
        [3704, 1913],
        [3647, 1899],
        [3616, 1849]
    ]
  },
  {
    "id": "island_arch_e4",
    "region": "southeast-archipelago",
    "ring": [
        [3855, 1928],
        [3912, 1896],
        [3976, 1928],
        [3992, 1988],
        [3932, 2020],
        [3867, 2008],
        [3847, 1956]
    ]
  }
];

  function polygonArea(ring) {
    var a = 0;
    for (var i = 0; i < ring.length; i++) {
      var p = ring[i];
      var q = ring[(i + 1) % ring.length];
      a += p[0] * q[1] - q[0] * p[1];
    }
    return Math.abs(a) / 2;
  }

  function orient(a, b, c) {
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  }

  function onSegment(a, b, c) {
    return Math.min(a[0], b[0]) <= c[0] && c[0] <= Math.max(a[0], b[0])
      && Math.min(a[1], b[1]) <= c[1] && c[1] <= Math.max(a[1], b[1]);
  }

  function samePoint(a, b) {
    return a[0] === b[0] && a[1] === b[1];
  }

  function segmentsIntersect(a, b, c, d) {
    var o1 = orient(a, b, c);
    var o2 = orient(a, b, d);
    var o3 = orient(c, d, a);
    var o4 = orient(c, d, b);
    if (o1 === 0 && onSegment(a, b, c)) return true;
    if (o2 === 0 && onSegment(a, b, d)) return true;
    if (o3 === 0 && onSegment(c, d, a)) return true;
    if (o4 === 0 && onSegment(c, d, b)) return true;
    return o1 * o2 < 0 && o3 * o4 < 0;
  }

  function hasConsecutiveDuplicate(ring) {
    for (var i = 0; i < ring.length; i++) {
      if (samePoint(ring[i], ring[(i + 1) % ring.length])) return true;
    }
    return false;
  }

  function hasZeroLengthEdge(ring) {
    return hasConsecutiveDuplicate(ring);
  }

  function hasReversal(ring) {
    var n = ring.length;
    for (var i = 0; i < n; i++) {
      var a = ring[i];
      var b = ring[(i + 1) % n];
      var c = ring[(i + 2) % n];
      if (samePoint(a, b) || samePoint(b, c)) continue;
      if (orient(a, b, c) === 0 && (onSegment(a, b, c) || onSegment(b, c, a))) return true;
    }
    return false;
  }

  function selfIntersects(ring) {
    var n = ring.length;
    for (var i = 0; i < n; i++) {
      for (var j = i + 1; j < n; j++) {
        var gap = Math.min((j - i + n) % n, (i - j + n) % n);
        if (gap <= 1) continue;
        if (segmentsIntersect(ring[i], ring[(i + 1) % n], ring[j], ring[(j + 1) % n])) return true;
      }
    }
    return false;
  }

  function pointInPolygon(ring, p) {
    var inside = false;
    for (var i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      var yi = ring[i][1], yj = ring[j][1];
      var xi = ring[i][0], xj = ring[j][0];
      var hit = (yi > p[1]) !== (yj > p[1]) && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi;
      if (hit) inside = !inside;
    }
    return inside;
  }

  function featuresOverlap(a, b) {
    var i, j;
    for (i = 0; i < a.length; i++) {
      for (j = 0; j < b.length; j++) {
        if (segmentsIntersect(a[i], a[(i + 1) % a.length], b[j], b[(j + 1) % b.length])) return true;
      }
    }
    for (i = 0; i < a.length; i++) if (pointInPolygon(b, a[i])) return true;
    for (j = 0; j < b.length; j++) if (pointInPolygon(a, b[j])) return true;
    return false;
  }

  function equatorProfile(ring) {
    var minY = ring[0][1];
    var maxY = ring[0][1];
    var xs = [];
    var i, a, b, yMin, yMax, t;
    for (i = 0; i < ring.length; i++) {
      if (ring[i][1] < minY) minY = ring[i][1];
      if (ring[i][1] > maxY) maxY = ring[i][1];
    }
    for (i = 0; i < ring.length; i++) {
      a = ring[i];
      b = ring[(i + 1) % ring.length];
      yMin = a[1] < b[1] ? a[1] : b[1];
      yMax = a[1] > b[1] ? a[1] : b[1];
      if (yMin <= EQUATOR_Y && EQUATOR_Y < yMax) {
        t = (EQUATOR_Y - a[1]) / (b[1] - a[1]);
        xs.push(a[0] + t * (b[0] - a[0]));
      }
    }
    xs.sort(function (p, q) { return p - q; });
    var span = 0;
    var paired = xs.length >= 2 && xs.length % 2 === 0;
    if (paired) {
      for (i = 0; i < xs.length; i += 2) span += xs[i + 1] - xs[i];
    }
    return {
      minY: minY,
      maxY: maxY,
      span: span,
      crossings: xs.length,
      paired: paired,
      ok: minY < 992 && maxY > 1056 && paired && span >= 100
    };
  }

  function ringFaults(id, ring) {
    var faults = [];
    if (!ring || ring.length < 3) faults.push(id + " ring too short");
    if (ring && hasConsecutiveDuplicate(ring)) faults.push(id + " consecutive duplicate vertex");
    if (ring && hasZeroLengthEdge(ring)) faults.push(id + " zero-length edge");
    if (ring && polygonArea(ring) === 0) faults.push(id + " zero area");
    if (ring && hasReversal(ring)) faults.push(id + " 180-degree reversal");
    if (ring && selfIntersects(ring)) faults.push(id + " self-intersection");
    return faults;
  }

  function validateWorldGeometry() {
    var failures = [];
    var all = continents.concat(islands);
    if (continents.length !== 4) failures.push("continent count " + continents.length);
    if (islands.length < 6 || islands.length > 10) failures.push("island count " + islands.length);
    var ids = {};
    var land = 0;
    var areas = {};
    all.forEach(function (f) {
      if (ids[f.id]) failures.push("duplicate id " + f.id);
      ids[f.id] = true;
      ringFaults(f.id, f.ring).forEach(function (fault) { failures.push(fault); });
      f.ring.forEach(function (p) {
        if (!isFinite(p[0]) || !isFinite(p[1]) || p[0] < 0 || p[0] > WIDTH || p[1] < 0 || p[1] > HEIGHT) {
          failures.push(f.id + " out of bounds");
        }
      });
      var area = polygonArea(f.ring);
      areas[f.id] = area;
      land += area;
    });
    for (var i = 0; i < all.length; i++) {
      for (var j = i + 1; j < all.length; j++) {
        if (featuresOverlap(all[i].ring, all[j].ring)) {
          failures.push(all[i].id + " overlaps " + all[j].id);
        }
      }
    }
    var ratio = land / (WIDTH * HEIGHT);
    if (ratio < 0.28 || ratio > 0.32) failures.push("land ratio " + ratio);
    var equator = {};
    continents.forEach(function (c) {
      if (c.id === "continent_nw" || c.id === "continent_ne") {
        var profile = equatorProfile(c.ring);
        equator[c.id] = profile;
        if (!(profile.minY < 992)) failures.push(c.id + " minY " + profile.minY + " is not < 992");
        if (!(profile.maxY > 1056)) failures.push(c.id + " maxY " + profile.maxY + " is not > 1056");
        if (!profile.paired) failures.push(c.id + " equator crossings not paired (" + profile.crossings + ")");
        if (!(profile.span >= 100)) failures.push(c.id + " equator interior span " + profile.span + " < 100");
      }
    });
    return {
      ok: failures.length === 0,
      failures: failures,
      continentCount: continents.length,
      islandCount: islands.length,
      landArea: land,
      landRatio: ratio,
      areas: areas,
      equator: equator
    };
  }

  function expectFail(name, fn) {
    var failed = false;
    try { failed = fn() === true; } catch (err) { failed = true; }
    return { name: name, pass: failed === true, expected: "reject", actual: failed ? "rejected" : "accepted" };
  }

  function expectPass(name, fn) {
    var ok = false;
    try { ok = fn() === true; } catch (err) { ok = false; }
    return { name: name, pass: ok === true, expected: "accept", actual: ok ? "accepted" : "rejected" };
  }

  function clean(ring) {
    return !hasConsecutiveDuplicate(ring)
      && !hasZeroLengthEdge(ring)
      && polygonArea(ring) !== 0
      && !hasReversal(ring)
      && !selfIntersects(ring);
  }

  function runValidationFixtures() {
    var square = [[0, 0], [100, 0], [100, 80], [0, 80]];
    var collinearOk = [[0, 0], [50, 0], [100, 0], [100, 80], [0, 80]];
    var closedDup = [[0, 0], [100, 0], [100, 80], [0, 80], [0, 0]];
    var midDup = [[0, 0], [100, 0], [100, 0], [100, 80], [0, 80]];
    var zeroArea = [[0, 0], [30, 0], [10, 0]];
    var reversal = [[0, 0], [100, 0], [40, 0], [40, 80], [0, 80]];
    var bowtie = [[0, 0], [100, 100], [0, 100], [100, 0]];
    var touchEdge = [[0, 0], [100, 0], [100, 100], [0, 100]];
    var toucher = [[40, -20], [50, 0], [60, -20]];
    var overlapCollinearA = [[0, 0], [100, 0], [100, 40], [0, 40]];
    var overlapCollinearB = [[60, 0], [160, 0], [160, 30], [60, 30]];
    var separate = [[200, 0], [260, 0], [260, 40], [200, 40]];
    var outerBox = [[0, 0], [100, 0], [100, 100], [0, 100]];
    var innerBox = [[20, 20], [40, 20], [40, 40], [20, 40]];
    var throughVertex = [[0, 900], [100, 1024], [0, 1200], [200, 1200], [200, 900]];
    var twoSpans = [[0, 900], [80, 900], [80, 1200], [100, 1200], [100, 900], [180, 900], [180, 1200], [0, 1200]];
    var shallow = [[0, 1000], [300, 992], [500, 1100], [0, 1100]];
    var lowMax = [[0, 900], [400, 900], [400, 1056], [0, 1056]];

    var fixtures = [
      expectPass("plain polygon", function () { return clean(square); }),
      expectPass("collinear extra vertex allowed", function () { return clean(collinearOk); }),
      expectPass("adjacent edges are not intersections", function () { return !selfIntersects(square) && !hasReversal(square); }),
      expectPass("separate polygons do not overlap", function () { return !featuresOverlap(square, separate); }),
      expectFail("consecutive duplicate vertex", function () { return hasConsecutiveDuplicate(midDup) || hasZeroLengthEdge(midDup); }),
      expectFail("first vertex repeated at end", function () { return hasConsecutiveDuplicate(closedDup); }),
      expectFail("zero-length edge", function () { return hasZeroLengthEdge(midDup); }),
      expectFail("zero area", function () { return polygonArea(zeroArea) === 0; }),
      expectFail("180-degree reversal", function () { return hasReversal(reversal); }),
      expectFail("proper self-intersection", function () { return selfIntersects(bowtie); }),
      expectFail("vertex touches another polygon edge", function () { return featuresOverlap(touchEdge, toucher); }),
      expectFail("collinear edge overlap between polygons", function () { return featuresOverlap(overlapCollinearA, overlapCollinearB); }),
      expectFail("polygon fully inside another", function () { return featuresOverlap(outerBox, innerBox); }),
      expectFail("polygon fully inside another, reversed arguments", function () { return featuresOverlap(innerBox, outerBox); }),
      expectPass("equator through vertex uses half-open rule", function () {
        var p = equatorProfile(throughVertex);
        return p.crossings === 2 && p.paired && p.span === 100 && p.minY < 992 && p.maxY > 1056 && p.ok;
      }),
      expectPass("equator span is the sum of interior segments", function () {
        var p = equatorProfile(twoSpans);
        return p.crossings === 4 && p.span === 160 && p.ok;
      }),
      expectFail("northern minY must be < 992", function () {
        var p = equatorProfile(shallow);
        return !(p.minY < 992);
      }),
      expectFail("northern maxY must be > 1056", function () {
        var p = equatorProfile(lowMax);
        return !(p.maxY > 1056);
      })
    ];
    return {
      ok: fixtures.every(function (f) { return f.pass; }),
      fixtures: fixtures
    };
  }

  function validateDesign() {
    var failures = [];
    var base = validateWorldGeometry();
    if (!base.ok) failures = failures.concat(base.failures);
    function box(ring) {
      var x0 = ring[0][0], x1 = x0, y0 = ring[0][1], y1 = y0, i;
      for (i = 1; i < ring.length; i++) {
        if (ring[i][0] < x0) x0 = ring[i][0];
        if (ring[i][0] > x1) x1 = ring[i][0];
        if (ring[i][1] < y0) y0 = ring[i][1];
        if (ring[i][1] > y1) y1 = ring[i][1];
      }
      return { x0: x0, x1: x1, y0: y0, y1: y1, w: x1 - x0, h: y1 - y0 };
    }
    var nw = continents[0].ring, ne = continents[1].ring, sw = continents[2].ring, se = continents[3].ring;
    var bsw = box(sw), bse = box(se), bnw = box(nw), bne = box(ne);
    if (!(bsw.h > bsw.w * 1.4)) failures.push("southwest not elongated N-S");
    if (!(bnw.w > 900 && bne.w > 900)) failures.push("northern continents not large");
    if (!(bse.w * bse.h < bnw.w * bnw.h && bse.w * bse.h < bne.w * bne.h)) failures.push("southeast not medium relative to the north");
    if (!(bnw.x1 < bne.x0)) failures.push("northern continents are not separated by a strait");
    var gapNS = bne.x0 - bnw.x1;
    if (!(gapNS >= 80 && gapNS <= 800)) failures.push("northwest-northeast strait gap " + gapNS);
    islands.forEach(function (f) {
      var b = box(f.ring);
      if (!(b.y0 > EQUATOR_Y)) failures.push(f.id + " is not strictly south of the equator");
    });
    [sw, se].forEach(function (ring, idx) {
      var b = box(ring);
      if (!(b.y0 > EQUATOR_Y)) failures.push(["continent_sw", "continent_se"][idx] + " crosses north of the equator");
    });
    var west = islands.filter(function (f) { return f.region === "central-south"; });
    var east = islands.filter(function (f) { return f.region === "southeast-archipelago"; });
    if (west.length < 3 || east.length < 3) failures.push("archipelago groups are incomplete");
    var westMax = Math.max.apply(null, west.map(function (f) { return box(f.ring).x1; }));
    var eastMin = Math.min.apply(null, east.map(function (f) { return box(f.ring).x0; }));
    if (!(eastMin - westMax > 400)) failures.push("island archipelagos are not separated");
    return { ok: failures.length === 0, failures: failures, base: base, straitGap: gapNS, southwest: bsw, southeast: bse };
  }

  return {
    mapId: "farakhkart-world-round1-grok-v2",
    geometryVersion: 2,
    taskId: "FK-MAP-003",
    width: WIDTH,
    height: HEIGHT,
    aspectRatio: WIDTH / HEIGHT,
    equatorY: EQUATOR_Y,
    continents: continents,
    islands: islands,
    polygonArea: polygonArea,
    validateWorldGeometry: validateWorldGeometry,
    validateDesign: validateDesign,
    runValidationFixtures: runValidationFixtures
  };

});
