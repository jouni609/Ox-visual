import { useEffect, useLayoutEffect, useRef } from 'react'
import './luke.css'

const C = 'ox-at-large-luke'

const SHAPE = {
  neck: 'M872 196C859.8 185.8 823.1 201.9 800 212C774.9 223 749.7 242.1 728 262C705.6 282.6 684.3 307.7 668 334C651.6 360.4 640.5 389.8 630 420C619 451.7 610.7 486.5 604 520C597.4 553.1 592.3 586.6 590 620C587.7 653.3 590 686.7 590 720C703.3 720 816.7 720 930 720C941.3 696.7 954.6 672 964 650C972.1 631 978.9 613.5 984 596C988.6 580.2 989.4 564.4 994 550C998.3 536.5 1006.7 524.5 1010 512C1013 500.6 1018.7 488.4 1014 478C1007.5 463.5 977.8 455 960 440C939.8 423 915.2 404 900 380C883.9 354.5 872.6 320.8 868 290C863.4 259.4 885.8 207.5 872 196Z',
  head: 'M872 186C881.1 181.2 901 184 914 188C927 192 939.8 200.5 950 210C960.5 219.7 967.7 233 976 246C985.1 260.2 992.6 277.3 1002 292C1011.3 306.6 1020.9 321.7 1032 334C1042.4 345.5 1054.1 356.2 1066 364C1076.8 371.1 1090.1 373.3 1100 380C1109.2 386.2 1119 393.3 1124 402C1128.7 410.1 1130.6 421.3 1130 430C1129.5 437.9 1126 446.2 1122 452C1118.4 457.2 1110.7 458.8 1108 464C1105.2 469.4 1109.2 478.1 1106 484C1102.2 491 1093 499 1084 502C1073.6 505.4 1058.2 502.9 1046 500C1033.6 497 1022.1 489.8 1010 484C997.4 477.9 985.2 470.5 972 464C958 457.1 940.9 453.2 928 444C914.9 434.6 903.5 422 894 408C883.8 393 876 374 870 356C864 338 860.7 318.8 858 300C855.4 281.4 853.3 260.8 854 244C854.6 230.1 856.2 216.4 860 206C862.9 197.9 865.3 189.6 872 186Z',
  headLight: 'M886 200C890.9 194.8 909.8 197.9 920 202C930.6 206.3 939.7 216.3 948 226C957.2 236.7 963.7 250.7 972 264C981 278.6 990.1 295.4 1000 310C1009.5 324 1019.4 338.6 1030 350C1039.5 360.2 1061.1 370.3 1060 376C1059.1 380.6 1044.1 385.6 1036 384C1025.5 381.9 1013.8 366.6 1004 356C993.7 344.8 985.2 329.5 976 318C967.9 307.8 960 291.4 952 290C946 288.9 939.6 301.5 934 300C925.8 297.7 919.7 273.7 912 262C904.9 251.2 894.3 242.8 890 232C886 222 881.2 205.1 886 200Z',
  headHigh: 'M940 232C942.6 230.8 954.8 247.7 962 258C970.9 270.8 978.6 289.3 988 304C997.3 318.6 1007.9 334 1018 346C1026.6 356.1 1045.3 369.8 1044 372C1042.9 373.8 1027.7 369.3 1020 364C1009.5 356.8 999.5 340.7 990 328C980.1 314.8 970.3 298.6 962 286C955.3 275.8 947.6 267.6 944 258C940.8 249.5 937.7 233.1 940 232Z',
  headDark: 'M860 300C863.3 318.7 864.4 338 870 356C875.7 374 883.8 393 894 408C903.5 422 914.9 434.6 928 444C940.9 453.2 957 458 972 464C987 470 1002.7 474.7 1018 480C1012 470.7 1008.5 459.5 1000 452C990.5 443.6 973.6 441.6 962 434C950.3 426.3 939 416.9 930 406C920.9 394.9 913.9 381.6 908 368C901.8 353.7 899.1 335.8 894 322C889.7 310.2 886.7 292.4 880 290C874.6 288.1 866.7 296.7 860 300Z',
  cheek: 'M920 330C926 327.1 940.4 333.5 948 340C957 347.6 963.7 363.4 968 376C972.2 388.1 978.8 408.9 974 414C970.2 418.1 957.3 415.7 950 412C940.9 407.4 932.4 394 926 384C919.9 374.6 912.5 363.5 912 354C911.5 345.7 914.5 332.7 920 330Z',
  muzzle: 'M1060 366C1068.2 363.2 1080.4 371.7 1090 376C1099.7 380.3 1111.1 384.5 1118 392C1124.7 399.3 1130 410.3 1131 420C1132 429.7 1128.7 442.8 1124 450C1120.2 455.8 1114.5 459.8 1108 462C1100.3 464.6 1089.2 463.6 1080 462C1070.5 460.4 1059.7 457.4 1052 452C1044.5 446.7 1036.3 438.7 1034 430C1031.5 420.4 1035.8 406.6 1040 396C1044.3 385.2 1051.3 369 1060 366Z',
  chin: 'M1044 468C1053.8 464.9 1069.1 468.8 1080 470C1089.1 471 1103.6 470 1105 474C1106.5 478.4 1093.1 493.1 1084 497C1073.9 501.3 1056.7 498.9 1046 496C1037.3 493.7 1024.4 488.6 1024 484C1023.6 479.3 1035.8 470.6 1044 468Z',
  nostril: 'M1084 390C1087.6 387.6 1097.3 387.6 1102 390C1106.6 392.4 1111.9 399.5 1112 404C1112.1 408.1 1107.8 414.5 1104 416C1099.9 417.6 1092.1 414.9 1088 412C1084.2 409.3 1080.4 403.9 1080 400C1079.6 396.6 1081.2 391.9 1084 390Z',
  mouth: [[1126,456],[1100,466],[1064,464],[1030,448],[1014,428]],
  eye: 'M928 276C928.1 269.7 937 259 944 256C951 253 962.9 253.9 970 258C977.9 262.5 989.7 277.9 988 284C986.5 289.3 973.8 292.6 966 294C957.9 295.4 946.5 295.6 940 292C934.3 288.9 927.9 281.6 928 276Z',
  pupil: 'M951 259C955.2 256.6 965.6 258.7 970 262C974 265 977.4 272.2 977 277C976.6 281.9 971.4 289.1 967 291C962.9 292.8 955.6 291.7 952 289C948.2 286.2 945.1 279 945 274C944.9 269 947.2 261.2 951 259Z',
  lid: [[916,280],[934,254],[960,244],[986,262],[1002,292]],
  under: [[926,290],[952,304],[988,298]],
  pad: 'M1098 378C1103.7 377.4 1114.6 385.4 1120 392C1125.8 399.1 1130.1 410.7 1131 420C1131.8 428.7 1130.4 441.8 1126 446C1122.8 449.1 1114.4 450.3 1112 448C1108.8 445 1115.3 431.7 1114 424C1112.7 416.3 1108.5 408.1 1104 402C1099.7 396.3 1088.1 392.3 1088 388C1087.9 384.5 1093.8 378.5 1098 378Z',
  brow: [[914,262],[936,236],[964,230]],
  jaw: [[1010,474],[976,452],[944,430]],
  ear: 'M872 232C857.3 226 843.5 215.8 828 214C811.6 212.1 791.2 215.1 776 222C761.3 228.7 750.7 243.3 738 254C752 261.3 764.6 272.5 780 276C796.4 279.7 817.9 277.9 834 274C848.2 270.5 859.3 262 872 256C872 248 872 240 872 232Z',
  earIn: 'M856 240C854.6 234.1 835.4 228.9 824 228C811.5 227 794.9 231.2 784 236C775.1 239.9 761.3 247.8 762 252C762.8 256.8 783.9 260.6 796 262C809.1 263.6 827.6 264.9 838 260C846.3 256.1 857.3 245.2 856 240Z',
  hornA: 'M886 196C874.7 198.7 864.1 204.4 852 204C837.8 203.5 819.8 198.5 806 190C790.8 180.6 775 164.4 766 148C757 131.7 751.4 111.2 752 92C752.6 71.3 765.3 49.3 772 28C778 45.3 782.9 64.1 790 80C796.4 94.5 802 109 812 120C822 131 836.1 139.7 850 146C864.1 152.4 880.7 154 896 158C892.7 170.7 889.3 183.3 886 196Z',
  hornB: 'M896 160C912 155.3 930 154 944 146C958 138 971.7 125.5 980 112C988.2 98.7 993.2 81.9 994 66C994.9 49.3 987.3 31.3 984 14C998 29.3 1017.7 42.5 1026 60C1033.9 76.7 1036.9 98.1 1034 116C1031.1 134.1 1020.7 154.1 1008 168C994.9 182.3 973.3 195.9 956 200C941.3 203.5 926.7 197.3 912 196C906.7 184 901.3 172 896 160Z',
  hornAShade: 'M884 194C873.3 197.3 863.6 204 852 204C838.1 204.1 819.8 198.5 806 190C790.8 180.6 775 164.4 766 148C757 131.7 751.7 109.9 752 92C752.3 75.3 761.3 60 766 44C768 64 766.6 85.8 772 104C777 120.9 785 137.9 796 150C806.6 161.6 821.4 171 836 176C850.7 181 868 178.7 884 180C884 184.7 884 189.3 884 194Z',
  hornBShade: 'M914 196C928 197.3 941.8 203.3 956 200C973.1 196 994.9 182.3 1008 168C1020.7 154.1 1031.1 134.1 1034 116C1036.9 98.1 1032.3 74.1 1026 60C1021.3 49.5 1012.7 44 1006 36C1008.7 52.7 1014.6 70.1 1014 86C1013.4 100.7 1010.6 115.3 1004 128C997 141.4 985.7 155.4 972 164C957 173.5 934.7 174.7 916 180C915.3 185.3 914.7 190.7 914 196Z',
  folds: [
    [[1004,486],[996,540],[972,610],[944,676]],
    [[976,476],[966,540],[938,610],[904,672]],
    [[946,460],[930,530],[896,604],[858,664]],
    [[912,432],[888,510],[848,584],[802,650]],
    [[880,384],[844,470],[796,550],[742,620]],
    [[858,322],[806,414],[752,496],[700,566]],
  ],
  bandsLight: [
    'M990 482C988.1 487.5 986.2 492.5 984.5 498.5C982.5 505.6 981.1 514.2 979.1 522.1C977.1 530.2 975 538 972.5 546.3C969.9 555.1 966.7 564.2 963.6 573.3C960.5 582.5 957.3 592 954.1 601.2C951 610.2 947.9 619 944.5 628C941.1 637 937.1 646.8 933.7 655C931 661.9 928.6 667.6 926 674L926 674C929.6 668.2 932.9 662.9 936.7 656.5C941.3 648.9 946.9 639.8 951.7 631.3C956.4 622.9 960.8 614.4 965 605.6C969.3 596.7 973.5 587.5 977.1 578.2C980.7 569.1 984.3 559.7 986.8 550.5C989.1 541.7 990.9 532.9 991.8 524.2C992.7 515.8 992.7 506.8 992.3 499.3C991.9 493 990.8 487.8 990 482Z',
    'M962 470C959.2 476.3 956.3 482 953.8 488.9C950.8 497 948.4 507.1 945.5 516C942.8 524.7 940.1 533.1 937.1 541.8C934 550.5 930.5 559.3 927 568C923.5 576.9 919.9 585.9 916.2 594.7C912.5 603.6 908.8 612.4 904.7 621.3C900.5 630.4 895.6 640.4 891.5 648.7C888.1 655.7 885.1 661.5 882 668L882 668C886.3 662.2 890.2 657 894.7 650.6C900.2 643.1 906.9 634.1 912.4 625.7C918 617.4 923.2 609 928.1 600.5C932.9 592 937.6 583.3 941.7 574.5C945.9 565.6 949.9 556.7 953 547.5C956.1 538.3 958.7 528.9 960.4 519.4C962 509.9 963 499.4 963.2 490.6C963.3 483.1 962.4 476.9 962 470Z',
    'M930 448C926.4 454.8 922.6 460.8 919.1 468.3C915.2 477.1 911.7 488 908 497.6C904.3 507 900.9 516.2 897.1 525.4C893.2 534.7 889.2 544 885 553.4C880.9 562.7 876.7 572.2 872.3 581.5C867.8 590.8 863.2 600 858.2 609.3C853.1 618.8 846.9 629.2 841.8 637.8C837.6 645.1 833.9 651.3 830 658L830 658C835.2 652.2 839.9 646.8 845.4 640.4C852 632.8 860.1 623.7 866.9 615.1C873.5 606.6 879.8 597.9 885.7 589C891.5 580.1 897 571 902 561.6C906.9 552.3 911.7 542.8 915.6 533C919.4 523.2 922.8 513 925.2 502.7C927.7 492.4 929.5 480.7 930.2 471C930.8 462.7 930.1 455.7 930 448Z',
    'M896 410C891.1 417.4 886.2 423.9 881.5 432.2C876.1 441.9 870.9 454.1 865.8 464.7C860.9 474.9 856.4 484.9 851.4 494.7C846.5 504.5 841.5 513.8 836.4 523.4C831.2 533 826.1 542.6 820.7 552.3C815.3 562.2 809.8 572.2 804 582.3C798.1 592.7 791.1 604.1 785.4 613.7C780.6 621.8 776.4 628.5 772 636L772 636C777.8 629.5 783.1 623.7 789.3 616.6C796.7 608.2 805.8 598.2 813.5 588.9C821 579.8 828.2 570.6 835 561.4C841.7 552.3 848.1 543.3 854.1 533.9C860.1 524.4 866 514.9 871 504.7C876.2 494.3 880.8 483.3 884.6 472.1C888.4 460.6 891.7 447.5 893.6 436.4C895.2 427 895.2 418.8 896 410Z',
    'M868 352C861.6 360.2 855.2 367.4 848.9 376.6C841.6 387.5 834.1 401.3 827.2 413.4C820.7 424.9 814.6 436.2 808.5 447.3C802.6 458.1 796.9 468.6 791.1 479C785.3 489.4 779.7 499.7 773.8 509.9C767.8 520.3 761.7 530.5 755.2 540.7C748.7 551.2 741 562.5 734.7 572C729.4 580 724.9 586.6 720 594L720 594C726.1 587.6 731.7 581.8 738.2 574.8C746.1 566.5 755.6 556.6 763.8 547.2C771.9 537.9 779.8 528.5 787.2 518.8C794.5 509.2 801.5 499.5 808.2 489.5C815 479.3 821.5 469 827.6 458.1C834 446.7 840.2 434.9 845.7 422.6C851.4 409.7 857.2 395 861.1 382.4C864.3 371.7 865.7 362.1 868 352Z',
    'M840 246C831.8 250.5 823.8 254 815.5 259.6C805.6 266.2 794.4 275.2 784.9 283.9C775.6 292.5 767.1 301.9 759.3 311.6C751.5 321.1 744.7 331.2 738.1 341.5C731.6 351.8 725.6 362.3 720.1 373.2C714.5 384.3 709.5 395.7 704.9 407.4C700.2 419.3 696.1 432.9 692.4 444C689.2 453.4 686.8 461.3 684 470L684 470C688.4 462.1 692.4 454.7 697.2 446.1C702.9 435.9 709.5 423.6 716.1 412.8C722.4 402.4 729 392.5 735.8 382.7C742.5 373 749.5 363.6 756.6 354.3C763.6 344.9 770.8 335.7 778.1 326.5C785.4 317.3 793 308.4 800.7 299.1C808.6 289.5 818.2 279.3 825 269.8C830.9 261.6 835 253.9 840 246Z',
  ],
  bandsDark: [
    'M1012 492C1010.3 496.6 1008.5 500.7 1007 505.7C1005.1 511.6 1003.7 518.8 1001.9 525.4C1000.2 531.9 998.4 538.3 996.4 544.9C994.3 551.7 991.9 558.7 989.6 565.6C987.2 572.8 984.7 580 982.3 587.3C979.8 594.6 977.3 602 974.7 609.6C971.9 617.3 968.8 626 966.1 633.2C963.9 639.3 962 644.4 960 650L960 650C962.9 644.8 965.6 640.1 968.7 634.4C972.4 627.6 977 619.6 980.8 612.2C984.5 605.1 988 598 991.3 590.8C994.5 583.8 997.7 576.7 1000.4 569.6C1003.2 562.6 1005.8 555.5 1007.8 548.3C1009.7 541.4 1011.2 534.3 1012.1 527.3C1013 520.4 1013.4 512.8 1013.3 506.6C1013.2 501.3 1012.5 496.9 1012 492Z',
    'M860 300C853.5 308.4 847.2 315.8 840.6 325.2C832.9 336.3 824.6 350.3 817.1 362.4C810.1 374 803.4 385.4 796.9 396.4C790.8 406.8 785 416.7 779 426.8C773.1 436.9 767.4 446.7 761.4 456.9C755.1 467.4 748.7 478.2 742.1 489.1C735.3 500.4 727.5 513.1 721 523.6C715.6 532.4 711 539.8 706 548L706 548C712 540.5 717.5 533.7 723.9 525.6C731.5 515.9 740.8 504.3 748.9 493.8C756.7 483.6 764.3 473.5 771.5 463.5C778.5 453.8 785 444.4 791.5 434.7C798 424.8 804.4 415.1 810.6 404.6C817.3 393.5 823.9 381.9 830.2 369.8C836.8 357 844 342.4 849.2 329.9C853.6 319.4 856.4 310 860 300Z',
    'M884 392C879.4 400 874.8 407.1 870.2 416C864.8 426.4 859.4 439.3 854 450.6C848.7 461.6 843.6 472.2 838.1 482.7C832.7 493.1 827 503 821.3 513.1C815.5 523.2 809.7 533.2 803.6 543.3C797.4 553.5 791.2 563.7 784.5 573.9C777.7 584.5 769.8 596 763.3 605.6C757.8 613.7 753.1 620.5 748 628L748 628C754 621.2 759.4 615 765.9 607.6C773.5 598.8 782.8 588.3 790.8 578.6C798.6 569 806 559.3 813.2 549.6C820.2 539.9 826.9 530.3 833.2 520.4C839.6 510.4 845.8 500.4 851.3 489.8C857 478.9 862.1 467.6 866.6 456C871.2 444.1 875.5 430.5 878.5 419.1C881 409.4 882.2 401 884 392Z',
    'M914 436C910.5 443.3 906.9 449.8 903.5 457.8C899.4 467.3 895.6 478.9 891.5 489.2C887.6 499.2 883.7 509 879.6 518.8C875.4 528.5 871 538.1 866.5 547.7C862 557.3 857.5 566.9 852.6 576.3C847.6 585.9 842.5 595.3 837 604.7C831.3 614.4 824.5 624.8 819 633.6C814.3 641 810.3 647.2 806 654L806 654C811.2 647.8 815.9 642.2 821.5 635.4C828.1 627.4 836.2 617.8 843 608.8C849.6 599.9 856 590.9 861.9 581.6C867.7 572.5 873.1 563.1 878.2 553.6C883.3 544 888.2 534.4 892.4 524.3C896.6 514.2 900.5 503.9 903.6 493.2C906.8 482.4 909.5 470.3 911.3 460.1C912.7 451.4 913.1 444 914 436Z',
  ],
  leg: 'M780 556C792.8 542.9 833 560 860 562C887.7 564 917.6 569.4 944 568C967.9 566.8 991.2 561.1 1012 556C1030.1 551.5 1046.6 543.7 1062 540C1074.9 536.9 1086.7 533.2 1098 534C1108.3 534.7 1120.4 537.4 1127 543C1132.6 547.8 1136.7 556.3 1137 563C1137.3 569.6 1133 577.2 1129 583C1125 588.9 1116.9 592.3 1113 598C1109.4 603.4 1107.9 610.1 1106 616C1104.3 621.4 1101.7 626.7 1102 632C1102.3 637.4 1106 642.7 1108 648C1091.3 648 1074.7 648 1058 648C1059.3 642 1060.5 636 1062 630C1063.5 624 1068.3 616.8 1067 612C1065.9 607.8 1061.9 603.3 1057 602C1048.9 599.8 1033.3 607.7 1020 612C1004 617.2 987.3 626.1 968 632C944.8 639.1 917.8 645.4 890 650C858.9 655.1 808.4 675.2 790 660C771.2 644.6 765.3 571 780 556Z',
  legLight: 'M846 580C848.4 572.8 913.8 588.3 944 586C970.5 584 995.5 576.4 1018 570C1037.6 564.5 1058.2 553 1072 551C1080.1 549.8 1091.6 550 1092 552C1092.6 554.8 1071.5 563.7 1058 570C1039.4 578.7 1014.6 590.5 990 598C962.5 606.3 925.3 621 900 616C878.7 611.8 844 585.9 846 580Z',
  hoof: 'M1056 652C1073.7 652 1091.3 652 1109 652C1116 663 1123 674 1130 685C1118.7 686.7 1107.3 688.3 1096 690C1092 682.3 1087 666.7 1084 667C1081.1 667.3 1080 682.3 1078 690C1065.3 689.3 1052.7 688.7 1040 688C1045.3 676 1050.7 664 1056 652Z',
  knee: 'M1089 543C1094.4 539.9 1107.3 541.4 1113 545C1118.2 548.3 1123.2 556.6 1123 562C1122.9 567.2 1117.9 574.4 1113 577C1107.6 579.9 1096.4 580.1 1091 577C1085.9 574.1 1081.3 565.7 1081 560C1080.7 554.4 1084.3 545.7 1089 543Z',
  kneeLine: [[1070,588],[1092,588],[1112,581]],
  sinew: [[1086,602],[1082,620],[1083,642]],
  fetlock: 'M1059 636C1066.1 630.4 1097.9 630.4 1105 636C1109.3 639.3 1111.7 648.6 1109 652C1104.1 658.2 1059.9 658.2 1055 652C1052.3 648.6 1054.7 639.3 1059 636Z',
  elbow: [[856,574],[846,604],[860,636]],
}

