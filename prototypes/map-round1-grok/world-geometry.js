/**
 * FARAKHKART canonical world geometry — task FK-MAP-001
 * Coordinates are world units on a 4096 x 2048 plane (aspect 2:1), not display pixels.
 * Equator is Y = 1024. Raster, renderer, routes, movement, and saves are out of scope.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.FarakhKartWorldGeometry = api;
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
        322,
        483
      ],
      [
        342,
        423
      ],
      [
        391,
        384
      ],
      [
        412,
        333
      ],
      [
        443,
        301
      ],
      [
        503,
        284
      ],
      [
        558,
        256
      ],
      [
        617,
        257
      ],
      [
        656,
        232
      ],
      [
        734,
        235
      ],
      [
        805,
        264
      ],
      [
        877,
        251
      ],
      [
        930,
        270
      ],
      [
        988,
        318
      ],
      [
        1061,
        336
      ],
      [
        1108,
        386
      ],
      [
        1158,
        407
      ],
      [
        1190,
        454
      ],
      [
        1193,
        510
      ],
      [
        1221,
        552
      ],
      [
        1234,
        589
      ],
      [
        1213,
        651
      ],
      [
        1211,
        715
      ],
      [
        1181,
        768
      ],
      [
        1188,
        817
      ],
      [
        1173,
        873
      ],
      [
        1138,
        921
      ],
      [
        1145,
        977
      ],
      [
        1127,
        1015
      ],
      [
        1081,
        1037
      ],
      [
        1065,
        1086
      ],
      [
        1021,
        1103
      ],
      [
        1006,
        1137
      ],
      [
        937,
        1134
      ],
      [
        874,
        1107
      ],
      [
        812,
        1109
      ],
      [
        763,
        1106
      ],
      [
        704,
        1068
      ],
      [
        639,
        1053
      ],
      [
        573,
        1052
      ],
      [
        535,
        1015
      ],
      [
        490,
        966
      ],
      [
        429,
        937
      ],
      [
        400,
        882
      ],
      [
        367,
        848
      ],
      [
        327,
        800
      ],
      [
        325,
        739
      ],
      [
        284,
        698
      ],
      [
        291,
        650
      ],
      [
        299,
        603
      ],
      [
        285,
        554
      ],
      [
        324,
        518
      ]
    ]
  },
  {
    "id": "continent_ne",
    "region": "northeast",
    "ring": [
      [
        2530,
        533
      ],
      [
        2561,
        469
      ],
      [
        2617,
        424
      ],
      [
        2635,
        361
      ],
      [
        2666,
        321
      ],
      [
        2751,
        312
      ],
      [
        2824,
        270
      ],
      [
        2891,
        231
      ],
      [
        2955,
        237
      ],
      [
        3054,
        252
      ],
      [
        3152,
        251
      ],
      [
        3238,
        278
      ],
      [
        3305,
        305
      ],
      [
        3391,
        337
      ],
      [
        3455,
        395
      ],
      [
        3506,
        459
      ],
      [
        3563,
        488
      ],
      [
        3601,
        542
      ],
      [
        3604,
        609
      ],
      [
        3645,
        655
      ],
      [
        3654,
        701
      ],
      [
        3624,
        757
      ],
      [
        3621,
        821
      ],
      [
        3581,
        866
      ],
      [
        3578,
        913
      ],
      [
        3538,
        971
      ],
      [
        3476,
        1005
      ],
      [
        3449,
        1063
      ],
      [
        3411,
        1096
      ],
      [
        3331,
        1104
      ],
      [
        3262,
        1143
      ],
      [
        3188,
        1140
      ],
      [
        3138,
        1172
      ],
      [
        3055,
        1148
      ],
      [
        2985,
        1097
      ],
      [
        2906,
        1088
      ],
      [
        2849,
        1065
      ],
      [
        2804,
        1005
      ],
      [
        2739,
        975
      ],
      [
        2677,
        948
      ],
      [
        2651,
        898
      ],
      [
        2607,
        844
      ],
      [
        2551,
        803
      ],
      [
        2531,
        739
      ],
      [
        2499,
        701
      ],
      [
        2487,
        650
      ],
      [
        2518,
        609
      ],
      [
        2536,
        569
      ]
    ]
  },
  {
    "id": "continent_sw",
    "region": "southwest",
    "ring": [
      [
        253,
        1265
      ],
      [
        314,
        1255
      ],
      [
        369,
        1233
      ],
      [
        421,
        1213
      ],
      [
        463,
        1202
      ],
      [
        514,
        1234
      ],
      [
        568,
        1258
      ],
      [
        617,
        1280
      ],
      [
        652,
        1307
      ],
      [
        677,
        1383
      ],
      [
        704,
        1455
      ],
      [
        730,
        1522
      ],
      [
        736,
        1580
      ],
      [
        731,
        1657
      ],
      [
        724,
        1732
      ],
      [
        718,
        1801
      ],
      [
        694,
        1853
      ],
      [
        654,
        1903
      ],
      [
        612,
        1946
      ],
      [
        554,
        1964
      ],
      [
        526,
        2000
      ],
      [
        460,
        2010
      ],
      [
        400,
        1980
      ],
      [
        342,
        1980
      ],
      [
        295,
        1979
      ],
      [
        261,
        1915
      ],
      [
        217,
        1861
      ],
      [
        176,
        1812
      ],
      [
        148,
        1769
      ],
      [
        146,
        1698
      ],
      [
        135,
        1630
      ],
      [
        125,
        1568
      ],
      [
        127,
        1517
      ],
      [
        138,
        1470
      ],
      [
        144,
        1423
      ],
      [
        150,
        1380
      ],
      [
        169,
        1349
      ],
      [
        188,
        1321
      ],
      [
        208,
        1295
      ],
      [
        240,
        1285
      ]
    ]
  },
  {
    "id": "continent_se",
    "region": "southeast",
    "ring": [
      [
        2604,
        1370
      ],
      [
        2678,
        1334
      ],
      [
        2753,
        1309
      ],
      [
        2822,
        1286
      ],
      [
        2877,
        1265
      ],
      [
        2978,
        1285
      ],
      [
        3073,
        1311
      ],
      [
        3162,
        1335
      ],
      [
        3234,
        1349
      ],
      [
        3305,
        1408
      ],
      [
        3370,
        1467
      ],
      [
        3431,
        1522
      ],
      [
        3486,
        1559
      ],
      [
        3459,
        1623
      ],
      [
        3433,
        1684
      ],
      [
        3409,
        1740
      ],
      [
        3402,
        1790
      ],
      [
        3311,
        1825
      ],
      [
        3224,
        1861
      ],
      [
        3156,
        1920
      ],
      [
        3087,
        1937
      ],
      [
        2989,
        1903
      ],
      [
        2888,
        1904
      ],
      [
        2799,
        1879
      ],
      [
        2730,
        1853
      ],
      [
        2667,
        1803
      ],
      [
        2619,
        1744
      ],
      [
        2574,
        1689
      ],
      [
        2541,
        1643
      ],
      [
        2537,
        1589
      ],
      [
        2546,
        1538
      ],
      [
        2555,
        1491
      ],
      [
        2562,
        1454
      ],
      [
        2568,
        1428
      ],
      [
        2582,
        1406
      ],
      [
        2596,
        1387
      ]
    ]
  }
];
  var islands = [
  {
    "id": "island_s1",
    "region": "south",
    "ring": [
      [
        1480,
        1500
      ],
      [
        1510,
        1479
      ],
      [
        1543,
        1468
      ],
      [
        1574,
        1463
      ],
      [
        1600,
        1460
      ],
      [
        1640,
        1473
      ],
      [
        1669,
        1500
      ],
      [
        1699,
        1519
      ],
      [
        1720,
        1540
      ],
      [
        1708,
        1576
      ],
      [
        1692,
        1609
      ],
      [
        1672,
        1636
      ],
      [
        1660,
        1660
      ],
      [
        1614,
        1660
      ],
      [
        1572,
        1649
      ],
      [
        1532,
        1645
      ],
      [
        1500,
        1640
      ],
      [
        1494,
        1601
      ],
      [
        1488,
        1563
      ],
      [
        1482,
        1528
      ]
    ]
  },
  {
    "id": "island_s2",
    "region": "south",
    "ring": [
      [
        1860,
        1720
      ],
      [
        1893,
        1706
      ],
      [
        1927,
        1702
      ],
      [
        1955,
        1685
      ],
      [
        1980,
        1680
      ],
      [
        2005,
        1711
      ],
      [
        2038,
        1732
      ],
      [
        2068,
        1752
      ],
      [
        2080,
        1780
      ],
      [
        2060,
        1810
      ],
      [
        2045,
        1842
      ],
      [
        2019,
        1863
      ],
      [
        2000,
        1880
      ],
      [
        1958,
        1880
      ],
      [
        1922,
        1862
      ],
      [
        1885,
        1860
      ],
      [
        1860,
        1840
      ],
      [
        1856,
        1806
      ],
      [
        1848,
        1774
      ],
      [
        1861,
        1744
      ]
    ]
  },
  {
    "id": "island_s3",
    "region": "south",
    "ring": [
      [
        2140,
        1360
      ],
      [
        2175,
        1353
      ],
      [
        2207,
        1342
      ],
      [
        2237,
        1332
      ],
      [
        2260,
        1320
      ],
      [
        2285,
        1351
      ],
      [
        2312,
        1378
      ],
      [
        2337,
        1403
      ],
      [
        2360,
        1420
      ],
      [
        2334,
        1445
      ],
      [
        2312,
        1472
      ],
      [
        2297,
        1501
      ],
      [
        2280,
        1520
      ],
      [
        2242,
        1504
      ],
      [
        2203,
        1500
      ],
      [
        2168,
        1489
      ],
      [
        2140,
        1480
      ],
      [
        2138,
        1446
      ],
      [
        2139,
        1414
      ],
      [
        2139,
        1384
      ]
    ]
  },
  {
    "id": "island_s4",
    "region": "south",
    "ring": [
      [
        3560,
        1560
      ],
      [
        3590,
        1539
      ],
      [
        3625,
        1536
      ],
      [
        3658,
        1534
      ],
      [
        3680,
        1520
      ],
      [
        3710,
        1546
      ],
      [
        3731,
        1579
      ],
      [
        3765,
        1595
      ],
      [
        3780,
        1620
      ],
      [
        3753,
        1644
      ],
      [
        3742,
        1680
      ],
      [
        3715,
        1699
      ],
      [
        3700,
        1720
      ],
      [
        3659,
        1716
      ],
      [
        3623,
        1697
      ],
      [
        3585,
        1700
      ],
      [
        3560,
        1680
      ],
      [
        3561,
        1646
      ],
      [
        3547,
        1614
      ],
      [
        3556,
        1584
      ]
    ]
  },
  {
    "id": "island_s5",
    "region": "south",
    "ring": [
      [
        3820,
        1800
      ],
      [
        3849,
        1792
      ],
      [
        3874,
        1776
      ],
      [
        3897,
        1761
      ],
      [
        3920,
        1760
      ],
      [
        3944,
        1787
      ],
      [
        3970,
        1810
      ],
      [
        3977,
        1846
      ],
      [
        4000,
        1860
      ],
      [
        3983,
        1888
      ],
      [
        3950,
        1898
      ],
      [
        3933,
        1921
      ],
      [
        3920,
        1940
      ],
      [
        3895,
        1920
      ],
      [
        3866,
        1915
      ],
      [
        3839,
        1910
      ],
      [
        3820,
        1900
      ],
      [
        3824,
        1872
      ],
      [
        3818,
        1845
      ],
      [
        3819,
        1820
      ]
    ]
  },
  {
    "id": "island_s6",
    "region": "south",
    "ring": [
      [
        980,
        1780
      ],
      [
        1010,
        1758
      ],
      [
        1043,
        1750
      ],
      [
        1074,
        1742
      ],
      [
        1100,
        1740
      ],
      [
        1134,
        1762
      ],
      [
        1159,
        1791
      ],
      [
        1178,
        1822
      ],
      [
        1200,
        1840
      ],
      [
        1176,
        1872
      ],
      [
        1143,
        1893
      ],
      [
        1116,
        1916
      ],
      [
        1100,
        1940
      ],
      [
        1068,
        1920
      ],
      [
        1037,
        1901
      ],
      [
        1001,
        1898
      ],
      [
        980,
        1880
      ],
      [
        986,
        1852
      ],
      [
        974,
        1825
      ],
      [
        977,
        1800
      ]
    ]
  },
  {
    "id": "island_s7",
    "region": "south",
    "ring": [
      [
        1600,
        1860
      ],
      [
        1632,
        1844
      ],
      [
        1663,
        1829
      ],
      [
        1697,
        1830
      ],
      [
        1720,
        1820
      ],
      [
        1754,
        1835
      ],
      [
        1774,
        1866
      ],
      [
        1801,
        1882
      ],
      [
        1820,
        1900
      ],
      [
        1791,
        1921
      ],
      [
        1766,
        1946
      ],
      [
        1734,
        1957
      ],
      [
        1720,
        1980
      ],
      [
        1680,
        1971
      ],
      [
        1645,
        1949
      ],
      [
        1609,
        1944
      ],
      [
        1580,
        1940
      ],
      [
        1594,
        1920
      ],
      [
        1596,
        1897
      ],
      [
        1590,
        1875
      ]
    ]
  },
  {
    "id": "island_s8",
    "region": "south",
    "ring": [
      [
        2200,
        1760
      ],
      [
        2229,
        1751
      ],
      [
        2257,
        1744
      ],
      [
        2276,
        1717
      ],
      [
        2300,
        1720
      ],
      [
        2324,
        1747
      ],
      [
        2362,
        1755
      ],
      [
        2375,
        1790
      ],
      [
        2400,
        1800
      ],
      [
        2387,
        1835
      ],
      [
        2350,
        1850
      ],
      [
        2344,
        1886
      ],
      [
        2320,
        1900
      ],
      [
        2289,
        1881
      ],
      [
        2251,
        1888
      ],
      [
        2222,
        1874
      ],
      [
        2200,
        1860
      ],
      [
        2190,
        1832
      ],
      [
        2194,
        1805
      ],
      [
        2191,
        1780
      ]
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

  function segmentsProperlyIntersect(a, b, c, d) {
    var o1 = orient(a, b, c);
    var o2 = orient(a, b, d);
    var o3 = orient(c, d, a);
    var o4 = orient(c, d, b);
    return o1 * o2 < 0 && o3 * o4 < 0;
  }

  function selfIntersects(ring) {
    var n = ring.length;
    for (var i = 0; i < n; i++) {
      for (var j = i + 1; j < n; j++) {
        var gap = Math.min((j - i + n) % n, (i - j + n) % n);
        if (gap <= 1) continue;
        if (segmentsProperlyIntersect(ring[i], ring[(i + 1) % n], ring[j], ring[(j + 1) % n])) return true;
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

  function equatorInteriorSpan(ring) {
    var xs = [];
    for (var i = 0; i < ring.length; i++) {
      var a = ring[i], b = ring[(i + 1) % ring.length];
      if ((a[1] - EQUATOR_Y) * (b[1] - EQUATOR_Y) < 0) {
        var t = (EQUATOR_Y - a[1]) / (b[1] - a[1]);
        xs.push(a[0] + t * (b[0] - a[0]));
      }
    }
    xs.sort(function (p, q) { return p - q; });
    if (xs.length < 2 || xs.length % 2 !== 0) return { ok: false, span: 0, crossings: xs.length };
    var span = 0;
    for (var k = 0; k < xs.length; k += 2) span += xs[k + 1] - xs[k];
    var mid = (xs[0] + xs[1]) / 2;
    var inside = pointInPolygon(ring, [mid, EQUATOR_Y]);
    return { ok: inside && span > 80, span: span, crossings: xs.length };
  }

  function featuresOverlap(a, b) {
    var i, j;
    for (i = 0; i < a.length; i++) {
      for (j = 0; j < b.length; j++) {
        if (segmentsProperlyIntersect(a[i], a[(i + 1) % a.length], b[j], b[(j + 1) % b.length])) return "edges";
      }
    }
    for (i = 0; i < a.length; i++) if (pointInPolygon(b, a[i])) return "vertex";
    for (j = 0; j < b.length; j++) if (pointInPolygon(a, b[j])) return "vertex";
    for (i = 0; i < a.length; i++) {
      var p = a[i], q = a[(i + 1) % a.length];
      if (pointInPolygon(b, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2])) return "edge-midpoint";
    }
    return null;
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
      if (!f.ring || f.ring.length < 3) failures.push(f.id + " ring");
      f.ring.forEach(function (p) {
        if (!isFinite(p[0]) || !isFinite(p[1]) || p[0] < 0 || p[0] > WIDTH || p[1] < 0 || p[1] > HEIGHT) {
          failures.push(f.id + " out of bounds");
        }
      });
      if (selfIntersects(f.ring)) failures.push(f.id + " self-intersection");
      var a = polygonArea(f.ring);
      areas[f.id] = a;
      land += a;
    });
    for (var i = 0; i < all.length; i++) {
      for (var j = i + 1; j < all.length; j++) {
        var why = featuresOverlap(all[i].ring, all[j].ring);
        if (why) failures.push(all[i].id + " overlaps " + all[j].id + " (" + why + ")");
      }
    }
    var ratio = land / (WIDTH * HEIGHT);
    if (ratio < 0.28 || ratio > 0.32) failures.push("land ratio " + ratio);
    ["continent_nw", "continent_ne"].forEach(function (id) {
      var f = continents.filter(function (c) { return c.id === id; })[0];
      var eq = equatorInteriorSpan(f.ring);
      if (!eq.ok) failures.push(id + " does not cross equator interior");
    });
    islands.concat(continents.filter(function (c) { return c.id === "continent_sw" || c.id === "continent_se"; })).forEach(function (f) {
      var ymin = Math.min.apply(null, f.ring.map(function (p) { return p[1]; }));
      if (ymin <= EQUATOR_Y) failures.push(f.id + " is not strictly in the southern hemisphere");
    });
    return {
      ok: failures.length === 0,
      failures: failures,
      continentCount: continents.length,
      islandCount: islands.length,
      landArea: land,
      landRatio: ratio,
      areas: areas,
      equator: {
        continent_nw: equatorInteriorSpan(continents[0].ring),
        continent_ne: equatorInteriorSpan(continents[1].ring)
      }
    };
  }

  return {
    mapId: "farakhkart-world-round1-grok",
    geometryVersion: 1,
    taskId: "FK-MAP-001",
    width: WIDTH,
    height: HEIGHT,
    aspectRatio: WIDTH / HEIGHT,
    equatorY: EQUATOR_Y,
    continents: continents,
    islands: islands,
    polygonArea: polygonArea,
    validateWorldGeometry: validateWorldGeometry
  };
});