const GLASS = {
  sky: { size: 9.4, tones: ['#1d5a75', '#236680', '#2b738c', '#194f69'], low: ['#3c8d9b', '#55a3a7', '#79b9b1', '#9ccbbd'] },
  halo: { size: 8, tones: ['#0f3450', '#143e5a', '#0c2c45'] },
  gold: { size: 7.4, tones: ['#e6ac34', '#f3c655', '#cf9224', '#f8d878'], shine: 1 },
  dusk: { size: 8, tones: ['#55598a', '#66659a', '#474c7c'] },
  coral: { size: 8.2, tones: ['#dd6646', '#e67a55', '#d25539', '#ee8c66'] },
  peach: { size: 8.2, tones: ['#f3aa82', '#f7bb97', '#ee9b74'] },
  foam: { size: 8.2, tones: ['#fff0dd', '#fbe2cc', '#f6d9c2'], shine: 0.5 },
  line: { size: 6.6, tones: ['#2a1512', '#351a15', '#21100e'] },
  dark: { size: 7, tones: ['#74341f', '#833d25', '#66301d'] },
  hide: { size: 7, tones: ['#bd6c3b', '#c97845', '#b16434', '#c27140'] },
  warm: { size: 7, tones: ['#e09e5c', '#eaae6d', '#d69150'] },
  lit: { size: 6.4, tones: ['#f8d6a0', '#fde4ba', '#f2c98c'], shine: 0.25 },
  nose: { size: 6.2, tones: ['#e2aea4', '#edc3b8', '#d39a90'] },
  ivory: { size: 6.6, tones: ['#fff7e6', '#f6ead3', '#ffffff'], shine: 0.4 },
  slate: { size: 6.6, tones: ['#a7a6b8', '#9391a8', '#b9b6c2'] },
  plume: { size: 7, tones: ['#f2efe6', '#e4ebea', '#f8f6f0'], shine: 0.6 },
  mist: { size: 7, tones: ['#a9cbd6', '#93bccb', '#bcd8de'] },
  deep: { size: 7, tones: ['#22396a', '#1a2e58', '#2c4679'] },
  teal: { size: 7, tones: ['#2d8c8a', '#43a39b', '#237775'] },
  rose: { size: 7, tones: ['#e2755a', '#ee9274', '#d5634a'] },
}
const NAMES = Object.keys(GLASS)

function random(seed) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function blade(x, y, angle, length, width, half) {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  const at = (u, v) => [x + c * u - s * v, y + s * u + c * v]
  const p = new Path2D()
  const w = width / 2
  const sag = length * 0.05
  p.moveTo(...at(0, 0))
  if (half !== 'lower') {
    p.bezierCurveTo(...at(length * 0.2, -w * 1.1), ...at(length * 0.7, -w * 1.25 + sag), ...at(length * 0.93, -w * 0.7 + sag))
    p.quadraticCurveTo(...at(length * 1.01, -w * 0.3 + sag), ...at(length, sag))
  } else {
    p.quadraticCurveTo(...at(length * 0.5, sag * 1.2), ...at(length, sag))
  }
  if (half !== 'upper') {
    p.quadraticCurveTo(...at(length * 0.99, w * 0.6 + sag), ...at(length * 0.86, w * 0.85 + sag))
    p.bezierCurveTo(...at(length * 0.6, w * 1.15 + sag), ...at(length * 0.2, w), ...at(0, 0))
  } else {
    p.quadraticCurveTo(...at(length * 0.5, sag * 1.2), ...at(0, 0))
  }
  p.closePath()
  return p
}

function spine(t, points) {
  const n = points.length - 1
  const f = Math.min(n - 1e-6, Math.max(0, t * n))
  const i = Math.floor(f)
  const u = f - i
  const q = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(n, i + 2)]]
  return [0, 1].map(
    (k) =>
      0.5 *
      (2 * q[1][k] +
        (q[2][k] - q[0][k]) * u +
        (2 * q[0][k] - 5 * q[1][k] + 4 * q[2][k] - q[3][k]) * u * u +
        (3 * q[1][k] - q[0][k] - 3 * q[2][k] + q[3][k]) * u * u * u),
  )
}

function puff(cx, cy, length, height, seed) {
  const rnd = random(seed)
  const lobes = Math.max(3, Math.round(length / 84))
  const p = new Path2D()
  const x0 = cx - length / 2
  const step = length / lobes
  p.moveTo(x0, cy + height * 0.2)
  for (let i = 0; i < lobes; i++) {
    const mid = 1 - Math.abs((i + 0.5) / lobes - 0.5) * 1.5
    const lift = height * (0.5 + mid * 0.9) * (0.8 + rnd() * 0.4)
    p.bezierCurveTo(x0 + step * (i + 0.02), cy - lift, x0 + step * (i + 0.9), cy - lift * 1.05, x0 + step * (i + 1), cy - height * 0.2 * mid + height * 0.12)
  }
  p.bezierCurveTo(x0 + length * 1.05, cy + height * 0.3, x0 + length * 0.86, cy + height * 0.42, x0 + length * 0.7, cy + height * 0.36)
  p.bezierCurveTo(x0 + length * 0.5, cy + height * 0.6, x0 + length * 0.3, cy + height * 0.6, x0 + length * 0.2, cy + height * 0.38)
  p.bezierCurveTo(x0 + length * 0.1, cy + height * 0.44, x0 - length * 0.03, cy + height * 0.36, x0, cy + height * 0.2)
  p.closePath()
  return p
}

function paint(ctx, tall) {
  const ink = (name) => `rgb(${(NAMES.indexOf(name) + 1) * 8},0,0)`
  const fill = (name, path) => {
    ctx.fillStyle = ink(name)
    ctx.fill(typeof path === 'string' ? new Path2D(path) : path)
  }
  const line = (name, path, width) => {
    ctx.strokeStyle = ink(name)
    ctx.lineWidth = width
    ctx.lineJoin = 'round'
    ctx.lineCap = 'round'
    if (Array.isArray(path)) {
      ctx.beginPath()
      for (let i = 0; i <= 24; i++) ctx.lineTo(...spine(i / 24, path))
      ctx.stroke()
    } else ctx.stroke(typeof path === 'string' ? new Path2D(path) : path)
  }
  const cloud = (x, y, length, height, seed) => {
    const p = puff(x, y, length, height, seed)
    line('dusk', p, 15)
    fill('coral', p)
    ctx.save()
    ctx.clip(p)
    fill('peach', puff(x + length * 0.02, y - height * 0.14, length * 0.92, height * 0.86, seed))
    fill('foam', puff(x + length * 0.03, y - height * 0.32, length * 0.8, height * 0.62, seed))
    ctx.restore()
  }
  const wing = (root, count, dim) => {
    const feathers = (from, to, n, length, width, a0, a1, upper, lower, edge, fade = 0) => {
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1)
        const [x, y] = spine(from + (to - from) * t, root)
        const angle = ((a0 + (a1 - a0) * t ** 0.85) * Math.PI) / 180
        const l = (length[0] + (length[1] - length[0]) * Math.sin(t * Math.PI * 0.62)) * (1 - fade * t ** 3)
        line(edge, blade(x, y, angle, l, width), 13)
        fill(upper, blade(x, y, angle, l, width))
        fill(lower, blade(x, y, angle, l, width, 'lower'))
        const tip = [x + Math.cos(angle) * l * 0.9, y + Math.sin(angle) * l * 0.9 + l * 0.02]
        line(edge, [[x, y], [(x + tip[0]) / 2 - Math.sin(angle) * l * 0.03, (y + tip[1]) / 2 + Math.cos(angle) * l * 0.03], tip], 6.4)
      }
    }
    feathers(0.12, 1, count, tall ? [190, 290] : [250, 420], 62, 112, tall ? 196 : 186, dim ? 'mist' : 'plume', dim ? 'dusk' : 'mist', 'deep')
    if (dim) return
    feathers(0.1, 0.82, 12, [150, 190], 54, 112, 182, 'rose', 'coral', 'line', 0.45)
    feathers(0.06, 0.84, 13, [84, 96], 46, 108, 184, 'teal', 'teal', 'deep', 0.3)
    line('deep', root.map((p) => p), 40)
    line('gold', root.map((p) => p), 26)
  }
  fill('sky', 'M-900 -700H2400V1500H-900Z')
  cloud(250, 350, 520, 66, 3)
  cloud(1270, 210, 420, 52, 8)
  cloud(1180, 356, 320, 40, 5)
  cloud(1420, 470, 380, 56, 12)
  cloud(90, 520, 420, 62, 21)
  cloud(-260, 250, 460, 64, 27)
  cloud(1720, 300, 440, 60, 33)
  if (!tall) wing([[742, 452], [716, 300], [640, 160], [520, 70], [400, 20]], 9, true)
  const ring = new Path2D()
  ring.arc(930, 262, 246, 0, Math.PI * 2)
  fill('halo', ring)
  line('gold', ring, 22)
  line('line', SHAPE.neck, 13)
  fill('hide', SHAPE.neck)
  SHAPE.bandsDark.forEach((p) => fill('dark', p))
  SHAPE.bandsLight.forEach((p) => fill('warm', p))
  SHAPE.folds.forEach((p) => line('line', p, 6.6))
  if (tall) wing([[768, 560], [748, 428], [704, 292], [640, 162], [566, 52]], 11, false)
  else wing([[770, 560], [744, 400], [652, 246], [500, 150], [330, 110]], 12, false)
  line('line', SHAPE.hornA, 13)
  line('line', SHAPE.hornB, 13)
  fill('ivory', SHAPE.hornA)
  fill('ivory', SHAPE.hornB)
  fill('slate', SHAPE.hornAShade)
  fill('slate', SHAPE.hornBShade)
  line('line', SHAPE.head, 13)
  fill('hide', SHAPE.head)
  fill('dark', SHAPE.headDark)
  fill('warm', SHAPE.headLight)
  fill('lit', SHAPE.headHigh)
  fill('warm', SHAPE.cheek)
  fill('nose', SHAPE.muzzle)
  fill('nose', SHAPE.chin)
  fill('slate', SHAPE.pad)
  fill('line', SHAPE.nostril)
  line('line', SHAPE.mouth, 6.2)
  fill('ivory', SHAPE.eye)
  fill('line', SHAPE.pupil)
  line('line', SHAPE.lid, 7)
  line('line', SHAPE.under, 6)
  line('lit', SHAPE.brow, 7)
  line('line', SHAPE.jaw, 6)
  line('line', SHAPE.ear, 13)
  fill('hide', SHAPE.ear)
  fill('nose', SHAPE.earIn)
  cloud(1010, 732, 560, 74, 31)
  cloud(560, 724, 760, 108, 44)
  cloud(120, 716, 620, 112, 17)
  cloud(1340, 706, 620, 96, 9)
  line('line', SHAPE.leg, 13)
  line('line', SHAPE.hoof, 11)
  fill('hide', SHAPE.leg)
  line('hide', [[790, 556], [776, 600], [792, 640]], 34)
  fill('warm', SHAPE.legLight)
  fill('lit', SHAPE.knee)
  fill('dark', SHAPE.fetlock)
  line('line', SHAPE.kneeLine, 6)
  line('dark', SHAPE.sinew, 7)
  line('dark', SHAPE.elbow, 8)
  fill('slate', SHAPE.hoof)
}

function distances(label, w, h) {
  const far = 1e9
  const grid = new Float32Array(w * h).fill(far)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x
      if (x + 1 < w && label[i] !== label[i + 1]) grid[i] = grid[i + 1] = 0
      if (y + 1 < h && label[i] !== label[i + w]) grid[i] = grid[i + w] = 0
    }
  }
  const n = Math.max(w, h)
  const f = new Float64Array(n)
  const v = new Int32Array(n)
  const z = new Float64Array(n + 1)
  const pass = (start, stride, count) => {
    for (let q = 0; q < count; q++) f[q] = grid[start + q * stride]
    let k = 0
    v[0] = 0
    z[0] = -far
    z[1] = far
    for (let q = 1; q < count; q++) {
      let s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k])
      while (s <= z[k]) {
        k--
        s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k])
      }
      k++
      v[k] = q
      z[k] = s
      z[k + 1] = far
    }
    k = 0
    for (let q = 0; q < count; q++) {
      while (z[k + 1] < q) k++
      grid[start + q * stride] = (q - v[k]) ** 2 + f[v[k]]
    }
  }
  for (let x = 0; x < w; x++) pass(x, w, h)
  for (let y = 0; y < h; y++) pass(y * w, 1, w)
  for (let i = 0; i < grid.length; i++) grid[i] = Math.sqrt(grid[i])
  return grid
}

function lay(w, h, view) {
  const map = document.createElement('canvas')
  map.width = w
  map.height = h
  const ctx = map.getContext('2d', { willReadFrequently: true })
  ctx.setTransform(view.scale, 0, 0, view.scale, view.x, view.y)
  paint(ctx, view.tall)
  const data = ctx.getImageData(0, 0, w, h).data
  const label = new Uint8Array(w * h)
  for (let i = 0; i < label.length; i++) label[i] = Math.round(data[i * 4] / 8)
  const depth = distances(label, w, h)
  const used = new Uint8Array(w * h)
  const rnd = random(1609)
  const tiles = []
  const at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? -1 : (y | 0) * w + (x | 0))
  const grad = (x, y) => {
    const a = at(x - 2, y)
    const b = at(x + 2, y)
    const c = at(x, y - 2)
    const d = at(x, y + 2)
    if (a < 0 || b < 0 || c < 0 || d < 0) return [0, 1]
    const gx = depth[b] - depth[a]
    const gy = depth[d] - depth[c]
    const l = Math.hypot(gx, gy)
    return l < 0.6 ? null : [gx / l, gy / l]
  }
  const free = (x, y, tx, ty, r, id) => {
    let hit = 0
    for (let u = -1; u <= 1; u++) {
      for (let v = -1; v <= 1; v++) {
        const i = at(x + (tx * u - ty * v) * r, y + (ty * u + tx * v) * r)
        if (i < 0) continue
        if (used[i]) hit++
        else if (label[i] !== id && u === 0 && v === 0) return false
      }
    }
    return hit < 2
  }
  const mark = (x, y, tx, ty, a, b) => {
    const r = Math.ceil(Math.hypot(a, b))
    for (let py = Math.max(0, Math.floor(y - r)); py <= Math.min(h - 1, y + r); py++) {
      for (let px = Math.max(0, Math.floor(x - r)); px <= Math.min(w - 1, x + r); px++) {
        const dx = px - x
        const dy = py - y
        if (Math.abs(dx * tx + dy * ty) <= a && Math.abs(-dx * ty + dy * tx) <= b) used[py * w + px] = 1
      }
    }
  }
  const put = (x, y, tx, ty, s, id, k = 1) => {
    const a = s * 0.47 * k * (0.92 + rnd() * 0.16)
    const b = s * 0.46 * k
    mark(x, y, tx, ty, a, b)
    tiles.push({ x, y, tx, ty, a, b, id, r: rnd(), q: rnd() })
  }
  for (let y = 1; y < h; y += 2) {
    for (let x = 1; x < w; x += 2) {
      const i = y * w + x
      const id = label[i]
      const glass = GLASS[NAMES[id - 1]]
      if (!glass || used[i]) continue
      const s = glass.size * view.tile
      const row = Math.floor(depth[i] / s)
      if (Math.abs(depth[i] / s - row - 0.5) > 0.16) continue
      for (const way of [1, -1]) {
        let px = x
        let py = y
        let heading = null
        for (let n = 0; n < 900; n++) {
          const g = grad(px, py)
          if (!g) break
          let tx = -g[1] * way
          let ty = g[0] * way
          if (heading && tx * heading[0] + ty * heading[1] < 0.2) break
          heading = [tx, ty]
          if (n || way === 1) {
            if (!free(px, py, tx, ty, s * 0.36, id)) break
            put(px, py, tx, ty, s, id)
          }
          px += tx * s * 1.02
          py += ty * s * 1.02
          const j = at(px, py)
          if (j < 0 || label[j] !== id) break
          const back = grad(px, py)
          const off = (row + 0.5) * s - depth[j]
          if (!back || Math.abs(off) > s * 0.6) break
          px += back[0] * off
          py += back[1] * off
        }
      }
    }
  }
  for (const k of [0.8, 0.56]) {
    for (let y = 1; y < h; y += 2) {
      for (let x = 1; x < w; x += 2) {
        const i = y * w + x
        const glass = GLASS[NAMES[label[i] - 1]]
        if (!glass || used[i]) continue
        const s = glass.size * view.tile
        const g = grad(x, y) || [0, 1]
        let open = true
        for (let u = -1; u <= 1 && open; u++) {
          for (let v = -1; v <= 1 && open; v++) {
            const j = at(x + (-g[1] * u - g[0] * v) * s * k * 0.42, y + (g[0] * u - g[1] * v) * s * k * 0.42)
            if (j >= 0 && used[j]) open = false
          }
        }
        if (open) put(x, y, -g[1], g[0], s, label[i], k)
      }
    }
  }
  return tiles
}

const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16)
  const c = (v) => Math.max(0, Math.min(255, Math.round(v * f)))
  return `rgb(${c(n >> 16)},${c((n >> 8) & 255)},${c(n & 255)})`
}

function set(ctx, t, color) {
  const { x, y, tx, ty, a, b, r, q } = t
  const j = (n) => ((Math.sin((r * 91 + q * 57 + n) * 43.7) * 0.5) * b) / 4
  ctx.beginPath()
  ctx.moveTo(x - tx * a + ty * b + j(1), y - ty * a - tx * b + j(2))
  ctx.lineTo(x + tx * a + ty * b + j(3), y + ty * a - tx * b + j(4))
  ctx.lineTo(x + tx * a - ty * b + j(5), y + ty * a + tx * b + j(6))
  ctx.lineTo(x - tx * a - ty * b + j(7), y - ty * a + tx * b + j(8))
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()
}

function Mosaic() {
  const wall = useRef(null)
  const glow = useRef(null)
  const setup = useRef(null)

  useLayoutEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let timer = 0
    let tiles = []
    let bright = []
    let w = 0
    let h = 0
    const shimmer = (time) => {
      const ctx = glow.current?.getContext('2d')
      if (!ctx) return
      ctx.clearRect(0, 0, w, h)
      const sweep = w * (0.5 + 0.62 * Math.sin(time * 0.42))
      for (const t of bright) {
        const near = Math.exp(-(((t.x - sweep) / (w * 0.2 + 90)) ** 2))
        const flash = Math.max(0, Math.cos(t.r * 6.283 + time * (1.1 + t.q))) ** 4 * (0.34 + near) * t.shine
        if (flash < 0.06) continue
        ctx.globalAlpha = Math.min(0.92, flash)
        set(ctx, t, '#fffbe6')
      }
      ctx.globalAlpha = 1
    }
    const draw = () => {
      const box = wall.current?.getBoundingClientRect()
      if (!box || !box.width) return
      w = Math.round(wall.current.offsetWidth)
      h = Math.round(wall.current.offsetHeight)
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const tall = w / h < 1.2
      const scale = tall ? Math.max(w / 712, h / 712) : h / 690
      const view = tall
        ? { tall, scale, x: w * 0.5 - 814 * scale, y: h - 690 * scale, tile: Math.max(0.6, Math.min(1.2, scale)) }
        : { scale, x: w * 0.5 - 720 * scale, y: h - 690 * scale, tile: Math.max(0.8, Math.min(1.5, scale)) }
      tiles = lay(w, h, view)
      for (const ref of [wall, glow]) {
        ref.current.width = w * dpr
        ref.current.height = h * dpr
        ref.current.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0)
      }
      const ctx = wall.current.getContext('2d')
      ctx.fillStyle = '#453a34'
      ctx.fillRect(0, 0, w, h)
      bright = []
      for (const t of tiles) {
        const glass = GLASS[NAMES[t.id - 1]]
        let tones = glass.tones
        if (glass.low && t.y / h + (t.q - 0.5) * 0.5 > 0.42) tones = t.y / h + (t.r - 0.5) * 0.36 > 0.66 ? glass.low.slice(2) : glass.low.slice(0, 2)
        set(ctx, t, shade(tones[Math.floor(t.r * tones.length) % tones.length], 0.93 + t.q * 0.14))
        if (glass.shine) bright.push({ ...t, shine: glass.shine })
      }
      shimmer(1.2)
    }
    const loop = (now) => {
      shimmer(now / 1000)
      frame = requestAnimationFrame(loop)
    }
    const start = () => {
      cancelAnimationFrame(frame)
      if (still.matches) shimmer(1.2)
      else frame = requestAnimationFrame(loop)
    }
    const resize = () => {
      clearTimeout(timer)
      timer = setTimeout(draw, 160)
    }
    draw()
    start()
    setup.current = { resize }
    still.addEventListener('change', start)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      still.removeEventListener('change', start)
    }
  }, [])

  useEffect(() => {
    const onResize = () => setup.current?.resize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <div className={`${C}-apse`} aria-hidden="true">
      <canvas ref={wall} className={`${C}-wall`} />
      <canvas ref={glow} className={`${C}-wall`} />
      <div className={`${C}-light`} />
    </div>
  )
}

export default function Luke() {
  return (
    <main className="th-ox-at-large-luke">
      <Mosaic />
      <p className={`${C}-tabula`}>
        <span>SET 8 · DESIGNED BY CLAUDE OPUS 5.5</span>
      </p>
      <div className={`${C}-dado`}>
        <svg className={`${C}-porphyry`} aria-hidden="true">
          <filter id={`${C}-crystal`} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.34" numOctaves="1" seed="8" />
            <feColorMatrix values="0 0 0 0 0.93  0 0 0 0 0.74  0 0 0 0 0.72  0 8 0 0 -5.1" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#${C}-crystal)`} />
        </svg>
        <h1 className={`${C}-title`}>The ox has wings</h1>
        <p className={`${C}-copy`}>
          Four winged creatures guard the gospels. Luke drew the ox. Around the year 400 it was set in glass above an altar in
          Rome, rising out of a red evening sky, and it has not come down since.
        </p>
      </div>
    </main>
  )
}
