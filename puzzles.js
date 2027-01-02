// Задачи из открытой базы Lichess (database.lichess.org, лицензия CC0: можно использовать и изменять свободно).
// Отобраны по рейтингу и темам, каждая перепроверена движком engine.js (tests/audit/puzzles.js).
// Строка: id|позиция|ходы (первый — ход соперника)|рейтинг|темы. Номера id записаны в прогресс учеников.
window.PUZ_RAW = `
00JET|3r2k1/5ppp/3Rp3/8/8/8/1P3PPP/2R3K1 b - -|d8d6 c1c8 d6d8 c8d8|399|eg br m2
039zu|4R3/5k2/1p3N2/3pPp2/1P1P1r2/2P1n3/7P/7K w - -|e8b8 f4f1|399|m1
06XTF|r4r1k/1p1R2pn/p3Q3/8/8/1P6/P5PP/4Rq1K w - -|e1f1 f8f1|399|br m1
08WLk|k2r4/pp3ppp/3Qp3/8/8/8/P4PPP/2R3K1 b - -|d8d6 c1c8|399|eg br m1
0BtyY|4r1k1/2Q2ppp/8/8/P1Pp4/3P4/2P1rPPP/R1R1q1K1 w - -|c1e1 e2e1 a1e1 e8e1|399|br m2
0DSAy|R4k2/1r3ppp/8/2nN4/8/1pP5/1P4PP/2K5 b - -|b7b8 a8b8|399|hg m1
0LkeS|1k3Qnr/ppp4p/8/3r4/3P4/8/Pq4PP/R4RK1 b - -|d5d8 f8d8|399|hg m1
013UL|rb3rk1/5ppp/p1pqbn2/2Np4/1P2p3/P3P3/1B1PBPPP/2RQ1RK1 w - -|h2h3 d6h2|400|m1
01ZiW|8/8/R7/5k2/3r3p/6pP/6P1/6K1 w - -|a6a7 d4d1|400|eg m1
01fBk|7k/8/8/2prp3/1p2Nnp1/1P6/P4RPP/7K w - -|g2g3 d5d1 f2f1 d1f1|400|m2
01oq6|1Q5k/6pp/p1n5/3R4/qpp1PP2/7P/PP3BP1/1K6 b - -|c6b8 d5d8 a4e8 d8e8|400|br fk m2
025sW|r2q1rk1/1b2bpp1/2p1p2p/1pPp4/1P4Q1/P3P2P/1B1N1PP1/R3R1K1 b - -|b7c8 g4g7|400|m1
02Cm0|2r2k1r/p3ppbp/3p4/8/2P2B2/1R4P1/P4K2/3B4 b - -|c8c4 b3b8 c4c8 b8c8|400|br m2
02Ekq|r1q1rbk1/1ppb1pp1/p1n2n1p/8/2PP1B2/P2Q1N1P/2B2PP1/RN3RK1 b - -|f6h5 d3h7|400|m1
03lZs|8/5ppp/4pk2/8/3P4/r1P5/5PPP/4R1K1 w - -|e1e3 a3a1 e3e1 a1e1|400|eg br m2
04go3|2r3k1/R5p1/4p1pp/8/7r/1P6/P4PP1/3R2K1 w - -|d1d7 c8c1 d7d1 c1d1|400|eg m2
051Fx|7k/p4rp1/8/2R2Bp1/5bP1/2p2K2/P7/8 b - -|f4d2 c5c8 f7f8 c8f8|400|m2
05QcZ|1n5k/6p1/4R2p/1p6/4B3/P3PK2/1P1q2PP/8 b - -|b8d7 e6e8 d7f8 e8f8|400|m2
06FnM|R2r2k1/5ppp/4r3/8/1P3P2/5KP1/3p1P1P/8 b - -|d8b8 a8b8 e6e8 b8e8|400|eg br hg m2
076Lz|2rR2k1/5bpp/5p2/p7/1pr1PPP1/2BQ4/PPK4P/6q1 b - -|c8d8 d3d8 f7e8 d8e8|400|m2
079wn|2r3k1/p4ppp/q3pn2/2Q5/1p6/6P1/PP2PPBP/3R1RK1 b - -|c8c5 d1d8 f6e8 d8e8|400|br m2
07Wub|4Q2k/p1p3pp/2p2n2/2B5/8/5P1b/PqP4P/RN2R1K1 b - -|f6e8 e1e8|400|br m1
096F5|4r3/8/1pN5/2p3k1/2P3p1/1P1P1p2/P4R1P/7K w - -|d3d4 e8e1 f2f1 e1f1|400|m2
09trG|8/8/K6k/P7/8/5p2/8/8 w - -|a6b6 f3f2 a5a6 f2f1q|400|eg pr
0BXLQ|8/3r1Npk/7p/p7/r7/8/5PPP/3R2K1 w - -|d1d7 a4a1 d7d1 a1d1|400|br m2
0C7r0|4r1kB/pp3p1p/1np5/8/3R4/6P1/P3QP1P/6K1 b - -|e8e2 d4d8 e2e8 d8e8|400|m2
0GEB2|1k6/8/1K4R1/p5p1/6B1/8/6r1/8 b - -|g2g4 g6g8|400|eg m1
0IuGl|8/8/4K3/4P3/3P4/2p5/8/5k2 w - -|e6d6 c3c2 e5e6 c2c1q|400|eg pr
0KWcq|r3k2r/pQ1nbppp/4p3/q7/3P1Bb1/4P3/PP3PPP/R3KBNR w KQkq -|b7b4 e7b4|400|hg m1
0Kfrm|4r1k1/ppp2ppp/8/8/2P3r1/1P1R4/P4PP1/R5K1 b - -|e8e2 d3d8 e2e8 d8e8|400|eg br m2
2Vebh|8/8/6P1/3n1k2/8/8/8/7K b - -|d5c3 g6g7 c3d5 g7g8q|400|eg pr
4DW8R|5k2/1P3p2/5K2/8/8/6p1/8/8 b - -|g3g2 b7b8q|400|pr m1
05vEl|r1b3k1/pp3ppn/8/2pr4/8/4P3/PPQ2PPP/R1B3K1 w - -|c2e4 d5d1|402|br m1
008LD|8/6pp/4N1k1/5p2/5P2/5rPb/4R2P/6K1 w - -|e6g5 f3f1|403|m1
00lhe|r2q1b1k/ppp3Bp/3pPp2/2n1n3/4P2P/1B3P2/PPP3Q1/2K3RR b - -|f8g7 g2g7|403|m1
063On|6QK/5q2/5k2/8/8/8/8/8 w - -|g8g7 f7g7|403|eg m1
07Ra8|8/5kpp/5p2/5b2/5B2/1P6/4RPPP/3rn1K1 w - -|e2e1 d1e1|403|br hg m1
05qB7|2r1k3/b4p2/4p1p1/8/P2P4/8/6PP/1Bq1R2K w - -|e1c1 c8c1|405|br m1
09p8L|8/R7/5p2/P5p1/4r3/4r1k1/6P1/3R2K1 w - -|a7f7 e3e1 d1e1 e4e1|405|eg m2
0Fqt9|3r2k1/p4p1p/1p2p1p1/4P3/2p1q3/2P5/PP3PPP/4R1K1 w - -|e1e4 d8d1 e4e1 d1e1|405|eg br m2
05flI|8/8/3K2p1/pkP4p/1P6/8/8/8 b - -|a5b4 c5c6 b4b3 c6c7|407|eg
01y4n|3rk1nr/p4pp1/2p4p/1p2b3/6b1/1P3N2/1PP2PPP/RNB1K2R w KQk -|f3e5 d8d1|408|m1
07H3z|3r2k1/1R3ppp/pp6/1p1P4/8/1P5P/5PP1/6K1 b - -|d8d5 b7b8 d5d8 b8d8|409|eg br m2
01HvT|r1b1k2r/pp3ppp/2p1pn2/4P1B1/Pbp5/2N1P3/1P3PPP/3RKB1R b Kkq -|f6e4 d1d8|410|m1
00QOp|4r3/pp2rkp1/2p5/P2p2pP/R4bP1/2NQ4/1PP2P2/3Kq2R w - -|h1e1 e7e1|411|m1
04uFj|5r2/ppp3pk/1b5p/4N3/3P4/2P5/PP4PP/4Rq1K w - -|e1f1 f8f1|412|br m1
0Gb50|rn2r1k1/ppp2ppp/5bb1/1Q1q4/3P2P1/2P1BN1P/PP3P2/R3KB1R b KQ -|d5f3 b5e8|412|hg m1
04YLh|6k1/p6p/2p1q1pB/3B4/3b4/P4QP1/1r5P/5R1K b - -|e6d5 f3d5 c6d5 f1f8|413|m2
09sak|1k6/ppp2p2/8/7p/1P2P2P/P2Q4/5n1K/2q3R1 b - -|f2d3 g1g8|414|br m1
0Pasg|r3k2r/pp3ppp/2n1p3/3pP3/q4P2/1R6/PP4PP/R1BQ3K w kq -|b3b7 a4d1|415|br hg m1
02YNl|2R5/8/5Kpk/7p/8/3n4/8/8 b - -|d3f2 c8h8|416|m1
0NyjV|8/2k4p/8/8/5P2/6P1/6QP/1q5K w - -|g2f1 b1f1|416|eg hg m1
0L7ju|1r4k1/2R2p1p/2p2Pp1/p7/3p4/3P3P/P1P3PK/8 b - -|b8b6 c7c8|418|eg m1
00eiu|r5k1/1b1pn1p1/1p5p/pq1PN2B/4P3/P6Q/6PP/R4r1K w - -|a1f1 b5f1|419|m1
041xC|6k1/5p1p/1R3K2/ppr2p2/8/8/7P/8 b - -|b5b4 b6b8 c5c8 b8c8|419|eg m2
0FiQE|8/p1p2kpp/8/2rp4/8/1P1r4/P4PPP/3R2K1 w - -|d1d3 c5c1 d3d1 c1d1|419|eg br m2
0Fpzf|6k1/5p2/4p1pp/8/8/5B2/6PP/1r3rQK w - -|g1f1 b1f1|419|br hg m1
07XNT|7k/pp4pp/2p5/5b2/5K2/4r3/PPPR2PP/8 b - -|e3e6 d2d8 e6e8 d8e8|420|br m2
030gR|1R6/5pkp/6p1/8/P2N1n2/2r5/4BP2/5K2 w - -|a4a5 c3c1 e2d1 c1d1|421|m2
06jn4|8/3k1ppp/8/1N1P4/1P6/8/1r3PPP/3R2K1 w - -|d1d4 b2b1 d4d1 b1d1|421|br m2
08FDm|4r1k1/2p2ppp/3pq3/1Q6/2r5/2P5/P4PPP/R4RK1 w - -|f1e1 e6e1 a1e1 e8e1|422|br m2
0IhEx|3rkQ2/5p2/1p3P2/p6p/8/P3PN2/1P1R1K2/2q5 b - -|e8f8 d2d8|422|hg m1
4nA1Z|3r2k1/1b3rpp/p7/1p6/8/1B6/PP1R1PPP/4R1K1 b - -|d8d2 e1e8|422|pn m1
01ivK|1nkr1b1r/pppb4/4p1p1/PP3p1q/2PP2p1/6P1/5PBP/RNBQ1RK1 w - -|c1f4 h5h2|423|m1
4I6AU|8/8/4K1p1/1k3PP1/8/3p4/8/8 w - -|f5g6 d3d2 g6g7 d2d1q|423|eg pr
02NvQ|2krr3/1pp3p1/p4p2/5P2/5P1B/7P/PPQp2R1/1R1KqB2 w - -|h4e1 d2e1q|425|da pr m1
00NaX|4r1k1/1p2r3/p1p5/3p1p2/PP1P1q1p/2Q1P1pP/5PP1/4R1K1 w - -|e3f4 e7e1 c3e1 e8e1|428|m2
01ei6|r3kbnr/pp3ppp/4q3/2p1P3/8/1PB5/2PQ1PPP/2KRR3 b kq -|a8d8 d2d8|428|m1
02jRN|8/1R3pk1/6p1/1p1N2Kp/7P/5P2/1r4P1/8 w - -|f3f4 b2g2|428|m1
03tCw|4r2k/3Q2pp/2pq2p1/p3p3/Pp1pP3/1P1P1R2/2P5/1K3R2 b - -|d6d7 f3f8 e8f8 f1f8|428|br m2
05gQQ|8/8/8/8/8/3r1k2/6R1/7K w - -|g2h2 d3d1|428|eg m1
0ATh7|8/pR6/3p2k1/2pP2P1/2P5/6p1/PPr3P1/6K1 w - -|b2b3 c2c1|428|eg m1
0NQS5|8/p4p2/6k1/7p/5R1K/1P2PpP1/P4P2/3r4 w - -|h4h3 d1h1|429|eg m1
361QA|8/8/2P5/p7/4p3/6kp/1K5N/8 b - -|g3h2 c6c7 h2g3 c7c8q|429|eg pr
03QVV|2r3k1/p2p1ppp/b3p3/3pP3/8/1P4R1/q4PPP/Q5K1 w - -|a1a2 c8c1|430|br m1
0BRnz|5r1k/pp4pp/8/8/2P5/5QPq/PP1B1P2/4R1K1 b - -|f8f3 e1e8 f3f8 e8f8|430|br m2
05Jkf|8/3R4/6pP/5pP1/5P2/4r1k1/8/6K1 w - -|h6h7 e3e1|431|eg m1
06Lee|5R1k/5Q1p/p5pq/1p3p2/1P6/4p3/P6N/7K b - -|h6f8 f7f8|431|hg m1
0Ocz9|6k1/6p1/2b5/p3p2p/P1P5/1P2Q1P1/4pB1P/1q4K1 w - -|f2e1 b1e1|432|hg m1
067Qo|6rk/bp1P2r1/8/p2P4/2p1N3/PBP2P2/1P5P/4R2K w - -|e4f6 g7g1 e1g1 g8g1|433|m2
06IuL|1r4k1/p1p2ppp/3p4/2pRR3/8/1P6/PqP2PPP/3Q2K1 b - -|d6e5 d5d8 b8d8 d1d8|433|br m2
0AhGJ|1r4k1/1p1b2np/p2R2p1/4p1P1/4P3/4r3/PPP5/1K3B1R w - -|d6d7 e3e1 d7d1 e1d1|433|br m2
0CLrY|r1b1r1k1/1pp2ppp/p1n1pq2/3P4/P2b2PP/1PN5/1BPPQPB1/2KR3R b - -|e6d5 e2e8|433|hg m1
0Dpm0|8/3RP3/7p/2kP1p1P/1pP2P2/1K5r/8/8 w - -|b3a4 h3a3|433|eg m1
08uwL|4Rq1k/nr4p1/pp1p3p/2pP1BbQ/1PP5/P7/5P1P/6K1 b - -|f8e8 h5e8|435|hg m1
01VAQ|4Q2k/ppp3pp/2q5/6r1/2N3P1/6nP/PP3r2/2R1R1K1 b - -|c6e8 e1e8 f2f8 e8f8|436|br m2
02c59|1k6/1P2r3/PK6/2N1B3/8/8/8/8 b - -|e7e5 a6a7|436|m1
0AEES|3Q3k/p3brpp/2p5/6q1/8/P3R3/1P3PPP/4R1K1 b - -|e7d8 e3e8 f7f8 e8f8|436|br m2
0ARJP|6k1/p4ppp/2R3n1/3p4/3P4/4rNqP/P5P1/5QK1 b - -|g6f4 c6c8 e3e8 c8e8|436|br m2
0GLAJ|r1r3k1/5ppp/Qp2pq2/p2p4/3P4/P3P3/1P3PPP/2R2RK1 b - -|a8a6 c1c8 f6d8 c8d8|436|br hg m2
01Kn5|8/8/8/1R3p2/1P6/6k1/r6p/7K w - -|b5f5 a2a1 f5f1 a1f1|437|eg m2
06ySG|8/1k5p/p4p2/4BN2/2b5/4P3/6P1/3K4 b - -|f6e5 f5d6 b7c6 d6c4|437|fk
037Fs|5rk1/p2rbppp/1pb1p3/n2q4/3P1B2/2P2N2/PPQ1BPPP/R4RK1 w - -|f3e5 d5g2|438|m1
0LTLZ|3r2k1/5ppp/R7/3Q4/p7/P6P/5PPK/8 b - -|d8d5 a6a8 d5d8 a8d8|438|eg br m2
02t9u|1r5r/7k/6pp/4P3/1b2Q3/1q2B3/5PPP/3RK2R w - -|e1f1 b3d1|439|hg m1
063Hf|2kr1r2/p1p1np1p/8/4P2Q/5P2/2B2N2/PP5P/K2q3R w - -|h1d1 d8d1|439|br m1
07uY5|6rk/p2brp2/6q1/8/3P4/2P2P2/P5PQ/R4BK1 b - -|g6h6 h2h6|439|hg m1
01RuT|8/8/8/1P5R/4bk2/4R2P/5P2/r5K1 w - -|g1h2 a1h1|440|m1
08eOQ|8/ppR3pp/4rk2/n4p2/3q4/1P6/P4PPP/3R2K1 w - -|d1d4 e6e1|440|br m1
07qWo|3rkr2/pp2b3/6p1/4qn2/8/7Q/PPP2PPP/4R1K1 w - -|e1e5 d8d1 e5e1 d1e1|442|br m2
082Iv|4r1k1/ppp2pp1/2p4p/8/3B1Pn1/1P4Pb/P1PP3P/RN1Q2K1 w - -|d1f3 e8e1 f3f1 e1f1|442|m2
0CBPG|6k1/pp3rp1/6P1/8/8/P2R4/1KP5/8 b - -|f7c7 d3d8|442|eg m1
06fRS|4r2k/ppp3pp/4Q3/5p2/8/2P5/PP3PPP/3R2K1 b - -|e8e6 d1d8 e6e8 d8e8|443|eg br m2
02FUE|r4rk1/pp3ppp/2p1bq2/4pn2/4Q3/P2B4/1PP2PPP/2KR2NR b - -|f5d4 e4h7|444|m1
041Bo|8/3b3p/3p2pQ/8/2P2P2/3P1Bk1/P6p/1r5K w - -|f3d1 b1d1|444|hg m1
075fC|6k1/p5pp/3R4/8/8/1P3pP1/P1r2P1P/5K2 w - -|a2a4 c2c1 d6d1 c1d1|444|eg m2
08217|4Q2k/1p3rpp/p5p1/8/8/1P5P/1PP2PPK/q7 b - -|f7f8 e8f8|444|hg m1
0ApoK|r4rk1/4qpp1/p4n1p/np6/8/P4b2/BP3PPP/R1BQR1K1 w - -|d1f3 e7e1|444|hg m1
06rUI|8/1p3p1k/5Pp1/6rp/7P/8/PPP5/1K2R3 w - -|e1e7 g5g1 e7e1 g1e1|445|eg br m2
3HrCO|8/8/6K1/6Pp/7P/p7/1k6/8 w - -|g6h5 a3a2 g5g6 a2a1q|445|eg pr
3YHeA|1k6/ppq3p1/3r1p2/2p4p/7P/2N1n1Q1/PPP2PP1/R5K1 w - -|f2e3 d6d1 a1d1 c7g3|445|da
00wtA|rn3rk1/pb2qppp/1p2p3/2p5/1nP5/1PQ1PN2/PB2BPPP/R4RK1 b - -|b8c6 c3g7|446|m1
0Hv5v|7k/pp3rpp/8/8/8/2P5/P5PP/4R2K b - -|f7f2 e1e8 f2f8 e8f8|446|eg br m2
1G8hs|7k/p4RrP/1p2p3/3rq2Q/3p2p1/3B2P1/PPP3K1/8 b - -|e5h5 f7f8 g7g8 h7g8q|446|pr m2
04JNz|4r3/1p3pk1/3r4/1pp5/8/8/PPP3P1/1K1R4 w - -|d1d6 e8e1 d6d1 e1d1|447|eg br m2
0oCl4|r4k2/ppp2ppp/8/4N3/3n4/2b1R3/P4PPP/R5K1 w - -|e3c3 d4e2 g1f1 e2c3|447|fk
093zu|3r2k1/1p1r1p1p/1Rq3p1/p1P1b3/2R1P3/P4Q1P/5PP1/6K1 w - -|b6c6 d7d1 f3d1 d8d1|448|m2
05nVL|1r1q1k1r/3npp2/4bb2/1B1p3p/P2P4/2B1PPR1/1P4Q1/2K3R1 b - -|b8b5 g3g8 h8g8 g2g8|449|m2
0PPPx|r1b2r2/4bppk/ppp4p/5P2/2q1P1n1/2N3Q1/PPP3PP/R1B2R1K w - -|g3g4 c4f1|450|hg m1
01Siq|5rk1/5p2/p2p1Rp1/1p1P2Pp/7r/8/PPPR4/1K6 w - -|f6d6 h4h1 d2d1 h1d1|451|eg br m2
02XKt|4rQ1k/6pp/3p4/3P4/8/2P3B1/PP3R2/4qBK1 b - -|e8f8 f2f8|451|br m1
03Bzk|3r1bk1/1b1p1p1p/p1q1pPp1/1pr5/7Q/1BN1B3/PPP2PPP/R4RK1 w - -|e3c5 c6g2|451|m1
07qIe|4rk2/ppp1rp1p/6p1/5Q2/3p4/P2P2R1/KPP5/6R1 b - -|g6f5 g3g8|451|eg m1
1Jnd4|r3R2k/5Pp1/p4b1p/1pp2B2/8/2q3P1/P4P1P/4R1K1 b - -|a8e8 f7e8q|451|pr m1
2RC3d|8/8/8/8/B1K5/2p5/3k4/8 w - -|c4b3 c3c2 b3c4 c2c1q|453|eg pr
0ORie|1r6/1P6/1R4p1/8/5p1k/5K2/8/8 b - -|g6g5 b6h6|454|eg m1
06eZh|2r3k1/p4p2/1p3p1p/3r4/8/P3P3/1P3PPP/3R2K1 w - -|d1d5 c8c1 d5d1 c1d1|455|eg br m2
901ij|6k1/5p2/pR2pP1p/Pb1p2pP/2r5/5B2/4NPP1/6K1 w - -|g1f1 c4c1|455|pn m1
4sVWZ|r5k1/1b3p1p/2p1pp2/8/1p6/3B4/P4PPP/3R2K1 b - -|a8d8 d3h7 g8h7 d1d8|456|da
0C116|8/8/4Np1p/1p2b3/8/k6P/r5P1/1R5K w - -|b1b5 a2a1 b5b1 a1b1|457|m2
01N7E|1r4k1/5ppp/p7/3R4/2p5/PrP5/1P3PPP/3R2K1 b - -|b3b2 d5d8 b8d8 d1d8|458|eg br m2
03sTE|3r2k1/p2Q1ppp/1p2p3/3p4/3P4/P3P2P/1P3PP1/2R3K1 b - -|d8d7 c1c8 d7d8 c8d8|458|eg br m2
00DYf|1R6/6kp/3p1pp1/2r1p3/P7/1P6/2r2PPP/1R4K1 w - -|b3b4 c2c1 b1c1 c5c1|459|eg br m2
0HsPa|r4rk1/p2bnpp1/4p2p/4P3/1Pq2P2/P6Q/2B3PP/3R1R1K w - -|d1d7 c4f1|459|hg m1
09D02|r4q1k/4Np2/p2p1P2/1p6/7Q/P5P1/1P5P/2n4K b - -|f8h6 h4h6|460|hg m1
02CfV|7k/1p4pp/p1b5/8/6N1/7P/PP1R1K2/4r3 b - -|e1b1 d2d8 c6e8 d8e8|461|br m2
02vA1|r6k/5R1p/5p1P/4pP2/8/2nB4/5PP1/5K2 w - -|f7f6 a8a1 d3b1 a1b1|461|m2
04ky3|k1Q4r/pp6/8/7p/2R5/1P5B/2P3KP/q7 b - -|h8c8 c4c8|461|br m1
6r0BW|4r1k1/7p/p3qpp1/2pQ4/8/1P6/1bP4P/3R1R1K w - -|f1e1 e6d5 d1d5 e8e1|461|da
029Qb|3r2k1/1b4pp/p1B1R1n1/1p6/2p5/6B1/PPQ2PPP/3q2K1 w - -|c2d1 d8d1 e6e1 d1e1|462|br m2
07Qlo|6k1/5pp1/7p/1p1pB3/1P2n3/2P5/2r2PPP/3R2K1 w - -|d1d5 c2c1 d5d1 c1d1|462|m2
4yqsw|8/8/2P5/3K4/p7/P5p1/6k1/8 b - -|g2f2 c6c7 g3g2 c7c8q|462|eg pr
01q4k|7k/pb3pbp/1p2p1p1/2p1P1P1/2P3qP/PP3N2/5P2/R2Q1K2 b - -|b7f3 d1d8 g7f8 d8f8|463|m2
06UR6|2R3k1/1R4pr/3rp2p/p1p4n/P3P3/2P5/5KPP/8 b - -|d6d8 c8d8|463|hg m1
0IrBB|2b1r1k1/1pp3pp/4r3/5p2/2P5/3P1B2/3B1PPP/3Qq1K1 w - -|d2e1 e6e1 d1e1 e8e1|463|br fk m2
02IQK|4r2k/pb1Q1npp/1p6/8/8/5P2/P5PP/6K1 b - -|f7d8 d7e8|464|br hg m1
03fg2|8/6kp/2p3p1/2P2p2/8/2q1P3/r4PPP/2R3K1 w - -|c1c3 a2a1 c3c1 a1c1|464|eg br m2
0DXM7|8/1P6/R7/6k1/8/P4rpp/6R1/7K w - -|g2b2 f3f1|464|eg m1
0FMJF|R4k2/5n1p/5K2/8/1P6/2n5/p6P/8 b - -|f7d8 a8d8|464|hg m1
0FXtq|8/pR2ppk1/3p4/2p1b3/4P3/5R1P/6P1/r6K w - -|f3f1 a1f1|464|hg m1
0MzlY|7k/1p4p1/4q2p/3p4/1P6/r7/5PPP/4R1K1 w - -|e1e6 a3a1 e6e1 a1e1|464|eg br m2
02UNP|8/3Q1pkp/6p1/1p6/4NP2/4q1P1/1p4BP/2r3RK w - -|e4g5 e3g1|465|m1
05XRv|1r6/6pp/1N6/p7/n1R5/5k2/5P1P/6K1 w - -|b6a4 b8b1 c4c1 b1c1|466|m2
06z5j|2b2r1k/1p3Rp1/p1p4p/7n/8/P6P/1P4P1/1B1R2K1 b - -|f8f7 d1d8 f7f8 d8f8|466|fk m2
0F5QD|3Q1r1k/p5pp/8/8/8/P5PP/7K/3R4 b - -|f8d8 d1d8|466|eg br m1
0GElU|1k1r4/ppp3R1/6p1/7p/2P4P/8/PPK5/8 b - -|d8d6 g7g8 d6d8 g8d8|466|eg br m2
8hqjG|4r1k1/5p1p/pp3Q2/3pr3/1P6/PN6/2P3PP/5bK1 w - -|f6f1 e5e1 f1e1 e8e1|466|pn
008o6|Q5k1/p1p3p1/5rP1/8/3P4/7P/q3r3/B4RK1 b - -|f6f8 a8f8|467|m1
05EXk|5r1k/pp4pp/2p3q1/8/1Q4n1/2P1P1P1/PP4BP/R5K1 b - -|g4e3 b4f8|467|hg m1
09rxF|6k1/6pp/p1p2pq1/Pp1p4/3P4/3N1PP1/1P4P1/4Q1K1 b - -|g6d3 e1e8|467|eg m1
0GVM7|8/4p1k1/p1P5/8/1P6/2r3p1/4p1P1/4R1K1 w - -|e1e2 c3c1 e2e1 c1e1|468|eg m2
06Ql3|4r1k1/5pbp/2r2NpB/p5P1/Pp1p3P/2p2K2/2P5/3RR3 b - -|g7f6 e1e8|469|hg m1
8UCuP|r4bk1/1b3p2/p2p1P2/6BQ/3p1R2/4r3/PPP3qP/6RK w - -|g1g2 e3e1 f4f1 e1f1|469|pn m2
008Nz|6k1/2p2ppp/pnp5/B7/2P3PP/1P1bPPR1/r6r/3R2K1 b - -|d3e2 d1d8|470|br m1
01Ou9|5N1k/5qp1/p6p/8/8/4r3/6PP/5R1K w - -|f1f7 e3e1 f7f1 e1f1|470|br m2
01gl3|3q1r1k/6pp/3p2p1/pppP4/5RP1/3P4/PPPQ4/2K5 b - -|d8g5 f4f8|470|br hg m1
00DU5|r1bq1rk1/5ppp/p2p1b2/1p1Pn3/1P2Q3/P1NB3P/1B3PP1/R4RK1 b - -|c8b7 e4h7|471|m1
0119E|5R1k/4q2p/3Np1bP/4P3/3P2P1/2n5/8/5QK1 b - -|e7f8 f1f8|471|hg m1
0BMax|4B1k1/5ppp/p2B4/8/8/8/P1r2PPP/RN4K1 w - -|e8a4 c2c1 a4d1 c1d1|471|br m2
6MrN8|3r2k1/1q2P2p/3b1pp1/1p1R4/1Pp2P2/P4QPP/6K1/8 b - -|d6e7 d5d8 e7d8 f3b7|471|da
0HQl3|r5k1/3nppbp/3p1np1/q1pP4/2B1P3/PQ2BP2/4N1PP/5RK1 w - -|f1e1 a5e1|472|hg m1
8JbNP|k3r3/p1R3Qp/1pn5/8/1b6/6B1/P4PPP/4rRK1 w - -|g7d7 e1f1 g1f1 e8e1|472|df m2
00FHX|2r3k1/5p1p/4pP2/3p3P/8/5P2/p1b3P1/2R3K1 b - -|c2b1 c1c8|473|hg m1
06JFm|3q2k1/p3p2p/1pr1Pp2/3P2p1/4Q3/8/P4PPP/6K1 w - -|d5c6 d8d1 e4e1 d1e1|473|eg m2
7s5tH|r1b2rk1/ppp2Npp/1nn3q1/8/3b4/1BN5/PP2QPPP/R1B2RK1 b - -|f8f7 e2e8|473|pn m1
01uI5|rn1Br1k1/pp3ppp/2p5/3p3b/3P4/5B1P/PPP2PP1/RN2R1K1 b - -|h5f3 e1e8|474|br hg m1
07juY|6k1/pp3pp1/3r3p/r3p3/4P3/1PP5/1P3PPP/3R2K1 w - -|d1d6 a5a1 d6d1 a1d1|475|eg br m2
0JZKx|4k3/p2R1R2/2p4p/6p1/2p5/6P1/PPP1r1PP/7K w - -|d7a7 e2e1 f7f1 e1f1|475|eg br m2
01J6z|6k1/2qn2bp/3p2p1/1p1r4/1P2N3/4BN2/P4PPP/2R3K1 w - -|c1c7 d5d1 f3e1 d1e1|476|br m2
02oYD|1k1r2nr/ppp2ppp/3b4/1P2qb2/Q7/2P1BB2/P3PP1P/RN3RK1 w - -|f3g2 e5h2|476|m1
0AKwW|8/2k5/5p2/p2R4/1p5P/1Pp5/P1P5/1K4r1 w - -|d5d1 g1d1|476|eg hg m1
4scyL|8/P7/8/8/8/4k3/4p1p1/4K3 w - -|a7a8q g2g1q|476|eg pr m1
0BF87|8/1pk5/1pn4R/1N4p1/r4p2/7P/5PP1/6K1 b - -|c7b8 h6h8 c6d8 h8d8|477|m2
0GsgA|6k1/5pp1/p3pb1p/1p6/4Q3/1P6/P2rNPPP/2q3K1 w - -|e2c1 d2d1 e4e1 d1e1|477|br fk m2
3kMuW|8/8/5P2/4k1K1/p7/8/8/8 b - -|a4a3 f6f7 a3a2 f7f8q|477|eg pr
02nLE|r3k2r/1bp2ppp/p3pn2/1p1qN3/3P4/3QP3/PPB2PPP/R4RK1 w kq -|a1c1 d5g2|478|m1
043MW|r5k1/1p3p2/p2bpPp1/3p3R/P5Qp/3q3P/3B2P1/5R1K w - -|d2h6 d3f1|478|hg m1
4oZ6a|8/8/2P5/p5p1/Pp1bpkP1/1P2p3/4K3/8 b - -|f4g4 c6c7 g4f4 c7c8q|478|eg pr
07acA|7Q/3kn3/3p4/5p1P/4p3/1P1q4/P1p2P2/K1R5 w - -|h8c3 d3c3|479|hg m1
0BLbM|8/8/R7/2pk4/8/4p3/PPP1r3/2K5 w - -|a6a8 e2e1|479|eg m1
01ZHj|r2q1rk1/1ppbbpp1/2np1n1p/1B6/4N3/2Q1PN2/PBP2PPP/R3K2R b KQ -|f6e4 c3g7|480|m1
01dfQ|r1bq1r1k/1pp3p1/p1np3B/2b4Q/4p3/P2P3P/BPP2PPN/R4RK1 b - -|g7h6 h5h6|480|m1
03MIy|3r1rk1/1p1bqpp1/p3p2p/8/3PQ3/3B4/PP3PPP/3RR1K1 b - -|d7c6 e4h7|480|m1
00dOP|r2q1k1r/pbp1bppp/1p2pn2/1B2N3/3P1Q2/8/PPP2PPP/R1B2RK1 b - -|f6d5 f4f7|481|m1
01h0o|5rk1/p2b3p/qp1Q1pp1/3N3n/4P3/5P2/P3N1PP/1Rr4K w - -|e2c1 a6f1|481|m1
02O7b|8/1P4P1/1P3k1K/1B6/8/8/8/4r3 w - -|g7g8q e1h1|481|m1
05lQW|3rk2r/p1p1b1pp/8/4p3/8/4Q3/PP1qNPPP/R4RK1 w k -|f1d1 d2d1 a1d1 d8d1|481|br m2
099Zd|2k4r/ppp1n3/4Np2/4n1q1/4P2p/6P1/PPPR1P2/3R2K1 b - -|g5g4 d2d8 h8d8 d1d8|481|m2
0HPyT|Q4bkQ/5p1p/3p2p1/8/4P3/5PK1/1rr3PP/8 b - -|g8h8 a8f8|481|hg m1
4zQeX|8/8/6KP/4k3/8/1p6/8/1n6 b - -|b1d2 h6h7 e5d5 h7h8q|481|eg pr
04ejN|4r3/8/8/p1p3p1/3R2k1/6N1/r5PP/3R3K b - -|c5d4 d1d4 e8e4 d4e4|482|m2
06aqI|3R1r1k/p5pp/1p6/2p2pq1/5b2/1NP3P1/PP2Q1KP/4R3 b - -|f8d8 e2e8 d8e8 e1e8|482|br m2
0BXzp|5r1k/p5pp/8/3p4/2q5/2P3P1/PP3Q1P/4R1K1 b - -|f8f2 e1e8 f2f8 e8f8|482|br m2
0OGV5|3r2k1/p2n1pbp/1p1p2p1/8/1P6/2q2B1P/P4PPB/3RQ1K1 w - -|d1d6 c3e1|482|hg m1
0a2DX|8/8/4K1B1/8/3k1P2/2p3P1/8/8 w - -|f4f5 c3c2 f5f6 c2c1q|482|eg pr
37Dme|5k2/1p5P/p4K2/8/8/8/2p5/8 b - -|c2c1q h7h8q|483|eg pr m1
3V1DH|8/1pp3pk/1b2Q2p/p4N2/3r4/P7/5qPP/5RK1 w - -|f1f2 d4d1 e6e1 d1e1|483|pn m2
0217e|1rb1k2r/b5p1/p2pPp1p/qp1n4/7N/1P6/P4PPP/R1BQR1K1 w k -|d1d5 a5e1|484|hg m1
0A8ZI|rn3rk1/pp4pp/8/4p3/2PpR3/8/Pq2Q1PP/RN5K w - -|e2b2 f8f1|484|br m1
0A0PH|4r2k/6pp/N5p1/1p6/5n2/8/PP3PbP/2R3K1 b - -|e8e2 c1c8 e2e8 c8e8|485|br m2
0I7Xb|4r1k1/pp3ppp/8/3n4/3P4/5K2/Pq4PP/R1B1R3 b - -|b2a1 e1e8|485|br hg m1
57vDh|r4k2/1p3q2/6r1/2pP4/1pP2Rp1/8/PP4PP/5Q1K b - -|g6f6 f4f6 f7f6 f1f6|485|pn
00NR5|R5k1/3r2pp/3N4/1nP5/6P1/1P3P2/P2K2n1/8 b - -|d7d8 a8d8|486|hg m1
09lnw|6k1/p3rpp1/4b2p/2r1P3/3R3P/R2B4/2P3P1/2K5 b - -|c5e5 d4d8 e7e8 d8e8|486|m2
00X66|4r1k1/6pp/1R3p2/P7/1P1p4/2b3BP/5PP1/5K2 w - -|g3f4 e8e1|487|m1
0A6WJ|3b2k1/6pp/2p5/p3N3/3B4/1r1P4/4RPPP/6K1 w - -|e5c6 b3b1 e2e1 b1e1|487|br m2
01q3L|rn1q1rk1/1b2bpp1/p3p2p/1pp1P3/3P4/2NQ1N2/PPB2PPP/3R1RK1 b - -|c5c4 d3h7|488|m1
03PJo|5bkr/pb4pp/1p1qR3/2p5/2B5/2PP4/P1P2PPP/1RBK4 b - -|d6e6 c4e6|488|hg m1
0P64b|rn1qr1k1/ppp2ppp/1n3N2/3p4/2P3b1/1P3NP1/P2PQPBP/1R3RK1 b - -|d8f6 e2e8|488|hg m1
0RSHC|4r1k1/p1p1rppp/b2p1n2/2b2q2/4P3/2N2P2/PPP3PP/R1BQR2K w - -|e4f5 e7e1 d1e1 e8e1|488|br fk m2
0VqSp|6Qk/r3P1pp/1p6/p4RB1/8/6PK/PPP4P/3q4 b - -|h8g8 e7e8q|488|pr m1
00K48|6Qk/6pp/p2B4/2pP4/P1q5/6P1/2P1p2P/5RK1 b - -|h8g8 f1f8|489|m1
00w1s|rn2Q1k1/pb1q1p1p/1p1p2pB/3P3n/8/2bB1N1P/PP3PP1/4R1K1 b - -|d7e8 e1e8|489|m1
0Jlez|r7/1bpR4/pp4pk/2p2R2/2P3Q1/8/P5PP/4q2K w - -|f5f1 e1f1|489|hg m1
5FKSh|8/7P/8/8/8/3k4/3p1p2/3K4 w - -|h7h8q f2f1q|489|eg pr m1
02HQm|4r2k/p6p/1p4pP/2p1Q3/2Pp1R2/6PK/P1P5/8 b - -|e8e5 f4f8|490|eg m1
02u0t|8/8/1p1r4/p1p2k2/P1P5/1PP4P/4KN2/8 b - -|f5g5 f2e4 g5f4 e4d6|490|fk
04gq1|2k2r2/pppn2p1/3b4/6n1/3P2q1/2P5/PP2R3/RN1KQ3 b - -|g5f3 e2e8 f8e8 e1e8|490|m2
2beJi|8/8/2k5/8/8/6Kp/8/6N1 w - -|g3g4 h3h2 g1e2 h2h1q|490|eg pr
019Z4|r1b2rk1/p2n2bp/4pqp1/2pp4/5PPP/2N1B3/PPPQ4/2KR1B1R w - -|c3d5 f6b2|491|m1
05e02|2r3k1/1R3ppp/p7/2R5/P7/5P1P/5P2/6K1 b - -|c8c5 b7b8 c5c8 b8c8|491|eg br m2
097uQ|5R2/3R4/1p4k1/p6p/P2P4/3rp3/6PP/6K1 w - -|f8e8 d3d1|492|eg m1
1OiNw|8/8/p7/8/1k5K/7P/6P1/8 w - -|h4g5 a6a5 g2g4 a5a4|492|dm eg
59S9Y|8/8/8/8/8/p2N4/4K3/1k6 w - -|e2d2 a3a2 d2e3 a2a1q|492|eg pr
00uHj|r5k1/p4p1p/1p3ppB/8/1npP4/4QP1q/P1P2P2/4R1K1 b - -|b4c2 e3e8 a8e8 e1e8|494|m2
042yc|3r1Q1k/p1n3np/1p2p1p1/2P5/1PPq2P1/P2B4/7P/1R3R1K b - -|d8f8 f1f8|494|br m1
051tU|2b3k1/3q2pp/8/p2QppN1/P2p4/6P1/4PP1P/2R3K1 b - -|d7d5 c1c8 d5d8 c8d8|494|hg m2
0AUws|r1b1k1nr/ppppbp1p/8/3NQ3/2q1P3/8/PPPP2PP/R1B2R1K w kq -|e5h8 c4f1|496|hg m1
0Fu16|8/5p1k/pNp3pp/P1P5/6n1/3Q3P/1P3qP1/5r1K w - -|d3f1 f2f1|496|hg m1
02ygH|5q1k/r1p4p/5P1p/ppQ5/8/1P4P1/5P1P/RN1R2K1 b - -|f8c5 d1d8 c5f8 d8f8|497|m2
033L5|rn1qkbnr/pp2pp1b/2p1P2p/3p2pQ/3P3N/8/PPP2PPP/RNB1KB1R b KQkq -|g8f6 h5f7|497|m1
046wZ|6rk/R2R2pp/4b3/5p2/B3p3/r7/2P2PPP/6K1 w - -|d7e7 a3a1|497|br m1
0qgF5|8/8/1P6/N5K1/nk6/8/8/8 b - -|b4a5 b6b7 a4b6 b7b8q|497|eg pr
051II|1r4k1/pp1b2pp/8/2PNq3/1P3p2/P4Q2/5PPP/2R3K1 w - -|c1e1 e5e1|498|hg m1
08zxV|2r2bk1/2N2pp1/p6p/4p3/4N1n1/P3B3/1P1R1PPP/6K1 w - -|c7a6 c8c1 d2d1 c1d1|498|m2
004iZ|r2r2k1/2q1bpp1/3p1n1p/1ppN4/1P1BP3/P5Q1/4RPPP/R5K1 b - -|f6d5 g3g7|499|m1
04GUJ|1rb3k1/2p2ppp/5n2/3p4/1p6/1P1P1NP1/P3QPBP/q3R1K1 b - -|a1c3 e2e8 f6e8 e1e8|499|br m2
06JX6|5k2/p3bp2/3qpr2/7Q/3P3P/1PP3R1/P5PK/8 b - -|f6g6 h5h8 g6g8 h8g8|499|m2
4EV7r|K7/7k/8/1P6/8/7p/6p1/5R2 w - -|f1g1 h3h2 g1g2 h2h1q|499|pn eg pr
022yi|rn3rk1/1bp2ppp/p3pb2/3q4/3P4/2P5/P1B1NPPP/R1BQ1RK1 w - -|d1d3 d5g2|500|m1
00XNY|2r5/p4p1k/1p1pq3/2p2p2/7R/2Q4P/1P3PP1/6K1 b - -|h7g8 c3h8|501|m1
08LBX|6k1/6p1/R5K1/8/p1r1p3/8/5P1P/8 b - -|c4d4 a6a8 d4d8 a8d8|501|eg m2
00tsu|1r2kbnr/3b1ppp/pq1pp3/8/2pNPPP1/P1N1B3/1PPQ3P/2KR3R w k -|f4f5 b6b2|502|m1
02f5f|1k2Qr2/ppp4p/2n5/8/3P1q2/P1P4P/5PP1/1R2R1K1 b - -|f8e8 e1e8 c6d8 e8d8|502|m2
08a9s|b2R2k1/4bppp/p4q2/1p6/2p5/P4N1P/BPP2PP1/4R1K1 b - -|e7d8 e1e8|502|br m1
08vzz|8/5p2/p3p2p/2P4K/PPk2Pp1/7P/2r5/1R6 w - -|h3g4 c2h2|502|eg m1
4iRRc|r1b1k3/pppp1p1p/2P2P2/8/5p1q/1P2b3/PBPr3P/R1KQR3 w q -|d1d2 h4e1|502|pn m1
3Nsd9|4k3/6K1/7P/4n3/8/8/8/8 b - -|e5g4 h6h7 e8e7 h7h8q|504|eg pr
4yaP3|3K4/1B6/8/8/8/2p5/3k4/8 w - -|b7c8 c3c2 c8f5 c2c1q|504|eg pr
01GC2|3b4/pp2kprp/8/1Bp5/4R3/1P6/P4PPP/1K6 b - -|e7f8 e4e8|505|m1
05NwY|6k1/5ppp/4pb2/2p5/2P1r3/P2RP2P/6P1/B5K1 b - -|f6a1 d3d8|505|br m1
09sYR|3r3k/1p3Rpp/3r4/pB2b1P1/7P/7K/P1P5/5R2 b - -|d6d2 f7f8 d8f8 f1f8|505|br m2
0DKSf|6k1/6P1/2p1PPK1/2n5/8/p3P3/8/8 b - -|c5e6 f6f7|506|eg m1
00Dlt|r3kb1r/p4pp1/b1p4p/n3p3/4N3/2Nq1Q2/PP1P1PPP/R1B2RK1 w kq -|f3f5 d3f1|508|m1
09qTX|6k1/pq3ppp/3p1b2/2pPp3/8/P2P1B2/2PQ1PPP/6K1 w - -|f3e4 b7b1 d2c1 b1c1|509|br m2
0GoIS|r6k/8/4p2p/8/3P4/8/6PP/5R1K w - -|f1f7 a8a1 f7f1 a1f1|509|eg br m2
0KxX9|4r3/p3P2k/1p1n2p1/3N1pP1/8/1BP5/1PK5/8 b - -|f5f4 d5f6 h7h8 f6e8|509|fk
0Os1V|3r2k1/5ppp/p1p5/3p4/PP2Q3/4P2P/5qPK/3RR3 b - -|d5e4 d1d8|509|br hg m1
01fya|1rbR1rk1/5pp1/p3p2p/1p6/4B3/8/PPP2PPP/2KR4 b - -|f8d8 d1d8|510|m1
04ANp|4r3/p5pk/7p/4qn2/2P1Np2/1P3P2/P1Q3PP/3R3K w - -|e4d6 e5e1 d1e1 e8e1|510|br m2
05JWm|r1r4k/4pQ1p/3p1bp1/8/1P2P3/5N2/B4PPP/R1q3K1 w - -|a1c1 c8c1 f3e1 c1e1|510|br m2
0HZ4M|5R2/8/5Kpk/5p1p/7P/6r1/8/8 b - -|g3g4 f8h8|510|eg m1
0jXDv|8/3r4/5kB1/6pp/1pN5/1P2K1P1/8/8 b - -|f6g6 c4e5 g6f5 e5d7|510|fk
0xVZ4|8/8/K6p/4P3/4k3/1P6/8/8 b - -|e4e5 b3b4 e5d4 b4b5|511|dm eg
199Tm|3r2k1/3P1pp1/1pp1p3/3R3p/8/8/PP3PP1/2R3K1 b - -|c6d5 c1c8 g8f8 c8d8|511|pn eg
42ZfI|8/pp5k/8/2p1p1Rq/3p3r/2PP3P/PP4QK/8 b - -|h4h3 g2h3 h5h3 h2h3|511|pn
02WK5|2r2rk1/pb3pp1/1p2pn1p/3q4/P1NP4/3BP3/2Q2PPP/R4RK1 w - -|c2e2 d5g2|512|m1
0MIXn|r5k1/5p1p/p1R1pPp1/4P3/5PK1/P2r2P1/8/2R5 b - -|d3a3 c6c8 a8c8 c1c8|512|eg m2
1Cwwp|5k2/3KP3/5Pp1/3p2Pp/p1p4P/r7/8/8 b - -|f8f7 e7e8q|512|pr m1
3CfAF|8/1p6/6P1/2r2PK1/k7/8/8/8 b - -|b7b5 g6g7 b5b4 g7g8q|512|eg pr
4uKdH|8/8/2P5/4bk2/3N4/p4K1p/8/8 b - -|e5d4 c6c7 f5e6 c7c8q|512|eg pr
07lbv|5rk1/p2r1ppp/2Q2n2/8/3Pp3/P1P1R3/P4PPP/R1Bq2K1 w - -|e3e1 d1e1|513|hg m1
0NyNv|1Q6/p7/1p4pk/2p2p1p/2Pq1P1P/8/P5PK/8 b - -|d4c4 b8h8|513|eg m1
0wbR0|8/P7/7p/8/4p2B/1p1p4/1P2k3/2K5 w - -|a7a8q d3d2 c1b1 d2d1q|513|df pr m2
4eyMe|6k1/5ppp/rb1R4/p7/Pp6/5BP1/1P3P1P/6K1 w - -|f3e2 b6f2 g1f2 a6d6|513|da
0FdOd|6k1/1q3pp1/2p1p2p/p7/2pP4/PP2Q3/5PPP/6K1 w - -|b3c4 b7b1 e3c1 b1c1|514|eg br m2
0JfkT|rn2r1k1/pp3ppp/2p3b1/3p4/3PnPPq/2B1Q2P/PPP1B3/2KR3R b - -|e4f2 e3e8|514|hg m1
6bYF9|1r1r2k1/3q1pp1/np5p/p2RPp1P/P4P2/2NP1Q2/6P1/R5K1 b - -|d7c6 d5d8 b8d8 f3c6|514|da
00CFp|rn1q3k/pp4pp/1b2B3/4N3/5r2/2p5/PP4PP/RN3Q1K w - -|f1f4 d8d1 f4f1 d1f1|515|m2
01Yq1|r4rk1/1bppbppp/p1q5/1p2P3/3p1Q2/1B1P1N2/PPP2PPP/R4RK1 w - -|f3d4 c6g2|515|m1
03tA7|r1bq1k1r/p2p1pb1/2B3pp/2p1Pp2/5B1P/2P2N2/PP1Q1PP1/R3K2R b KQ -|d7c6 d2d8|515|hg m1
0CvfS|2R5/1p3ppk/p6p/3qP3/4p3/4P3/PP2RPPP/6K1 w - -|a2a3 d5d1 e2e1 d1e1|516|fk m2
0PPZS|5rk1/p2R1p1p/4p1p1/2Q5/2P5/1q6/5PPP/3R2K1 w - -|d7a7 b3d1|516|br hg m1
01z3s|rb2k2r/1pqn2pp/2p1pn2/p2p2B1/1P1P4/2P2Q1P/P2NBPP1/R4RK1 w kq -|b4a5 c7h2|517|m1
021YG|6k1/p4ppp/2Q5/8/2B5/2P5/PP2qbPP/R2r3K w - -|a1d1 e2d1 c4f1 d1f1|517|m2
05F8f|4r1k1/p5pp/2R1P1p1/1p1p4/3b1P2/PP1P2P1/6KP/8 b - -|e8e7 c6c8 e7e8 c8e8|517|m2
07Kf8|r2r2k1/ppp2ppp/8/2P5/2b5/2P5/P4PPP/R1B1R1K1 w - -|e1e7 d8d1 e7e1 d1e1|517|br m2
0E6At|5rk1/pp4pp/8/2p1p3/2BpP3/6PP/Pr6/5RK1 b - -|g8h8 f1f8|517|br hg m1
09zDs|6k1/5ppb/7p/2p5/1p3p2/4rB1P/1Pr3P1/3R1K2 b - -|c2b2 d1d8 e3e8 d8e8|518|br m2
01DM2|6k1/5p2/1p2pn2/3pN3/1P1P1Pp1/P3r1Pp/2q1RP1P/6K1 w - -|e2c2 e3e1|519|m1
06h3C|k2r3r/1bq1np2/N1p4p/3pP1p1/Q2P4/R1N5/P4PPP/6K1 b - -|b7a6 a4a6 c7a7 a6a7|519|m2
09ai2|8/8/7k/8/5PRK/8/3r2P1/8 w - -|g2g3 d2h2|519|eg m1
02T4Z|1k3b1r/Bpp2ppp/3r4/8/6B1/3n3P/qP3PP1/2R1QRK1 b - -|a2a7 e1e8 d6d8 e8d8|520|m2
08yJ4|4r1k1/1q4pp/1nn1p3/1Q1pP3/1p1P4/1P4PB/7P/R2N2K1 b - -|c6d4 b5e8|520|hg m1
1FCVQ|1kb1Q1R1/2p5/pp1p4/8/3P4/1P6/PKP2p2/7r b - -|f2f1q e8c8 b8a7 c8c7|520|df m2
01ykJ|1r6/R5p1/p1b1k3/2P5/8/2n1P3/1R3PpP/6K1 w - -|b2b8 c3e2|521|m1
033W8|2kr1bnr/ppp2ppp/3qb3/8/1n6/P1Q2N2/1PP1PPPP/RNB1KB1R w KQ -|a3b4 d6d1|521|m1
03qCC|r3r1k1/ppp3pp/8/3q1b2/8/7P/PPP2PP1/1K1R1B1R w - -|d1d5 e8e1 d5d1 e1d1|521|m2
0UWlW|8/8/2r1k3/5ppR/8/7P/6PK/8 b - -|e6f6 h5h6 f6e5 h6c6|521|sk eg
00V59|rnb2rk1/5ppp/p2q4/1p1P4/2p3n1/2N2N2/PP2BPPP/R2Q1RK1 w - -|f3d4 d6h2|522|m1
0Aetz|4rk2/3p4/p2b3p/1p2rB2/3p4/P4pP1/1P1Q1P1P/3R2K1 w - -|d2d4 e5e1 d1e1 e8e1|522|m2
02tO7|1r1k1bnr/1bppq2p/p4p2/1p4BQ/3p4/1B6/PPPN1PPP/R3R1K1 b - -|e7g7 h5e8|523|m1
09LTe|1r3k2/r4pbp/2pNp1p1/q2nP3/8/P4Q2/1B3PPP/R3R1K1 w - -|b2c1 a5e1|523|hg m1
05wuR|3r4/2k3b1/2p4p/5Qp1/8/PP6/2P3PP/1K1rR3 w - -|e1d1 d8d1 b1a2 d1a1|524|m2
0F71R|8/5R2/p3B1kp/6p1/4R3/3pNPb1/P5PP/1r3K2 w - -|e3d1 b1d1 e4e1 d1e1|524|hg m2
0mjLs|3qr1k1/r3bppp/3p4/2p3Q1/8/P1B2P2/1PP1RP1P/4R1K1 b - -|e7g5 e2e8 d8e8 e1e8|524|fk m2
3zW7Z|1r2r1k1/pp3pp1/2p3qp/2Pp4/6R1/4P3/P3QPPP/5RK1 b - -|g6h5 g4g7 g8g7 e2h5|524|da
6kkuP|3r4/5pkp/3bp1p1/pBp5/2P5/1P6/P4PPP/4R1K1 w - -|e1d1 d6h2 g1h2 d8d1|524|da
01lVf|2r3k1/p4p2/1p4pp/3p4/3Bq3/P6P/5QP1/5RK1 b - -|c8c2 f2f7|525|m1
03IcO|2k1r3/1pp2pq1/1pp5/5R2/5B1p/2P3Q1/PP2r1PP/R6K w - -|g3g7 e2e1 a1e1 e8e1|525|br m2
0955R|8/1r2k3/R3p3/4Kp1p/3pbBpP/P3P1P1/8/8 w - -|e3d4 b7b5 d4d5 b5d5|525|m2
5xM2Z|8/8/6p1/K5k1/8/1P6/8/8 b - -|g5f4 b3b4 g6g5 b4b5|525|dm eg
00pcf|1k1r3r/ppqn2p1/2p1p1p1/8/1B1PQ3/2P5/PP3PPP/R3K2R w KQ -|e1g1 c7h2|526|m1
0AZu4|8/4k3/R7/5p1p/5P2/P5pP/r5P1/5K2 w - -|f1g1 a2a1|526|eg m1
02O14|r3r1k1/pb1n1pp1/4p2p/1ppq4/3P2nP/2P3P1/PPBB2PN/R1Q2RK1 w - -|h2g4 d5g2|527|m1
0DF3D|2r1k1nr/pQp2ppp/4q3/4R1B1/7P/2P5/P4PP1/5K1R b k -|e6e5 b7c8|527|hg m1
1Thij|3q2k1/2r2p1p/1n2b1p1/1B1p4/P2Q4/4P3/4NPPP/2R3K1 w - -|d4b6 c7c1 e2c1 d8b6|527|da
22iwZ|8/8/6P1/7K/pp5P/1P6/k7/8 b - -|a4b3 g6g7 b3b2 g7g8q|527|eg pr
00JS1|2r5/1p2k1pp/4p3/1N3p2/5P2/P2nP3/1R4PP/6K1 w - -|b2d2 c8c1 d2d1 c1d1|528|m2
0BIOC|r1b4k/pp6/n3pqBP/4Q3/2PR1r1P/P7/1P6/2K3R1 b - -|f6e5 d4d8 f4f8 d8f8|528|m2
00teH|r1b2r1k/1pp1b1pp/p1np2q1/3Qp3/1PB1P3/P3BN1P/2P2PP1/R2R3K b - -|f8f3 d5g8|529|m1
01jc0|4r2k/6p1/p5p1/1p1p4/3NrP2/P1PR2Pb/1P5P/5R1K w - -|f1d1 e4e1 d1e1 e8e1|529|m2
01HgC|rn1q1rkn/pbppbppp/1p2p2B/4P2P/3P2Q1/3B1N2/PPP2PP1/RN2K2R b KQ -|f7f5 g4g7|530|m1
01Inf|r2q3k/pp2R1pp/3p4/Q7/8/8/Pb3PPP/4R1K1 b - -|d8a5 e7e8 a8e8 e1e8|530|br m2
06qEz|6k1/p3qppp/1p2p3/1N6/P1r1n3/3QP1P1/5PKP/R7 b - -|e7b7 d3d8|530|br m1
0Eg2w|7k/p5pp/8/8/8/6PP/Pq4QK/R7 b - -|b2a1 g2a8|530|eg br m1
18EQD|1kb5/2P5/1P3p2/KN1p1Pp1/6P1/7n/8/8 b - -|b8b7 b5d6 b7c6 d6c8|530|df
7rAxB|4r1k1/pp3rpp/1q5P/4Qb2/2Bp4/P7/1P3nP1/R1B1K2R w KQ -|c4f7 g8f7 e5e8 f7e8|530|pn
00Xn1|3r2k1/5pp1/2p3np/2b5/1p2P1b1/1BN3B1/1PP3PP/4KR2 w - -|c3a4 d8d1|531|m1
02Wf7|r2qkb2/pp1bpp1p/3p4/3Qp3/2B5/2N5/PPP2PrP/2KR3R b q -|g2g8 d5f7|531|m1
0NtUs|6k1/p2R2pp/4Pp2/4p3/Pr4P1/6K1/8/8 b - -|b4a4 d7d8|531|eg m1
02gPh|4r1k1/pp4pp/2pb1p1B/3p4/3P2Q1/1P1N3P/P1P2PP1/4q1K1 w - -|d3e1 e8e1|532|m1
001KR|6Qk/p1p3pp/4N3/1p6/2q1r1n1/2B5/PP4PP/3R1R1K b - -|h8g8 f1f8|533|m1
0EuLY|1R6/6rk/4p3/6Bp/P4Q1P/3q2p1/6P1/7K w - -|f4f1 d3f1|533|hg m1
0HiBl|Q5k1/5bpp/p3p3/5p2/1p1P1BPP/4P3/3n1PK1/2q5 b - -|f7e8 a8e8|533|hg m1
5SQu9|8/8/1p1p4/3Pp3/2P1K3/pPN5/6k1/8 w - -|c3b1 a3a2 b1c3 a2a1q|533|eg pr
02cu7|4r1k1/1pb1qpp1/p5p1/2Br4/8/3Q3P/PP3PP1/3R3K w - -|d3d5 e7e1 d1e1 e8e1|534|m2
05Xzn|6k1/1pq2pp1/2p1r2p/p2pr3/P7/1BP2Q1P/1PPR1PP1/5RK1 w - -|f1d1 e5e1 d1e1 e6e1|534|m2
09mZ8|k6R/Pp6/8/b1B2q2/3Pp3/4P3/4r3/3K4 b - -|a5d8 h8d8 f5c8 d8c8|534|hg m2
0B55u|r5k1/5p2/4pBp1/3b3p/7P/5PK1/p5P1/2R5 b - -|a8a7 c1c8 g8h7 c8h8|534|m2
2UxbA|6k1/p4pp1/n2p1r1p/1ppP4/2P5/PP4RP/4RPPQ/1q4K1 w - -|e2e1 b1e1|534|sk
00all|6k1/5ppp/4p1b1/1N1pP3/1P1n4/r7/5PPP/2R2BK1 b - -|d4b5 c1c8|535|br m1
00jUu|8/5ppk/p1Q4p/2R4P/1q2P3/5P2/1P4P1/1K1n4 w - -|c5c1 b4b2|535|m1
1pIxn|5rk1/pb3ppp/1p2p3/4P3/5P2/3B4/P4P1P/3R2K1 b - -|f8d8 d3h7 g8h7 d1d8|535|da
09F87|2r3k1/p2r1pp1/1p6/4PpP1/3p3R/7R/PP5P/6K1 b - -|g8f8 h4h8 f8e7 h8c8|536|sk eg
03Sox|rr4k1/5pp1/7p/3p4/8/5P2/pRB2PKP/B7 b - -|a8a3 b2b8|537|hg m1
007HB|rn2q1k1/pp3ppp/2pb4/3p1B2/2Pn4/1Q3N2/PP3PPP/R1B4K w - -|f3d4 e8e1|538|m1
038Ql|r5k1/q4p1p/r2p4/3QpPb1/4P3/1N3P2/1PP4P/2KRR3 w - -|c1b1 a6a1 b3a1 a7a1|539|m2
0AnCs|3rr1k1/pp3ppp/2p3b1/6P1/3R4/1P3B2/PKP2P2/4R3 b - -|e8e1 d4d8 e1e8 d8e8|539|br hg m2
5DYlt|r1b2rk1/1p1p1Npp/p1n5/8/8/1BB2P2/PPP4P/4R1K1 b - -|f8f7 e1e8|539|pn m1
02yHD|3Q4/7p/P7/6pk/8/5pPK/5P1P/8 w - -|a6a7 g5g4|540|eg m1
07fRV|8/6k1/3p1p2/p2B1Kn1/1p1P2P1/1P2P3/P3R3/2r5 w - -|e3e4 c1f1 e2f2 f1f2|540|m2
0TiN1|7k/p3PP1p/8/4r3/8/P7/KP6/8 b - -|e5e7 f7f8q|540|pr m1
4PZSC|4rrk1/3R2pp/2p5/4Q3/4b3/4p3/PPP1N1pP/5R1K w - -|h1g1 g2f1q|540|pr m1
05R0l|rqb2k1r/1p2nppp/3p4/1B2N3/4P3/8/PP2QPPP/R2R2K1 b - -|d6e5 d1d8|541|br m1
0aY6c|2k5/2P5/2K4P/p7/p5p1/P6P/8/8 b - -|g4h3 h6h7 h3h2 h7h8q|541|eg pr m2
0k5lt|8/8/7p/8/2n1Bp1k/5P2/6KP/8 w - -|e4f5 c4e3 g2g1 e3f5|541|fk
1g9Nq|8/8/p7/5K1p/1k5P/6P1/8/8 w - -|f5g5 a6a5 g5h5 a5a4|541|dm eg
4RvRO|4k3/1r6/1P2p3/1p1p3R/8/8/PP6/2K5 b - -|e8e7 h5h7 e7d6 h7b7|541|sk eg
00GoO|r1b2rk1/ppb5/2p4p/2Ppqpp1/1P6/2N1P3/P3BPPP/2RQ1RK1 w - -|e2d3 e5h2|542|m1
0ru9I|6k1/3B2p1/5p1p/p7/8/2n3BP/5PP1/6K1 w - -|g3f4 c3e2 g1f1 e2f4|542|fk
2wzbV|r4rk1/p4ppp/b1p1p3/4P3/3pN3/5Q2/qPP2PPP/2KR3R w - -|d1d4 a2a1 c1d2 a1h1|542|sk
4ByV7|rn1k2r1/pp5p/2p1Q2p/4b3/3PP3/2N5/PPP2R1p/R5qK w - -|a1g1 h2g1q|542|pr m1
2OfS7|5rk1/p1p2ppp/1p3n2/5b2/1P1rN3/P2BKP2/2P3PP/R5R1 b - -|f8d8 e4f6 g7f6 d3f5|543|da
6FPx2|3r1k2/pp3PbQ/4p3/5p2/4p3/4B3/Pq6/KR6 w - -|b1b2 d8d1 e3c1 d1c1|543|pn m2
6HaLP|3k4/1p1r2p1/1R4P1/1Pp5/2P3P1/5p2/5P1B/3rR1K1 w - -|e1f1 d1f1 g1f1 d7d1|543|df m2
6Qz3p|2k5/p1p4p/2q3p1/6Q1/4n2r/1P1P4/P1P2R1P/6RK w - -|g5h4 e4f2|543|da m1
00bSy|1kr1r3/1pp4p/p2b2p1/3N1p2/P7/3P1Q1P/2R2PP1/2R1q1K1 w - -|c1e1 e8e1|544|m1
02hJV|3rk2r/1p2n2p/p1n2p1b/4p3/4Q3/6BP/PPP2PP1/2K2B1R w k -|c1b1 d8d1|544|br m1
02sGZ|2k5/ppp4R/4K2p/4P1rp/4n3/7P/P1P5/8 b - -|g5g3 h7h8 g3g8 h8g8|544|m2
0AaNg|7k/pp4p1/2pN3p/8/2P5/PP5q/7R/1Q3r1K w - -|b1f1 h3f1|544|hg m1
0unMZ|8/Pk6/3B4/8/2P5/2K4p/8/8 w - -|d6c5 h3h2 c5d6 h2h1q|544|eg pr
2GzMe|8/pB6/P3K3/k7/8/1p6/8/8 w - -|e6d5 b3b2 d5d6 b2b1q|544|eg pr
0EO3X|3r4/ppp1qR1k/4p2p/2p1B2Q/4P3/2PP4/P5PP/6K1 b - -|e7f7 h5f7|545|hg m1
01OTB|8/8/3R2k1/6P1/1p3K2/8/8/1r6 b - -|g6h5 d6h6|546|eg m1
03spI|5r1k/7p/7P/4pN2/1pP2qP1/rP1Q4/5P2/1K1R4 b - -|f8a8 d3d8 a8d8 d1d8|546|m2
0Fiyx|8/R7/8/8/6p1/7p/7k/5K2 w - -|f1f2 g4g3 f2e1 g3g2|546|eg
3BfX0|2r4k/5p1p/5p2/3p4/p4P1N/P3P1P1/3p3P/1R4K1 w - -|b1d1 c8c1 g1f1 c1d1|546|pn
048VI|4r3/1Q3ppp/p2p1n2/3r1k2/P4B2/8/1PP2PPP/4R1K1 w - -|e1e8 d5d1 e8e1 d1e1|547|br m2
07ep3|r3n1k1/1r3ppp/qNp1p3/p1bpP3/8/1P2Q3/PB3PPP/2R2R1K w - -|c1c5 a6f1|547|hg m1
4pF1w|3r2k1/p5pp/1b2R3/6N1/1P6/P6P/1B3pP1/1BRq1K2 w - -|c1d1 d8d1 e6e1 f2e1q|547|pr fk m2
002vV|8/6k1/2R4p/5p1P/5P1K/6P1/8/r7 w - -|c6b6 a1h1|548|eg m1
0042j|3r2k1/4nppp/pq1p1b2/1p2P3/2r2P2/2P1NR2/PP1Q2BP/3R2K1 b - -|d6e5 d2d8 b6d8 d1d8|548|br m2
04R7e|5rk1/P4pp1/7p/8/4P3/6Q1/r3q1PP/R4R1K w - -|a1a2 e2f1|548|hg m1
3D5kT|r6k/2p2pp1/3p1q1p/1pp5/1P2R3/2P4P/P1Q2PP1/6K1 b - -|f6f5 e4e8 a8e8 c2f5|548|da
6iBzJ|rn3rk1/ppb2Qpp/2p5/8/3p2Pq/P7/BPP2PP1/R1B1R1K1 b - -|f8f7 e1e8|548|pn m1
06Rpz|r5k1/pp3ppp/1np1b3/4b3/4P3/B2Q1qP1/PP3P1P/R2R2K1 b - -|f3g4 d3d8 a8d8 d1d8|549|br m2
07uzv|4Rrk1/p1qb1ppp/1p6/2p5/2PpQ3/3P2P1/PP3PBP/4R1K1 b - -|f8e8 e4e8 d7e8 e1e8|549|br m2
0NMP5|1Q2Rqkr/7p/p5pB/2p2p2/2P5/3p4/PP3PPP/6K1 b - -|f8e8 b8e8|549|hg m1
5NdnJ|8/7P/8/p7/P5p1/3k4/3p2p1/3K4 w - -|h7h8q g2g1q|549|eg pr m1
0857A|1r1b4/R5pk/1Bp1pp1p/2Pp4/3P4/4PN2/5PPP/6K1 w - -|b6d8 b8b1 f3e1 b1e1|550|br m2
0B0SX|6k1/5ppp/1R3b2/2p1pK2/2r1P3/1p6/5PPP/8 b - -|c4c2 b6b8 f6d8 b8d8|550|br m2
1ql5E|4bk2/5pp1/4p2p/4P3/2R2P2/6P1/7P/5nK1 w - -|g1f1 e8b5 f1f2 b5c4|550|pn
07lUP|6k1/p4pp1/1p2p2p/3nB3/2qPP3/1Q6/P4PPP/1Rr3K1 w - -|b1c1 c4c1 b3d1 c1d1|551|br m2
09J2L|4r3/p4p1k/4r3/2P4p/N5n1/1P3P2/P1RQ2P1/2R1q1K1 w - -|d2e1 e6e1 c1e1 e8e1|551|m2
04SUk|3r2k1/1R4p1/3R2P1/8/pp6/2b5/P4P2/6K1 b - -|d8d6 b7b8 d6d8 b8d8|552|m2
0GFi6|8/7p/4pkp1/p7/n1K3P1/3P3P/1p6/1R6 w - -|c4b5 a4c3 b5c4 c3b1|552|fk
0mFl0|R7/6r1/2k5/8/3P4/4P3/p3K3/8 w - -|a8a2 g7g2 e2d3 g2a2|552|sk eg
09rZJ|r1bq1Q1k/pppp2pp/8/4p3/3n4/3P3P/PPP4P/RN3RK1 b - -|d8f8 f1f8|553|br m1
0LVez|8/1p4pk/1p1p3p/4p2q/2P1P3/5bPn/PP5P/R4Q1K w - -|f1f3 h5f3|553|hg m1
0l6Yj|7k/2P4P/7K/8/P7/8/Pp6/8 b - -|b2b1q c7c8q|553|eg pr m1
0oj3U|rnb1k3/pppp1p2/4p3/4N1p1/1bPP3p/2n1PP2/PP3P1P/R3KB1R w KQq -|b2c3 b4c3 e1e2 c3a1|553|fk
1ct8h|4k3/pp1r3p/5p2/2pB1p2/2Pb4/1P6/P4PPP/3R2K1 w - -|d5e6 d4f2 g1f2 d7d1|553|da
29fvt|4kr2/2R2p1p/4p3/K7/8/1p6/5P1P/8 b - -|f8g8 c7c8 e8d7 c8g8|553|sk eg
545dt|3R4/pb2r1k1/1p3pp1/5r2/P4Q2/1P4PP/5P2/6K1 w - -|f4h4 e7e1 g1h2 f5f2|553|df m2
0071N|6k1/p4pp1/1p5p/4b3/4B3/4P1P1/PpR2PKP/3r4 b - -|b2b1q c2c8 d1d8 c8d8|554|m2
02Sxe|rn3rk1/1bp2pp1/p3p2p/1p1q4/3PN3/3BP1P1/PPQ2PP1/2R1R1K1 w - -|e4c3 d5g2|554|m1
05PRU|6k1/p1q2ppp/1p1bpB2/8/7Q/1P2Pb2/P2N1PPP/6K1 w - -|d2f3 c7c1 f3e1 c1e1|554|m2
0K2d1|8/1kp3R1/p7/Pp1P4/1P1K3r/2P5/8/8 w - -|d4c5 h4c4|554|eg m1
4ZdAz|2kr2r1/1ppq4/p1pb3p/4p2b/2P1N3/P6P/1PQ2PPK/R4RN1 b - -|d7f5 e4d6 c7d6 c2f5|554|da
027j3|r3k2r/pb1p1ppp/1p3nq1/2n5/5Q2/NPP1PN1P/PB2BPP1/R4RK1 w kq -|f3e5 g6g2|555|m1
03wQd|5Rk1/p2r1p1p/p3bBp1/8/6r1/8/5PPP/1R4K1 b - -|g8f8 b1b8 d7d8 b8d8|555|m2
08VtH|3kq3/p1p5/2p1Pp1Q/2NpbP2/3r3p/1P6/4R1PP/7K w - -|e2e5 d4d1 e5e1 d1e1|555|br m2
09eIx|r3r2k/ppp2ppp/5b2/3q4/4n3/1PN1Q2P/1P3PP1/R1B1R1K1 b - -|e4c3 e3e8 a8e8 e1e8|555|br m2
1Tx78|8/8/1pk3r1/6pp/2pp4/R4PPP/1P3K2/8 b - -|b6b5 a3a6 c6d5 a6g6|555|sk eg
2QNGb|3r4/1p2k2p/p4p2/4p1N1/7B/P4P2/1PP1K1PP/8 b - -|f6g5 h4g5 e7d7 g5d8|555|sk
5EDbL|8/7p/P4pk1/8/8/1p6/1P1p1PPP/1K2rR2 w - -|f1e1 d2e1q|555|pr m1
8S3dU|6k1/4K2p/4pP1P/3pP3/3P2b1/8/8/6q1 b - -|g1h1 f6f7 g8h8 f7f8q|555|df pr m2
01Y0b|2q1rbk1/5p1p/2p2np1/3p1P2/1p1P4/3BP2P/1PQ1NP2/6RK w - -|f5g6 c8h3|556|m1
0Mv5T|4r1k1/p5pp/3R1p2/2p5/8/1P6/P1P1rPPP/2R3K1 w - -|d6c6 e2e1 c1e1 e8e1|556|eg br m2
4rbAK|8/p2pp1kp/n5p1/3P4/2r1N3/4P3/P4PPP/4K2R w K -|f2f3 c4c1 e1f2 c1h1|556|sk
6TZGX|r3kb1r/ppp1qppp/3p4/4n3/2B5/5Q2/PPP2PPP/RNB2RK1 w kq -|f1e1 e5f3 g2f3 e7e1|556|da
02M9t|2kr3r/ppp2p2/3bb2p/1P4p1/P1PpNq2/3P1B2/5PPP/R2Q1RK1 w - -|a4a5 f4h2|557|m1
04TVM|6k1/1p4p1/6P1/8/P3q2p/3r4/2R4K/8 b - -|d3g3 c2c8 e4e8 c8e8|557|m2
04oYd|4r1k1/3R1p1p/p5pK/2p2p2/2P5/P6P/6P1/8 b - -|e8e3 d7d8 e3e8 d8e8|557|eg m2
0IzFG|8/8/P6R/K1kp4/8/2P4p/8/6r1 w - -|h6h3 g1a1|557|eg m1
2rdAd|3R4/2k3p1/P3p3/4n3/8/6K1/8/8 b - -|c7d8 a6a7 d8c7 a7a8q|557|eg pr
3Nwzb|2b5/pp3k2/5p1p/3p2p1/3P2P1/3BKP2/PP4P1/8 b - -|f7e6 d3f5 e6d6 f5c8|557|sk eg
4EUxq|8/8/8/p7/P7/6k1/4p2p/4Rr1K w - -|e1f1 e2f1q|557|pr m1
4wMZk|8/p7/8/8/8/k6P/5K2/8 b - -|a3b3 h3h4 a7a5 h4h5|557|dm eg
8pUK2|rn1k1b1r/p2p1Q2/BppP1p1p/5qp1/8/4P1P1/P3KPP1/3R2NR b - -|f5c2 d1d2 c2d2 e2d2|557|dm
08K0G|2r3k1/5pp1/2qBp2p/R2nP3/3P4/3B4/3Q1PPP/6K1 w - -|d3e4 c6c1 d2c1 c8c1|558|br m2
09VWh|5rk1/1Nb4p/4p1p1/3p4/8/8/5rPP/1RR4K w - -|c1c7 f2f1 b1f1 f8f1|558|br m2
0ER2R|2k5/ppp4r/6p1/4R3/5r2/P1P3K1/1P3P2/3R4 b - -|h7f7 e5e8|558|eg m1
3u8Dq|2r3k1/5p1p/1p2b1p1/p1bpPp2/P2N1P2/1RP5/1P4PP/5RK1 w - -|f1c1 c5d4 c3d4 c8c1|558|da
00WiZ|3r1rk1/p3R2p/bp1P2p1/2P5/7Q/P2q1P1P/6P1/2R3K1 b - -|b6c5 h4h7|559|m1
00JQS|5r1k/pb3Qpp/2p5/5p2/3P4/8/PPP2PPP/4R1K1 b - -|f8f7 e1e8 f7f8 e8f8|560|br m2
0CweW|4R3/pp5k/3p2p1/3P4/P1r2bP1/2r5/P1B5/1KR5 w - -|c2g6 h7g6 c1c3 c4c3|560|hg
0gMKd|1r6/1pk3p1/2p1p3/p1PnPp1p/P2R3P/5PP1/1P1R2K1/8 w - -|d2c2 d5e3 g2f2 e3c2|560|fk
014Sm|7k/6p1/4R2p/3r4/6nP/4B3/5PP1/6K1 w - -|e3f4 d5d1 e6e1 d1e1|561|m2
02ndg|r1bq1rk1/pp2ppb1/3p2p1/6NB/2Pn4/2NQ2P1/PP3PP1/R3K2R b KQ -|g6h5 d3h7|561|m1
06urT|r5k1/2P2p1p/1n1q4/5p2/p3R3/P1Q5/BP3PPP/6K1 w - -|e4h4 d6d1 c3e1 d1e1|561|m2
087Yq|2r3k1/6p1/p1r1p3/3N2bP/8/8/PP2R3/1K3R2 w - -|d5b4 c6c1 f1c1 c8c1|561|m2
09TD1|8/8/8/P7/5p2/3K4/6k1/8 w - -|d3e2 f4f3 e2e3 f3f2|561|eg
0EFWi|r5k1/1pp2ppp/p1n5/3p4/3P2Qb/2P5/PPB2qPP/R1B2NK1 w - -|g1h1 f2f1|561|hg m1
0HsNp|5k2/5p2/6pp/p3r3/8/P7/1rP2PPP/4R1K1 w - -|e1e5 b2b1 e5e1 b1e1|561|eg br m2
1kc2O|1r5k/pb5P/1n3p1p/3p4/5P2/1P2r3/P1B3R1/2K3R1 b - -|e3e7 g2g8 b8g8 h7g8q|561|pr m2
030iQ|4r3/ppp4k/8/4p3/6NP/8/P1P3PK/8 b - -|e5e4 g4f6 h7g6 f6e8|562|fk
0BD6J|3r2k1/2p2ppp/8/1R6/rp2P3/3P2PP/p4KP1/R7 b - -|d8d3 b5b8 d3d8 b8d8|562|eg br m2
0Bule|2r3k1/1Q3pp1/p3p2p/1p6/8/1P1q4/P1r3PP/3R3K w - -|d1d3 c2c1 d3d1 c1d1|562|br m2
26zr4|8/8/8/3K4/5P2/2pkb1R1/8/8 w - -|f4f5 c3c2 g3g4 c2c1q|562|pr
2FFQs|8/5p2/5pk1/3P1qp1/6P1/2p3NP/P4K2/8 w - -|g3f5 c3c2 d5d6 c2c1q|562|eg pr
34rRo|7b/3k1p1P/p7/1p3p2/2pq4/3p1PP1/P2R2K1/3R4 b - -|c4c3 d2d3 d4d3 d1d3|562|pn
38ACb|rk6/2pp4/ppb4q/3pP1rp/3P1Q2/7B/PP3PP1/R3R1K1 w - -|e1e3 g5g2 h3g2 h6f4|562|da
41ttM|3q1k2/1pr1r3/8/p2p3p/PQ6/2P4P/1P3PP1/R3R1K1 w - -|b4h4 e7e1 a1e1 d8h4|562|da
5uXd3|8/p7/1p6/kP4R1/6PK/1r6/8/8 b - -|b3b5 g5b5 a5b5 g4g5|562|dm eg
00xiD|r4rk1/4qppp/b3p3/pp1pP3/3P4/3Q4/PPB2PPP/R4RK1 b - -|b5b4 d3h7|563|m1
05vVl|8/8/8/8/p3N3/1k3K2/8/8 w - -|f3e3 a4a3 e3d4 a3a2|563|eg
0ZRD7|r2r2k1/1p3p2/p1b1pPp1/4B1Qp/2pP4/2q5/P1B2RPP/4R2K w - -|g5h6 c3e1 f2f1 e1f1|563|hg fk m2
0e7YE|8/pp4k1/2pb3p/3b4/3P4/2P1N3/PP5P/5NK1 b - -|d5a2 e3f5 g7f6 f5d6|563|fk
2gtuX|r4r1k/p1p3p1/bp5p/4P1Q1/3Pp3/4B2R/PPP1p1PP/R5K1 w - -|a1e1 f8f1 e1f1 e2f1q|563|pr m2
2iMKk|r1bqkb1r/3npppp/p4n2/1N2Q3/B7/8/PPP2PPP/R1B1K1NR b KQkq -|d7e5 b5c7|563|da m1
6C2PQ|8/4r3/1rp5/2R1p2k/1PP3p1/2K1P1N1/8/8 b - -|h5h4 g3f5 h4g5 f5e7|563|pn fk
04p7f|3rr1k1/ppp1qppp/3b4/3P4/8/P4n1P/1PP2PP1/R1BQR1K1 w - -|d1f3 e7e1|564|hg m1
0ADUD|5rk1/pR3ppp/1p1Q1n2/3p4/8/4P3/3q1PPP/R1r3K1 w - -|a1c1 d2c1|565|br m1
0ECsS|1rr3k1/Qb4pp/5p2/8/1qPR3N/8/P5PP/4R1K1 w - -|a2a3 b4e1|565|hg m1
44H1N|8/8/P7/8/1p6/P7/7p/5K1k b - -|b4a3 a6a7 a3a2 a7a8q|565|eg pr m2
4yyo4|1R6/3k4/5p1r/5P2/4pP2/1p2K3/8/8 w - -|b8b3 h6h3 e3e4 h3b3|565|sk eg
0CA3J|6k1/5ppp/5p2/8/2p4r/ppK5/2N2P2/1R6 b - -|b3c2 b1b8|566|eg br m1
0GxLU|8/5pk1/p3n3/7p/8/P4K2/1PR2P2/8 w - -|c2c6 e6d4 f3e4 d4c6|566|fk
0NLTN|5qk1/5p2/4p1p1/3r4/p2P4/6P1/2R2PK1/2Q5 b - -|f8d8 c2c8 d8c8 c1c8|566|pn
0ed5L|5r1k/p1QbR2p/5qp1/2P5/P7/8/5PPP/5BK1 w - -|c7d7 f6f2 g1h1 f2f1|566|df m2
0ph4g|2k5/ppp2p1p/3B4/3r4/8/8/P1P1rPPP/4R1K1 w - -|e1e2 d5d1 e2e1 d1e1|566|br fk m2
1Dker|8/8/5PK1/8/p7/k7/8/8 b - -|a3b3 f6f7 a4a3 f7f8q|566|eg pr
04tOW|5Rr1/2kr4/4R1p1/1p3pB1/p7/8/5PPP/6K1 w - -|f8g8 d7d1 e6e1 d1e1|567|br m2
0ZMBz|2r5/7p/2N1pk1b/1p6/4P3/1P3P2/PP1p2P1/1K1R4 w - -|c6d4 c8c1 d1c1 d2c1q|567|pr m2
0jlPV|1k6/2p5/1p1p1p2/p7/P2Np2r/2P5/4PP2/R4K2 w - -|e2e3 h4h1 f1g2 h1a1|567|sk
1ChxZ|8/6R1/8/3p2p1/3k4/2p3K1/6PP/8 w - -|g7g5 c3c2 g5g7 c2c1q|567|eg pr
3dz3l|8/3R4/8/3p2K1/1k6/2p5/8/8 w - -|d7d5 c3c2 g5f5 c2c1q|567|eg pr
00HAM|R2q1r1k/1p3Qpp/1n6/3P2pP/2PP2P1/1P6/2K5/5R2 b - -|d8a8 f7f8 a8f8 f1f8|568|br m2
040Jw|2kr4/1ppr2pp/p1n2p2/1Bb5/3N2bB/2P1P3/PP3PPP/R3K2R w KQ -|d4c6 d7d1 a1d1 d8d1|568|m2
068DH|4r3/pp3kpp/2p2n2/6b1/3B4/3P2N1/PPP3Pn/1K5R w - -|h1h2 e8e1|568|br m1
089RO|3r2k1/p4ppp/4p3/8/P7/8/5PPP/1R4K1 b - -|d8d4 b1b8 d4d8 b8d8|568|eg br m2
09EeX|3r1r2/p2q1pkp/2p3p1/4p2n/Np2P1QP/1B3P2/PPP2P2/1K4R1 w - -|g4h5 d7d1 g1d1 d8d1|568|br m2
0G7tw|7k/pp4pp/3r4/3p4/2pP4/2P2PP1/PP6/4R2K b - -|d6d7 e1e8|568|eg br m1
4a5A7|r1b1Rrk1/1p3ppp/pbpp4/3P4/B7/3P1P2/PPP2P1P/4R1K1 b - -|c6d5 e8f8 g8f8 e1e8|568|df m2
6JzQ7|2n3k1/2P2pp1/4p2p/3r4/3b4/P5P1/2R2P1P/3R2K1 w - -|c2c4 d4f2 g1f2 d5d1|568|da
028aJ|3r2k1/5ppp/Rp2p3/1P6/2n2PP1/8/5K1P/8 b - -|d8d4 a6a8 d4d8 a8d8|569|br m2
03r25|3r2k1/1pp2pp1/2p2n1p/p3pQ2/1P2P1N1/P2r4/5PPP/q4RK1 w - -|f1a1 d3d1 a1d1 d8d1|569|br m2
0AWPH|r2Q1k1r/p3nppp/2p3q1/8/8/2N1B3/PPb2PPP/2KR3R b - -|a8d8 d1d8|569|br m1
0HIYc|r5k1/p1p2ppp/1p6/1P3P2/7q/P1bP4/4r2P/1KB4Q b - -|h4f2 h1a8 e2e8 a8e8|569|hg m2
00465|3r1Q1k/pp4pp/2p5/6q1/5R2/2P5/P1P2PPP/3rR1K1 b - -|d8f8 f4f8|570|br m1
00dpQ|6k1/5ppp/8/4rP2/1r4P1/2RK3P/8/7B b - -|b4b5 c3c8 e5e8 c8e8|570|br m2
03M6Y|3r3k/pp3pp1/1q3b1p/2p2B2/3p4/PP1P2P1/2P1QP1P/4R1K1 b - -|b6a5 e2e8 d8e8 e1e8|570|m2
05s6f|3r2k1/5ppp/Qp2pn2/8/P7/B1P1P3/3q1PPP/R5K1 w - -|a6b6 d2d1 a1d1 d8d1|570|br m2
06J1J|1k1r3r/pppqp3/3P3b/7p/2Q1p2B/7P/PPP2Pp1/1K1R2R1 w - -|d6e7 d7d1 g1d1 d8d1|570|br m2
08Ngy|3r2k1/5ppp/1R6/8/PP2n3/4BN2/5PPP/2Rq2K1 w - -|c1d1 d8d1 f3e1 d1e1|570|m2
0E0md|3r4/5pkp/6p1/1pNPp3/2n5/2P3P1/5P1P/3R2K1 b - -|f7f5 c5e6 g7f6 e6d8|570|fk
0HLu9|5bk1/R4pp1/6p1/3p4/3Pn3/1Q3N1P/5PPB/2r3K1 w - -|f3e1 c1e1|570|hg m1
0hKEa|5k2/4n1p1/p1p4p/2P5/R3P3/8/1r3P1P/4K1R1 w - -|a4a6 b2b1 e1e2 b1g1|570|sk
02yro|1r2r1k1/p1p2pp1/2Qpq2p/4P1n1/8/2N5/PPP2PPP/1R2R1K1 w - -|e5d6 e6e1 b1e1 e8e1|571|br m2
091GJ|2b2qrk/p2r1p2/1p1p1Pp1/4p2Q/2P1P3/1P1B3R/P5PP/2R3K1 b - -|g6h5 h3h5 f8h6 h5h6|571|m2
2EDu1|r2k4/6Rp/3p4/p7/8/8/3K1PPP/8 b - -|a5a4 g7g8 d8e7 g8a8|571|sk eg
007fJ|8/1P3ppp/8/8/8/2pk3P/3p2P1/3K4 w - -|b7b8q c3c2|572|eg m1
00UkB|8/8/n1R4p/P5p1/r4p1k/7P/5PK1/8 b - -|a4a5 c6h6|572|m1
05jvp|8/4p2k/3p2p1/3q3p/7P/2Q1P1P1/5P2/6K1 b - -|h7h6 c3h8|572|eg m1
06jHQ|2r2k2/1p1R1p2/2nR1Pp1/8/5rp1/8/2B2PP1/6K1 b - -|c6e5 d7d8 c8d8 d6d8|572|m2
09vmr|5rk1/p4ppp/8/2b1NQPq/1p3P2/4P3/PP6/1K1R4 w - -|e5d7 h5d1|572|hg m1
1Zz0n|3k3r/2r2pp1/Rp2p1p1/1P1pP3/1P6/4P3/6PP/4R1K1 b - -|c7b7 a6a8 d8e7 a8h8|572|sk eg
4kg5r|8/8/8/1P2kp2/2P4p/1r1KP3/7R/8 w - -|d3d2 b3b2 d2c3 b2h2|572|sk eg
01zWA|8/2r5/1b5k/1P1PpRq1/4Q2p/6pP/6P1/2r2B1K w - -|f5g5 c1f1|573|hg m1
02ry1|8/4R3/3p1p2/3P1P2/4P1pk/1r2K3/7P/8 w - -|e3f4 b3f3|573|eg m1
03Hed|1r3r1k/1b5p/p1qbBnp1/4pNB1/3p4/7Q/PP3PPP/R4RK1 w - -|h3h6 c6g2|573|m1
04ikT|8/2p1k3/3pP1p1/2bP4/p5K1/6P1/8/2R5 w - -|g4g5 c5e3 g5g6 e3c1|573|fk
0oV2Y|8/5n2/1P3k2/p7/5K2/8/8/8 b - -|f6e6 b6b7 f7d6 b7b8q|573|eg pr
03Ejm|6k1/6pp/4p3/2Pp4/8/1P3PP1/3n3P/6K1 b - -|d2b3 c5c6 b3d2 c6c7|574|eg
08nE0|8/p5kp/1p4p1/3P4/QP6/2R5/P6r/K3r3 w - -|c3c1 e1c1|574|hg m1
0Hcqr|1Q6/8/5ppk/1p2p2p/4q2P/6P1/5P1K/8 b - -|e4b4 b8h8|574|eg m1
0dxiY|8/1k1b4/p5p1/P1p2p1p/2N4P/2K1PP2/6P1/8 b - -|d7e8 c4d6 b7c6 d6e8|574|fk
5NZm3|8/p2K1kp1/4P3/1p6/1P6/P6p/8/8 b - -|f7g6 e6e7 h3h2 e7e8q|574|eg pr
03xUZ|r3k2r/1p1b1pp1/p1p5/1qb1pP2/N3P1Q1/8/PPP3PP/R1B2R1K w kq -|a4c5 b5f1|575|hg m1
0Dzm4|8/8/2p5/1P6/2PP2p1/7k/7p/7K w - -|b5c6 g4g3 c4c5 g3g2|575|eg m2
0Eu4T|3r1rk1/p4ppp/1p3n2/2p5/2P2P1P/3BPK2/P5P1/1R1R4 b - -|d8d6 d3h7 f6h7 d1d6|575|da
024wO|3rqr1k/1p1b2pQ/p1p2p2/4pP2/4n3/1B2BR2/PPP3PP/R5K1 b - -|h8h7 f3h3 e8h5 h3h5|576|m2
02MII|2r3k1/pp3ppp/4pn2/3p4/1P5P/P1n3P1/4RbBK/2R5 b - -|c3e2 c1c8 f6e8 c8e8|576|br hg m2
05YqI|r1k1Rq2/ppr5/7p/1Q4pn/3P2b1/2P5/PP1N2PP/R5K1 b - -|f8e8 b5e8|576|hg m1
05kax|8/r4pk1/6pp/1p2N3/P2n4/1PR5/5PPP/5K2 w - -|a4b5 a7a1 c3c1 a1c1|576|m2
0ON2L|2b2r1k/5Bpp/3R4/p3p3/4P3/5P1P/6PK/8 b - -|f8f7 d6d8 f7f8 d8f8|576|br fk m2
2RmF6|3k3r/p4ppp/4p3/8/8/4PP2/Pn2KP1P/1R6 b - -|b2c4 b1b8 d8c7 b8h8|576|sk
2UN0W|8/2r1k3/1p5R/p7/P2K4/1P6/8/8 b - -|c7b7 h6h7 e7d6 h7b7|576|sk eg
3qmUB|8/8/4P3/p7/6pp/2K2k1P/8/8 b - -|g4h3 e6e7 f3f2 e7e8q|576|eg pr
8olww|6k1/5p2/7p/6p1/2PPp3/4P1P1/1rp2PKP/2R5 w - -|g2f1 b2b1 f1e1 b1c1|576|pn eg
060h6|2r4k/pb3p2/1p2pq1p/4P3/P2p4/3R2R1/1P3PPP/6K1 w - -|e5f6 c8c1 d3d1 c1d1|577|m2
0BjF7|r2r2k1/1ppR1ppp/1p2p3/2b1P3/4b1P1/1BP1N2P/PP3P2/3R2K1 b - -|c5e3 d7d8 a8d8 d1d8|577|br m2
0mOxz|8/1b6/p3N2p/1p4p1/1P2k3/P6P/6P1/6K1 b - -|e4d3 e6c5 d3c4 c5b7|577|fk
183mv|r4rk1/pp3ppp/3q4/4R3/5B2/3b1N2/PP3PPK/Q7 b - -|f8e8 e5e8 a8e8 f4d6|577|da
1RsP4|4b3/7p/2p1p2k/1pPpP3/pP1P2K1/P2BP3/8/8 w - -|d3e2 e8h5 g4g3 h5e2|577|sk eg
1qNV3|8/5k1p/6p1/p1pq4/3p1r2/1P1P4/P4RPP/5Q1K b - -|d5f5 f2f4 f5f4 f1f4|577|pn
0B90s|rnb1Q2k/pp4bp/3P2p1/q7/2B5/8/P1P2PPP/1K4NR b - -|g7f8 e8f8|578|hg m1
0J1zL|8/5p1r/2k1pP2/8/6P1/P7/1R3K2/8 w - -|a3a4 h7h2 f2e1 h2b2|578|sk eg
0wuGQ|3R3k/1pp1b1pp/p7/4R3/2P2r2/2P3N1/PP3P2/6K1 b - -|e7d8 e5e8 f4f8 e8f8|578|br fk m2
0Mjqi|8/6p1/R4k2/3p1Pp1/6P1/2p1K2P/p2r4/8 b - -|f6e5 a6e6|579|eg m1
2khCd|r5k1/2p2p2/p4p1p/1p2b3/4N3/8/PPP2PPP/4R1K1 b - -|a8e8 e4f6 e5f6 e1e8|579|da
0695y|8/8/8/2k5/r7/2K3R1/8/8 w - -|c3d3 a4a3 d3e4 a3g3|580|sk eg
07zqN|3q1r1k/6p1/p2p2nP/2pB1P2/4PR2/2PP3R/1P4QK/r7 b - -|g6f4 h6g7|580|da m1
0OMrg|k3r3/pp5p/8/3p2p1/8/2P2P2/P1P2qPP/2B2R1K w - -|f1f2 e8e1 f2f1 e1f1|580|br fk m2
0jSSw|5r1k/pp4pp/8/2pN4/2B1r3/2P4b/PP4pP/4R1K1 w - -|e1e4 f8f1 c4f1 g2f1q|580|pr m2
2VkxR|r1r2qk1/2Rp1p1p/4p1p1/p2pP1P1/5P2/2Q5/P6P/2R4K b - -|f8d8 c7c8 a8c8 c3c8|580|pn
0I67I|8/pr6/5k2/R4p2/6p1/4PKP1/P4P2/8 w - -|f3f4 b7b4 e3e4 b4e4|581|eg m2
0lF9z|7R/5p2/4rk2/8/5K2/8/8/8 b - -|e6b6 h8h6 f6e7 h6b6|581|sk eg
4LVCW|7r/p7/5k2/8/1PNR4/P2P1pp1/2P3b1/R5K1 w - -|d4f4 f6g5 f4g4 g5g4|581|dm
6BsXJ|r1b2rk1/1p3Rpp/p7/8/4P3/1B6/Pb4PP/3R3K b - -|f8f7 d1d8|581|pn m1
01o70|8/8/q7/P7/1K6/1N6/4k3/8 b - -|e2d3 b3c5 d3d4 c5a6|582|fk
028pN|2r5/6pk/5p1p/5P2/3P1P1N/bP4P1/P2q3P/1K1R4 w - -|d1d2 c8c1|582|m1
0ImJB|8/7k/5Q1p/3q1Pp1/6P1/6P1/6K1/8 w - -|g2h3 d5h1|582|eg m1
0KddA|r1bR1k1r/ppp1qp1p/4p1p1/2n1P2N/2B4Q/8/PPP2PPP/5RK1 b - -|e7d8 h4d8|582|hg m1
0PbpU|2Q3k1/pp4p1/5pP1/8/8/8/5qPK/4r3 b - -|e1e8 c8e8|582|hg m1
0m8qx|3r4/5pk1/8/8/3P3p/Pp2N2P/1P6/1K6 b - -|d8d4 e3f5 g7f8 f5d4|582|fk
58Sic|3r4/p2r2kp/Pp1b1pp1/3n4/8/3R1PBP/5P1K/3R1B2 w - -|d3d5 d6g3 f2g3 d7d5|582|da
01YDB|8/6p1/4k1N1/5R1P/4n1PK/8/5P2/r7 w - -|f2f3 a1h1|583|m1
03ByH|r3k1r1/p6p/2p2p1n/3qp3/Q2p4/N2P1P2/PP3P1P/2R2RK1 w q -|g1h1 d5f3|583|m1
2dphv|3k3r/b1pP1p2/p1B5/8/5pq1/8/PP4PN/4R2K b - -|g4h4 e1e8 h8e8 d7e8q|583|pr m2
43mpY|3rr1k1/p5pp/1p3p2/2pn4/4p3/PP1PPNP1/2R2P1P/3R1K2 w - -|d3e4 d5e3 f2e3 d8d1|583|da
07Wua|4r3/4bp2/2k5/2pb1Qp1/7p/7P/r1P2PPB/4R1K1 w - -|e1e5 a2a1 e5e1 a1e1|584|m2
0LC8t|3kr3/pp4pp/2n1p3/8/2B5/8/PP2KPPP/2R5 w - -|c4b5 c6d4 e2e3 d4b5|584|fk
38XYb|5rQk/pp1np2P/2p2b2/7P/1q1p4/3B4/PPP5/1K2R1R1 b - -|f8g8 h7g8q|584|pr m1
3W2ie|5rk1/3R2p1/1p5p/p3p3/P7/1P6/4p1PP/2R1b2K w - -|c1e1 f8f1 e1f1 e2f1q|584|eg pr m2
02jkb|r1bqr1k1/4bppp/p4B2/1pp5/8/1P1B4/P2PQPPP/RN2R1K1 b - -|e7f6 e2e8 d8e8 e1e8|585|m2
02qNU|5Qkr/p4p2/1q2pPp1/4P1p1/3p2N1/7P/PP3PK1/2R5 b - -|g8f8 c1c8 b6d8 c8d8|585|m2
0A1gp|r3R1k1/1p3p2/1K4p1/p2p1q1p/2PB4/7P/PP3P2/4R3 b - -|a8e8 e1e8 g8h7 e8h8|585|m2
0A9gt|3r1rk1/1bp1bppp/p7/1p2P3/8/1nP1B3/PP2RPPP/RN4K1 w - -|a2b3 d8d1 e2e1 d1e1|585|m2
0N5wp|8/6p1/4k1p1/6P1/4K2P/8/8/8 w - -|e4d4 e6f5 d4d5 f5g4|585|eg
0lumd|8/p2R4/1pp5/4k3/2P5/1P6/P3r3/1K6 b - -|a7a5 d7e7 e5f5 e7e2|585|sk eg
28wdM|8/5P2/8/8/2b1p3/1k2P3/p1p5/K7 w - -|f7f8q c2c1q|585|pr m1
7hntZ|6k1/pb2rppp/3P4/8/2B5/1P6/PQP3qP/6RK w - -|g1g2 e7e1 c4f1 e1f1|585|pn m2
00EXP|2n3k1/p4ppp/2p1p3/P1NrP3/1n1r4/3N4/5PPP/1R1R2K1 w - -|d3b4 d4d1 b1d1 d5d1|586|br m2
02tPL|3r1rk1/1p3p1p/1p3qpb/3Pp2n/4P3/PQRN1B2/1P4PP/5R1K w - -|f3h5 f6f1|586|hg m1
04YNB|5r1k/2pq1ppp/p1N1b3/3p4/1Q1Pn3/4P2P/PP3PP1/R3K2R b KQ -|d7c6 b4f8|586|hg m1
083nr|3rr1k1/pbq1bppp/1p3B2/2pp4/5N2/1P1P1BP1/P1P1QP1P/R3R1K1 b - -|e7f6 e2e8 d8e8 e1e8|586|br m2
0goDE|8/8/8/2N5/3K2k1/5p2/8/8 w - -|d4c4 f3f2 c5d3 f2f1q|586|eg pr
0kOjZ|Q7/6pk/6p1/8/3bp3/4r1Pp/7P/5RK1 w - -|f1f2 e3e1|586|pn m1
3wMwH|8/8/3KP3/3n4/3k4/8/8/8 b - -|d5b4 e6e7 b4d5 e7e8q|586|eg pr
00LdT|r5k1/pbp2ppp/6q1/2pp4/3B3r/2P1R1P1/PP2QP1P/R5K1 b - -|c5d4 e3e8 a8e8 e2e8|587|m2
01J5O|r4r1k/1pp1NppR/3p4/p3n3/4P3/1PPP2P1/1P1K2P1/3R4 b - -|h8h7 d1h1|587|m1
5O50o|7r/5pk1/2p1p1p1/2P1P3/8/5QP1/5P2/R4K1q w - -|f3h1 h8h1 f1e2 h1a1|587|sk
00KVb|2k2r2/pp5p/3p4/3Nb1p1/8/1P1P3P/P1Pn4/1K1R1R2 w - -|d1d2 f8f1 d2d1 f1d1|588|hg m2
0Jgh7|r1b1r1k1/pp3ppp/8/n6q/Q1pPB3/P1P2P2/6PP/R1B2RK1 b - -|a5b3 a4e8|588|hg m1
3mT7e|4k3/pb5p/1p4p1/2pP4/2P2p2/1P3B2/P4P1P/5K2 b - -|e8e7 d5d6 e7d6 f3b7|588|da eg
84XJk|r5k1/2p5/pb2rp2/1p4p1/4N1P1/1PP3P1/5P2/4RRK1 b - -|a8e8 e4f6 e6f6 e1e8|588|df da
0AMC8|3r2k1/5pbp/4p1p1/3rP3/pppNR3/7P/PPP2PP1/1K2R3 w - -|d4c6 d5d1 e1d1 d8d1|589|br m2
0KIHZ|r5k1/1q3pp1/P5bp/8/2Np4/3P4/1PP2PPP/R5K1 w - -|a6b7 a8a1|589|br hg m1
2dtzK|4b3/8/3k4/p2p1pp1/2pP4/P1P1PP2/4K3/3B4 b - -|d6c6 d1a4 c6d6 a4e8|589|sk eg
38PqB|5rk1/p4Qpp/5n2/8/8/P3P2P/Bq3PP1/3R3K b - -|f8f7 d1d8 f6e8 d8e8|589|pn m2
00Flp|r2q1rk1/ppp2ppp/2n5/3p2N1/3P4/1B5P/P1Q1bPP1/R1B2RK1 b - -|e2f1 c2h7|590|m1
01QIH|4rr1k/1pq1R1bp/p4npN/2p2pB1/3p4/3P3Q/PPP2PPP/4R1K1 w - -|e7c7 e8e1|590|br hg m1
1lmqi|2r3k1/1p2rp1p/p1n3p1/4B2b/1PB5/PN4P1/5P1P/2R2RK1 b - -|c6e5 c4f7 g8f7 c1c8|590|da
2a5FG|6k1/ppq1n1pp/2p2p2/3p1N1P/3Pr3/2P1P2Q/PP4P1/5RK1 b - -|c7c8 f5e7 e4e7 h3c8|590|da
44OV1|8/8/p7/3b4/2p5/P1B1pp2/1P2k2P/3R2K1 w - -|d1d5 f3f2 g1g2 f2f1q|590|pr
57syU|5k2/pp3ppQ/1bb1p2p/3r4/4B3/1NP5/PP3qPP/5RK1 w - -|f1f2 d5d1|590|pn m1
00Cfq|6k1/ppR2pp1/4p1p1/4P1N1/3r2P1/1P4K1/P6r/8 b - -|h2e2 c7c8 d4d8 c8d8|591|m2
0GRsM|8/7p/pk6/2R2b2/6p1/4r3/PP1p1PPP/3R2K1 w - -|c5f5 e3e1 d1e1 d2e1q|591|eg pr m2
1vlye|8/ppk3pp/2p1B1p1/2b5/3r4/1P6/P3R1PP/5NK1 w - -|g1h1 d4d1 g2g3 d1f1|591|pn
5VFR7|r3r1k1/ppp3pp/8/2b5/2P3b1/1QN5/PP1P1qPP/R1B2RK1 w - -|f1f2 e8e1|591|pn m1
66qzc|r3r1k1/5ppb/pq2p2p/2RpP3/3Q4/7P/3N1PP1/R5K1 b - -|e8c8 c5c8 a8c8 d4b6|591|da
011Ob|1B6/5kpp/8/pp1K4/8/3N4/6rP/8 b - -|g2g4 d3e5 f7f6 e5g4|592|fk
06Oin|2k5/1pp4p/3q1pb1/P7/5Q2/3r2B1/5PPP/R5K1 w - -|f4h6 d3d1 a1d1 d6d1|592|br m2
24ML2|8/8/2r2k2/7R/4pp1p/7P/5P2/5K2 b - -|f4f3 h5h6 f6f5 h6c6|592|sk eg
2SuiT|r2qkbnr/p3pppp/n7/1N1p1b2/Q1p2B2/4P3/PP3PPP/R3KBNR b KQkq -|a6c5 b5c7|592|da m1
4r2j5|1k5r/1p3ppp/2p5/8/3N4/P3P1bP/1P4P1/3R2K1 b - -|h8d8 d4c6 b7c6 d1d8|592|da
6hEye|r5k1/p2n2p1/2pP1n1p/1p4p1/4N1P1/6BP/PPP3K1/4R3 b - -|a8e8 e4f6 d7f6 e1e8|592|da
019yp|5r1k/p1q3pp/2p1Q1p1/8/8/5RN1/P1P3P1/6K1 b - -|f8f3 e6e8 f3f8 e8f8|593|m2
06hiR|1q5k/p5pp/1p1Q1p2/8/8/5P2/PP4PP/4R1K1 b - -|b8d6 e1e8 d6f8 e8f8|593|br m2
0EkrH|2R3nk/pp3ppp/8/3p4/4p3/1P2P2P/Pq3PP1/2R3K1 b - -|b2a2 c8g8 h8g8 c1c8|593|df br m2
0U9aD|8/2b3k1/4ppp1/p2p4/1P1N4/P1P5/5PK1/8 b - -|e6e5 d4e6 g7f7 e6c7|593|fk
0eeZ4|2r4k/2r2pp1/1p3b1p/1R3B2/5P2/7P/Pp1nN3/1K1R4 w - -|d1d2 c7c1 e2c1 b2c1q|593|pr m2
45B5L|r2k4/7R/p2p1p2/b1p4p/2P3p1/3N2P1/5PKP/8 b - -|a5c3 h7h8 d8c7 h8a8|593|sk
0EWvK|2krr3/pR3ppp/8/4P3/4B3/7P/P4qP1/2R4K b - -|f2c2 c1c2|594|hg m1
0l3z7|2R5/6pk/1p3p1p/8/5n2/2p2P2/5P1P/6K1 w - -|c8c3 f4e2 g1g2 e2c3|594|fk
3Zsdz|7r/3Rbkpp/p1B2p2/8/3p4/6P1/PP4PP/6K1 w - -|d7d4 e7c5 g1f1 c5d4|594|pn
3uYW0|6k1/5pp1/q3p2p/P2p4/2r5/P2QP1P1/5PP1/3R2K1 w - -|d1b1 c4c1 b1c1 a6d3|594|da
67bnI|2r5/4k3/2r4p/3Qp1p1/2P5/8/P3K1PP/8 w - -|d5e5 c6e6 e5e6 e7e6|594|dm pn
07OpV|3r2k1/pp3ppp/2r2n2/Q4b2/8/KPN5/P1q3PP/R4B1R b - -|c2c3 a5d8 f6e8 d8e8|595|hg m2
07dE1|6k1/1bp3p1/1p1p1q1p/p2P1P2/8/1P2r2P/P4PPQ/4R1K1 w - -|e1e3 f6a1 e3e1 a1e1|595|m2
0ArtR|rnb1kb1r/pp1ppp1p/5np1/3qP3/8/2Q5/PP1B1PPP/RN2KBNR b KQkq -|f6e4 c3c8|595|hg m1
0CwCS|5rk1/3Q1ppp/p1p1p3/1p6/2P5/qP5P/P2R1PP1/6K1 w - -|d7c6 a3c1 d2d1 c1d1|595|fk
11iCa|2r2rk1/1p4p1/p3p2p/8/2B1n3/6P1/P5PP/R1R3K1 b - -|f8e8 c4e6 e8e6 c1c8|595|df da
1Vmbb|8/8/p1K5/1P5p/P1p1kPp1/2Pp2P1/6P1/8 w - -|b5a6 d3d2 a6a7 d2d1q|595|eg pr
2GYmK|8/7p/8/1P4k1/2K5/P4p2/8/8 w - -|b5b6 f3f2 b6b7 f2f1q|595|eg pr
2lKdb|1r4k1/p2b1p1p/2pq2p1/3pr3/7Q/1P1B3P/P1P2PP1/R3R1K1 w - -|h4f4 e5e1 a1e1 d6f4|595|da
4olbZ|8/2p4p/8/8/2P5/P3p1R1/1P1k1p1P/5K2 w - -|b2b4 e3e2 f1f2 e2e1q|595|eg pr
02qfr|8/4Rpk1/Rp1p1rp1/2p3r1/P1P5/3P4/2P4P/6K1 w - -|g1h1 f6f1|596|eg m1
0uhus|5r1k/5pp1/7p/1Q6/3b1N2/P4N2/5p1P/5BqK w - -|f3g1 f2g1q|596|pr m1
0wLXt|3r1rk1/pp4p1/4p2p/4P3/PPb2P2/8/2R2QPP/1BRq2K1 w - -|c1d1 d8d1 f2e1 d1e1|596|fk
1sErX|5rk1/3P1ppp/p7/1pr5/2b2P2/P3R1PP/5KB1/8 b - -|f8d8 e3e8 d8e8 d7e8q|596|pr m2
3buwS|8/5p1p/4k1p1/R7/5P2/4P1P1/1P4r1/2K5 w - -|a5a1 g2g1 c1c2 g1a1|596|sk eg
0L7C1|8/5k2/5p2/p2p4/3P1KP1/P2r4/1P6/1R6 w - -|f4f5 d3f3|597|eg m1
0OAAe|r3kb1r/1p3ppp/p3pn2/q1p5/N1Pp1P2/1P1P1Q2/P5PP/R1B1R1K1 w kq -|f3b7 a5e1|597|hg m1
0OvD9|5k2/8/3RP3/1p6/p5p1/8/PPP2n2/2K5 w - -|c1d2 f2e4 d2e3 e4d6|597|fk
3dtEt|8/8/6k1/8/5PP1/1r3K2/7R/8 w - -|f3e2 b3b2 e2d3 b2h2|597|sk eg
55m66|6k1/8/1pPp4/6b1/4p3/1K6/8/8 b - -|e4e3 c6c7 g8g7 c7c8q|597|eg pr
6qz5w|8/1k3p2/p1p2P2/P1K1B3/1P6/4n3/8/8 w - -|c5d6 e3c4 d6e7 c4e5|597|df
03hmP|1r6/5pk1/6p1/6P1/4P3/3P2P1/PP1K2pQ/8 w - -|h2g2 b8b2 d2c3 b2g2|598|sk
09zhU|r2qk2r/pp4p1/2p1p2p/2b5/Q3p3/8/PPP2PPP/R1B1R1K1 w kq -|e1e4 d8d1 e4e1 d1e1|598|m2
42TRt|8/8/2P5/8/8/1P3p2/4K1k1/8 w - -|e2e1 f3f2 e1d2 f2f1q|598|df eg pr
4F2vn|1r5k/4p1rP/3p2P1/3Pq3/1Q6/1B6/PpP5/1K3R2 b - -|b8b4 f1f8 g7g8 h7g8q|598|pr m2
005Ep|5kr1/ppR3p1/3R3p/8/1r1n4/8/1P3PPP/2K5 b - -|d4b5 d6d8|599|m1
03Bsd|Qbk4r/1pq2p1n/2p4p/6p1/8/7P/PPP2PP1/3RR1K1 w - -|e1e2 c7h2 g1f1 h2h1|599|m2
060kO|4r1k1/1b3ppp/8/4R3/3R4/P5PP/1PP2P2/5K2 b - -|e8e5 d4d8 e5e8 d8e8|599|br m2
0AzjW|4r1k1/4qp1p/p5p1/1pNQ4/5b2/PP5P/5PP1/3R2K1 w - -|b3b4 e7e1 d1e1 e8e1|599|m2
0BVfb|8/Q1p1nkpp/4pp2/3p4/3P4/N1P5/P4qPP/1r3B1K w - -|a3b1 f2f1|599|hg m1
0QN9N|1r2k3/p3np2/2p1p3/6P1/2NB4/4P3/P3KP2/8 b - -|b8b7 c4d6 e8d7 d6b7|599|fk
0Xwtz|r5k1/5p1p/p1Nr1p2/1p1P4/1P2b3/1B6/5PPP/3R2K1 b - -|a8c8 c6e7 g8f8 e7c8|599|fk
1g9Qb|5r2/pp3rk1/2p2q1p/P1Pp4/1P1Q4/2P2pP1/7P/R4RK1 w - -|f1f3 f6d4 c3d4 f7f3|599|da
4n8qj|2b1kq2/1p1p3p/2n1p1p1/8/8/2R3P1/2R1B1KP/8 b - -|c6d4 c3c8 e8e7 c8f8|599|sk hg
50hBL|r3r1k1/pp3pp1/2n3qp/3p4/2pP3N/2P3P1/PP2RP1P/R2Q2K1 b - -|g6g4 e2e8 a8e8 d1g4|599|da
5GLkW|5k2/2R5/5p2/5P2/3K2P1/p7/8/r7 w - -|d4c3 a1c1 c3b4 c1c7|599|sk eg
025AE|6N1/1R5p/3pk1p1/6n1/4P1P1/7P/7r/5K2 b - -|h2h3 b7e7|600|m1
06zho|r5kr/p3pp1p/6pP/1p1q1B2/8/8/PP1Q1PP1/2KR3R b - -|d5f5 d2d8 a8d8 d1d8|600|m2
0FvQ7|3r4/4p3/4k1p1/1p2Pp1p/5P1P/1P1p4/6P1/3R2K1 b - -|e6d5 d1d3 d5e4 d3d8|600|sk eg
0azF3|q5rk/pR1b4/3p1pn1/p1pPp1p1/2P1P1Pp/2PB1P1P/1Q1B4/6K1 b - -|g8b8 b7b8 a8b8 b2b8|600|fk
5NJ8i|5rk1/Bp1Nppbp/n1p3p1/8/4n3/8/PP2NPPP/3R2K1 b - -|f8d8 d7f6 g7f6 d1d8|600|da
01X4O|r3r1k1/1pp2pp1/p1bb3p/6q1/2P5/1P2P2P/PBQN1PP1/R4RK1 w - -|f2f4 g5g2|601|m1
01zRG|r2r2k1/p1p2ppp/2p1p3/4Pb2/N2R4/1q5P/5BP1/3Q1RK1 b - -|f5c2 d4d8 a8d8 d1d8|601|br m2
03wH4|2r2b2/p5qk/1p1pR1pp/3Q4/2P4B/1PN5/P4PPP/6K1 w - -|c3e4 g7a1 d5d1 a1d1|601|br m2
0X3v0|8/6R1/1p1p4/1Pk5/6pp/7n/7P/7K w - -|g7g4 h3f2 h1g1 f2g4|601|fk
3g4U5|8/8/4pkpr/R4p2/8/Pr2P1PP/5P2/4K2R w K -|a5a4 b3b1 e1e2 b1h1|601|sk eg
3s8P4|3r2k1/pp3ppp/4pb2/8/3r4/3B1P1P/PP1R1P2/3R1K2 b - -|f6g5 d3h7 g8h7 d2d4|601|da
15c75|6nr/pp2kp1p/4p1p1/1BrpP3/8/1P5P/P4PP1/RN2K2R w KQ -|b5d3 c5c1 e1e2 c1h1|602|sk
4AWvK|8/3n4/P2k4/1K6/8/8/8/8 b - -|d7b8 a6a7 b8c6 a7a8q|602|eg pr
7QQjh|4r1k1/2n1r2p/2bp1QpB/p1p2p2/B7/8/6qP/3R2RK w - -|g1g2 e7e1 d1e1 e8e1|602|pn m2
01Yjm|8/3b1Npk/p7/3p3p/8/6P1/1P4KP/8 b - -|d7e6 f7g5 h7h6 g5e6|603|fk
038G3|5rk1/pp2rppp/1q6/2b3Q1/8/P1B2BPb/1PR2P1P/R5K1 b - -|f8e8 g5g7|603|m1
0BtUA|8/5k2/2R3p1/4PpKp/7P/5rP1/8/8 w - -|c6g6 f3g3 g5f4 g3g6|603|sk df eg
0DBIv|6k1/1p6/p4r1p/3N2p1/1P6/2P3KP/P4PP1/8 b - -|f6f5 d5e7 g8f7 e7f5|603|fk
0ibAq|4R3/kp6/p6r/8/1P5p/3n3P/P5P1/4R2K w - -|e1d1 d3f2 h1h2 f2d1|603|fk
1ClIv|8/2R3pk/7p/5p2/2p1b3/r6N/2P5/2K2B2 w - -|c7c4 a3a1 c1d2 a1f1|603|sk
1SaEu|2r3k1/p4ppp/1p2pB2/3b4/1P6/P3P2P/2B2PP1/2R3K1 b - -|g7f6 c2h7 g8h7 c1c8|603|da
2I8Zs|8/7R/4kp2/1r5p/8/6KP/8/8 b - -|e6f5 h7h5 f5e6 h5b5|603|sk eg
00Xiu|8/pp3Q1p/1n2B1pk/8/6Pq/7P/PPP2P2/2K5 w - -|f2f4 h4e1|604|m1
0AdRN|2kr1b1r/ppp4p/2p2p2/4p3/2P5/3q1P2/PP1PQP1P/1RB2R1K w - -|e2e4 d3f1|604|hg m1
0ApWp|1R3bk1/5p1p/4p1p1/2pr4/r7/4PN2/P1P2PPP/1R4K1 w - -|b1b2 d5d1 f3e1 d1e1|604|br m2
1qL1X|8/6pp/3k4/p2P3r/7P/1PK1P1P1/8/3R4 w - -|c3d4 h5d5 d4c3 d5d1|604|sk eg
4DNhM|1k6/1p4p1/2p2p2/7P/8/P2P4/r5P1/2K3R1 w - -|g2g4 a2a1 c1b2 a1g1|604|sk eg
8icVT|8/8/p7/1p6/3p4/4pQ1b/PP1k4/5K2 w - -|f3h3 e3e2 f1g2 e2e1q|604|df eg pr
00awK|r5k1/2p2Qpp/p7/4b3/8/8/1PP1KR2/2q5 b - -|g8h8 f7f8 a8f8 f2f8|605|br m2
05Iue|5k2/1R3pp1/7p/5N1P/8/r1P2P2/5KP1/3b4 b - -|a3c3 b7b8 c3c8 b8c8|605|m2
07d8p|8/8/8/8/4P2p/8/5K1k/8 b - -|h2h3 e4e5 h3g4 e5e6|605|eg
0iDuJ|4rrk1/ppp3pp/8/4n1R1/2P2p2/PPN4P/2P3P1/3R2K1 w - -|d1e1 e5f3 g2f3 e8e1|605|da
4AAyM|8/k7/8/6PP/3K4/2p5/8/8 w - -|h5h6 c3c2 g5g6 c2c1q|605|eg pr
4SWJD|8/2q5/6k1/4Kp2/3Q4/7P/PP6/8 w - -|d4d6 c7d6 e5d6 f5f4|605|dm eg
02F4u|r2qkb1r/1pp2pp1/p2p3p/3Pp3/1P2Pn2/P2B4/1BPN1P1K/R2Q1Rn1 w kq -|f1g1 d8h4|606|m1
055H8|2kr3r/ppp2ppp/5n2/3P4/2P1q3/5b2/P4PPP/R1BQR1K1 w - -|d1f3 e4e1|606|hg m1
0ARRV|rn4k1/p2pq1p1/1pp2r1p/5p2/2PP4/5R1Q/PP4PP/R1B3K1 w - -|f3f5 e7e1 f5f1 e1f1|606|m2
0MmRt|r1b2r1k/2q3pp/p1n5/1pQ4n/3pp3/1BN5/PPP2PPP/3RNRK1 b - -|d4c3 c5f8|606|hg m1
1BhAe|4r2k/pp2Np1p/5bp1/1b6/P7/1P4N1/5PPP/4R1K1 b - -|b5a6 e7g6 h7g6 e1e8|606|da
5OLla|1r3Nk1/1n5R/3p1p1P/2pPpp2/8/r1P3P1/5P2/2R2K2 b - -|g8f8 h7h8 f8f7 h8b8|606|sk
01Uoq|r4rk1/pb3ppp/2q2n2/4p1B1/8/2PB4/P1Q2PPP/R2R2K1 w - -|g5f6 c6g2|607|m1
05ZcF|8/8/4Q3/3p2k1/1p6/1P4PK/2q1p2P/8 w - -|e6d5 c2f5 d5f5 g5f5|607|eg
0A0WE|1r4k1/5ppb/p6p/qp1QP2P/5bP1/P1P2B2/1K6/3R4 b - -|a5a4 d5d8 b8d8 d1d8|607|br m2
0X6FG|3n4/1p1R4/4nkp1/p7/6P1/7P/PP3PK1/8 w - -|d7d5 e6f4 g2f3 f4d5|607|fk
0uTKm|8/4k3/3nP3/3P1K1P/1P6/8/1Bp3P1/8 w - -|f5e5 d6c4 e5d4 c4b2|607|fk
5TVT1|7R/8/8/8/8/6pp/4K2k/8 w - -|e2f3 g3g2 f3e2 g2g1q|607|eg pr
0I54n|6k1/p4p1p/2p5/3p4/3P1q2/1Pn2Q1P/P4PP1/6K1 w - -|f3f4 c3e2 g1f1 e2f4|608|fk
0Pafp|r2q1bkr/ppp3pp/2n1b3/3p4/4N3/1Q3N2/PPPP1PPP/R1B1K2R b KQ -|d5e4 b3e6|608|hg m1
0TehT|8/4r3/8/8/1K6/5k2/1R6/8 b - -|f3e4 b2e2 e4f5 e2e7|608|sk eg
0ZmbC|4k3/R2n2Bp/3bp3/8/7P/1K6/8/8 w - -|a7a6 d7c5 b3c2 c5a6|608|fk
2MfFO|8/2q5/4kp2/7R/6P1/5K2/8/8 b - -|e6f7 h5h7 f7e6 h7c7|608|sk
4p36x|3r2k1/1p1r1pp1/p1p4B/5p2/P1Pb4/1P1R2P1/5P1P/3R2K1 w - -|h6g5 d4f2 g1f2 d7d3|608|da
6U6JQ|8/2k3b1/1p1p3p/1PpPp1pP/2P2pP1/1KBP1P2/8/8 w - -|b3a4 e5e4 d3e4 g7c3|608|da eg
01cZp|3k4/6Q1/6n1/7p/p1q1P1pP/P1B5/1P5P/7K w - -|g7g6 c4f1|609|m1
3Fyxn|8/3k1r2/R7/8/5p2/5K2/8/8 b - -|d7c7 a6a7 c7d6 a7f7|609|sk eg
6g1zD|r7/b3kp1p/R4p2/1p6/1P5P/P2p1N2/2P2PP1/6K1 w - -|c2d3 a7f2 g1f2 a8a6|609|da
00ad3|2kr3r/ppp2p2/2nb1n1p/4q1p1/Q7/N1P1B3/PP2NPPP/R4RK1 w - -|a3c4 e5h2|610|m1
01244|4r1k1/5ppp/n1R2b2/1B3P2/2Q2p1P/pP2qP2/P1P5/1K5R w - -|b5a6 e3e1 h1e1 e8e1|610|m2
02u4D|3Q2k1/p4ppp/1p3b2/8/8/BPq1rN2/P5PP/3R2K1 b - -|f6d8 d1d8 e3e8 d8e8|610|br m2
07Fyj|5k2/6p1/1Rr2p1p/p1b1pP2/P5PP/4B3/1P6/1K6 b - -|c6b6 e3c5 f8f7 c5b6|610|hg fk
08gpo|r3q2k/1bPp2p1/pQp3pp/4r3/7B/8/PP3PPP/RN2R1K1 w - -|b1c3 e5e1 a1e1 e8e1|610|m2
0P56F|4r3/p7/1ppk4/3p4/PP6/2P1p3/2K5/4R3 b - -|d6e5 e1e3 e5d6 e3e8|610|sk eg
1X3G4|r5k1/1p3ppp/p7/2rB4/P4P2/8/1PP3PP/3R2K1 b - -|a8d8 d5f7 g8f7 d1d8|610|da
1u4Vr|2k4r/2p2pp1/R7/1pp1p3/4P1P1/1PPPKP2/1r6/5R2 b - -|b2b3 a6a8 c8d7 a8h8|610|sk eg
4miZs|5k2/1R3P2/4p3/3p1b1r/3P4/P7/4KP2/8 b - -|h5h8 b7b8 f8f7 b8h8|610|sk
03p4G|r1b2rk1/pp1n2pB/1q5p/3p2b1/8/1NP2R1P/P1Q3PB/5R1K b - -|g8h8 f3f8 d7f8 f1f8|611|m2
2AkQc|2r3k1/pp4Pp/4b2B/8/8/5R2/5PPK/1q6 b - -|e6d5 f3f8 c8f8 g7f8q|611|pr m2
2Nlse|1r1Q2k1/p3Pppp/8/2p5/2p5/8/5PPP/2q2NK1 b - -|b8d8 e7d8q|611|pr br m1
2qLSC|r1bqkb1r/pp1n1p1p/2p2np1/5N2/3PN3/6PP/PP3PB1/R1BQR1K1 b kq -|g6f5 e4f6|611|da m1
2vUUl|3r2k1/pb4pp/1p2pp2/8/4nPP1/3BP3/PBP3P1/3R2K1 b - -|e4c5 d3h7 g8h7 d1d8|611|da
03Ulb|6k1/P1p2ppp/4p3/8/2n5/7P/1r4P1/3RK3 b - -|b2a2 d1d8|612|br m1
0IZzq|r1bqr1k1/ppb2ppp/2p2N2/8/1PnP4/P4NP1/1B3PBP/R2QR1K1 b - -|d8f6 e1e8|612|br hg m1
22aK7|4r3/1p6/p1k3p1/2P1n3/PP5R/3b3P/6P1/4R1K1 w - -|h4d4 e5f3 g2f3 e8e1|612|da
4qvno|8/6q1/8/8/8/4PR2/4K2k/8 b - -|g7g2 f3f2 g2f2 e2f2|612|dm pn
5GKpk|r1br2k1/5ppp/p3p3/1p6/3P4/3B4/PP1R1PPP/5RK1 b - -|d8d4 d3h7 g8h7 d2d4|612|da
0Slfr|k7/P5p1/5p2/1K5p/2p5/1p1n2P1/1P6/3R4 w - -|b5c4 d3b2 c4c3 b2d1|613|fk
25Kn1|8/5pk1/p7/6P1/3p1q2/PP1P1R2/2p3K1/R7 b - -|f4g5 f3g3 g5g3 g2g3|613|dm pn
2q3Jd|2r5/8/1k2p2p/4P1p1/1n3P2/2p3P1/8/2R2BK1 b - -|b6c5 c1c3 c5b6 c3c8|613|sk
3dCfD|3r4/p4pbk/1p5p/2pBp1p1/2P1P3/5KP1/PP1R1P1P/8 b - -|h7g6 d5f7 g6f7 d2d8|613|da
7ErfR|6k1/pbP3P1/8/6r1/3K4/8/1R6/8 b - -|b7c8 b2b8 g8h7 b8c8|613|pn
86ULC|6rk/1p4Rp/6n1/1r6/p6P/P7/5PP1/B2R2K1 b - -|g8g7 d1d8 g6f8 d8f8|613|pn m2
05YPW|3kr1r1/ppp2p1p/4qn1Q/3n4/3P4/BP6/2P1BPPP/R3R1K1 w - -|e2f3 e6e1 a1e1 e8e1|614|m2
08O3W|3r4/3P2pk/7p/1q3p2/4nP2/P3Q1P1/5PBP/5R1K w - -|g2e4 b5f1|614|hg m1
0CdaF|1k1r1b1r/ppp1n2p/4pQ2/3p4/2q5/2N3P1/PPP3K1/R1B4R b - -|e7g6 f6d8|614|hg m1
0yBV5|8/6Rp/1k3p2/4p3/8/K4P2/2r3PP/8 b - -|b6c5 g7c7 c5d4 c7c2|614|sk eg
3P1di|8/p2k4/r2B4/6R1/8/8/8/5K2 b - -|d7d6 g5g6 d6d5 g6a6|614|sk eg
52kML|6k1/p4ppp/5b2/1r6/2B3P1/P6P/5P2/2R3K1 b - -|b5c5 c4f7 g8f7 c1c5|614|da
6hBnf|8/pp4k1/1b6/6p1/6n1/2NR4/1P4PP/7K w - -|c3d5 g4f2 h1g1 f2d3|614|da fk
04QuI|3r1rk1/ppp2ppp/1q6/4Q3/8/P2b1B1P/5PP1/4R1K1 b - -|f8e8 e5e8 d8e8 e1e8|615|br m2
04kwh|5r1k/bp1b2pp/p7/3Bp2Q/2P5/6N1/PP3qPP/R6K w - -|a1f1 f2f1 g3f1 f8f1|615|br m2
08t3k|2Q5/7p/7P/3p2p1/5pP1/2K2P2/kp6/8 b - -|b2b1q c8a6|615|eg m1
0AGTO|8/1p1n2p1/p1k4p/P2p4/1R6/2P2K1P/1P6/8 w - -|b4g4 d7e5 f3f4 e5g4|615|fk
0B6Kr|2r3k1/2q2pp1/p3p2p/1p1pP2P/2rb1PP1/2P4R/PP1Q4/1KR5 w - -|c3d4 c4c1 d2c1 c7c1|615|m2
12su7|8/6k1/2P3p1/3n2K1/7P/4pB2/8/8 w - -|f3d5 e3e2 h4h5 e2e1q|615|eg pr
1ELXZ|6k1/p3R3/1p6/2p5/4p3/2P1K3/PPr3PP/8 w - -|e3e4 c2e2 e4d3 e2e7|615|sk eg
4Rthu|2b1rRk1/4P1pp/2p5/p7/P2r4/BP6/2P3PP/6K1 b - -|e8f8 e7f8q|615|pr m1
5GtsQ|8/3KPk1p/6pB/1p4P1/8/8/p7/8 b - -|a2a1q e7e8q|615|pr m1
5iMRD|3r2k1/5pp1/p1b1p2p/8/2P5/3B4/P4PPP/3R2K1 b - -|c6a4 d3h7 g8h7 d1d8|615|da
0UJKS|7k/6pn/4N2p/8/5q1P/4pP2/PP4P1/3R2K1 b - -|f4b8 d1d8 b8d8 e6d8|616|fk
0YAx3|8/R5p1/7p/5k2/p3n3/8/2P1K1PP/8 w - -|a7a4 e4c3 e2e3 c3a4|616|fk
2eqGL|8/8/3N1k2/8/5P2/p5P1/7K/8 w - -|d6b5 a3a2 b5d4 a2a1q|616|eg pr
47C5X|7k/3r2pp/1P6/8/4p2P/P2b1BP1/8/3R3K w - -|f3e4 d3e4 h1g1 d7d1|616|da hg
019i4|6rk/1R6/6Pp/p1p5/6K1/7r/3b4/8 b - -|h3h1 b7h7|617|m1
01Uff|8/5p2/2rk4/3b4/7P/3Q2P1/5P2/6K1 w - -|d3h7 c6c1 g1h2 c1h1|617|m2
02ZYT|3r2k1/1n1rbppp/pp2p3/2p5/1PP1P3/P3BN2/5PPP/2RR2K1 w - -|f3e5 d7d1 c1d1 d8d1|617|br m2
04XdA|6k1/1pbrRpp1/p4n1p/2P5/1P6/P1B4P/5PP1/6K1 w - -|c3f6 d7d1 e7e1 d1e1|617|m2
0vAH3|3k4/2p2p2/pp1p4/3Pn1r1/2P1P1P1/PP4Q1/8/6K1 w - -|g3h4 e5f3 g1f2 f3h4|617|fk
0waso|r4Qk1/p6R/2p2pp1/1p6/8/1P3P2/1PP5/2K5 b - -|g8f8 h7h8 f8f7 h8a8|617|sk eg
2Ffvp|5r1k/pp3rp1/7p/3N4/8/P6P/1PP1RnP1/R5K1 w - -|a1f1 f2h3 g2h3 f7f1|617|da
3MTPF|5rkQ/pp2P2p/6p1/8/6q1/P7/1P6/K7 b - -|g8h8 e7f8q|617|pr hg m1
4Uj3V|rn3rk1/pp4pp/2p1pp2/3p4/3P1q2/3B1PPP/PPP3PK/R2Q2R1 b - -|f4d4 d3h7 g8h7 d1d4|617|da
644pq|r4rk1/ppqnbpp1/2p3p1/2P1n3/1P1N1B2/2N4P/P1Q2PP1/R3R1K1 w - -|d4f3 e5f3 g2f3 c7f4|617|da
03YTO|5k2/6p1/7p/pp1q4/5P2/8/1BQ1R1PP/7K w - -|c2g6 d5d1 e2e1 d1e1|618|br fk m2
05rv2|5r2/6kp/R7/1p6/8/P2r4/P5PP/5R1K w - -|f1f8 d3d1 f8f1 d1f1|618|eg br m2
0IStJ|1r6/5pkp/3P2p1/4q3/8/8/6PP/4R2K w - -|e1e5 b8b1 e5e1 b1e1|618|eg br m2
0RYzv|8/8/7p/2pR4/5kn1/3p3K/1P6/8 w - -|d5d3 g4f2 h3g2 f2d3|618|fk
5BnqY|1kr5/pp4pp/8/8/8/P4N2/1P1p2PP/3R3K w - -|h2h3 c8c1 h1h2 c1d1|618|pn
6U5Cg|1r1q2k1/5ppp/8/1pRp4/pQ1P4/P3BP2/1P2rP1P/6K1 b - -|d8e7 c5c8 b8c8 b4e7|618|da
6XQVO|2r3k1/6p1/p3q2p/3R4/6P1/1QP5/1P6/1K6 b - -|g8h8 d5d8 c8d8 b3e6|618|da
02XvM|rn3rk1/pbp2ppp/1p2p3/3qNnB1/3P4/2PB4/P1P1QPPP/R4RK1 w - -|g5f4 d5g2|619|m1
05wb5|2kr2nr/ppp2pp1/7p/3P1b2/Q1P5/P1q1BN2/3R1PPP/4K2R b K -|d8e8 a4e8|619|hg m1
09Ubw|4r1k1/5ppp/2R5/1pB5/3P4/1P4P1/P1qbQPKP/3R4 b - -|e8e2 c6c8 e2e8 c8e8|619|br m2
0AO2l|6k1/p4pp1/7p/8/1P1B4/r2P4/5PPP/2R3K1 w - -|c1c3 a3a1 c3c1 a1c1|619|br m2
0TaWp|8/8/6k1/2b1N1p1/3p2P1/p1pK4/P7/8 b - -|g6f6 e5d7 f6e6 d7c5|619|fk
0k8zp|8/3r4/1P2kpp1/3p1p1p/3P1P2/3NPK1P/6P1/8 b - -|d7b7 d3c5 e6d6 c5b7|619|fk
0t9yG|8/p4k2/r5p1/8/8/5B2/P1P3PK/8 b - -|a6a2 f3d5 f7e7 d5a2|619|fk
1SvmW|4k3/pp6/6p1/2p2pPp/2B5/2P2P2/P1r3P1/5K1R w - -|c4d5 c2c1 f1e2 c1h1|619|sk
26Tg4|8/7B/7N/6pP/6P1/2k1p3/8/6K1 w - -|h7e4 e3e2 e4f3 e2e1q|619|pr
2fBE7|8/8/3k3P/pR1P4/1p6/7r/1K6/8 b - -|h3h6 b5b6 d6d5 b6h6|619|sk eg
36wuI|5rk1/ppp3p1/5r1p/4b3/8/P4P1P/1P2B1KP/R3R3 b - -|b7b6 e2c4 g8h8 e1e5|619|da
4DOXz|8/8/8/8/p1r1k3/K6R/8/8 b - -|e4f4 h3h4 f4e5 h4c4|619|sk eg
09JO5|5rk1/5pp1/p2P3p/1p2p3/1P2P3/6P1/P1n1Q1KP/5q2 w - -|e2f1 c2e3 g2g1 e3f1|620|fk
0O0C6|r1b2nkQ/1p2r1p1/1q2p1p1/p2pP1N1/3P4/2P5/PP5P/1RB2R1K b - -|g8h8 f1f8|620|hg m1
27pFl|r7/5pb1/1pk1b2p/p1p3p1/2P1p3/4PN2/PPR2PPP/2KB4 b - -|e4f3 d1f3 c6c7 f3a8|620|sk
30HB2|8/4pk2/7R/4P2p/5P1K/6p1/6r1/8 w - -|h6h5 g2h2 h4g3 h2h5|620|sk df eg
52S6e|1k1r3r/Nppn1ppp/3b4/4n3/5B2/5B1P/PPP2PP1/R4RK1 w - -|a7b5 e5f3 g2f3 d6f4|620|da
02aiu|3rR2k/p4ppp/2p5/3p1N2/8/8/P1q2PPP/4R1K1 b - -|d8e8 e1e8|621|m1
0BhrI|r3k1n1/ppp1qpp1/2np4/4p1p1/2BPP3/1QP2N1r/PP3P2/RN3RK1 w q -|f3g5 e7g5|621|hg m1
0ErbV|6r1/2R1kp2/4p2p/pp2P3/5P2/1P1n3P/P7/5K2 b - -|e7e8 c7c8 e8d7 c8g8|621|sk
0PUNW|r5k1/6bp/2Np2p1/p7/4p2B/1P6/P4PPP/6K1 b - -|a8c8 c6e7 g8f7 e7c8|621|fk
0VJ0n|4q2k/3n2np/r7/ppp1Q3/4P3/P2P4/1PP2RPP/5RK1 b - -|d7e5 f2f8 e8f8 f1f8|621|br fk m2
0q6u9|8/2K2k2/2P5/5N2/p7/P7/8/7q b - -|h1e4 f5d6 f7e6 d6e4|621|fk
4FeI5|7k/6p1/8/3P4/1PP3pP/p5P1/PqQ4K/8 w - -|c2b2 a3b2 d5d6 b2b1q|621|pr
56PQC|3r3k/pp4p1/4q2p/4pp2/2Pb4/1P6/P4PPP/R2Q1RK1 w - -|a1b1 d4f2 f1f2 d8d1|621|da
02LWp|rr6/Q4Rp1/k3p2q/2Bp4/P6p/7P/2P3P1/6K1 b - -|a8a7 f7a7|622|m1
0bjDe|3rq2k/5rp1/p2pp2p/1pp5/4P1Q1/4B2P/PPP3P1/R4RK1 w - -|g4h5 f7f1 a1f1 e8h5|622|da
0ksjr|8/4k2r/p2p4/2pPb3/P1P1Kp1P/1R6/r7/4B2R b - -|a2a4 b3b7 e7f6 b7h7|622|sk
1zk5B|2r5/2k5/8/8/P1K5/8/1R6/8 w - -|c4b5 c8b8 b5c4 b8b2|622|sk eg
3NmL7|8/pp1r2k1/7p/8/3q1p2/PQ1NpP2/1P4KP/4R3 w - -|b3c3 d4c3 b2c3 d7d3|622|df da
5KQs4|8/8/8/2krRK2/1p6/1P6/8/8 w - -|e5d5 c5d5 f5f4 d5d4|622|dm
007mr|5k2/p2r3p/1p4pP/3r1q2/3Rp3/2P5/PP3PQ1/K3R3 w - -|d4e4 d5d1 e1d1 d7d1|623|br m2
00TU2|1k1r4/1p3Qp1/p2q3p/3N4/1b6/8/PP3PPP/2R3K1 w - -|d5b4 d6d1 c1d1 d8d1|623|br m2
04tHV|2kr3r/1b3Rpp/pp2p3/2b5/N1p1P3/8/PP4PP/R1B4K w - -|a4c5 d8d1 f7f1 d1f1|623|br m2
1IKDk|6k1/p5pp/1p1nP3/1P1B2P1/3b1P2/7P/4K3/8 b - -|d6b5 e6e7 g8h8 e7e8q|623|da pr br m2
5othI|7R/5p1n/p5p1/6Pk/5P2/5NKP/8/q2B4 b - -|a1h8 f3e5|623|da m1
6ubpH|8/5p2/5k2/QP2r1np/P5p1/8/5KPP/8 w - -|a5c3 g5e4 f2e3 e4c3|623|da fk
3QYAS|6k1/1p2np1p/2b3p1/p1q5/8/P3RP1P/1P3QP1/6K1 b - -|e7f5 e3e8 c6e8 f2c5|624|da
4suNO|8/pb6/4pk2/2p1Np2/5P1r/P1P5/1P4P1/3R2K1 w - -|g2g3 h4h1 g1f2 h1d1|624|sk
007AH|3r1n2/1bp1bkpp/p1q2n2/1p6/3P4/P1N3B1/1PP2PPP/R2QR1K1 w - -|d1e2 c6g2|625|m1
01e0H|6k1/5ppp/1r2p3/3p4/rN2n3/P1p1P3/1P3PPP/2RR2K1 b - -|c3b2 c1c8|625|br m1
0212o|r4rk1/2p2pp1/1p1p3p/pB1Pn3/P3P3/2P4q/1B1Q1PP1/R5K1 w - -|g2h3 e5f3 g1g2 f3d2|625|fk
07wl3|5r2/p3p1kp/3p2p1/2p2r2/1nq5/5PQ1/2BR2PP/5R1K w - -|c2f5 c4f1|626|hg m1
09vvv|5r1k/7p/3pQ1p1/1p2b3/1P3r2/7P/6P1/1R2Rq1K w - -|e1f1 f4f1 b1f1 f8f1|626|m2
0VkiR|8/7k/1p6/p4np1/P7/6KP/2R5/8 w - -|g3g4 f5e3 g4f3 e3c2|626|fk
0Y5i4|2r5/5k1p/6p1/p4p2/P7/2PNn3/6PP/2R3K1 b - -|c8c4 d3e5 f7e6 e5c4|626|fk
17TnK|r2qkb1r/1p1npppp/p4n2/1N1P4/Q1PP4/8/5PPP/R1B1K1NR b KQkq -|d7b6 b5c7|626|da m1
1bNIk|6k1/6pp/8/5p2/p1Pp1PP1/3P4/7r/R4K2 w - -|g4f5 h2h1 f1e2 h1a1|626|sk eg
3hiLD|1r1b4/5pk1/6p1/pp4P1/8/1P3N2/1PP5/2K1R3 w - -|e1e8 d8g5 f3g5 b8e8|626|da
43CYw|5rk1/pp3Npp/1np2b2/5b2/3r1P2/1B6/PP1B2PP/R3R1K1 b - -|f8f7 e1e8|626|pn m1
4TLy0|3r2k1/1p3ppp/1bp5/4r3/Pp6/1P1BPK2/2P3PP/3RR3 b - -|d8d6 d3h7 g8h7 d1d6|626|da
00A9Q|2rq1rk1/1p3p1p/p1pn2p1/P2p4/1P1PnP2/3NP3/5PBP/R1Q3RK w - -|d3c5 e4f2|627|m1
08yMf|b3r3/8/8/p5R1/3k3P/2N3P1/1PB2P2/6K1 w - -|g5a5 e8e1 g1h2 e1h1|627|m2
0DDMy|2r1k2r/p2b2bp/6p1/5p2/2N1p3/1B2P3/P4PPP/2R2RK1 b k -|h7h5 c4d6 e8e7 d6c8|627|fk
0rBWq|r3kb1r/pbp2p2/8/1p1qp2p/3PN1p1/1P3P2/1PP3PP/R1BQ1RK1 b kq -|f7f5 e4f6 e8f7 f6d5|627|fk
2FmWF|2r5/4kp1p/5p2/1p2p3/4PP1P/8/P5P1/5K1R w - -|f4e5 c8c1 f1f2 c1h1|627|sk eg
2k0Hl|4k2r/1p2nppp/4p3/pP5B/P7/7P/5PP1/2R3K1 b k -|e7d5 c1c8 e8d7 c8h8|627|sk
4wcbs|2r1r1k1/1p2P1pp/p1n5/8/8/5R1P/P5PK/5R2 b - -|c8c7 f3f8 e8f8 e7f8q|627|pr m2
6bixM|6k1/pp1r3p/2p3p1/P2nPpB1/8/8/1P3PPP/4R1K1 b - -|g8f7 e5e6 f7e8 e6d7|627|da fk
0Iu8N|6k1/6pp/6p1/1p6/1P2r1P1/4r2P/2KR4/5R2 b - -|e4b4 d2d8 e3e8 d8e8|628|eg m2
0c5uw|8/1p5p/1pp5/8/1PP2k2/1r6/5RK1/8 b - -|f4e3 f2f3 e3d4 f3b3|628|sk eg
1iVlv|5rk1/K2Q1r2/p2pB2p/1p2p1p1/2p1Pp2/P1q2P1R/6PP/8 w - -|e6f7 f8f7 d7f7 g8f7|628|pn
2vwfT|r1bqkb1r/1pp1pppp/p1n2n2/1N2N3/Q1Pp4/8/PP1PPPPP/R1B1KB1R b KQkq -|c6e5 b5c7|628|da m1
53T6q|b2k3r/2b2ppp/R3p3/8/4PB2/5P2/1P2K1PP/8 b - -|c7f4 a6a8 d8e7 a8h8|628|sk hg
6CdSs|2q2nrk/5p1Q/2p1pPp1/pp1rB3/B1bP4/2R4R/P4PP1/6K1 b - -|f8h7 h3h7 h8h7 c3h3|628|df m2
7vv9B|4r3/1p1q1pk1/p1p2bp1/3p1P2/PP1P4/5RN1/1Q4PP/4rBK1 b - -|g6g5 g3h5 g7f8 h5f6|628|df
01GkW|5b1k/pQ6/5BBp/5P2/3q2p1/7P/6PK/8 b - -|d4f6 b7h7|629|m1
02JeE|r1b2rk1/2p1Rppp/p2q4/1p4B1/3p2n1/1B1P4/PPP2PPP/RN1Q2K1 w - -|d1e2 d6h2 g1f1 h2h1|629|m2
02Ofv|8/p3R3/k4p2/3b2p1/7p/6PP/PPr2P1B/6KR w - -|g3h4 c2c1 e7e1 c1e1|629|m2
04Mpq|r2k3r/p1p1qp1p/1p1p1p2/1B2P3/8/2P2Q2/P1P3PP/1R5K b - -|f6e5 f3a8|629|hg m1
0dWpi|3b4/1p4p1/p7/7p/2PkpN2/1P5P/P3K1P1/8 b - -|h5h4 f4e6 d4c3 e6d8|629|fk
1b5IU|r5k1/1p3pb1/2pp3p/1N4p1/n1PPP3/p5B1/K5PP/3R1B2 w - -|b5d6 a4c3 a2a1 c3d1|629|pn fk
37gy5|2r2k2/5pp1/pp1rp2p/2n5/2PN4/1P3P2/P2R2PP/3R2K1 b - -|c8d8 d4e6 c5e6 d2d6|629|da
3DB55|8/p2rk1pp/4p3/5p2/1b6/1PN5/4KPPP/2R5 b - -|d7c7 c3d5 e6d5 c1c7|629|da
3mA8l|8/p7/4k3/3p1R1p/P1p5/1pP5/6PN/7K w - -|f5h5 b3b2 h2f3 b2b1q|629|pr
4Arl2|8/8/8/8/8/1pk5/3p4/1K4R1 w - -|g1g8 d2d1q|629|pr m1
5YGi8|8/8/6P1/8/4K3/p3P1k1/1b6/2R5 b - -|b2c1 g6g7 g3f2 g7g8q|629|eg pr
03Aq2|r1b2rk1/pppn1p2/3p1q2/6P1/3P4/2PQP3/PP2N1P1/R3K2R b KQ -|f6g5 d3h7|630|m1
03cgK|3r3k/p5p1/R3B2p/8/1B1Npb2/7P/P4PP1/6K1 w - -|d4e2 d8d1 b4e1 d1e1|630|m2
070Zi|8/4q1p1/3k1p1p/5Q1P/4PKP1/8/8/8 b - -|e7e5 f5e5 f6e5 f4f5|630|eg
0AbNA|2r3k1/p4ppp/3Rb3/8/P7/4PN2/2r2PPP/R5K1 w - -|f3d4 c2c1 a1c1 c8c1|630|br m2
0F8Y6|1r3r1k/2p3pp/p1p2n2/2Pp4/PP1PpPP1/4P3/5R1K/1R3N2 w - -|g4g5 f6g4 h2g3 g4f2|630|fk
2FzXZ|3k2r1/p2p4/1b6/1R4P1/8/6PK/6P1/8 b - -|b6e3 b5b8 d8e7 b8g8|630|sk
3OG55|8/p7/P2k3p/3p1K1P/r4P2/8/6R1/8 b - -|a4a6 g2g6 d6c5 g6a6|630|sk eg
4k2tr|8/5pp1/P1p4p/1nk5/1p5P/2PK4/8/8 b - -|b5c3 a6a7 c3d5 a7a8q|630|eg pr
5bifV|r3r3/ppk4p/2p2pp1/4n3/8/1P1B1P2/4N2P/2KRR3 w - -|e2d4 e5d3 d1d3 e8e1|630|da
00pCr|6nk/pRQ4p/6p1/5p2/4p3/2b2nP1/q4PKP/5B2 b - -|c3d4 c7h7|631|m1
09ZcB|6k1/p1r2pp1/4p2p/3p4/2nP4/3B1PP1/7P/1R4K1 b - -|c4d2 b1b8 c7c8 b8c8|631|m2
0AcgW|8/1p4kp/5rp1/3PQ3/8/Pq2P3/6PP/3R2K1 w - -|d5d6 b3d1|631|hg m1
0GuTp|rnbkr3/ppp2ppp/8/4n3/4B3/2N5/PPPBK1PP/3R3R b - -|e5c4 d2g5|631|da m1
0JlDf|8/8/p7/8/1Q6/2pp4/P1k2K2/8 w - -|f2e1 d3d2 e1f2 d2d1q|631|df eg pr
0Y3Sh|8/3r2k1/8/p3p1N1/4B3/6KP/P1pr4/2R5 b - -|d7c7 g5e6 g7f6 e6c7|631|fk
0wrxo|7r/2p4p/pp1k4/2p5/6Nn/1PP4P/1P3Pb1/1N2R1K1 w - -|g1h2 h4f3 h2g2 f3e1|631|fk
1ZXj9|rn3rk1/p4pbp/1pp5/7p/8/B2B3P/P4PP1/1R1R2K1 b - -|f8d8 d3h7 g8h7 d1d8|631|da
2HYuP|8/8/6p1/8/5p2/1PK4k/6rp/5Q1R w - -|f1f3 g2g3 c3d4 g3f3|631|pn
3f9le|8/1bk3p1/3p1p1p/1p1PPP1P/1Pp1B1P1/2P1K3/8/8 b - -|d6e5 d5d6 c7d6 e4b7|631|df da eg
52Voe|2k2r2/B1p3p1/2qp3p/8/1Q2p2b/2P5/PP4PP/R6K b - -|c6a6 b4b8 c8d7 b8f8|631|sk
054YA|6k1/1R3pp1/p4n1p/8/PP1bPP2/1N4P1/3r2rP/6RK w - -|g1g2 d2d1 g2g1 d1g1|632|m2
0E6gc|4r2k/p6p/3N2p1/7n/3P4/8/P6P/KR6 b - -|e8d8 d6f7 h8g7 f7d8|632|fk
0Xm1Z|8/8/1Rp2k2/4p3/1p1nP1P1/4K3/1P6/8 w - -|b6b4 d4c2 e3d2 c2b4|632|fk
0oyVp|2k5/1pp2p2/p5p1/8/P2N3p/2B5/3P3r/R3K3 w - -|a1c1 h2h1 e1f2 h1c1|632|sk
1H7IA|6k1/8/p2P3p/1p6/1P3p2/2P2r2/P3r1PK/3R4 b - -|f3c3 d6d7 c3e3 d7d8q|632|eg pr
49I7R|2r3k1/6p1/2p4p/pp6/2n1NP2/8/P1P3PP/4R1K1 b - -|c8e8 e4f6 g7f6 e1e8|632|da
4guZu|2kr2nr/p1p3pp/2pb4/8/8/2P5/PP1N1PPP/R1BR2K1 w - -|d2c4 d6h2 g1h2 d8d1|632|da
7wvxG|4rnrk/p1q2p1Q/3p1Pp1/1p1P4/2p1PR1R/1P4NP/P5P1/6K1 b - -|f8h7 h4h7 h8h7 f4h4|632|df m2
00EdH|r4rk1/pb3ppp/1p2p3/3q4/3N4/2PQ3P/PP3PP1/R4RK1 w - -|d3c2 d5g2|633|m1
00s8j|3r4/ppk5/2r5/5Q2/4p3/P7/5PPP/3R2K1 w - -|d1d8 c6c1 d8d1 c1d1|633|br m2
02li3|rn2k2r/ppq2pp1/2p1pnp1/8/4N3/P2P1B2/1PP2PP1/R1BQ1RbK w kq -|h1g1 c7h2|633|m1
0APU7|r7/ppp2kpp/3p4/2b2b2/3BR3/5Q2/PPP2PPP/RNq3K1 w - -|e4e1 c1e1|633|hg m1
0EBCo|rnb2rk1/pp1q3P/7Q/4pp2/8/2P2P2/PP4P1/R3K1NR b KQ -|g8h8 h6f8|633|hg m1
0OGu0|2r1kr2/R6p/p7/3RP3/8/8/P5PP/6K1 w - -|d5d7 c8c1 d7d1 c1d1|633|eg m2
0Qcj1|8/8/8/2p5/1kn5/4P3/2R1P1K1/8 w - -|e3e4 c4e3 g2f3 e3c2|633|fk
0UlGW|1n5r/p1p1k1pp/3p4/2b5/4n3/2p5/PP3PPP/RNB2RK1 w - -|f1e1 c5f2 g1f1 f2e1|633|fk
2CXvS|8/8/3kp1KR/1r6/7P/8/8/8 b - -|d6e5 h6h5 e5d4 h5b5|633|sk eg
6b9oS|rn3rk1/ppp1ppbp/6p1/3q4/4NP2/3P1Q1P/PPP3P1/R1B2RK1 b - -|b8c6 e4f6 e7f6 f3d5|633|da
00zxV|rn3k1r/pp2p2p/2p2np1/8/2B5/4q3/PQP3PP/RN3K1R b - -|f6e4 b2h8|634|hg m1
02e9J|2rr2k1/1q1nbppp/3pp3/1p2n3/1P1QPP2/4N1P1/PB2N1KP/2RR4 b - -|e5c6 d4g7|634|m1
08XzM|r1bqkb1r/p1p1pppp/8/1N1P4/Q1Pn4/8/PPn2PPP/R1BK1BNR b kq -|c2a1 b5d6|634|da m1
0Krgd|r1bqkb1r/pp1n1ppp/2p2p2/8/3PN3/8/PPP1QPPP/R3KBNR b KQkq -|g7g6 e4d6|634|da m1
1eOHo|2r5/4k1pR/4p1P1/pp1pPpK1/8/P7/5P2/8 b - -|e7f8 h7h8 f8e7 h8c8|634|sk eg
2qjH5|2kr3r/2qbp1b1/3p1p2/2pPpP2/1pP1N1B1/pP2P3/P1Q4P/R4RK1 w - -|g1f2 h8h2 f2f3 h2c2|634|sk
4BnUl|8/6pp/1k2p3/8/1P4PP/7r/5P2/1R2K3 w - -|h4h5 h3h1 e1d2 h1b1|634|sk eg
4Rvkd|2r5/8/1pk2p2/p2p2p1/1P4Pp/P1PKP2P/2R5/8 b - -|a5b4 c3b4 c6d7 c2c8|634|da eg
7i8hC|r2q3r/5k2/p4bp1/1p2nQ2/1P1pBB2/7P/P1P2PP1/R4RK1 w - -|e4d5 d8d5 f5f6 f7f6|634|tr hg
01d9E|2bR2k1/2q3pp/5p2/1pb1pN2/2p1P1Q1/2P3P1/1P3PBP/6K1 b - -|c7d8 g4g7|635|m1
0LaqH|8/5k2/1p3p2/4pKp1/P3P2r/5P2/r7/R5R1 w - -|a1a2 h4f4|635|eg m1
0g91T|2N3k1/8/p2P2p1/2P1q1p1/5rPp/5p1P/1P3Q2/6K1 b - -|e5d5 c8e7 g8g7 e7d5|635|fk
0iL3J|1r4k1/3P1ppp/2p5/p4n2/1p3P2/8/PPP3PP/2K1R3 b - -|b8d8 e1e8 d8e8 d7e8q|635|pr m2
1Sn0o|8/6R1/2k5/6p1/8/3p1p1P/5P1P/6K1 w - -|g1f1 d3d2 g7e7 d2d1q|635|eg pr
3mYIC|rn1q1r1k/ppp3pp/3b1p2/3Q4/6N1/1n6/PPP2PPP/R1B2RK1 w - -|a2b3 d6h2 g4h2 d8d5|635|da
5Bbuh|8/pr3k2/7R/3K3p/1p3P2/8/P7/8 b - -|a7a5 h6h7 f7f6 h7b7|635|sk eg
00ax2|r1b2q1k/1pp3p1/1b1p3p/1p5Q/P1P1Bp2/3P4/6PP/5R1K b - -|f8f6 h5e8 f6f8 e8f8|636|m2
01VEo|r3k2r/pp3pp1/2pqpn2/2N3p1/2P5/8/PPP1QPPP/R4RK1 w kq -|c5b7 d6h2|636|m1
02aO5|r3kbnr/pp3pp1/2p1p3/7q/2P3p1/2N3P1/PP2BP2/R1BQ1RK1 w kq -|e2g4 h5h1|636|m1
0Apvi|6rk/p3Q1Np/1p6/8/2p1P2r/P7/1P2PPR1/5K2 w - -|g7f5 h4h1 g2g1 h1g1|636|m2
0Kdnc|6r1/p1p2p1r/4k3/8/3RP3/1P4P1/P1P2P2/R5K1 w - -|g1f1 h7h1 f1e2 h1a1|636|sk eg
0LmWG|5r1k/4q2n/p2p4/1p1B3Q/4P3/P3b3/1PP3PP/5RK1 w - -|g1h1 f8f1|636|br hg m1
0XrEY|5rk1/1p3ppp/p3p3/4P3/Pn1P2P1/5N2/1P3K1P/R7 w - -|a1c1 b4d3 f2e3 d3c1|636|fk
1UBrr|3r3k/6pp/8/8/p1P1q1P1/Pp3Q1P/1P2p3/1K2R3 w - -|f3e4 d8d1 e1d1 e2d1q|636|pr m2
3WndR|8/5R2/6p1/6k1/1KP5/7P/8/6r1 w - -|f7b7 g1b1 b4c5 b1b7|636|sk eg
3i9GD|8/1bpn3p/3k4/1P2p1p1/2K1Pp2/1B3P2/5BPP/8 b - -|d7f8 f2c5 d6d7 c5f8|636|sk
4IetI|8/5K1k/6Pp/8/2p1q3/7P/2bp4/8 b - -|h7h8 g6g7 h8h7 g7g8q|636|pr m2
5Dum8|3r2k1/pp1r1pp1/2p1n2p/4P3/6P1/3B4/PP1R1PPK/3R4 b - -|e6f4 d3h7 g8h7 d2d7|636|da
01vyt|2kr2r1/ppp2pqp/2n1b3/2N5/2pp4/5N2/PPP1QPPP/R4RK1 w - -|c5e6 g7g2|637|m1
02bsO|1kr5/ppQ4b/8/8/3P4/3q3P/PP4P1/K1R2R2 b - -|c8c7 f1f8 c7c8 c1c8|637|m2
05EXs|2r1Q2k/1br3bp/3p2p1/1p1P1q2/1P6/1B6/1B4PP/1R2R1K1 b - -|c8e8 e1e8 f5f8 e8f8|637|pn m2
0IVhK|4r1k1/p4ppp/2pp4/3p4/P2P3N/1P2P3/2bN2PP/2Rn1K2 w - -|c1c2 d1e3 f1g1 e3c2|637|fk
0MIU4|1r6/1kp5/3p3Q/1p6/3q4/1P3P2/P4nPP/3R1R1K w - -|f1f2 d4d1 f2f1 d1f1|637|hg m2
0WDig|8/8/5kp1/R6p/5P1P/6r1/p3K3/8 w - -|a5a2 g3g2 e2e3 g2a2|637|sk eg
0X02H|3r2k1/5p1p/6p1/2QB4/7P/6P1/4qP1K/8 b - -|e2e5 d5f7 g8f7 c5e5|637|da
1Hj77|6r1/3b1k1p/p1p1pp2/P2p4/NP1P1P2/8/7P/R3K1rR w KQ -|h1g1 g8g1 e1f2 g1a1|637|sk
21I4v|r7/ppp4p/3pk1r1/2b5/4P3/2BP1n1q/PPP2PRP/R4Q1K b - -|a8g8 g2g6 h7g6 f1h3|637|da
23LFj|8/3k1p2/PKn5/6p1/3N4/8/8/8 b - -|c6d4 a6a7 d4e6 a7a8q|637|eg pr
2FQV1|2kr4/3r3p/1b6/1p3pp1/1Pp1p3/2P2PP1/2BPK1P1/R1B5 b - -|d8e8 a1a8 c8c7 a8e8|637|sk
43WO9|4rQ1k/p2qP1pp/1p1P1p2/8/8/2r2P2/PP4PP/3R2K1 b - -|e8f8 e7f8q|637|pr m1
47MC1|8/8/2k1bp2/1p2p1p1/1P2P1P1/3KNP2/8/8 w - -|e3f1 e6c4 d3d2 c4f1|637|sk
4ZCH6|8/P4k2/6p1/4P3/8/8/5K1R/r7 b - -|a1a7 h2h7 f7e6 h7a7|637|sk eg
5qoYj|2R2rk1/5p1b/3p1Ppp/p7/P1R3P1/7P/1PP3K1/2r5 b - -|g6g5 c8f8 g8f8 c4c8|637|df m2
009bn|2kr2r1/ppb2ppp/3qbn2/2Np2B1/P7/2P2Q1P/1PB2PP1/R4RK1 w - -|c5e6 d6h2|638|m1
025Et|2r3k1/1Q3ppp/8/8/4B3/2q1P3/r3RPPP/4R1K1 w - -|e2a2 c3e1|638|hg m1
0Kygw|6r1/1p3k2/pPp1p2p/P1Pp1pP1/3P1P1b/4B2P/R3K3/8 w - -|g5h6 g8g2 e2d3 g2a2|638|sk
3Bykf|r4k2/7R/p4p2/Pp2pp1p/1P5P/4K1P1/6P1/8 b - -|a8c8 h7h8 f8g7 h8c8|638|sk eg
4LHEC|7k/1p1B2pp/3rP3/p7/P7/6P1/1P5P/4n1K1 b - -|h8g8 e6e7 g8f7 e7e8q|638|pr
558iq|6k1/pp2r2p/2b2QNB/8/8/1P6/6qP/6RK w - -|g1g2 e7e1 f6f1 e1f1|638|pn m2
6Pvrq|5bk1/pQ3pp1/4p1p1/3pP1N1/P2P4/7P/1P4P1/1q3n1K b - -|b1e1 b7f7 g8h8 f7f8|638|df m2
00vZg|5rk1/1b4pp/4B3/2Qp4/2r1p3/6P1/4qP1P/2B2RK1 b - -|g8h8 c5f8|639|hg m1
02Bm1|3r4/p1p2pk1/1p3p1p/5P2/2N2bP1/1B5P/PPP5/1K3R2 w - -|f1f4 d8d1|639|br m1
0QF6F|1r3rk1/2pQqp1p/5pp1/2bP4/2p1N3/8/PP3PPP/2KR1BNR b - -|e7d7 e4f6 g8g7 f6d7|639|fk
0YL9x|5rk1/pp4p1/6Np/1P1b4/P3p3/3p3P/3R1PP1/6K1 b - -|f8c8 g6e7 g8f7 e7c8|639|fk
1ne0D|rn3rk1/pp3Npp/2p5/4pb2/2B5/2PR4/PPP2PPP/2K4R b - -|f8f7 d3d8|639|pn m1
2Fqgm|8/4k3/5R2/pp2Pp2/5K2/1r3N2/8/8 w - -|f4f5 b3f3 f5e4 f3f6|639|df hg
0585O|k5r1/ppQ2p1p/2p3q1/1P1p4/4r3/4P1PP/P4P2/R1R3K1 b - -|c6b5 c7c8 g8c8 c1c8|640|br m2
0RHPN|8/pp2kr2/4p3/6P1/8/1P3PK1/P2B4/8 b - -|f7f8 d2b4 e7d7 b4f8|640|sk
0sCy1|2k1r3/pppq1ppp/2n3n1/P2p4/1P1P4/2PB1P2/2QB1P1P/R5K1 b - -|d7h3 d3f5 h3f5 c2f5|640|fk
0tmF3|3k4/2bB2N1/2Pp1p2/4p1p1/4P1Pp/2r4P/5PK1/8 b - -|c3c4 g7e6 d8e7 e6c7|640|df
1UkQA|8/8/7n/3Pk1KP/8/8/8/8 b - -|h6f7 g5g6 f7d6 h5h6|640|dm eg
2a4TL|7R/8/4kp2/r6p/8/5K2/8/8 b - -|e6f5 h8h5 f5e6 h5a5|640|sk eg
2btTX|8/7k/p2r1ppP/3B4/1P3b2/8/P7/1K1R4 b - -|f4h6 d5g8 h7g8 d1d6|640|da
41G5d|8/8/8/8/8/4k3/1r3pK1/5R2 b - -|e3e2 f1f2 e2e3 f2b2|640|sk eg
4T9N7|3r2k1/p1pP1r1p/1p4p1/nQ1B1p2/8/P3P1PP/5P2/q1B2RK1 b - -|a1e5 d5f7 g8f7 b5e5|640|da
4VSWZ|8/8/8/8/8/6bk/5p2/3RrK2 w - -|d1e1 f2e1q|640|pr m1
5KQWL|8/5bk1/2r3p1/4P2p/3K1Q2/6P1/8/8 w - -|d4e4 c6c4 e4d3 c4f4|640|sk
6mw4Z|8/7k/p5r1/8/1Pp2p2/Pb1p1P2/3Q3q/5R1K w - -|d2h2 g6h6 h2h6 h7h6|640|dm pn
069SD|8/8/5p2/2kr2p1/R6p/p1Pp1P1P/P2K1P2/8 b - -|d5f5 a4a5 c5d6 a5f5|641|sk eg
06d9V|4R1rk/5Qpp/2pq4/1p6/p7/6PP/5P1K/2q5 b - -|g8e8 f7e8 d6f8 e8f8|641|m2
07gVt|8/ppQ3qk/3p2pp/4n3/8/1P6/P7/4R1K1 w - -|c7d6 e5f3 g1f2 f3e1|641|fk
0GSjb|8/1k1N4/5r2/1K6/2P5/8/8/8 b - -|f6e6 d7c5 b7c8 c5e6|641|fk
0ikls|8/5k1p/5P2/8/1ppn4/6KP/P4R2/8 w - -|f2f4 d4e2 g3f2 e2f4|641|fk
0j6Mp|8/kp5p/p4R2/3p4/PP1NbK2/2P4P/8/2r5 w - -|f6f7 c1f1 f4e5 f1f7|641|sk
1Pjbe|5Rk1/p1rP1ppp/b7/8/7P/2P2B2/PP3KP1/8 b - -|g8f8 d7d8q|641|pr m1
1qgS6|2k3r1/R6p/2pp4/8/4P3/1P2n1P1/P1P4P/7K b - -|h7h5 a7a8 c8c7 a8g8|641|sk
31aBt|3r2k1/P4ppp/1P2p3/8/8/8/2p2PPP/r3R1K1 w - -|e1a1 d8d1 a1d1 c2d1q|641|eg pr br m2
4UnHU|b2r2k1/5pp1/p3p2p/1p6/8/2PB2P1/PP3P1P/3R2K1 b - -|a8f3 d3h7 g8h7 d1d8|641|da
4zYzp|rnb1k2r/pp3ppp/2pq4/8/8/2PB1P2/P1P1N1PP/R2Q1RK1 b kq -|e8g8 d3h7 g8h7 d1d6|641|da
57wKQ|r4k2/5p1R/p3b2p/8/2p1N3/2K5/PP3P1P/8 b - -|e6f5 h7h8 f8e7 h8a8|641|sk
00dYE|7R/pp1n1p2/1kp1p3/3p4/5P2/2N1q3/PPP4Q/2K5 w - -|c1b1 e3e1 c3d1 e1d1|642|m2
0kQoW|1rb3k1/1pNr1ppp/p4n2/8/8/3B4/PPP2PPP/2KR3R w - -|d3f5 d7d1 h1d1 c8f5|642|da
0uRrR|5k2/6p1/1N5p/r7/p1Bp4/Pp4P1/1PnK1P1P/8 b - -|a5c5 b6d7 f8e7 d7c5|642|fk
0uYyq|4k3/5ppp/P1p1p3/8/2p5/4n3/6rP/R6K b - -|c4c3 a6a7 g2d2 a7a8q|642|pr
1zquZ|8/8/6k1/6P1/rpK5/6R1/8/8 w - -|c4b3 a4a3 b3b4 a3g3|642|sk eg
3HA0l|7r/1p4k1/p1p5/3p4/3Pp1p1/1P2P1P1/1P3PK1/R7 w - -|g2f1 h8h1 f1e2 h1a1|642|sk eg
3o53L|8/4r1p1/5pP1/1p1k1P2/8/1KP5/4p3/4R3 b - -|d5e4 e1e2 e4f5 e2e7|642|sk eg
45qoR|5rk1/p5pp/4p1p1/8/8/P1r1P2P/5PP1/R3K2R w KQ -|a1a2 c3c1 e1e2 c1h1|642|sk eg
4u2yz|2r3k1/6p1/5p1p/p1PR4/2Q5/5P1P/6PK/4q3 b - -|e1e6 d5d8 c8d8 c4e6|642|da
4uKJh|8/6pk/p3rp1p/1p2p3/6P1/2PR3P/PP3PK1/8 w - -|g2f3 e5e4 f3e2 e4d3|642|da eg fk
6O0Mn|4r1k1/1p3pp1/2b4p/p7/3PqN2/4R2P/1P1Q1PP1/6K1 b - -|e4f4 e3e8 c6e8 d2f4|642|da
01cFH|8/8/p7/5p1P/4p3/4k3/6P1/3K4 b - -|e3f4 h5h6 f4e5 h6h7|643|eg
0H6Y1|8/7p/p3N1pk/1p3p2/2p5/P2n3P/6P1/4R2K w - -|e1d1 d3f2 h1g1 f2d1|643|fk
0nJhe|8/2kP1p2/5bp1/3R3p/P5n1/8/2K3PP/8 w - -|h2h3 g4e3 c2d3 e3d5|643|fk
0nfho|8/5N2/7p/1k1r2p1/2p5/4B3/2K2P2/8 b - -|d5f5 f7d6 b5c6 d6f5|643|fk
1JBCv|5bQk/2r1p2p/5np1/2P1Nq2/3B4/5PP1/4P2P/3R2K1 b - -|f6g8 e5f7|643|da m1
2GrRm|8/5kp1/3b3p/3P3r/8/4N3/5PP1/3R1K2 w - -|d1c1 h5h1 f1e2 h1c1|643|sk
6cbPe|8/8/6p1/3p2P1/k2P4/p7/RnK5/8 w - -|a2b2 a3b2 c2b2 a4b4|643|dm
6y5Ip|rnb1k2r/ppppqppp/8/4n3/1bP5/1P4P1/P2NPP1P/R1BQKBNR w KQkq -|g1f3 e5f3|643|pn m1
00Hfa|6k1/5ppp/5Bq1/8/p3R3/P6P/2r2QB1/R5K1 b - -|c2f2 e4e8|644|m1
027QL|r2q1rk1/5ppp/4pb2/p7/1p1PQ1P1/2PB3P/PP3P2/2KR3R b - -|b4c3 e4h7|644|m1
02vv4|r3r1k1/p2R1ppp/2N5/4P3/5n2/8/PP3P1P/R5K1 w - -|a1c1 f4e2 g1f1 e2c1|644|fk
08Gmj|R7/5p2/6kp/P1p3p1/6n1/2BP2P1/1Pr3P1/6K1 w - -|a5a6 c2c1 c3e1 c1e1|644|m2
0Ads7|b1r5/5RR1/p6k/1p4N1/1b1p4/4P1P1/5P2/6K1 w - -|e3d4 c8c1 g1h2 c1h1|644|m2
0DHuf|8/6k1/1p4n1/p1p1Pp2/P1Pp4/3P4/1P2K3/7R w - -|h1h5 g6f4 e2d2 f4h5|644|fk
0DTOh|3r1rk1/3R1p2/p2nN1pq/3p3p/P7/5Q2/1P3PPP/2R3K1 w - -|e6d8 h6c1 f3d1 c1d1|644|br hg m2
0E4MT|2Nr2k1/5pp1/4n2p/p1pR4/Pp6/4P1P1/1P6/1KR5 b - -|d8d5 c8e7 g8f8 e7d5|644|fk
140mX|r4r2/2p2kpp/3p4/3PpP2/1p4P1/7P/1PP5/2K1R2R w - -|e1e4 a8a1 c1d2 a1h1|644|sk eg
5zS5t|8/8/1P6/8/5p2/R3p3/2P2k2/3K4 w - -|b6b7 e3e2 d1c1 e2e1q|644|df eg pr
67iEc|3r2k1/5p1p/3n1Pp1/p1pB4/6P1/P7/1P1R3P/6K1 b - -|d6b5 d5f7 g8f7 d2d8|644|da
02ARe|rq3rk1/2p2ppp/4pn2/p2pP3/b7/1PP1P1P1/P1QN1PP1/2KR3R b - -|f6d7 c2h7|645|m1
04s0y|r4r2/p1qp1Nb1/npp1p2k/4P1Np/2PPB1PP/8/PP3P2/R4RK1 b - -|f8f7 g5f7|645|hg m1
0CDiI|8/4kp2/2B3p1/2b4p/P4P1P/1nN3K1/8/8 b - -|c5b4 c3d5 e7d6 d5b4|645|fk
14wHC|r5k1/ppp1q1pp/8/2bb4/6Q1/P1N5/1PP2rPP/R1B2RK1 w - -|f1f2 e7e1|645|pn m1
1tBZJ|8/2k2P2/8/2p5/3p1K2/3P4/2r5/8 w - -|f7f8q c2f2 f4e5 f2f8|645|sk
05Lw3|3b2k1/p4pp1/2p5/1p2r3/2q2B2/2N5/PPB3P1/3Q3K b - -|c4f4 d1d8 e5e8 d8e8|646|hg m2
0AJb3|2kr2r1/7p/1p3p2/2b1p2p/4q3/8/PPP2PPP/R1B1R1K1 w - -|e1e4 d8d1 e4e1 d1e1|646|m2
0JZd5|4R3/P7/5K1p/7k/6p1/6P1/r4P2/8 b - -|a2a7 e8e5|646|eg m1
0JjQM|8/K4k2/1p5p/5p1P/1P1P4/P1P5/8/8 w - -|a7a8 f5f4 a8b7 f4f3|646|eg
0wDL7|3B4/8/3R1pk1/6p1/8/6n1/4K3/8 w - -|e2f2 g3e4 f2f3 e4d6|646|fk
1zDkn|8/2r2k2/6p1/4p2p/P5PR/8/2n2P1P/6K1 b - -|h5g4 h4h7 f7e6 h7c7|646|sk
1zPk6|3rk3/pp2bpp1/2R3p1/1B1Q4/3P4/4P3/PP3PPq/4K3 b - -|d8d5 c6c8|646|da m1
02qe6|r5k1/pp3ppp/2n1r3/8/8/2N1qB2/PPQ3PP/R4K1R w - -|a1e1 e3e1|647|m1
0ExsA|r7/p5k1/2p1p3/3p1pp1/3P4/1P2PPn1/PB4P1/5RK1 w - -|f1c1 g3e2 g1f1 e2c1|647|fk
0ni5G|7b/1p6/8/4p1p1/1k2P1P1/2p1N3/P1K3P1/8 b - -|h8f6 e3d5 b4c4 d5f6|647|fk
0qOmG|8/p3k1p1/4p2p/8/2B2P2/P4K1P/6P1/1n6 w - -|a3a4 b1d2 f3e3 d2c4|647|fk
0su2b|8/8/5pnp/7k/p1p5/P4K2/2Q5/8 w - -|c2c4 g6e5 f3f2 e5c4|647|fk
2kCSK|3rk3/6p1/p2Ppp2/1p6/4K3/6P1/PPP4P/3R4 w - -|e4d4 d8d6 d4e3 d6d1|647|sk eg
5xdjy|8/5p2/4b1p1/5k1p/5P1P/5NK1/8/8 b - -|f7f6 f3d4 f5e4 d4e6|647|df
8liNt|3rb1k1/1q5p/5pp1/1pbPp3/2p1P3/2P2NBP/Q4PP1/R5K1 b - -|d8a8 a2a8 b7a8 a1a8|647|pn
00f0m|7k/5r2/3p2p1/3Nb1qp/4P3/1P3Q1P/r5P1/5R1K w - -|f3f7 g5g2|648|m1
09TPs|4r3/p4kp1/1p2qp1p/2p5/P2p3P/1P1P1R2/2P2PP1/3Q1K2 b - -|e6g4 f3f6 f7f6 d1g4|648|da
13US2|8/1R6/1p2p3/p1p2k2/2P2r2/1P1K4/P7/8 b - -|f4f2 b7f7 f5g6 f7f2|648|sk eg
18M36|6k1/1p3p1p/6b1/1N2p1p1/2P3P1/8/rPP4P/2K2R2 w - -|b5d6 a2a1 c1d2 a1f1|648|sk
1cIuW|8/1r3pk1/p2b2pp/3Pp3/2p5/2P4P/P4PP1/2BR2K1 b - -|b7b1 c1h6 g7h6 d1b1|648|da
3ah9C|3r4/5R1p/pk1B2p1/8/b7/8/P1p2PPP/2R3K1 w - -|d6g3 d8d1 c1d1 c2d1q|648|pr br m2
4C5w9|r1N3k1/p1P2ppp/1p2p3/8/Pn5P/6P1/5P2/3R1K2 b - -|a8c8 d1d8 c8d8 c7d8q|648|pr br m2
4eBBi|rnbqkb1r/pp2pppp/5n2/1Np5/Q1Pp4/5N2/PP1PPPPP/R1B1KB1R b KQkq -|a7a6 b5c7|648|da m1
6piPE|8/1p6/p7/k5K1/8/7P/6P1/8 b - -|a5b6 h3h4 b6c5 h4h5|648|dm eg
00CpR|4r1k1/B7/2p2pK1/3n3p/8/1Q3PP1/P6r/8 b - -|e8e5 b3b8 e5e8 b8e8|649|m2
0uSyK|8/5kp1/2r1pn1p/p3p3/1P6/3N1P2/P5PP/4R1K1 b - -|a5b4 d3e5 f7e8 e5c6|649|fk
13tKX|r5k1/p1p1qpp1/6bp/3Bp3/4P3/4BP2/PP1R2PP/3R2K1 b - -|a8d8 d5f7 g6f7 d2d8|649|da
2aY9N|r1bq1rk1/4bppp/1pp1pB2/p2n4/3PN3/3Q1N2/PPB2PPP/R4RK1 b - -|d5f6 e4f6 g7f6 d3h7|649|da m2
4GRl1|3r2k1/pQ1P1ppp/1pq5/2r5/8/7P/6P1/3RR2K b - -|c6b7 e1e8 d8e8 d7e8q|649|pr m2
4Rzvp|3r2k1/p2r1pp1/1p4q1/2p5/2P3P1/3PR1R1/PP1Q4/6K1 b - -|g6g5 e3e8 d8e8 d2g5|649|da
4breR|2n5/2k4p/1p3pp1/1B2p3/1P2P3/3K1P1P/6P1/8 w - -|d3c4 c8d6 c4d5 d6b5|649|df
5dAbY|1Q4k1/p4p2/6pp/8/b1P5/r1Bq3P/5PP1/2K4R b - -|a4e8 b8e8 g8h7 e8f7|649|df hg m2
06GSW|r2qr1k1/ppp1bpp1/1n2b2p/4p3/3BQ3/P1NB3P/1PP2PP1/R4RK1 b - -|e5d4 e4h7 g8f8 h7h8|650|m2
0Yl0V|8/8/2p5/3kqQ2/8/p6P/6P1/6K1 w - -|f5d3 e5d4 d3d4 d5d4|650|eg
008GK|1k1r4/ppp3p1/8/1P5p/8/P3n2P/2P1r1P1/B3NRK1 b - -|d8d1 f1f8 d1d8 f8d8|651|br m2
016aw|6k1/4pp2/3p2p1/8/1P1QP2p/5Pqb/6r1/2R2BK1 w - -|f1g2 g3g2|651|m1
09PmX|r1b1r1k1/pp3pp1/7p/3p4/2pP1n2/2N1qP2/PPQ1N1PP/R3R2K w - -|e2f4 e3e1 a1e1 e8e1|651|br m2
0HlXo|r1b2rk1/1p3pb1/p2p2p1/3P4/B3PB1p/2N4n/PP3nPP/RQ3RNK w - -|f1f2 h3f2|651|hg m1
0K9d0|3n4/6p1/p3P3/1p1P4/2p1k2p/7P/PP3P2/5K2 b - -|e4d5 e6e7 d8c6 e7e8q|651|eg pr
0LMJ4|2kr3r/Qpp4p/1R2p3/8/3q4/8/PP4PP/2R3K1 w - -|g1h1 d4d1 c1d1 d8d1|651|br m2
0NZNb|8/r4kpp/2n1pp2/2Nn4/3PP3/1R6/5PPP/6K1 w - -|e4d5 a7a1 b3b1 a1b1|651|br m2
0T3yB|rn3r1k/5pqp/1p1Qp3/1Pp2p2/5P2/4P1R1/4N1PP/3R2K1 b - -|g7f6 d6f8|651|hg m1
0gufK|3qr1k1/1bp2ppp/1p6/n2p2NP/Q2P4/2N1P3/1P3P2/4KB1R b K -|d8g5 a4e8|651|hg m1
1ZWFh|8/1p4pk/p6p/1bN5/8/2P5/PP2p1PP/4RrK1 w - -|e1f1 e2f1q|651|pr m1
1xN8I|8/8/P7/1K6/1P6/8/1R1rkp2/8 w - -|b2d2 e2d2 b5b6 f2f1q|651|pr
22PsY|5k2/8/1r2BKP1/8/5P2/8/1p6/8 b - -|b2b1q g6g7 f8e8 g7g8q|651|df pr m2
3YrKa|8/p7/1p4P1/3p4/P1pP4/6K1/2k5/8 b - -|c2d3 g6g7 c4c3 g7g8q|651|eg pr
02psu|r7/8/7R/6PK/7P/6k1/8/8 w - -|g5g6 a8a5|652|eg m1
06emG|8/pB3k1p/6p1/1P6/P4PP1/7P/7K/2r5 b - -|c1c4 b7d5 f7e7 d5c4|652|fk
07f30|r5kr/p4ppp/2pQpq2/8/4p1PP/8/PPP2P2/2KR3R b - -|f6f2 d6d8 a8d8 d1d8|652|br m2
0OAzL|2Q5/4kpp1/1q2p3/r2p2N1/3P4/8/5PPP/R5K1 w - -|a1a5 b6b1 c8c1 b1c1|652|br m2
1I94t|8/8/8/1p2p1k1/4P3/5PP1/rp6/1R3K2 w - -|f1e1 a2a1 e1d2 a1b1|652|pn eg
02wRL|r4rk1/pb3p1p/2q2bp1/2p5/N2p4/1P1B4/P1P2PPP/1R1QR1K1 w - -|d3c4 c6g2|653|m1
03QPG|3q1rk1/5ppp/3rp3/p1pp3N/4n1Q1/P1P1P3/1P3PPP/R4RK1 b - -|f7f5 g4g7|653|m1
04Fjm|6k1/p4pp1/P1p4p/3n4/8/1PrB3P/2P2KP1/4R3 b - -|d5b4 e1e8|653|m1
09XkY|4r1k1/5pbp/p2p2p1/2pBqb2/4N3/1P3Q2/P1P2PPP/2R3K1 w - -|e4g5 e5e1 c1e1 e8e1|653|br m2
0CTua|8/8/8/3N1K2/p7/1k6/8/8 w - -|f5e4 a4a3 e4d3 a3a2|653|eg
0CmRU|3b4/8/3p1k1p/3n3P/P3R3/8/1P6/1K6 w - -|b2b4 d5c3 b1c2 c3e4|653|fk
0PFge|r1b1r1k1/p3qppp/1p6/2n5/8/8/PPQ1BPPP/R1BR2K1 w - -|e2f3 e7e1 d1e1 e8e1|653|br m2
4TIUy|2r2k2/1p6/p3bp2/3p2p1/3P2Pp/2N1K2P/PP6/2R5 b - -|f8e7 c3d5 e6d5 c1c8|653|df da
05zfA|r1b1r1k1/pp2npp1/1q5p/3Q4/3P4/2PB1N2/PP3KPP/R1B1R3 b - -|e7d5 e1e8|654|hg m1
07roS|8/8/1pp5/2kn4/6R1/2P5/P1K5/8 w - -|a2a4 d5e3 c2d2 e3g4|654|fk
2eMfN|8/6pk/6p1/4p3/4P3/5P1P/2rp2PK/3R4 w - -|h2g1 c2c1 g1f2 c1d1|654|pn eg
4d1xv|8/8/1p3pk1/1P4p1/5q2/5R2/6K1/5B2 b - -|f4e4 f1d3 f6f5 d3e4|654|pn
4vD8I|8/8/p3kP2/1p2n3/1P3K1B/P7/8/8 w - -|f4g5 e5f3 g5f4 f3h4|654|df
04Ewo|2r1k2r/pp2pp1p/1q1p1b2/3b4/4P3/8/PPPQ1PPP/1K1R1B1R w k -|e4d5 b6b2|655|m1
05gec|5r1k/5pb1/p2pqN1Q/1r4R1/p1p1P1R1/6PP/6PK/8 b - -|g7h6 g5g8 f8g8 g4g8|655|m2
0ASS7|1R5k/3R3p/p4r2/4r3/3K4/5pPP/P1q5/8 b - -|e5e8 b8e8 f6f8 e8f8|655|hg m2
0HhPI|2q1r1k1/1r1nbppp/2p1p3/p1Pp4/N2P1B2/P2QP2P/5PP1/RR4K1 w - -|d3a6 b7b1 a1b1 c8a6|655|da
0Jj8X|4r1k1/pp1R1ppp/2p2b2/8/5B2/6P1/PPP2PKP/8 b - -|e8e7 d7d8 e7e8 d8e8|655|br m2
0KgrX|6k1/pP6/5KP1/8/8/6r1/7p/8 b - -|g3a3 b7b8q|655|pr m1
0QujT|5r1k/p5pp/1p4p1/2p3P1/2P2Q2/P7/6K1/3R4 b - -|f8f4 d1d8 f4f8 d8f8|655|eg br m2
0SsBB|8/5kp1/4p2p/P4p2/3P1P2/4RP2/1rr4P/5KR1 w - -|e3e1 c2f2|655|eg m1
0yNlf|8/8/3P1R2/4k3/8/6pK/6P1/3r4 w - -|f6h6 d1h1 h3g3 h1h6|655|sk eg
1JiDO|8/8/2b3k1/p1P4p/4pP2/P5KP/6B1/8 w - -|g3f2 e4e3 f2e3 c6g2|655|df da eg
1YSFk|8/8/8/8/5K2/4pR2/4r1kP/8 w - -|h2h4 e2f2 f4e3 f2f3|655|pn eg
3C1wD|8/p7/1p1kPp1P/1P1p1P2/2pK4/2P3p1/P7/8 w - -|h6h7 g3g2 d4e3 g2g1q|655|eg pr
01bbw|4R3/8/2n3pp/pp6/1k6/1P1P3P/P3KP2/8 w - -|e8e6 c6d4 e2e3 d4e6|656|fk
03zzT|3r1rk1/pp1bqpp1/4p2p/4P3/3p4/2PQ2P1/P1B2PP1/3R1RK1 b - -|d4c3 d3h7|656|m1
04Vkq|8/5k1p/6p1/p3p3/K7/2P3P1/1P5P/8 w - -|a4a5 e5e4 a5b4 e4e3|656|eg
09k30|8/4kpp1/2p1p3/1qP3P1/1n6/1Q3P2/1PP5/1K1R4 w - -|d1d4 b5f1 d4d1 f1d1|656|m2
0Jx1O|r1b3kr/ppp1Bppp/5n2/4R3/2q2P2/2P5/P5PP/RN1Q3K b - -|f6g4 d1d8|656|br m1
2DeNy|5kr1/Rp3p1p/2p2p2/5b2/2Bp4/7P/PP3PP1/6K1 b - -|f5h3 a7a8 f8e7 a8g8|656|sk df
02x56|r4rk1/p3pp1p/b1p3pQ/3p4/8/2P4R/Pq3PPP/RN4K1 b - -|b2a1 h6h7|657|m1
07BzL|r1bqR1k1/1pp2pp1/p1np1n1p/1N6/8/3B4/PPP1QPPP/4R1K1 b - -|f6e8 e2e8 d8e8 e1e8|657|m2
07sC5|rk6/pr3ppp/3R4/1p1p4/2pP4/2P1P3/5PPP/R4K2 b - -|a7a5 d6d8 b8c7 d8a8|657|sk df eg
0DLle|rn1q1k1r/4ppb1/1Q4p1/p2pPnBp/3P4/5N2/PP1N1PPP/2R1K2R b K -|d8b6 c1c8 b6d8 c8d8|657|m2
0KFo9|8/8/8/5K1p/7P/5k2/8/8 b - -|f3g3 f5g5 g3f3 g5h5|657|eg
0QO6N|2r3k1/5pp1/pPr1p2p/P2bB3/3Pp3/4P3/5PPP/R1R3K1 w - -|b6b7 c6c1 a1c1 c8c1|657|br m2
0TbnO|r1b1R1k1/ppp2qpp/1n3b2/7Q/3P4/2N5/PPP3PP/5RK1 b - -|f7e8 h5e8|657|hg m1
0XFXH|8/8/8/3p1k2/1KpP1n2/2P2N2/8/8 w - -|f3e5 f4d3 b4b5 d3e5|657|eg
10nsG|r1b1k2r/1p2q2p/p4np1/2p1n3/2B5/1PP2Q2/P2P1PP1/RNB1R1K1 w kq -|d2d4 e5f3 g2f3 e7e1|657|da
1WhlN|r5k1/1p2P1pp/2p3b1/2Pp4/5Q2/3q4/6PP/5RK1 b - -|a8e8 f4f8 e8f8 e7f8q|657|pr m2
004yJ|r4rk1/1bp2ppp/p1q1pn2/2P5/8/3B1N2/P1P1QPPP/R4RK1 w - -|f3e5 c6g2|658|m1
02rBP|6k1/2N2ppp/5n2/Q3p3/4Pn2/5P1P/2R3PK/1q6 b - -|b1c2 a5a8 f6e8 a8e8|658|m2
06Ocz|8/8/2p1k2p/p1Pn2p1/3PB3/1K4PP/8/8 w - -|b3a4 d5c3 a4b3 c3e4|658|fk
07vQr|r5k1/5p1p/1p1P1B2/2n2N2/p1r1b3/P7/4R1PP/4R1K1 b - -|e4f5 e2e8 a8e8 e1e8|658|m2
085AY|8/4k3/8/p5rp/R7/3KP3/P7/8 w - -|d3e4 g5g4 e4f3 g4a4|658|sk eg
08y6B|8/6pp/4bp2/p7/8/2k5/P3N1PP/3K4 b - -|c3d3 e2f4 d3e4 f4e6|658|fk
0AJ7R|r2q2k1/1p1n1pp1/p2pr1n1/3Np2Q/2P5/7R/PP3PPP/R5K1 b - -|g8f8 h5h8 g6h8 h3h8|658|m2
0Fkc1|2r3k1/4qp1p/p5p1/1p1p4/3P4/P7/1P3PPP/1B2R1K1 w - -|e1e7 c8c1 e7e1 c1e1|658|br fk m2
2xFmT|7Q/5Pk1/1r6/5BK1/8/8/8/8 b - -|g7h8 f7f8q|658|pr m1
64DXd|n7/P7/2K2p2/8/5k2/5P2/8/8 b - -|f4f3 c6b7 f6f5 b7a8|658|tr eg
021cG|5rk1/2p2p2/ppB1p1p1/4n3/1PP3q1/P1Q4R/5PPP/3R2K1 w - -|c3e5 g4d1 e5e1 d1e1|659|hg m2
02IX7|2R5/8/3k2p1/5p1p/4b2P/1K4P1/8/8 w - -|c8g8 e4d5 b3c3 d5g8|659|fk
03dw0|8/8/P7/6k1/1R6/6p1/r5P1/6K1 w - -|b4b3 a2a1 b3b1 a1b1|659|eg m2
07eFC|6k1/4bpp1/2p1q3/p3P3/4Q2p/P2B1P2/5P2/4K3 b - -|h4h3 e4h7 g8f8 h7h8|659|m2
0822d|6k1/2q2p2/4p2p/pB1pP1p1/P2P2Pn/7P/2pQ1P2/2N3K1 w - -|b5d3 h4f3 g1g2 f3d2|659|fk
09RfR|4r1k1/pp5p/4r3/b7/8/6N1/P2R1PPP/2R2K2 w - -|d2c2 e6e1 c1e1 e8e1|659|m2
09pP7|5rk1/p5pp/1pN2p2/8/1P6/8/P4PPP/5K2 b - -|f8c8 c6e7 g8f7 e7c8|659|fk
0DNcn|4r2k/2p3p1/3b3p/8/Q2P4/2P5/P3rPPP/R5K1 w - -|c3c4 e2e1 a1e1 e8e1|659|m2
0IPav|3r2k1/5ppp/8/p3p3/P1Q5/4B3/5PPP/1q2NK2 b - -|d8d1 c4c8 d1d8 c8d8|659|br m2
0JN0j|6k1/5pp1/7p/8/pr6/3R1KP1/4PP1P/8 w - -|d3a3 b4b3 a3b3 a4b3|659|eg
0MCYR|1Q4k1/p4pr1/1p2bR2/6r1/3q4/3B4/P1P3P1/5R1K b - -|d4d8 b8d8|659|hg m1
0OZQa|3r4/Qb3kpp/1p6/1qn5/4P3/8/P4PPP/3R2K1 w - -|d1d8 b5b1 d8d1 b1d1|659|br m2
1M1PP|8/8/8/4Bp2/P5r1/6P1/R2p3P/2k2K2 w - -|e5f4 g4f4 g3f4 d2d1q|659|pr
032DK|r6k/pp1nbBpp/2p5/4q3/6n1/1Q2B3/PP4PP/RN3RK1 w - -|e3f2 e5h2|660|m1
05lmw|r5k1/1R5p/5p2/8/1p6/P4N2/1Pn2PPP/6K1 w - -|a3b4 a8a1 f3e1 a1e1|660|br m2
08HwB|1r1q2k1/p2r3p/2p1bppb/2N1p3/2B4P/2n2P2/PPP2BP1/1K1RQ2R w - -|e1c3 d7d1 h1d1 d8d1|660|m2
0SKtz|r2r2k1/pp2bppp/4p3/2p5/4PP2/6N1/PPnR2PP/1RB3K1 b - -|c2e3 d2d8 a8d8 c1e3|660|da
0X5vk|r5k1/pp1r1ppp/3N4/2pp4/8/5P1P/PPP1R1P1/4R1K1 b - -|d7d6 e2e8 a8e8 e1e8|660|eg br m2
0ZD9b|rnb1k2r/pp3ppp/3p4/q2Pp3/8/P1R5/1P1Q1PPP/4KBNR b Kkq -|b8d7 c3c8 a8c8 d2a5|660|da
7sIq3|8/8/2p1q2k/pp2Pr2/2nQ3p/2P3B1/P5PK/4R3 w - -|d4h4 f5h5 h4h5 h6h5|660|dm pn
03VJC|rn1qbr1k/1pp5/p2p3p/2bP4/2B2p1P/P2P1P2/1PP2PQ1/R3K1R1 b Q -|f8g8 g2g8|661|m1
05HWB|1r3rnk/p3bNpp/b1p4N/q2p4/5P2/1P1pP3/PBP2RPP/R5K1 b - -|f8f7 h6f7|661|hg m1
05eFu|1k2r3/pp4R1/3p3p/2pN4/4Pn1P/2P5/1PK5/8 b - -|e8e4 g7g8 e4e8 g8e8|661|m2
08nbU|5rk1/3R1pbp/4p1p1/4P3/2p2B2/P1N4P/1P3PP1/1bn3K1 w - -|c3b1 c1e2 g1f1 e2f4|661|fk
0LTe7|7r/3k4/r7/4R3/4R1p1/5pP1/5PP1/6K1 w - -|e4g4 a6a1 e5e1 a1e1|661|eg m2
0THJu|4k3/8/3K4/4P2p/8/8/8/8 w - -|e5e6 h5h4 e6e7 h4h3|661|eg
01zsb|3n3k/pp4rp/2p3q1/2p2p1n/PP6/1QN1PN1P/5PP1/2R3K1 w - -|c1d1 g6g2|662|m1
0KstB|r5k1/ppp2ppp/2n5/8/4N3/2P4P/bBP2PP1/4R1K1 b - -|a8e8 e4f6 g7f6 e1e8|662|da
0c8jS|2k1r3/ppp2Q1p/2q5/2N2b2/8/2P5/PP4PK/R1B5 b - -|c6c5 f7e8|662|hg m1
0glQi|1Q4k1/pp4r1/1q2p1r1/5nN1/5Ppp/2P3P1/PP4BP/4R2K b - -|b6d8 b8d8|662|hg m1
0uR7L|r2k4/2R3p1/4pp2/1r6/3PB3/4P1B1/p1P2PPP/R5K1 w - -|e4a8 b5b1 a1b1 a2b1q|662|pr br m2
2NKjN|8/8/8/2P2B2/1k1K4/p7/8/8 w - -|c5c6 a3a2 f5d7 a2a1q|662|eg pr
00rIF|1r6/p7/1p3k1K/P2p2pR/2p5/2P3P1/2P3P1/1R6 w - -|h5g5 b8h8|663|eg m1
08VjP|r3r3/3k4/p1p5/R2b4/3B1R2/6PP/1P3P2/6K1 w - -|b2b4 e8e1 g1h2 e1h1|663|m2
0DHO8|r6k/6pp/3pQp1b/2pPp2P/1qP1P3/1P1K4/2B2R2/R7 b - -|a8a1 e6c8|663|br m1
0Ynj9|2kr3r/Qp6/1P1bP1p1/3p4/5pq1/6Pn/1B1N1P1p/2R4K b - -|d6c5 c1c5|663|hg m1
35Gvc|1r1r2k1/np3qpp/1N2R3/P7/1p6/8/Q4PPP/4R1K1 b - -|d8e8 e6e8 b8e8 e1e8|663|pn m2
00656|7r/ppp2kp1/2nb1pp1/3p3r/3P2q1/2PQB2P/PP3PP1/R3R1K1 w - -|h3g4 h5h1|664|m1
04AMm|7r/1b3k1r/p3p1p1/1p1pPpR1/3P3q/P2B4/1P4QP/6RK w - -|g5g6 h4h2 g2h2 h7h2|664|m2
04f3m|8/8/k5r1/pp3b2/3Q4/6K1/PP6/8 w - -|g3f4 g6g4 f4e5 g4d4|664|sk
066bE|5rk1/R7/2p1p2p/1pPpNqp1/3Pp3/2P1P3/4QPPP/6K1 w - -|e2h5 f5f2 g1h1 f2f1|664|m2
07BVD|8/5K1k/8/7r/8/8/5R2/8 b - -|h5g5 f2h2 g5h5 h2h5|664|eg m2
0BUDM|r1b2bk1/pp3Qp1/4p2r/3pq1Np/7P/2P5/PP3PP1/RN3RK1 b - -|g8h8 f7f8|664|hg m1
0MQ37|4rbk1/p4p1p/6p1/2pB4/5B2/6Q1/1rP2PPP/3Rq1K1 w - -|d1e1 e8e1|664|br m1
01B3g|r2q1rk1/pp1b1pb1/2n1p3/3n2NP/3P4/3QB3/PP2BPP1/2KR3R b - -|d5e3 d3h7|665|m1
0B1Nr|8/8/6p1/5kPp/3K3P/8/8/8 w - -|d4e3 f5g4 e3e4 g4h4|665|eg
0bTcj|r4rk1/1b1qpp1p/p1nP2p1/1p5n/8/1BP1QN2/P1P2PPP/R1BR2K1 w - -|d6e7 d7d1 e3e1 d1e1|665|hg
0h2Q8|rn2kbnr/ppp1pppp/8/3p4/2q5/1Q6/PP1PPPPP/RNB1KB1R w KQkq -|b3b7 c4c1|665|hg m1
3XYxs|8/4N3/p3P3/8/1P2k3/P5p1/1P6/1K6 w - -|e7c6 g3g2 b1c2 g2g1q|665|eg pr
06dj7|2r1r1k1/p1q2ppp/4p1b1/2pP4/2P5/P3QB1P/5PP1/3RR1K1 b - -|e6d5 e3e8 c8e8 e1e8|666|br m2
0JlxL|8/p4p1p/2P2r2/3K2k1/5R2/2P5/7P/8 b - -|g5f4 c6c7 f6g6 c7c8q|666|eg pr
1aZxW|3B4/8/2R4p/1P6/R2P1k2/P7/4p1PP/7K w - -|b5b6 e2e1q|666|pr br m1
3csdd|k7/1p6/PK3p2/5p2/5P2/5P2/8/8 b - -|b7a6 b6a6 a8b8 a6b6|666|dm eg
60tZK|8/1n5k/2Kp3p/8/8/p5P1/P4PP1/8 w - -|c6b7 d6d5 b7c6 d5d4|666|dm eg
01EfV|rn2k2r/ppq2p2/2p1pp2/8/2BN2p1/3P4/PPPB1P2/R2Q1RbK w kq -|h1g1 c7h2|667|m1
03ZLx|8/2N2kp1/3p3p/8/1r4P1/5K1P/8/8 b - -|f7e7 c7d5 e7e6 d5b4|667|fk
06xX4|7r/4p2p/3p1bp1/4n3/6k1/3B2PR/PP1Q3P/6K1 w - -|d3f1 e5f3 g1g2 f3d2|667|fk
0CUVl|rn1q3r/pbp3pp/1p3b2/6Pk/3P3P/2PB4/P1P1QP2/R3K2R b KQ -|b7f3 e2f3|667|hg m1
0O0oS|8/8/5pk1/1r6/4P1K1/5P2/8/3R4 w - -|d1g1 b5g5 g4f4 g5g1|667|sk eg
0OZEr|1k2r3/pppRR3/8/5p2/2r3p1/2N5/PP4P1/6K1 b - -|e8e7 d7d8|667|br m1
00FaB|2k2bn1/ppp2Nrp/2b1p3/3q2BQ/8/8/PP3PPP/RN3RK1 w - -|b1c3 d5g2|668|m1
00lMW|2r4k/p4qpp/1p2R3/2p3Q1/8/7P/PB3PP1/6K1 b - -|f7e6 g5g7|668|m1
07Lex|2r1r1k1/1b2bppp/p4N2/1p1q4/1P1p4/P2B1N2/2P1QPPP/3RR1K1 b - -|e7f6 e2e8 c8e8 e1e8|668|m2
0ALBX|2N5/8/8/1pk5/K1p5/2P1n3/PP6/8 w - -|a4a3 e3c2|668|eg m1
0VcDQ|8/7p/3p3r/2pPk3/4P3/5PK1/R7/8 w - -|g3f2 h6h2 f2e3 h2a2|668|sk eg
0nEdG|8/pp4Rp/2k1p3/3pB3/3P4/7P/2P1q1P1/6K1 b - -|e2c2 g7c7 c6b5 c7c2|668|sk
24eHW|8/5p2/4pk2/PP6/6P1/2r5/3p2PP/3B2K1 w - -|a5a6 c3c1 g1f2 c1d1|668|pn
2d4Xo|8/8/7P/8/p2b4/P3p3/8/1kBK4 w - -|c1e3 d4e3 h6h7 e3d4|668|dm eg hg
03aA1|rn2kb1r/ppp1qppp/4bn2/8/2PP4/8/PP2QPPP/RNB1KBNR b KQkq -|e6c4 e2e7 f8e7 f1c4|669|da
07M8L|r5k1/3q2p1/np2p1Np/2p1P2P/p2r2P1/Q2B4/PP6/1K3R2 w - -|d3a6 d4d1 f1d1 d7d1|669|m2
09yll|r3r1k1/pp3ppp/4q3/3R2b1/2pP2n1/2N2Q1P/PPP2PP1/R5K1 w - -|d5g5 e6e1 a1e1 e8e1|669|m2
0CCtp|r7/p2bp1k1/R1p3pp/1r6/5P2/1PN1R3/1P4PP/6K1 b - -|b5b3 e3e7 g7f8 e7d7|669|fk
22Uc9|6k1/pp1r1Qpp/8/4q3/8/1B6/PP4PP/3R3K b - -|d7f7 d1d8 e5e8 d8e8|669|pn m2
4nIS5|6k1/pb1r3p/6p1/8/2P2P2/1PQ5/PB4qP/6RK w - -|g1g2 d7d1 c3e1 d1e1|669|pn m2
05zfC|8/8/6p1/1kp2r1p/7K/PNB5/1P6/8 b - -|c5c4 b3d4 b5c5 d4f5|670|fk
19oVT|8/8/8/6p1/8/5R2/r1k4K/8 b - -|c2d2 f3f2 d2c3 f2a2|670|sk eg
1oL78|8/pp2kqR1/2p2n1Q/7r/5P2/4r3/1P6/5RK1 w - -|g7f7 e7f7 h6h5 f6h5|670|tr
02Km7|5rk1/6p1/8/1r6/4P1B1/5pKP/5P2/4R3 b - -|b5b3 g4e6 g8h7 e6b3|671|fk
07fcc|1q1r2k1/1b3ppp/pp2p3/2b5/2P2PQ1/1PN5/PB2R1PP/1B1r3K w - -|c3d1 d8d1 e2e1 d1e1|671|fk m2
0CF7q|1r3k2/7p/4b1p1/1p2Np2/2pP4/2P1P2P/5KP1/1R6 b - -|e6d5 e5d7 f8e7 d7b8|671|fk
0ErvQ|r5k1/p1p3p1/8/2P1PqB1/P6Q/1P1r4/6PP/R6K w - -|a1f1 f5f1|671|hg m1
0LlAD|r1b1r1k1/p1p2p1p/2p2p2/8/3q4/3B1P2/PPPb2PP/R2Q1R1K b - -|d2f4 d3h7 g8h7 d1d4|671|da
0RBO1|1k2r3/pp6/2pQ4/6p1/1P1R4/P3r1P1/6KP/q7 b - -|b8a8 d6d8 e8d8 d4d8|671|br m2
13zOQ|2r3k1/5ppp/8/p3P3/3N1P2/P7/1p4PP/1R5K w - -|a3a4 c8c1 b1c1 b2c1q|671|pr br m2
18cK3|1r4k1/5pp1/3p4/5q2/p5P1/P4P1p/1P2R2P/5QK1 b - -|f5d3 e2e8 b8e8 f1d3|671|da
1Kf77|6k1/2p2pp1/p1ppr2p/4n3/1P6/P1N3BP/5PP1/R5K1 w - -|a1e1 e5f3 g2f3 e6e1|671|da
1bgal|8/3k4/1P2p1p1/1n1p2Pp/3P1K1P/8/8/8 b - -|d7e7 b6b7 b5d4 b7b8q|671|eg pr
2woOm|4n3/8/5p1P/p3pPp1/Pp2k3/1P6/2K5/8 b - -|e4f5 h6h7 e8d6 h7h8q|671|eg pr
08M4J|8/1r4k1/4p1p1/4P2p/7P/5qP1/QPP5/1K5R w - -|h1d1 f3d1|672|hg m1
0cTYI|5rk1/5pp1/2Q5/1P6/1q6/8/5PPP/4R1K1 w - -|b5b6 b4e1|672|hg m1
1BwDy|4r3/1pp4p/3p3k/7P/8/pP1B1n1R/P1P2P2/1K1Rr3 w - -|b1c1 e1d1 c1d1 e8e1|672|df m2
1Ot7V|2b1rrk1/p3n2p/1pn3p1/2p5/2PpN3/PP5N/3P1PKP/1BR1R3 b - -|e7f5 e4f6 f8f6 e1e8|672|df da
2yt39|8/pp5k/5rpp/3Q4/4r3/2P3P1/PP2p1PP/4R2K w - -|d5e4 f6f1 e1f1 e2f1q|672|pr m2
3Q2HV|8/ppp3pp/P4b2/1k6/6K1/8/6P1/8 b - -|b5a5 a6b7 a5b6 b7b8q|672|eg pr
04SRI|8/1R3p1n/7P/2k5/p7/5K2/5PP1/8 w - -|b7f7 h7g5 f3e3 g5f7|673|fk
0DCc7|6k1/pp2qppp/1br1pB2/6r1/1P6/P3P3/3N1PPP/R3QRK1 b - -|e7f6 d2e4 f6g6 e4g5|673|fk
0DkGG|3r3k/pp3ppp/5b2/8/4R2q/6NP/PP2QPP1/6K1 b - -|h4g5 e4e8 d8e8 e2e8|673|br m2
0ITO1|4r1k1/pbp1qppp/2p5/7Q/3p4/2N2N2/PPP2PPP/R5K1 w - -|a1e1 e7e1 f3e1 e8e1|673|br m2
0us7Z|2r3k1/6pp/p4n2/1pN5/3R4/2P1Bb2/PP3P1P/6K1 b - -|c8c5 d4d8 g8f7 e3c5|673|da
118cu|8/6pk/6rp/2p3q1/8/1P3P2/P1Q1RKPP/8 w - -|e2e6 g5g2 f2e3 g2c2|673|sk
1FvEo|4R3/8/5pk1/5p1p/5P2/2r3P1/6P1/6K1 b - -|c3g3 e8g8 g6h6 g8g3|673|sk eg
3KbP2|8/8/5n2/2p5/1pP1NK1k/1P1p4/8/8 w - -|e4f6 d3d2 f4e5 d2d1q|673|eg pr
01496|1k6/p3r3/1pK5/2n4R/4p3/8/8/8 b - -|e4e3 h5h8 e7e8 h8e8|674|m2
06TaJ|1R6/R6p/8/2pB4/3b4/2k5/Pr1r2PP/7K w - -|b8b2 d2d1|674|br m1
0Woqt|2n5/2P5/p7/8/1P3Bkp/8/7K/8 w - -|f4d6 c8d6 c7c8q d6c8|674|hg
2Wn7O|4r1k1/1pp3pp/p7/3prb2/8/6QP/PPqR2P1/1K3N1R w - -|d2c2 e5e1 g3e1 e8e1|674|pn m2
3JxXB|3Q1bk1/ppp2ppp/6r1/1P4B1/P7/2P2N1q/5P2/3R2K1 b - -|h3f3 d8f8 g8f8 d1d8|674|df m2
0KSOt|2r3k1/p4pp1/1p2p2p/4P3/2b5/5P2/PPB2KPP/2R5 b - -|c4a2 c2h7 g8h7 c1c8|675|da
0OBBW|6k1/8/p6p/3P4/1P1R4/P4pP1/2r4P/7K w - -|d5d6 c2c1 d4d1 c1d1|675|eg m2
0Y23I|r4rk1/2pbq1pp/3n4/p2p4/1p1P1p2/5P2/PPP3PP/1NKR1BQR w - -|d1e1 e7e1|675|hg m1
0c8Pn|3r2k1/1p3ppp/p2Pp3/2r5/5K2/3B1P1P/P5PN/3R4 b - -|d8d6 d3h7 g8h7 d1d6|675|da
00zVd|3rkbnr/1pp3pp/p4p2/4N3/4b3/8/PPP2PPP/RNB1R1K1 w k -|e1e4 d8d1 e4e1 d1e1|676|br fk m2
01vqY|2r3k1/pR5p/3bpq1p/3p4/8/P2Q1NP1/5P1P/6K1 b - -|c8f8 d3h7|676|m1
08Gpb|2rq3k/p3b1pp/1p1p1r2/2pQ4/4PB2/2P3P1/P1P4P/3R1RK1 w - -|f4g5 f6f1 d1f1 e7g5|676|da
0CRGH|2r3k1/pp1q2pp/3Bp3/3pP3/P2pp3/1Pb1P3/2P2QPP/5RK1 b - -|d4e3 f2f8 c8f8 f1f8|676|m2
0JGnU|8/3r4/5R2/5p2/5P2/P3P3/5k1K/8 w - -|h2h3 d7h7 f6h6 h7h6|676|eg m2
1H10I|7r/2pR4/4ppkp/6p1/3BN3/1B3qP1/PP3P2/1K6 b - -|f3e4 b3c2 e4c2 b1c2|676|dm pn
1PukQ|2r5/pP2ppkp/1p4p1/8/2R5/4PN2/3N1PPP/r1n3K1 w - -|b7c8q c1e2|676|da br m1
4wZiv|8/8/pk3K1p/8/7P/6P1/8/8 w - -|f6g6 a6a5 g3g4 a5a4|676|dm eg
00SLR|rnbqk1nr/ppppbppp/4p3/8/5P2/5N2/PPPPP1PP/RNBQKB1R w KQkq -|g2g4 e7h4 f3h4 d8h4|677|m2
03st4|r1b2r2/pp1p1p2/2n2q1k/3p2p1/5PP1/3B3Q/PPP4P/2KR3R b - -|h6g7 h3h7|677|m1
0441R|r1b1k2r/p4ppp/4p3/1Bb3B1/4n3/8/PP3PPP/RN1R2K1 b kq -|e8f8 d1d8|677|m1
0DeYF|8/8/6kp/p1R1K3/5P1r/1P6/P7/8 w - -|c5a5 h4h5 e5e6 h5a5|677|sk eg
0Io8R|1k1r4/ppb5/8/2pnB3/7Q/P3Pq2/1PP2P2/1KR5 b - -|c7e5 h4d8|677|hg m1
0NP9W|r2r2k1/3n1ppp/8/p1NQ2PP/1p6/qP6/P1PR1P2/1K5R b - -|d7c5 d5d8 a8d8 d2d8|677|br m2
2yUyy|8/p7/2R2k2/2b2r2/6K1/8/8/8 b - -|f6e5 c6c5 e5d6 c5f5|677|sk df hg
3FEXP|1rq3k1/4br2/2p1p1pp/2NnPp2/3P1P2/4B1PP/1R1Q3K/1R6 b - -|e7c5 b2b8 c8b8 b1b8|677|pn
00fK0|r2q1r2/pp3pk1/2np1Np1/2pN1b2/2B4Q/3P4/PPP3PP/R5K1 b - -|f5e6 h4h7|678|m1
02O2z|4r1k1/5ppp/2N5/1p1B4/4N1Pn/P7/2P1rP1P/2R3K1 w - -|e4g5 e2e1 c1e1 e8e1|678|m2
02oSV|2kr3r/pppq1pp1/5n1p/3P4/2Bb1P2/1QN2P2/P6P/1R3R1K b - -|d4c3 b3b7|678|m1
0BNhB|1r6/2n1kpp1/3pp3/6P1/pN1P3P/1nP1BB2/1PK5/8 b - -|c7b5 b4c6 e7f8 c6b8|678|fk
0FsZj|5r1k/7p/6p1/1pq1p3/2p1P1Q1/2Pp3R/1P4PP/R4r1K w - -|a1f1 f8f1|678|br m1
0Li8y|5r1k/1pp2qp1/p6p/3n4/6Q1/1P2bN2/PBP3PP/4R2K w - -|f3h4 f7f1 e1f1 f8f1|678|br m2
0QDBJ|3r2k1/1p3ppp/p1r2b1B/3qp3/8/P1P2RQ1/1P3PPP/R5K1 w - -|f3f6 d5d1 a1d1 d8d1|678|br m2
00uEf|7k/1R5p/4Nnp1/8/1pr5/5PP1/7P/7K b - -|f6d5 b7b8 c4c8 b8c8|679|m2
029rj|r3kb1r/pR1n1ppp/2p1p3/8/2B2P2/4BR2/q1P3PP/3Q2K1 b kq -|a2c4 d1d7|679|m1
02Or9|2n2r1k/p1q4p/2P2bp1/2Q1N3/3P4/7P/P4PP1/5RK1 b - -|f6e5 c5f8|679|hg m1
0BdlU|7r/8/8/KPk5/3N4/8/4R3/8 w - -|d4c6 h8a8 c6a7 a8a7|679|m2
0Bsif|8/1p3kp1/p3p3/3rBp2/2nP1P2/P5PP/1P1R2K1/8 w - -|d2c2 c4e3 g2f2 e3c2|679|fk
0EZdP|4k3/p1p2pp1/2P5/5P2/3P2n1/P3P3/1PR5/4qQKr w - -|g1h1 e1f1|679|hg m1
0WJaJ|8/8/1RP5/5p2/1P4p1/5kP1/2r5/5K2 w - -|b6b5 c2c1|679|eg m1
0cXOt|r2qr1k1/p4pp1/1bp4p/n7/1N2n3/2P5/PP1N1PPP/R1BQ1K1R w - -|d2e4 d8d1|679|hg m1
005N7|r6k/2q3pp/8/2p1n3/R1Qp4/7P/2PB1PP1/6K1 b - -|e5c4 a4a8 c7b8 a8b8|680|br hg m2
02Yp2|3q1k2/5p1p/p2p4/4B1r1/Np2bQ2/1P4N1/1Pr5/R4RK1 b - -|d6e5 f4f7|680|m1
09cpC|2N3k1/6p1/3P3p/1r6/8/7P/6PK/8 b - -|b5d5 c8e7 g8f7 e7d5|680|fk
0F4dQ|2n5/1p6/p2PK3/2p5/2P5/1P6/k7/8 b - -|a2b3 d6d7 c8b6 d7d8q|680|eg pr
0H9HR|3r2k1/p1p3pp/8/1P3p2/P1P2Q2/3q4/5PPP/1R4K1 w - -|b1c1 d3d1 c1d1 d8d1|680|br m2
0Jrmn|rnN3k1/pp3ppp/1n2p3/2p1P3/2B1bB2/8/PPP2PPP/3R2K1 b - -|b6c4 d1d8|680|br m1
0UGET|r1b2r1k/pp1p2pp/6p1/2Q5/2P2B2/2q1P2P/P4PP1/R4RK1 b - -|b7b6 c5f8|680|hg m1
0fpkm|8/8/6p1/p2k2B1/Pb1p2P1/1K1P4/8/8 b - -|d5c5 g5e7 c5d5 e7b4|680|df eg
0qcnA|6k1/7p/8/2R5/4P3/6P1/1ppK1P2/1r6 w - -|d2c2 b1c1 c2b2 c1c5|680|sk eg
1AxhT|5rk1/1p3pp1/1p2p3/4P3/6QR/8/3p2PP/R3q2K w - -|a1e1 d2e1q|680|pr br m1
243E1|8/4kppp/P3p3/1r4P1/7P/8/3R4/K7 b - -|b5a5 d2a2 a5a2 a1a2|680|dm eg
4cUTI|8/5pkn/2R1p3/3p2q1/3P3p/4PPP1/4BK2/6R1 b - -|h4g3 g1g3 g5g3 f2g3|680|pn
05Ofz|3r2k1/p4p2/3rpb1p/2p3p1/8/PP1B1PP1/2P4P/1R1R2K1 b - -|d8c8 d3h7 g8h7 d1d6|681|da
06SDn|8/6k1/p2r1pP1/3p1P1K/1P1N1P2/P7/8/8 b - -|d6d8 d4e6 g7g8 e6d8|681|fk
0AMfY|5rk1/p1p2ppp/8/1p2P3/Qb6/P2qP3/1P3PPP/R1B3K1 w - -|a4b4 d3d1 b4e1 d1e1|681|m2
0NfBI|8/2p4k/1p1p1bq1/pP1Pp3/P1P4p/5QB1/5PP1/6K1 w - -|g3h2 g6b1 f3d1 b1d1|681|br m2
0QpEg|2q1k2r/3pnppp/1p2p3/2b1P3/2Q5/2N3P1/PPP2P1P/2KR3R w k -|f2f4 c5e3 c1b1 c8c4|681|da
0aOES|6k1/p4ppp/2rrN3/8/2p5/2P5/PP4PP/3RR1K1 b - -|d6e6 d1d8 e6e8 e1e8|681|eg br m2
17sx5|r1b2rk1/p4ppp/p7/2bPp3/1RP1P1n1/2NQ1N2/6PP/R6K w - -|b4b1 g4f2 h1g1 f2d3|681|da fk
5BoLJ|4r1k1/6pp/4q3/pP1r4/3Qp3/6P1/4PP1P/R1R3K1 w - -|d4c4 d5d1 c1d1 e6c4|681|df da
04dSw|r4k1N/pp4pp/2p5/6b1/2PR2b1/4n3/PP3PPP/RN4K1 w - -|f2e3 g5e3 g1h1 e3d4|682|fk
0EJCp|r1b1Qbk1/pp3Ppp/2n5/3p4/6P1/2NB4/PP1K3P/q7 b - -|g8h8 e8f8|682|hg m1
0KTOy|2r3k1/5ppp/Q2p1b2/1p2p3/1P2q3/8/6RP/7K b - -|e4b4 a6c8 f6d8 c8d8|682|hg m2
0OkuC|rnb1r1k1/ppq1n1pp/5p2/b2p3Q/4P2N/2NP2P1/PPPK2BP/5R1R b - -|d5d4 h5e8|682|hg m1
0dcnh|3r1k2/5pp1/p3p2p/3b4/8/2P2Q1P/PP4P1/7K w - -|f3d3 d5g2 h1g2 d8d3|682|da
0lz0F|2Q5/7k/3N4/pP1P2p1/2Qb4/6P1/4p1PP/6K1 w - -|c4d4 e2e1q|682|pr m1
11C70|5k2/1p5P/2p1KP2/2P5/8/8/p7/8 b - -|a2a1q h7h8q|682|eg pr m1
01uXH|R7/8/5p2/8/8/1P3k1K/Pr6/8 w - -|h3h4 b2h2|683|eg m1
02QUs|6k1/pp3ppp/2p1b3/8/2PR4/3P2PP/P5BK/4r3 b - -|e1e2 d4d8|683|br m1
05ndO|8/8/1R1n4/3k1p2/4b1p1/2K1P1P1/5P2/8 w - -|c3d2 d6c4 d2c3 c4b6|683|fk
06Cdu|4r1k1/pp2r3/5p2/5p2/1bb2N2/1P4B1/P4PPP/3R1K1R w - -|b3c4 e7e1 d1e1 e8e1|683|m2
0NEXD|8/p1r4p/6p1/3k4/6p1/P3K3/2p4P/2R5 b - -|d5c4 c1c2 c4d5 c2c7|683|sk eg
00NAM|r5k1/pp3ppp/8/3p4/3P4/4R2P/q1P1QPPK/8 b - -|a2c4 e3e8 a8e8 e2e8|684|m2
01eue|r7/5pp1/1Pk1p2p/2P5/3Pn3/P2RP3/6PP/5K2 w - -|d3b3 e4d2 f1e2 d2b3|684|fk
02aw9|4n1k1/Q4p2/3p3p/p1pP1qp1/8/Pr4P1/6PP/5R1K w - -|f1f5 b3b1 f5f1 b1f1|684|br m2
03U0F|8/rb5p/5R2/2k5/5N1P/6P1/5P2/6K1 w - -|f6f7 a7a1 g1h2 a1h1|684|m2
05syF|8/8/2k4K/6P1/8/3nP3/8/8 b - -|d3e5 g5g6 c6d5 g6g7|684|eg
06fLK|5r1k/pp5P/5qp1/7Q/8/8/P4pB1/5R1K w - -|h5e2 f6h4 g2h3 h4h3|684|m2
1PDh6|8/6p1/1KP4p/p4r1P/P7/8/4k3/8 b - -|f5h5 c6c7 h5g5 c7c8q|684|eg pr
2JRyq|r1bqkbnr/ppNp1ppp/8/4p2Q/2B1P3/8/PPnP1PPP/R1BK2NR b kq -|d8c7 h5f7 e8d8 f7f8|684|df m2
3RlSg|6k1/2b2p2/7p/2n1p1p1/4P1P1/2R2P1P/8/6K1 w - -|c3c5 c7b6 g1f1 b6c5|684|pn
3oUkA|6K1/5R2/P7/4q3/8/6k1/8/8 b - -|e5g5 f7g7 g3h4 g7g5|684|dm pn
4NoJZ|8/1k5p/p1p3pb/8/1P5R/P6P/2P2PPK/r7 b - -|h6g7 h4h7 b7b6 h7g7|684|pn
5JljX|6R1/8/2kr2p1/1p4Kp/5P1P/6P1/8/8 w - -|g8g6 d6g6 g5g6 b5b4|684|dm eg
010Jc|rnb1k2r/bpqp1pp1/p3p3/7p/4P1n1/1NNB3P/PPP2PP1/R1BQ1R1K w kq -|d1e2 c7h2|685|m1
01c65|2kr3r/p1p2pp1/3b1n1p/1B2p3/3n2b1/2NPB3/PPPN1P1P/R3KR2 w Q -|b5c4 d4c2|685|m1
03Rqm|r2q1rk1/ppp2ppp/2nb4/3b1Q2/2NP4/2PBP3/PP4PP/R3K2R b KQ -|d5c4 f5h7|685|m1
09zJV|8/4R2p/p5pk/1p4P1/1P3P2/2P3K1/1P2r2P/3r4 b - -|h6h5 e7h7|685|eg m1
0C7YI|8/p4p1k/6p1/8/1P2Pq1p/P4N1P/5KP1/8 b - -|f4e4 f3g5 h7h6 g5e4|685|fk
0CJlH|4r1k1/1p4p1/p1n5/3Nrp2/4B3/P4Pp1/1P4R1/3R2K1 w - -|e4c2 e5e1 d1e1 e8e1|685|m2
1EbMX|r2qr1k1/pp3pp1/2pQ2np/4n3/8/5N1P/PPP2PP1/R1B1R1K1 w - -|d6a3 e5f3 a3f3 e8e1|685|da
2nsmj|r2r3k/p4P1n/5Pp1/1p1n2P1/2pP4/6P1/PP4K1/3R3R b - -|d8f8 h1h7 h8h7 d1h1|685|df m2
02gii|4r2r/1ppk4/p1b1p1p1/5pq1/P1BP3p/4P2P/2P2PP1/R1Q2RK1 w - -|f2f4 g5g2|686|m1
0AeaL|2kr1b1r/5ppp/ppN2n2/8/2P5/8/PP2qPPP/RNB1R1K1 w - -|e1e2 d8d1 e2e1 d1e1|686|br fk m2
19qNI|8/8/2P4P/3K4/p4b2/1k6/8/8 b - -|f4h6 c6c7 a4a3 c7c8q|686|eg pr
1NmpN|r3r1kb/pp2Np1p/1q5P/3p2P1/8/2PQ4/PPB3P1/7K b - -|e8e7 d3h7 g8f8 h7h8|686|df m2
1ovUv|8/2k5/3n1p2/p1pPpP1p/2P1P1pP/2NK2P1/8/8 b - -|c7b6 c3a4 b6b7 a4c5|686|df eg
3F3Bj|8/5p2/7p/1K6/3Pk3/2P5/8/8 b - -|e4d5 c3c4 d5d4 c4c5|686|dm eg
008P4|8/4k3/1p1p4/rP2p1p1/P2nP1P1/3BK3/8/R7 w - -|e3d2 d4b3 d2c3 b3a1|687|fk
03Mlc|r2q2rk/pp3p1p/3p4/3Pn2Q/4P2R/2N5/PP4PP/6K1 b - -|d8g5 h5h7|687|m1
0BQS5|2r3k1/1bQ2rpp/pn3q2/1p6/1P6/P3P3/B2R1PPP/3R2K1 b - -|c8c7 d2d8 f6d8 d1d8|687|pn m2
0D8DS|3r3k/p5p1/5p1p/2p4b/P1Pq2P1/1P2R2P/3r1P2/1Q2R1K1 b - -|h5g4 e3e8 d8e8 e1e8|687|m2
0Hr9v|r1b2rk1/1p2pp1p/p2p2p1/8/2PQPn2/2q2PP1/PP2B2P/R2R2K1 w - -|b2c3 f4e2 g1f2 e2d4|687|hg fk
0Kq7m|1r2nk2/pb1p3R/1p2p1P1/4P3/2PP4/3B4/2K2P2/8 b - -|e8g7 h7h8 f8e7 h8b8|687|sk
0MT71|r3Q2k/ppp3pp/7b/4PR2/4p3/PP2q3/1BP3PP/5R1K b - -|a8e8 f5f8 e8f8 f1f8|687|br m2
0oHRK|6rk/p5Qp/1p6/5p2/1P2bP2/4PqP1/PB3P1P/2R3K1 b - -|g8g7 c1c8|687|pn m1
7aBNI|6k1/5ppp/p3p3/1p6/3p4/P2P1P1n/1PB2PK1/8 b - -|h3g5 f3f4 h7h5 f4g5|687|tr
0AakE|2k5/pp6/7p/5p2/2rr4/5R2/P4PPP/3R2K1 w - -|d1d4 c4c1 d4d1 c1d1|688|eg br m2
0C50G|2b3k1/p1p4p/1p4p1/3r4/2P5/P7/1PQ5/1K6 w - -|c4d5 c8f5 b1c1 f5c2|688|pn
0GHzA|3rr2k/p4Qpp/qpp5/8/7N/P1N5/1P4PP/5RK1 b - -|e8f8 f7f8 d8f8 f1f8|688|br m2
0M31v|2r5/3q2k1/p3rppp/np2Nn2/8/2N4R/PPQ2PPP/6K1 w - -|e5d7 e6e1|688|br m1
0OLpW|r1br4/ppp2pkp/4p1pP/6Q1/3n4/5N2/1qPK1PP1/3R1B1R b - -|g7f8 g5d8|688|hg m1
0dYsl|rnb2r1k/ppp3pp/8/2Q1P3/5B1q/2pP3N/P1P1B1PP/R2K1R2 b - -|c8h3 c5f8|688|hg m1
1FEi6|3k3r/2p5/3p1n2/3Pp1K1/2P4p/R4BpP/6P1/8 b - -|f6d7 a3a8 d8e7 a8h8|688|sk
00Bn4|1k6/pp6/4nNp1/P6p/3pr3/7P/3R1PPK/8 b - -|e4e5 f6d7 b8c7 d7e5|689|fk
00Ui0|r5k1/5pp1/2p5/P1N4p/2Pp1n2/1P3P2/5P1P/3R2K1 w - -|d1d4 f4e2 g1f1 e2d4|689|fk
0KFpr|2qr2k1/4ppbp/p5p1/1p2PB2/5B2/1P4Q1/P4PPP/2rR2K1 w - -|d1c1 c8c1 f4c1 d8d1|689|br m2
0TDwx|6R1/5r1p/p5P1/5p1k/P4K2/8/8/8 b - -|h7g6 g8h8 f7h7 h8h7|689|eg m2
0aXuT|r5k1/p4p1p/4rQ1p/8/3P4/8/Pq3PPP/2R1R1K1 w - -|e1e6 b2c1 e6e1 c1e1|689|hg m2
12hj7|7k/6bp/2PB1p2/6p1/8/8/P2p1PPP/1R2r1K1 w - -|b1e1 d2e1q|689|pr m1
2VJwa|2kr1bnr/ppp1pppp/2n5/1P5q/6b1/2N2N2/P1PPBPPP/R1BQ1RK1 b - -|c6e5 f3e5 h5e5 e2g4|689|df da
8kSRx|8/6k1/7p/4R2K/5PP1/8/8/r7 w - -|e5e7 g7f6 e7e6 f6e6|689|dm eg
00mLm|4Q1nk/p5bp/3P2p1/4p3/4Pq2/1B5P/6P1/7K b - -|g7h6 e8g8|690|m1
011To|r2qkbnr/pp1np2p/2p2pp1/3p1N2/3P1B2/4P3/PPPN1PPP/R2QKB1R b KQkq -|g6f5 d1h5|690|m1
01Jrn|5rk1/3q1r1p/1p1bQ1p1/8/1P4R1/7P/3N2P1/5R1K w - -|e6d7 f7f1 d2f1 f8f1|690|m2
01vj4|8/8/p7/5k2/2npb2P/P2p2P1/5R2/4K3 b - -|f5g4 f2f4 g4g3 f4e4|690|fk
02vl0|3r4/R3bp2/4p1k1/4P1p1/1Pp1NnP1/5rK1/2R2P2/8 w - -|g3f3 d8d3|690|m1
09kRj|2k1r3/ppb2ppp/2p1r3/P7/1P3n2/2P2N2/1B3PPP/R3R1K1 w - -|f3d4 e6e1 a1e1 e8e1|690|m2
0ScNq|rkb1qb1r/pp4pp/4P3/3p4/5Q2/8/PPP2PPP/R1B1R1K1 b - -|f8d6 f4d6|690|hg m1
0hQeY|3Rr1k1/p4ppp/2N5/2p5/4n3/2P3P1/qr2PP1P/3R2K1 b - -|g8f8 d8e8 f8e8 d1d8|690|df m2
1o3yc|4r2k/1p2P1pp/3P4/p7/4r3/2K5/5R1P/8 b - -|e4e6 f2f8 e8f8 e7f8q|690|eg pr m2
3Hpaj|1r4Rk/p1p1qP1p/1p5p/2b5/2Bp4/7P/PPPN1PP1/R5K1 b - -|b8g8 f7g8q|690|pr m1
03p6N|1r1r2k1/pp3pp1/2p4N/5P1Q/3q4/2n5/P4P1P/1R3KR1 b - -|g8f8 h5f7|691|m1
0Dv9N|2r2k2/p1q2p1Q/1pP1p2p/3p4/6P1/P3P3/5P2/2R3K1 b - -|c7d6 h7h8 f8e7 h8c8|691|sk
0ExSL|2r3k1/2R2ppp/4p3/Rp1pP3/8/1P3P2/1P3P1P/6K1 b - -|c8c7 a5a8 c7c8 a8c8|691|eg br m2
0G1PI|R7/7k/1P3pp1/3Pp1p1/6P1/5P1P/2Q3K1/3rq3 w - -|a8a7 h7h6 c2d1 e1d1|691|dm
0XGbt|2k5/ppp5/2n1rp2/7p/2P3pP/P5P1/1P2B1P1/3KR3 b - -|e6e3 e2g4 h5g4 e1e3|691|da
1A6lS|2r4r/R4p2/p1p1k3/2P5/3Pp3/4P1P1/5P2/2R2K2 w - -|a7a6 h8h1 f1e2 h1c1|691|sk eg
2dLxe|r2qr1kR/pp2ppb1/3p4/4P1p1/4QP2/2NB4/PPP3P1/2Kb4 b - -|g7h8 e4h7 g8f8 h7h8|691|df m2
2yODF|8/4k1p1/1p1nr1P1/8/P2RB2P/3K4/8/8 b - -|d6e4 d4e4 e6e4 d3e4|691|pn
03hjM|8/bp5p/3Nk1p1/p7/1pP1KP1P/r5P1/P1R5/8 w - -|d6b5 a3e3|692|m1
03kMc|8/8/2p3r1/1pkp4/5R1p/2P1K2B/8/8 w - -|e3d3 g6g3 d3d2 g3h3|692|fk
0EFYP|R7/2pq1ppk/1r1pr1np/1p2p1Nn/4P3/2PP2PP/1P1NQP1K/R7 b - -|h6g5 e2h5|692|hg m1
0Fgyh|1rbr1k2/p1p2Bpp/8/2b1P3/8/8/PPP2RPP/RNB3K1 w - -|e5e6 d8d1|692|pn m1
0RSv0|8/8/6p1/P4k1p/5P1K/2R3P1/8/r7 w - -|c3c6 a1h1|692|eg m1
03DWn|rn2k2r/ppb3p1/2pqpp1p/2N5/3P4/2P4P/PP2BRP1/R2Q2K1 w kq -|c5b7 d6h2 g1f1 h2h1|693|m2
0AbdF|2k3r1/pp6/3P4/8/r7/1N6/1P3PpP/3R2K1 b - -|c8d7 b3c5 d7c6 c5a4|693|fk
0EDRK|8/8/8/5p2/6p1/6P1/4kP2/6K1 b - -|f5f4 g3f4 e2f3 f4f5|693|dm eg
0JCgu|Qn1qk2r/2p2pp1/p1b5/3N2p1/4p3/8/PP3PPP/R3KBNR w KQk -|d5c7 d8c7 a8b8 c7b8|693|tr hg
0JMyx|r2Q2k1/3P1ppp/q7/8/5P2/1P6/P3R1PP/1K1R4 b - -|a8d8 e2e8 d8e8 d7e8q|693|pr m2
8UlgY|8/6k1/5p2/5pp1/4r3/4R2P/4K1P1/8 w - -|e3e4 f5e4 e2e3 f6f5|693|dm
00Elq|rn3q1r/4pk1p/2pp1np1/p5Q1/1p1PPNP1/5P2/PPP5/R4KNR b - -|h7h6 g5g6|694|m1
00eAX|6k1/ppprN1pp/8/8/2r5/2P5/P5PP/3R1RK1 b - -|d7e7 d1d8 e7e8 d8e8|694|eg m2
03H8v|6B1/4k1p1/1p3p1p/8/P4P2/5KP1/1Pn5/8 w - -|g8b3 c2d4 f3e4 d4b3|694|fk
06g7J|2N2r1k/p4ppp/8/1R1Qn3/P2p2q1/8/P4PPP/3R2K1 w - -|d5e5 g4d1 e5e1 d1e1|694|hg m2
0935i|r4rk1/pb3p1p/5p2/3qp3/8/3B4/PP1Q1PPP/2R2RK1 w - -|d3h7 g8h7 d2d5 b7d5|694|hg
0B0MH|4r3/2R1bk2/8/4Qp2/P4Bq1/6Pp/1P3P1P/6K1 w - -|a4a5 g4d1 e5e1 d1e1|694|m2
0IV5A|5k2/6p1/1r3P2/6K1/6P1/8/8/5R2 b - -|g7f6 f1f6 b6f6 g5f6|694|eg
0LtSN|3r4/pp1PR3/8/5k1p/7K/P5P1/8/8 w - -|h4h5 d8h8 e7h7 h8h7|694|eg m2
0OTr5|r5k1/1p2q1p1/4pr1p/3pN3/p2P3Q/2PB4/PP4PP/R5K1 w - -|d3c2 f6f1 a1f1 e7h4|694|da
15yKm|r1b1k2r/ppp1Pppp/2n5/6B1/8/N4N2/Pq2P1PP/3R1BKR b kq -|b2a3 d1d8 c6d8 e7d8q|694|pr m2
00eCY|8/6p1/5p1p/R5kP/2b3P1/1r3PK1/8/8 b - -|c4d5 a5d5 f6f5 d5f5|695|hg m2
04vza|q3kb1r/p2npppp/5n2/2p5/2Pp2bN/2N3P1/PP1PPP1P/R1BQK2R w KQk -|c3b5 a8h1|695|hg m1
09ew2|3r2k1/1Bp2ppp/4p3/4P3/1P1n1P2/P7/5PPP/2R3K1 w - -|g2g3 d4e2 g1g2 e2c1|695|fk
0LIDX|1r3nk1/5p1p/2Q1p3/p2p2p1/3P3N/2P5/Pq2bPPP/R3R1K1 w - -|e1b1 b2b1 a1b1 b8b1|695|br m2
0O3pY|5rk1/1b3p2/p3pP1Q/1pp3p1/5r2/1PN5/1PP3qP/6RK w - -|g1g2 f4f1|695|pn m1
0Z36k|r1bq1rk1/ppp3bp/2n3p1/5p2/4p2N/1QP1P1P1/PP1NBPP1/R3K2R b KQ -|g8h8 h4g6|695|pn m1
12HnY|3r1k2/7R/p1r3p1/1p1N3p/4P2P/P2K4/1P4P1/8 b - -|c6c1 h7h8 f8f7 h8d8|695|sk
2qpEJ|8/6Bp/1R6/8/6P1/P2p1p1P/1Pk2P2/4K3 w - -|b2b4 d3d2 e1f1 d2d1q|695|df pr m2
3kiCF|4r1k1/5ppp/R4nb1/1N6/1p6/5B1P/PPr2PP1/1KR5 w - -|c1c2 e8e1 f3d1 e1d1|695|pn m2
4KEpX|3r3k/pp4p1/1bp1Q2p/4P3/5p1N/P7/1P3qPP/5RK1 w - -|f1f2 d8d1|695|pn m1
0FAl8|3r2k1/5ppp/6b1/8/4p3/2n3NP/3RB1P1/R5K1 b - -|d8d2 a1a8 d2d8 a8d8|696|br m2
0ZiSd|5bk1/5b1p/1P2r1p1/P4p2/2qn4/3R4/3Q2PP/5R1K w - -|d3d4 c4f1|696|hg m1
2Iwdi|8/8/8/2PK4/k7/1p6/8/8 w - -|d5d6 b3b2 c5c6 b2b1q|696|eg pr
2f1F8|n7/P7/1pK5/7p/7k/8/8/8 b - -|h4g3 c6b7 b6b5 b7a8|696|tr eg
94HHV|8/5pk1/1P4pp/2q5/6P1/1Q6/1K6/8 b - -|c5d4 b3c3 d4c3 b2c3|696|dm pn eg
000rZ|2kr1b1r/p1p2pp1/2pqb3/7p/3N2n1/2NPB3/PPP2PPP/R2Q1RK1 w - -|d4e6 d6h2|697|m1
078kF|r7/5ppp/8/1pk5/2b5/5P2/P2R2PP/K1R5 w - -|a1b2 a8a2 b2b1 a2d2|697|sk
0LZq8|2kr4/B1p5/p6p/3b2p1/P7/7P/5PP1/R6K w - -|a1d1 d5g2 h1h2 d8d1|697|da
0NEfy|rnb1k2r/4pp1p/P2p2p1/2pQ4/8/6P1/P2NPPBP/q1B1K2R w Kkq -|d5a8 a1c1|697|hg m1
10Pvr|5r2/2pk1p2/R3p3/P2pr3/1P5p/2P2R2/5KPP/8 b - -|d7c8 a6a8 c8b7 a8f8|697|sk eg
1sU6D|r3k2r/ppp1Pppp/2B5/2q3B1/8/N3Pb2/PP3KPP/3R3R b kq -|b7c6 d1d8 a8d8 e7d8q|697|pr m2
3MXeL|8/pp3k2/2p2b1p/5q1r/P4R2/2P1Q2P/1P5K/8 b - -|f6e5 e3e5 f5f4 e5f4|697|pn
02jRz|8/5k2/2pn3P/4B3/4p3/7K/8/8 b - -|d6c4 h6h7 c4e5 h7h8q|698|pr
02s84|4rk2/R7/8/3b4/p6R/2b3PP/5P2/6K1 w - -|h4a4 e8e1 g1h2 e1h1|698|m2
04Gew|rnb1rQ1k/pp5p/6pB/2p5/2PpP2q/3P2NP/PP4B1/R3NRK1 b - -|e8f8 f1f8|698|m1
05ad0|r4rk1/pp5Q/4bBp1/2pqN3/2pP1R2/8/PPP3PP/3R2K1 b - -|g8h7 f4h4 h7g8 h4h8|698|m2
09RCH|8/pb5p/1p3p1N/2b2N2/7P/P4kP1/5P2/R5K1 w - -|a1e1 c5f2 g1h2 f2e1|698|fk
0A3Dq|8/1B6/4pp2/2b2k1p/5P2/5K2/8/8 b - -|h5h4 b7e4|698|eg m1
0F9Ir|r5r1/n3Bk2/2ppNp2/p3pP1p/Pp2P3/1P1P4/1P1QK3/8 w - -|e7d6 g8g2 e2d1 g2d2|698|sk
0oWcC|4k3/7P/4PK2/8/8/8/2p5/8 b - -|c2c1q h7h8q|698|eg pr m1
1QH33|3r2k1/5p1p/p4p2/1p6/2bN4/P4P2/3R1KPP/8 b - -|g8f8 d4e6 f7e6 d2d8|698|da
00LUZ|rnb1k1nr/1ppp1ppp/8/p1bPp3/4P2q/2PB4/PP3PPP/RNBQK1NR w KQkq -|g1f3 h4f2|699|m1
01v9U|6rk/p1RR2p1/4qp1Q/4p3/6Pn/P4P2/1P6/K7 b - -|g7h6 d7h7|699|m1
02k8t|4r1k1/5pp1/p4b1p/1pBQq3/1P6/P7/5PPP/3R2K1 w - -|d5d7 e5e1 d1e1 e8e1|699|br m2
0JA43|r7/k1q3pp/pp6/1NN1Q3/2P5/8/PP3PPP/5K2 b - -|a6b5 e5c7|699|hg m1
0c9BF|8/4ppkp/2r3p1/p7/2n5/5P1P/P4PK1/2RR4 w - -|d1d4 c4e3 f2e3 c6c1|699|da
0dTSY|7B/p6p/8/3k3p/1pp4P/3p1P2/PP5r/3R1K2 w - -|h8f6 h2h1 f1g2 h1d1|699|sk
09OHV|6Qk/p1p2r1p/1p4pB/2n1p3/2P1q3/P1P4P/5P1K/3R2R1 b - -|h8g8 d1d8 f7f8 d8f8|700|m2
0AYHR|5k2/3R4/5Pp1/1b4P1/8/1p6/2p2KP1/2n1R3 w - -|d7b7 c1d3 f2g3 d3e1|700|fk
0C610|1r4k1/4n1pp/2p5/1p2N2P/p2P4/2P3P1/5P2/1R3K2 b - -|g8f8 e5d7 f8e8 d7b8|700|fk
0DKWs|r7/4k3/6R1/8/3P4/3K4/8/8 w - -|g6g3 a8a3 d3c4 a3g3|700|sk eg
0Hj0c|3r4/1Bp1k1p1/p1Q1pb1p/8/1P3P2/P3P3/3r2PP/2n4K w - -|c6c1 d2d1 c1d1 d8d1|700|br fk m2
0QUrI|5Q2/7p/2q2pp1/7k/p4PP1/7P/1P5K/8 b - -|h5h4 f8h6|700|eg m1
0f15g|2R5/3K1k2/5P2/8/8/5r2/8/8 b - -|f7f6 c8f8 f6e5 f8f3|700|sk eg
12jUY|2Q5/4b1kr/3p1p2/3P1P2/6P1/5K2/8/8 w - -|c8c3 h7h3 f3e4 h3c3|700|sk
1NF8G|8/8/2k1P3/5K1p/7P/p7/8/8 w - -|f5f6 a3a2 e6e7 a2a1q|700|eg pr
2UUvh|8/8/8/5k2/5p1p/5RpK/8/8 w - -|h3h4 g3g2 f3a3 g2g1q|700|eg pr
39Yv1|1r4Rk/2p2P1p/p2pB3/K1nP4/8/1p3P2/2P5/8 b - -|b8g8 f7g8q|700|pr m1
3h3CM|5r1k/6p1/p1Rp1r1p/3Np2Q/P1P1P1n1/6B1/2P3PP/5qRK w - -|h5g4 f1g1 h1g1 f6f1|700|df m2
4cLD9|6B1/8/8/p7/1p6/2p4R/1k1K1P2/8 w - -|d2d1 c3c2 d1e2 c2c1q|700|df pr
4hmmj|3Q1nk1/3P1p2/5P2/5r1p/3K3p/8/8/8 b - -|f5f1 d8f8 g8f8 d7d8q|700|df pr m2
02HIO|r1b1k2r/pp3p2/1qp2p1p/3Pn3/N7/5P2/PPP2bPP/1R1QKBNR w Kkq -|e1e2 b6e3|701|m1
08AAc|8/8/5p1p/5k2/4n3/6RP/5P2/5K2 w - -|g3b3 e4d2 f1e2 d2b3|701|fk
0Kw3Q|4r1k1/5ppp/p7/8/3RR2P/6q1/6P1/7K b - -|e8e4 d4d8 e4e8 d8e8|701|br m2
0MRAc|4r3/2p5/3pr1k1/pPp2p1p/P1P2KpP/2R1PP2/5P2/6R1 w - -|g1g3 e6e4 f3e4 e8e4|701|eg m2
2kjus|3rR1k1/3P1ppp/8/1p6/8/1r3N1P/5PP1/6K1 b - -|d8e8 d7e8q|701|pr m1
5FK4g|4r1N1/p2k1b1r/Pp1p1Pp1/1PpPp1P1/2P1P3/4K2R/8/8 b - -|e8f8 h3h7 f8g8 h7f7|701|pn hg
0C7kn|r4k2/pb5p/1p4q1/1NpRp3/P7/Q3P1P1/5P1P/6K1 w - -|d5e5 g6b1 a3c1 b1c1|702|m2
0NQAW|r5k1/2B2ppp/r4b2/1p1RN3/8/1nP5/5PPP/3R2K1 b - -|f6e5 d5d8 a8d8 d1d8|702|br m2
0Rutq|2rq3k/5Q2/3p4/3Pb3/p7/7R/Pr4P1/K7 b - -|d8h4 h3h4|702|hg m1
18kms|8/5k1K/2p1p1P1/pp6/3Pp3/7p/P1P5/8 b - -|f7f8 g6g7 f8e7 g7g8q|702|df eg pr
1HcF9|2k4r/p6r/4p3/3p4/2p3P1/8/PPP3P1/R4RK1 w - -|f1f6 h7h1 g1f2 h1a1|702|sk eg
1Q3G2|3qRrk1/5ppp/1p6/1Qp5/1n6/1P1P2P1/r1P2P1P/4R1K1 b - -|d8c7 e8f8 g8f8 b5e8|702|df m2
2COAG|8/8/R2b1rp1/4k1K1/6P1/8/8/8 b - -|e5e6 a6d6 e6d6 g5f6|702|df
355SP|8/8/1p1k2p1/3Pb2p/4P3/8/1pKN3P/8 b - -|g6g5 d2c4 d6c5 c4e5|702|df
0135c|8/3n1k2/p3p1p1/3p2P1/2pP2N1/PrP1KP2/1P4R1/8 w - -|e3d2 b3b2 d2e1 b2g2|703|sk
02Qrx|8/2R3P1/5k1K/8/1r6/8/8/8 w - -|g7g8q b4h4|703|m1
07MUp|1r4k1/2q2pp1/4R2p/p2p4/2pP4/2P3QP/Pr3PP1/1B2R1K1 b - -|c7g3 e6e8 b8e8 e1e8|703|m2
0QWn7|6k1/6p1/8/3P1N1p/8/4b3/5p1P/3R2rK w - -|d1g1 f2g1q|703|pr m1
0SBt2|1r3k2/7R/1p3p1p/p6K/8/P7/1P4P1/8 b - -|b8c8 h7h8 f8e7 h8c8|703|sk eg
0yBhZ|5rQk/pb2qP2/1p1r3p/2p5/2BPpP2/2P5/PP1B2PP/R5K1 b - -|f8g8 f7g8q|703|pr m1
11bTt|r3nNk1/ppp1ppbp/6p1/4q3/8/2N5/P1P2QPP/R4RK1 b - -|g7f8 f2f7 g8h8 f7f8|703|df m2
1QtHH|r5r1/pp3p1k/1q1p1Pb1/5R1Q/7P/3B4/PPP3P1/R6K b - -|g6h5 f5h5|703|da m1
1aiXh|8/8/8/3k4/5R2/5p2/2p5/2r1BK2 w - -|f4f3 c1e1 f1e1 c2c1q|703|df pr
4UIaD|5r2/4K2k/4P1p1/p6p/7P/8/8/6R1 b - -|h7g7 g1g6 g7g6 e7f8|703|df eg
020iD|r2qkb1r/2p1pppp/p1n2nb1/1N2N3/B2P2P1/7P/PPP5/R1BQK2R b KQkq -|c6e5 b5c7|704|m1
02KAh|r1bq1k1r/pppp2p1/2n2n1p/2b3BB/4P3/1Qp2N2/P4PPP/RN3RK1 b - -|h6g5 b3f7|704|m1
03NM5|r6k/ppp3pp/8/3P4/2qn2QP/Pn3P1B/KP6/6R1 b - -|c4d5 g4g7|704|m1
0Cujp|2kr4/ppp2ppp/6b1/6B1/1bPp4/8/PP2RPPP/6K1 b - -|d8d7 e2e8 d7d8 e8d8|704|m2
0E0Ky|2k5/pp4R1/2p5/8/1P5P/P4PK1/8/r7 w - -|h4h5 a1g1 g3f4 g1g7|704|sk eg
0Ram8|r3r1k1/ppp2ppp/3p1qn1/3P1n2/8/2P4B/PP3PPP/R1BQR1K1 w - -|d1c2 e8e1|704|br hg m1
0cZCd|2R4k/6p1/3pr2p/p2Pb3/P4r1q/1P1Q1p1P/5P2/5R1K b - -|e6e8 c8e8 f4f8 e8f8|704|hg m2
0nFTM|6k1/2r2ppp/8/8/8/P1b5/5BPP/2R3K1 w - -|f2g3 c3d4 g1f1 c7c1|704|da
0yfm2|2brr1k1/2p2pp1/pp5p/8/4NPP1/1P1P3P/P4K2/R3R3 b - -|d8d3 e4f6 g7f6 e1e8|704|da
7w77W|8/8/1QK5/2p5/P2r4/2kp4/8/8 w - -|b6c5 d4c4 c6d6 c4c5|704|dm pn
01tHG|4k2r/4bppp/4p2n/1Q2P3/3pqPP1/7P/1P1P4/2B2RK1 b k -|e8f8 b5b8 e7d8 b8d8|705|m2
04BWh|8/1pkn3Q/2pb4/p3q3/8/5R2/PPB2rPP/7K w - -|f3f2 e5e1 f2f1 e1f1|705|fk m2
0Ddcg|3rR2k/5Qpp/p2N1p2/6q1/6n1/1P6/P5PP/3R3K b - -|d8e8 f7e8|705|br m1
0PGIE|r5k1/1Rpn1ppp/2p5/3pP3/5P2/2r1q3/PQ4PP/R6K b - -|d7c5 b7b8 a8b8 b2b8|705|br m2
3E80f|1r4rk/p5Qp/4R3/3p4/2pB4/7P/P1q2PP1/4R1K1 b - -|g8g7 e6e8 b8e8 e1e8|705|pn m2
4wcF0|R5k1/5rpb/3p4/2pB1P2/1r1pP1R1/1P1Pq1bP/2P5/5K2 b - -|b4b8 a8b8|705|pn hg m1
03unM|7k/p1p3R1/1p1n2Kp/3P3p/8/8/P6P/8 w - -|g6h6 d6f5 h6g6 f5g7|706|fk
04xcR|2r3k1/1p2bpp1/1q2p2p/pP1pP3/r4P2/1RP3PP/2Q4K/1BR5 b - -|a4c4 c2h7 g8f8 h7h8|706|m2
0AG9S|6k1/4Qp1p/6p1/8/8/2Pq4/PP1r1PPP/1K5R w - -|b1a1 d2d1 h1d1 d3d1|706|br m2
0CDhI|2r2r2/p4pk1/3R2p1/1b6/1Q2P3/5N1P/PPq3P1/1K5R w - -|b1a1 c2c1 h1c1 c8c1|706|br m2
0QFfu|r2k1bnr/pp3ppp/8/1B1p1p2/8/1P5P/P1KN2P1/R3R3 b - -|f8b4 e1e8 d8c7 e8a8|706|sk
1YWtF|3r1k2/p2P1pp1/2B4p/2p5/3b4/P6P/5PP1/4R1K1 b - -|d4f6 e1e8 d8e8 d7e8q|706|pr m2
3MCgB|5rk1/pp3Qpp/8/1q6/8/1B5P/PP4P1/3R3K b - -|f8f7 d1d8 b5e8 d8e8|706|pn m2
8eYCj|3r3R/pp2kp2/8/2P5/4q3/6Q1/PP3P2/6K1 w - -|g3c7 d8d7 c7d7 e7d7|706|dm
01P8L|3r3r/4bk2/1RQ1p3/3pP2p/P2n4/5p1P/6P1/R5K1 w - -|c6c3 d4e2 g1h2 e2c3|707|fk
01sub|3r2kr/p5pp/1p2Q3/2pNP3/3n4/4B3/PP4PP/5RK1 b - -|d4e6 d5e7|707|m1
04jjb|r1b1nrk1/pp2p2p/1q1b2p1/3P2N1/8/2N5/PP2B1P1/R1BQ2KR w - -|c1e3 b6e3|707|hg m1
05XG4|8/5kpp/5p2/BR6/1Ppb4/8/P1Pr2bP/6RK w - -|g1g2 d2d1 g2g1 d1g1|707|m2
07oyn|8/8/5p1p/R3k3/4p1PK/4r3/8/8 b - -|e5f4 a5f5|707|eg m1
08oXh|2r3k1/5ppp/3Q4/p3n1P1/1p2PR1P/P1P1q3/1P6/1K1R4 b - -|e3f4 d6d8 c8d8 d1d8|707|br m2
0MmZ4|1k1r3r/pp6/2pbN1p1/8/7p/P3q3/1PP2PPP/3RR1K1 w - -|e1e3 d6h2 g1h2 d8d1|707|da
0atlD|r5k1/p4ppp/b1Q5/2P1p3/2q5/5PK1/P1P3PP/8 b - -|a6b5 c6a8 b5e8 a8e8|707|hg m2
17p9v|rnb2rk1/pp3Qpp/3p4/2p5/2B5/2q5/P1P2PPP/R1B1R1K1 b - -|f8f7 e1e8|707|pn m1
184e9|k2r4/PR4p1/2p1p1n1/4Pn2/3P1Pp1/2P2r2/Q2KB1q1/1R6 b - -|f3e3 b7b8 d8b8 a7b8q|707|da pr m2
4hd3N|4rrk1/1p1n1ppp/p1p1b3/8/3N4/1PP2N1P/P4KP1/R2R4 b - -|c6c5 d4e6 e8e6 d1d7|707|df da
00ghH|5r1k/6p1/1Q2pq1p/P4r2/3P4/2P1R3/6PP/4R1K1 w - -|d4d5 f5f1 e1f1 f6f1|708|m2
07Knw|2r3k1/4nppp/8/p2p4/Pp1NPn2/1R1P2N1/4BP1P/2qQ1K1R w - -|d1c1 c8c1 e2d1 c1d1|708|m2
0DdIM|8/8/4R2p/2k1Pp2/P4Pp1/2r3K1/7P/8 w - -|g3h4 c3h3|708|eg m1
0L6re|4r1k1/6pp/8/8/2Rp4/8/PPP4r/1K3R2 b - -|e8e2 c4c8 e2e8 c8e8|708|eg m2
0gC5o|r1b2rk1/1pppnppp/p4q2/4n3/B2QP3/2N5/PPP2PPP/R1B2RK1 w - -|f2f4 e5f3 f1f3 f6d4|708|da
01FjT|r3k1nr/pp2B3/2p1p3/3q3p/4N1p1/3P2P1/PPP2P1P/R3Q1K1 b kq -|g8e7 e4f6 e8f7 f6d5|709|fk
04EEw|4r1k1/p2R1p1p/1p2n1p1/5p2/1PB5/5P2/P1P4P/7K b - -|e6f4 c4f7 g8f8 f7e8|709|fk
0CuVU|8/4K1k1/6p1/5pnp/8/7P/5RP1/8 w - -|e7d6 g5e4 d6e5 e4f2|709|fk
0JYj9|8/2r3p1/R2k1p2/2pp1Pp1/6P1/2P2K1P/8/8 b - -|d6e5 a6e6|709|eg m1
0KnOn|r2q1rk1/1p2bppp/p4n2/4Q3/2B3b1/1P4N1/PBn1NPPP/R4K1R w - -|a1d1 d8d1|709|hg m1
0VViG|rk1qR3/1pp2Q2/p1p2p2/3n4/3B4/2b2N2/P1PN1PPP/6K1 b - -|d8e8 f7e8|709|hg m1
2yfqE|Q7/8/7r/1B1p2kn/Np1bp3/1P1P4/P5PP/5RK1 w - -|g1h1 h5g3|709|pn m1
02AZ6|2r5/2r4k/p5q1/7p/3p3P/1p6/1P1Q4/K5R1 w - -|g1g6 c7c1 d2c1 c8c1|710|m2
02qXX|r1q2r2/pbpk1Np1/1p2p1Bp/4P3/3P3Q/2n5/P1P3PP/R4RK1 w - -|h4g3 c3e2 g1h1 e2g3|710|fk
04hZD|8/p1p4p/2p2kp1/3pN3/8/3PR3/PrP2PPP/6K1 w - -|e5c6 b2b1 e3e1 b1e1|710|br m2
0A0RG|1br2n1k/1pq3pp/pN3p2/5N2/3P4/3Q4/PP3PPP/R5K1 w - -|d3g3 c7c1 a1c1 c8c1|710|br m2
0GN0H|5r1k/p3n2p/1p3Pp1/3B4/7P/5p1K/PB3P2/8 b - -|e7d5 f6f7 d5c3 b2c3|710|da m2
0MS2N|2r3k1/p4ppp/1p2p1n1/q3N3/3Q4/P7/2r2PPP/3RR1K1 b - -|g6e5 d4d8 c8d8 d1d8|710|br m2
0Qw55|8/3r4/1R3pkp/8/8/6P1/2r4P/4R1K1 w - -|e1e6 d7d1 e6e1 d1e1|710|eg m2
0hm14|r2q1r1k/1pp1bppP/p2p4/7P/4P1b1/2N1QP2/PPP5/2KR2NR w - -|f3g4 e7g5 e3g5 d8g5|710|pn
16AmD|8/6p1/5k1p/1n6/3N4/p2K4/5PPP/8 w - -|d4b5 a3a2 b5c3 a2a1q|710|eg pr
5Cz2E|r3Rqk1/Q4ppp/1p1N4/3P4/5nb1/2P5/P4PPP/4R1K1 b - -|a8a7 e8f8 g8f8 e1e8|710|df m2
00DAs|r5nr/ppp3p1/3bBk1p/4nP2/3p4/8/PPPN1P1P/R1B1K2R b KQ -|g8e7 d2e4|711|m1
02fqW|2r3k1/R5n1/3r2p1/1P3p2/1p1P4/8/1P3PPP/4R1K1 w - -|e1e7 c8c1 e7e1 c1e1|711|br m2
070Sq|k1r2r2/p5pp/1p6/4R3/3P4/1P2P3/6PP/3R2K1 w - -|d1d3 c8c1 d3d1 c1d1|711|eg m2
08tEX|2rr2k1/pp3pp1/5b1p/3q4/2PPR3/P2Q1P2/1B4PP/4R1K1 b - -|c8c4 e4e8 d8e8 e1e8|711|m2
0P8F4|3r1k2/p1q2ppp/8/2p5/4Q3/2P5/P4PPP/4R1K1 b - -|f8g8 e4e8 d8e8 e1e8|711|br m2
3gDVi|1r4k1/1bpp2Pp/1pn1p1qB/4P3/p5Q1/P1P3P1/2P3BP/5RK1 b - -|g6g4 f1f8 b8f8 g7f8q|711|pr m2
8ftA2|7n/7P/8/p7/8/1K2Pk2/5P2/8 b - -|f3f2 e3e4 f2e3 e4e5|711|dm eg
03A3f|2kr3r/ppp2p2/2pbb2p/6p1/3N1q2/2NP3P/PPP1QPP1/R4RK1 w - -|d4e6 f4h2|712|m1
0DE0i|r4rk1/1pp3pB/p1b1p2p/8/2Pq2N1/1P5P/P1Q2RnK/5R2 b - -|g8h8 f2f8 a8f8 f1f8|712|m2
0QlDG|8/2R2ppp/p7/3kP3/1p3K2/1P1r2P1/P6P/8 b - -|d3d2 c7d7 d5c6 d7d2|712|sk eg
16Hgj|3k4/7R/8/2PP4/3K3p/r7/8/8 w - -|h7h4 a3a4 d4e5 a4h4|712|sk eg
1FdCM|3r3r/ppp1k2p/3bppn1/8/8/1P2P2P/P1P2PP1/2KR1BNR w - -|g2g4 d6a3 c1b1 d8d1|712|df da m2
2C6xk|4r2k/p3r2p/1p6/6p1/5b2/1BN5/PPPR3P/2K2R2 w - -|c3d5 e7e1 f1e1 e8e1|712|pn m2
3LwDW|8/6K1/p6Q/3k4/6P1/6P1/8/2q5 b - -|c1h6 g7h6 d5e6 g4g5|712|dm
043V9|r2q1rk1/2n2p1n/2pp2R1/pp2P2p/3P4/P1PB2QP/1P1N2P1/R5K1 b - -|f7g6 g3g6 g8h8 g6h7|713|m2
04lXe|4rQ1k/p5pp/1p5q/n7/3P2nN/2P1r1P1/PP2B2P/R4RK1 b - -|e8f8 f1f8|713|br m1
0GkwE|8/3R4/3r3p/3kp1pP/6P1/5K2/8/8 w - -|d7d6 d5d6 f3e4 d6e6|713|dm
0iJgZ|2rr2k1/pp2ppbp/6p1/5b2/3B3P/qP6/P1P2PP1/QK1R1B1R w - -|d4g7 d8d1|713|hg m1
02Bfb|1rb1k2r/1pq1bp2/p1n1p3/3p2pp/4P1n1/1BN2Q2/PPP1NPPP/2BR1RK1 w k -|e4d5 c7h2|714|m1
03B7b|7k/p5p1/1p5b/5B1Q/1P3q1p/7P/5PP1/7K b - -|a7a5 h5e8|714|m1
0uTUT|r2r4/2p1bkpp/ppp2p2/8/2b1P3/P2NB3/1PP2PPP/R2R2K1 b - -|d8d7 d3e5 f6e5 d1d7|714|da
15gs8|8/8/8/p1P3r1/R2k4/4p3/4K3/8 b - -|d4c5 a4a5 c5d4 a5g5|714|sk eg
5gWTC|8/K7/2p5/8/3k4/8/P7/8 w - -|a7a6 c6c5 a2a4 c5c4|714|dm eg
03gtp|5rk1/R2P2p1/1p5p/8/3p4/8/PPr3PP/3R2K1 w - -|d1d4 c2c1 d4d1 c1d1|715|eg m2
1M3wt|B7/8/1K6/1P6/8/6kp/6n1/8 w - -|b6a7 h3h2 b5b6 h2h1q|715|pr
3hZy3|3r2k1/1b3pP1/p3p2p/1p5q/2n2P2/P5RP/1P4PK/1B1N4 b - -|d8d1 b1h7 g8h7 g7g8q|715|df pr m2
04jD6|6k1/2pb1pp1/3p4/1p1q4/P7/2P5/2B5/1RK5 b - -|b5a4 b1b8 d7c8 b8c8|716|m2
062Zq|r4rk1/ppp2Rpp/2n5/4P3/2B5/2P2R1P/P1P3P1/6K1 b - -|c6e5 f7f8|716|da m1
08sUm|r1r4k/4qpp1/n3B2p/1pppP2P/2nP1N2/P2R2P1/2Q2P2/R5K1 b - -|f7e6 f4g6 h8g8 g6e7|716|fk
09YGk|2r5/8/5R2/rk4R1/p1p5/1p5P/1P4P1/6K1 b - -|b5b4 f6b6 a5b5 g5b5|716|eg m2
0BHHN|7r/1p1k4/pp1p4/3P2p1/4P3/8/PPr2P2/R3K1R1 w Q -|g1g5 h8h1 g5g1 h1g1|716|eg m2
0JmAe|r2qk2r/1b1ppp1p/p3P1pb/Pp6/3Q4/2N2N2/1PP2PPP/R3K2R b KQkq -|e8f8 d4h8|716|hg m1
0NPtj|2r3k1/1R4pp/p7/2Pp4/3P2p1/8/r4PPP/4R1K1 b - -|c8e8 e1e8|716|eg hg m1
0Z647|8/8/1p2R3/8/k6r/2K5/8/8 b - -|b6b5 e6a6|716|eg m1
1BXn6|8/6k1/8/8/P7/1r5R/6K1/8 b - -|b3h3 g2h3 g7f6 a4a5|716|dm
1KlMF|1r2R2k/5Pp1/6Pp/2p5/1p6/1p6/P4K2/8 b - -|b8e8 f7e8q|716|pr m1
01BKZ|2kr1bnr/ppp2ppp/8/8/8/q4N2/bPPBPPPP/2KR1B1R w - -|b2a3 f8a3|717|m1
04Oe7|6k1/pR3pp1/2p2n1p/6r1/3P1q2/P6P/1PQ2P2/5K2 b - -|f4f3 b7b8 f6e8 b8e8|717|m2
08yjS|8/1p6/pPr1k3/4p1pR/6P1/6K1/8/8 b - -|c6b6 h5h6 e6d7 h6b6|717|sk eg
0CZ3f|8/4kp1p/8/8/p7/2N1rP2/2K3PP/8 b - -|a4a3 c3d5 e7e6 d5e3|717|fk
0Ggii|4r1k1/pp3ppp/8/8/1P1b4/P4P2/2Q1p1PP/3R2K1 w - -|d1d4 e2e1q|717|pr m1
0NoGh|2r3k1/1bp3pp/p3pr2/1p1n4/1P1PB3/P5Q1/1B1q1PPP/2R1R1K1 w - -|c1c2 d2e1|717|hg m1
1AQUg|5r2/1p6/p2k1p2/4p3/P3P3/8/1n1p1PPP/1R4K1 w - -|b1b2 d2d1q|717|pr br m1
3eRAL|8/7p/2n1kp2/8/1pN5/3NK3/r2B2PP/8 w - -|d3c5 e6d5 c5b3 d5c4|717|dm fk
4j3Io|8/3k4/5p1p/2K2P1P/5P2/8/8/8 w - -|c5b6 d7d6 b6b5 d6d5|717|dm eg
02dPT|1r4k1/p4pp1/1p3b1p/3Q1B2/5p2/2q4P/P4PP1/3R2K1 b - -|b8d8 d5d8 f6d8 d1d8|718|m2
0DuXw|6r1/p4k1p/5n2/2p1PQ2/5p2/2P5/P2r2qP/6RK w - -|g1g2 d2d1 g2g1 d1g1|718|m2
0rDjo|2rqr1k1/pb3ppp/1p2p3/P7/2PB2n1/3B1PP1/2P3KP/R2Q1R2 b - -|d8d4 d3h7 g8h7 d1d4|718|da
1Aokp|8/1R6/5k2/8/5P2/5K2/5P2/7r w - -|b7b3 h1h3 f3e4 h3b3|718|sk eg
1KHXO|8/8/5K2/5B2/5kP1/4p3/8/8 w - -|g4g5 e3e2 g5g6 e2e1q|718|eg pr
1QX7R|6k1/6p1/p3b2p/1p1pP3/3P2p1/PP3rP1/2B3K1/2R5 b - -|f3c3 c2h7 g8h7 c1c3|718|da
1jOBd|6rk/b1p3Qp/p1p5/3p4/1PP2R2/P1B1N3/3Pq3/7K b - -|g8g7 f4f8|718|pn m1
32nGf|3r4/pp3k2/5P2/7b/8/P3R2P/1PPKp3/4R3 w - -|d2c1 d8d1 e1d1 e2d1q|718|pr m2
02Cjp|3r2k1/pp3pp1/8/8/4bqnR/PB6/2P3PP/5Q1K w - -|f1f4 d8d1 f4f1 d1f1|719|m2
02QHx|r2q1rk1/pp3ppp/4p3/8/1b2B3/4R2Q/PP2nPPP/R1B3K1 w - -|e3e2 d8d1 e2e1 d1e1|719|fk m2
0TNkm|r5k1/5p1p/2pRn1pb/4P3/1qP1NP2/6P1/2r3BP/2Q1R2K w - -|c1c2 b4e1 g2f1 e1f1|719|hg m2
0AoAV|1r4k1/2R3p1/4p2p/1b2np2/2p1B3/6P1/1P1R1P1P/6K1 w - -|e4b1 e5f3 g1g2 f3d2|720|fk
0AsAa|7k/5K2/8/8/p4R2/r7/8/8 b - -|a3a1 f4h4|720|eg m1
0D7az|r1b2q1k/ppp4p/2nb1Bp1/8/2BP3Q/8/P4PPP/R4RK1 b - -|f8f6 h4f6|720|hg m1
0Mpmq|8/p1p2p2/4bk1p/1p6/1Pp1PbP1/2P5/P4NP1/1K1B4 b - -|f6g5 f2h3 g5h4 h3f4|720|df
0Ohid|r1b2R2/pp6/3k4/3P2p1/4P3/1BP3P1/P7/4K3 w - -|e1e2 c8g4 e2e3 a8f8|720|da
0lOi4|4k3/6K1/4rp1P/6p1/6P1/8/5P2/8 b - -|e8e7 h6h7 e7d7 h7h8q|720|eg pr
2G3lX|8/6p1/p4pkp/2p5/2N1bP2/2K1P1P1/1P5P/8 b - -|g6f5 c4d6 f5g4 d6e4|720|df
2iXrQ|5rk1/1p2nQpp/5b2/p7/1q6/1B2B3/PP3PPP/3R2K1 b - -|f8f7 d1d8|720|pn m1
5UQ6j|8/1rk2pp1/7p/3p4/8/1R2K2P/5PP1/8 w - -|b3b7 c7b7 e3d4 b7c6|720|dm
01rp4|8/ppQ3p1/2b1p1k1/3q1n2/3P4/4B3/5PPP/R5K1 w - -|c7f4 d5g2|721|m1
02Zfe|2k2b1r/1pp2Npp/p3pn2/8/8/6P1/PPP1KP1P/3R4 b - -|h8g8 d1d8|721|m1
04Ldg|3r2k1/1bqr1pp1/p3p2p/1p2p1bN/4P1QP/2P3R1/PP1p1PP1/3R1BK1 b - -|g5f4 g4g7|721|m1
0A8Dd|r3R1k1/pp3ppp/1qn5/5b2/1Pp2p2/2Pp1B2/P1Q2PPP/4R1K1 b - -|a8e8 e1e8|721|br m1
0CKct|5r1k/6pp/3p4/2p1pNP1/2P1P1qP/3PK3/1RR2P2/r7 b - -|f8f5 b2b8 f5f8 b8f8|721|br m2
0DCmF|8/5k2/p1p3p1/1p2B3/2b4P/P2n1PP1/2R3K1/8 w - -|e5d4 d3e1 g2f2 e1c2|721|fk
0DyRd|r1r3k1/pp2qpp1/6p1/4p1NR/3p4/3Q2P1/PPP2PP1/1K5R b - -|g6h5 d3h7 g8f8 h7h8|721|m2
0LCoH|8/8/8/1p6/1k1p2P1/5r1P/R2K4/8 w - -|g4g5 f3f2 d2d3 f2a2|721|sk eg
0xwOh|6k1/p1r1P1p1/1p3p1p/nP1p1P2/7r/8/P4PK1/4R3 b - -|g8f7 e7e8q|721|pr m1
1aybX|3rr1k1/p5p1/1pQ5/2b3Rp/2P5/8/1B3qPP/5RK1 w - -|f1f2 d8d1|721|pn m1
00Lvv|2k2br1/1pprn3/p4p2/4p2Q/4P2P/2NqB3/PP4PK/3R4 b - -|d3e3 h5e8 d7d8 d1d8|722|m2
00TAb|6k1/5pp1/p1N1b3/1n5p/1B4P1/P4P1P/2K5/8 b - -|e6d5 c6e7 g8h7 e7d5|722|fk
02MgK|2r3k1/q5pp/4Qp2/8/1Ppb4/5PPP/7K/4BB2 b - -|g8h8 e6c8|722|br hg m1
038VO|2r1r3/p6k/5pRp/3Q1P2/3P1b1P/8/PP3PP1/3Rq1K1 w - -|d1e1 e8e1|722|m1
0B9v1|r2qk2r/2p1n1pp/p1pbb3/8/3Q4/8/PPP2PPP/RNB1R1K1 w kq -|e1e6 d6h2 g1h2 d8d4|722|da
0BwF5|r1b1r1k1/p1p2pp1/3q3p/2bN4/1P6/P2B4/2P2PPP/R2Q1RK1 b - -|d6d5 d3h7 g8h7 d1d5|722|da
0mYbl|8/p2k4/1p4Pp/3Pr3/2P4P/8/PP6/5K2 b - -|e5h5 g6g7 h5h4 g7g8q|722|eg pr
1GDM1|5R2/8/5n2/5k2/2p4P/5p2/2K5/8 w - -|h4h5 f3f2 h5h6 f2f1q|722|pr
1XBCI|8/8/8/5p2/1RP5/1R3bkp/8/6K1 w - -|c4c5 h3h2 g1f1 h2h1q|722|df pr m2
009fH|rn2kb1r/pp2pppp/2p2n2/8/3q2b1/1Q6/PPP2PPP/RNB1KBNR w KQkq -|b3b7 d4d1|723|m1
02hUg|2k2r2/1pp3p1/p7/7p/1P6/2r4P/5qPQ/5RK1 w - -|f1f2 c3c1 f2f1 c1f1|723|m2
047hJ|2r5/QR2bkpp/2qp4/3n1p2/3Bp3/8/P4PPP/5RK1 w - -|f1b1 c6c1 b1c1 c8c1|723|br m2
0E3RY|r1b3k1/pp3ppp/4pn2/P1n5/3Q4/4P3/5PPP/2qB1KNR b - -|c5e4 d4d8 f6e8 d8e8|723|m2
0NyKW|2r5/2r1kpp1/p6p/P4p2/1p3P2/1PpR4/2K3PP/4R3 b - -|e7f6 d3d6|723|eg m1
0ZDFR|8/1p6/8/PP6/4p3/2P5/4K1pk/6R1 w - -|e2f2 e4e3 f2e3 h2g1|723|df eg
1IZfH|3rk2r/1p5p/p1p1pp2/8/1P1P2p1/P2Pq3/4B3/1R2RKN1 b k -|g4g3 e2h5 e8e7 e1e3|723|da
1KF3s|4rrk1/p1p3pp/1p1p4/8/2PP4/P1P3Q1/3qp1PP/3RR2K w - -|d1d2 f8f1 e1f1 e2f1q|723|pr m2
20jqR|4rQ1k/4P1pp/6q1/1p3b2/8/8/pB4PP/4R1K1 b - -|e8f8 e7f8q|723|pr m1
2PKi7|8/6kP/6P1/5K2/5P2/6r1/8/8 b - -|g3g6 h7h8q g7h8 f5g6|723|df pr
2lVIu|8/7k/P7/5p2/3b4/7p/4K3/6B1 w - -|g1d4 h3h2 e2f2 h2h1q|723|eg pr
03R9Y|Qnk5/2p3b1/pp1r3p/3p2p1/NP1P2n1/P3qr1P/1BR3P1/5R1K w - -|f1f3 e3e1 f3f1 e1f1|724|m2
03RGi|3r2k1/p1q2ppp/1p6/1Q1R4/2p3n1/2P1PN2/PP3PP1/6K1 b - -|d8d5 b5e8|724|m1
07at5|5r2/p1r5/1p4pk/3RQp1p/5P1q/8/PPP3P1/1K2R3 w - -|e5c7 h4e1 d5d1 e1d1|724|hg m2
0AX1p|4Q3/pp4pk/1q1Bpp1p/3pP3/8/P6P/2r2PP1/3R2K1 w - -|e8e6 b6f2 g1h2 f2g2|724|m2
0fNoJ|r2qkb1r/pp1n1ppp/n2B4/1Npp1b2/Q2P4/P7/1P2PPPP/R3KBNR b KQkq -|d7b6 b5c7|724|da m1
162iU|7k/pb5p/1p3qp1/3pP3/1P6/P2Bb1P1/1BP4P/7K w - -|e5f6 d5d4 d3e4 b7e4|724|da eg m2
01LBw|r6r/ppp1kBp1/2np4/4p3/4P1p1/P2P3q/1PPN1P2/R2Q1RK1 w - -|d1g4 h3g4|725|hg m1
09Naa|4k3/5n2/R7/6p1/2K5/8/P7/8 w - -|a6g6 f7e5 c4d5 e5g6|725|fk
0IygR|8/1k6/8/1PPKn3/8/8/8/8 b - -|e5d7 c5c6 b7b6 c6d7|725|eg fk
0Uod5|2r1k2r/p2b1ppp/1b2p3/3pP3/8/P3B3/5PPP/RNR3K1 w k -|e3b6 c8c1|725|br hg m1
0hExx|2r4k/2pQ2pp/3p1p2/p2Pp3/P1P5/1q4P1/5P1P/4R1K1 b - -|b3c4 d7c8|725|br hg m1
0i36E|7r/5k2/2p5/6P1/1p6/3P4/R4K2/8 w - -|a2b2 h8h2 f2f3 h2b2|725|sk eg
3C1sr|8/2RP1n2/4K3/1p5k/2p5/6P1/P7/3r4 b - -|f7d8 e6e7 d8f7 e7f7|725|tr dm
3ba2G|2rq3k/1p4RP/1pn5/3p4/1P3r2/P2Q1P2/7P/5KR1 b - -|d8f6 g7g8 c8g8 h7g8q|725|pr m2
01qhs|2r2k2/R4B1p/1p2p3/8/4P3/1P2P1P1/P2r3P/6K1 w - -|f7e6 c8c1|726|m1
03mkp|r1b1r1k1/p1R2pp1/2Q4p/8/3N4/2P1q3/PP4PP/R5K1 w - -|g1h1 e3e1 a1e1 e8e1|726|br m2
08p4U|6Qk/4R1pp/p3p3/1pq3r1/8/P1P1P2P/1P3RP1/6K1 b - -|h8g8 e7e8 c5f8 f2f8|726|m2
0Bcja|4rrk1/1p4p1/p4np1/3pqbN1/2p4Q/P4PP1/BPPN3P/R2K1R2 w - -|d1c1 e5e1 f1e1 e8e1|726|m2
0jCeA|r4rk1/pp3pp1/5n1p/2pn4/3N2q1/P7/1PQ2PPP/R1BR2K1 w - -|c2c5 g4d1|726|br hg m1
0lg4L|rnb1kbnr/pppp1ppp/4p3/4P1N1/8/5Q2/PP2KPPP/RN5q b kq -|h1h2 f3f7 e8d8 f7f8|726|df m2
1IByG|2r3k1/6pp/pp1B1p2/2b5/P7/1P1R2P1/4PP1P/6K1 w - -|d3c3 c5f2 g1f2 c8c3|726|da
2BeVF|7r/Rbq2kp1/2p2p2/3p4/2p5/2P2B2/3QPP2/1R4Kr w - -|f3h1 c7h2 g1f1 h2h1|726|df m2
48mxy|rnbq1r1k/ppp3bp/6p1/5p2/2B1p2N/2P1P1P1/PP1NQPP1/R3K2R b KQ -|b8c6 h4g6|726|pn m1
06zbS|6k1/2R2p1p/8/3br3/1P1N1p1P/6P1/2P2P2/6K1 w - -|c7c5 e5e1 g1h2 e1h1|727|m2
0IJis|5rk1/ppp2rpp/2p2P1b/8/4N1Q1/3P4/PqP3PP/4RR1K w - -|f6g7 f7f1 e1f1 f8f1|727|br m2
0OJXS|4r1k1/ppq1r2p/2p2npQ/3p4/3P1b1P/3B4/PPP1NP2/1K2R1R1 w - -|e2f4 e7e1 g1e1 e8e1|727|br m2
0vtQF|8/1N3ppk/P1b5/7p/5K2/1Q5P/5r2/8 w - -|f4e3 f2f3 e3d4 f3b3|727|sk
1gN8h|4r1k1/p1p2ppp/8/2b5/8/2NP4/PPP2RPP/R3r1K1 w - -|a1e1 e8e1|727|pn m1
37OUO|4k3/2p4P/1p3PK1/8/3q4/8/8/8 b - -|e8f8 h7h8r|727|pr m1
3Erlh|6K1/r2kB3/5P2/8/1P6/8/8/8 b - -|a7b7 f6f7 d7e7 f7f8q|727|pr
00bnX|4rr1k/ppp3pp/3b1p2/7Q/5q2/1PBB3P/P1P3P1/5RK1 b - -|f4g5 h5h7|728|m1
01Z5o|8/2R5/2p2bk1/2Np4/4p3/P7/1Pn1K3/8 w - -|c7c6 c2d4 e2e3 d4c6|728|fk
01dgp|2kr3r/2pbqpb1/p2p3p/1p1Q2p1/3N4/BP2P2P/P1P2PP1/2R2RK1 b - -|g7d4 d5a8|728|m1
02sI3|k6r/P2r1pp1/2q5/B1b1n3/3p1P2/3P2Pp/2P1Q2P/RR4K1 w - -|e2e5 c6g2|728|m1
20qM1|5r1k/pQ4pp/4P3/8/6n1/1B4q1/PP2prPP/4R1K1 w - -|h2g3 f2f1 e1f1 e2f1q|728|pr m2
2I8Jw|2r3k1/pp3ppp/4bp2/8/1q1R4/4Q3/2P1BPPP/2K5 b - -|b4c5 d4d8 c8d8 e3c5|728|df da
01E8U|r3k2r/p2n1ppp/q1pBp3/3p2Q1/1PpPb3/5NP1/1P2PPBP/5RK1 b kq -|h8g8 g5e7|729|m1
03BlZ|3r1r2/2p2pk1/p1p4p/8/3b4/2N4P/PP3PP1/R2R2K1 w - -|d1d3 d4f2 g1f2 d8d3|729|da
03Vq2|r6k/1bp1n1q1/p2p1Q2/1p6/3P4/2P5/P1B2PPP/R3R1K1 w - -|f6e7 g7g2|729|m1
04PNh|8/8/pk6/1pp1p1p1/1P1bP1P1/PN3P2/2K5/8 w - -|c2d3 c5c4 d3c2 c4b3|729|fk
0ByBQ|3r2k1/7p/p7/2pP4/2p1N1P1/2K4P/PP6/8 b - -|d8d5 e4f6 g8f7 f6d5|729|fk
0UI3M|6k1/3b1p1p/q1pb1pp1/8/1N2B3/1P2Q2P/5PP1/r2R2K1 w - -|b4a6 a1d1 e3e1 d1e1|729|hg m2
0t1SB|4k3/8/8/R2p4/3K3r/8/8/8 w - -|d4d5 h4h5 d5c4 h5a5|729|sk eg
1WWES|8/8/P7/2p2p1p/4p1pP/4P1P1/PK3k2/8 b - -|f2e3 a6a7 e3f2 a7a8q|729|eg pr
3E6AP|3r2k1/p2r3p/1p2b1p1/3RPp2/1qB2P2/2R1P2P/P3Q1P1/6K1 b - -|b4c3 d5d7 d8d7 c4e6|729|da pn
4xzH1|4K1k1/p6p/5Pp1/8/8/8/1p5P/8 b - -|b2b1q f6f7 g8h8 f7f8q|729|df eg pr m2
05zWT|1r4k1/2R3pp/3N1bn1/R1P5/1r1P4/3BPp1b/P4P1B/6K1 w - -|a5a7 b4b1 d3b1 b8b1|730|m2
0BFEw|r3r1k1/pp3ppp/2nbq3/6Q1/P6B/2P2b1P/4BPP1/R3R1K1 w - -|e2f3 e6e1 a1e1 e8e1|730|m2
0CaO8|8/2p3k1/6p1/1K6/5N1p/5P1P/3r2P1/8 b - -|d2d4 f4e6 g7f6 e6d4|730|fk
0SVoQ|r2qr1k1/pp1n1ppp/2pb1p2/7b/3P4/2P4P/PP1NBPP1/R1BQR1K1 b - -|d7b6 e2h5 e8e1 d1e1|730|hg
2AjWE|8/r7/6P1/8/5K2/3k1P2/2p5/R7 w - -|a1a7 c2c1q f4f5 c1c5|730|pr
2p875|n5k1/5p2/1P6/P3P3/5n2/2p5/2P5/2K5 b - -|f4d5 b6b7 a8c7 b7b8q|730|eg pr
3R9MO|8/7P/8/5p2/8/6k1/4p3/2R2q1K w - -|c1f1 e2f1q|730|pr m1
4SHFG|1R6/3b1pk1/4p1p1/2QpP1Pp/2p2P1P/r7/2q5/4B1K1 b - -|a3a1 c5f8 g7h7 f8f7|730|df m2
05vYM|8/5nkp/R7/p7/1bB2P2/8/6PP/6K1 w - -|a6a7 b4c5 g1f1 c5a7|731|fk
08az4|3r2r1/pppQ2R1/4P2k/2b5/6P1/1P6/PBn3PP/RN5K w - -|d7f7 d8d1 f7f1 d1f1|731|br m2
09XtO|6k1/p2r4/1pN1n2p/6p1/PPP2pP1/2B2P1P/2K5/8 b - -|g8f7 c6e5 f7e8 e5d7|731|fk
0Du1D|4r1k1/pp3pp1/2p1qn2/6B1/8/2P2Q2/P1P2PPP/3r1RK1 w - -|f1d1 e6e1 d1e1 e8e1|731|br m2
0Olgf|3r1rk1/pq6/2p2P2/5p2/3P3P/5P2/PPP5/1K1R2R1 b - -|g8f7 g1g7 f7f6 g7b7|731|sk
0WfOR|rn1qr2k/pbp3pp/1p3R2/7Q/2B1p3/2P5/PPP3PP/R1B3K1 b - -|d8f6 h5e8 f6f8 e8f8|731|hg m2
0WoNx|5rk1/1pp2p2/1p1Pq1p1/7p/3P1Bb1/2P3Q1/rP3PPP/R3R1K1 w - -|a1a2 e6e1|731|hg m1
0a8v4|r2q1rk1/3n1pp1/bp3n1p/p7/1bBP4/4PNB1/PP3PPP/2RQ1K1R b - -|a8c8 c4a6 c8c1 d1c1|731|hg
3dxNR|8/8/5Rpk/8/4R2P/r1p3r1/6PK/8 w - -|h2g3 c3c2 g3h2 c2c1q|731|da eg pr
5dj88|8/8/4K3/2p3p1/6P1/1Pk5/8/8 w - -|e6f5 c3b3 f5g5 c5c4|731|dm eg
00jOm|1r6/3Pkppp/4p3/3p4/8/8/P4PPP/2R3K1 w - -|c1c8 b8b1 c8c1 b1c1|732|eg br m2
02pxM|1k2r3/p1pr3p/BnR1Pq2/5pp1/5P2/8/PPQ3PP/7K w - -|e6d7 e8e1 a6f1 e1f1|732|br m2
0CYwL|r1bq1r1k/1pp3pp/1n3b2/p6R/P7/1B1P3P/1PP2PP1/R1BQ2K1 b - -|c8d7 h5h7 h8h7 d1h5|732|df m2
0znI5|8/pp4p1/5k1p/1pN1bP1P/4K3/8/1P4P1/8 b - -|b7b6 c5d7 f6e7 d7e5|732|df
51O5G|5rk1/6p1/p1p1R3/8/1P4Q1/P7/1q3PPP/5NK1 w - -|e6e3 b2f2 g1h1 f2f1|732|df m2
0540T|2bR1k1r/p3qp2/2p1p1p1/2p1P1QN/2P5/1P4P1/P4P2/6K1 b - -|e7d8 g5d8|733|hg m1
065qJ|8/8/2kp4/5P1p/2K5/8/3n2P1/B7 w - -|c4d4 d2b3 d4e3 b3a1|733|fk
0ABjs|6k1/5pp1/p6p/3r4/4N2P/P2n2P1/5PK1/R7 b - -|g7g6 e4f6 g8g7 f6d5|733|fk
0DdIb|8/pp4R1/7p/4qp2/8/P4P1k/1P3K2/2Q5 b - -|e5g7 c1h1|733|eg m1
0Gh5B|2kr4/1pp3pp/2n5/5p2/6Q1/P2qB3/1P3PPP/2R3K1 w - -|g4g7 d3d1 c1d1 d8d1|733|br m2
0Qfxb|1r1r2k1/1p3p2/p3b1pQ/2p5/3q4/3B2R1/P1P3PP/1R5K w - -|d3g6 d4d1 b1d1 d8d1|733|br m2
0Wx2z|8/8/5k2/1R4p1/P4p2/5P1K/6P1/r7 w - -|a4a5 a1h1 h3g4 h1h4|733|eg m2
1kDBq|8/2p2p1p/8/8/1k3PP1/2R4P/1p1K4/8 w - -|d2c2 b2b1q c2b1 b4c3|733|df pr
545d7|2b2rk1/b2r1pp1/2p4p/Q3p3/1P2P3/2P5/P4qPP/RN3RK1 w - -|f1f2 d7d1|733|pn m1
02QUU|4k3/4bppp/pp6/4P3/P2PP3/6P1/5K1P/2B5 w - -|f2e3 e7g5 e3e2 g5c1|734|sk eg
03xrP|8/5p2/4bKpk/5P2/1R6/8/8/8 b - -|e6f5 b4h4|734|m1
06Zbn|5rk1/5pp1/7p/3B4/7P/1P3R1K/6P1/3n4 w - -|f3d3 d1f2 h3h2 f2d3|734|fk
0QZhk|5rk1/p4p1p/1p4p1/8/1bB5/4P1P1/P2q1P1P/2R2QK1 b - -|f8c8 c4f7 g8f7 c1c8|734|da
1AZtQ|8/R4R1p/6pk/4p3/8/4r3/2r5/5K2 b - -|e3h3 f7h7 h6g5 h7h3|734|sk eg
1YoIv|4r3/pb5k/1p5p/2p2N2/6p1/3Q4/Pb4NP/1R2B2K w - -|b1b2 e8e1 d3f1 e1f1|734|pn m2
26A32|3r4/q4P1k/p5pp/1p6/3R4/3Q3P/PP4P1/6K1 b - -|a7d4 d3d4 d8d4 f7f8q|734|pr
03YGJ|4Rk2/4p2p/1p4pP/2p4q/2Q4b/8/8/3R1K2 b - -|f8e8 c4g8|735|m1
0QhWy|3RN1k1/p4ppp/1nr5/8/8/6B1/PbP3PP/7K b - -|h7h6 e8f6|735|da m1
0fwIm|3r4/5k2/6bp/p2P1p2/4p3/1P6/P3BP1P/R4K2 b - -|d8d5 e2c4 f7f6 c4d5|735|pn
14vzG|4r2r/pQp2kpp/5n2/2b5/2P5/8/PP1P1qPP/R1B2RK1 w - -|f1f2 e8e1|735|pn m1
1OrhF|6k1/5p1p/3r1p2/5b2/1N6/8/P1p2PPP/2q1Q1K1 w - -|e1c1 d6d1 c1d1 c2d1q|735|pr br fk m2
2MMZS|r2q1rk1/5ppp/p4b2/1ppP4/R3PN2/4Q2P/6PN/5RK1 w - -|a4a2 f6d4 e3d4 c5d4|735|pn
0Fb1N|r1bq1bk1/pp5p/2p2rpQ/3p4/8/2PBB3/PPP3PP/R4RK1 w - -|h6h4 f6f1 d3f1 d8h4|736|da
0dytr|5R2/8/8/8/8/4K3/6r1/6k1 w - -|e3f3 g2f2 f3e4 f2f8|736|sk eg
2rTvV|3r1r1k/pb5p/4B2Q/2p1Ppp1/7R/1PB5/P1P3qP/6RK w - -|g1g2 d8d1 c3e1 d1e1|736|pn m2
00BQD|4r3/3R1pkp/6p1/1P6/1b6/5B2/1P1p1PPP/3R2K1 w - -|d1d2 e8e1|737|br m1
09kiE|2r3k1/6pp/p1P2p2/3ppN2/1p4P1/7P/1KP5/7R b - -|g8f7 f5d6 f7e7 d6c8|737|fk
0D8WQ|r3nRkr/3p4/p1qP2p1/1pB3N1/1Pn5/P6Q/2P3PP/6K1 b - -|g8f8 h3h8|737|hg m1
0EoHp|3r4/pp3k2/3Pp1p1/3pP2p/P2R1PKP/2r3P1/1R6/8 w - -|g4g5 c3g3 g5h6 d8h8|737|eg m2
0HXnI|8/7p/2p4P/p2k2p1/P1pP2P1/2P1K3/8/8 b - -|c6c5 d4c5 d5c5 e3e4|737|dm eg
19xOR|8/7R/2p3p1/5p2/r4k2/7P/2P5/6K1 b - -|a4c4 h7h4 f4e5 h4c4|737|sk eg
4oXXD|6B1/8/8/8/8/1Kpk4/8/8 w - -|g8c4 d3d2 c4e6 c3c2|737|dm eg
0W6Mx|3r2k1/pp3p2/1qp1p1pp/4P3/2PQnP2/1P6/P5PP/B2R2K1 w - -|d4b6 d8d1|738|hg m1
51Q9y|5rk1/6p1/3RP2p/8/2P5/1P6/4b1PP/5rRK w - -|e6e7 f1g1 h1g1 f8f1|738|df m2
77bKb|R7/8/r7/kp6/8/6PK/8/8 w - -|a8a6 a5a6 g3g4 b5b4|738|dm
00CYP|3rk2r/p1p2pp1/1p6/2pQ1b2/2Pn1P2/8/PP1P1KBq/R1B1R3 b - -|e8f8 d5d8|739|hg m1
0D3FT|r5k1/1b3q1p/2p1prp1/1p4R1/p2P1n1P/P1PQ4/3B1PP1/1B3RK1 w - -|d3g3 f4e2 g1h2 e2g3|739|fk
0Iv3q|r1b3k1/pp3pbp/3q1np1/3pr1B1/8/1NPB4/PP3PPP/R2QR1K1 w - -|g5f4 e5e1 d1e1 d6f4|739|da
0JHuF|5rk1/5ppp/4p3/p1Q5/1n2q3/6P1/PP5P/K1R5 b - -|f8a8 c5c8 a8c8 c1c8|739|br m2
0KeBg|8/1k3n2/1p6/pK3P1P/P7/6N1/8/8 w - -|f5f6 f7d6|739|eg m1
0YuLu|8/8/1q2kp2/3p3P/6Q1/6P1/r4PK1/8 b - -|f6f5 g4g6 e6e7 g6b6|739|sk
0iLVT|rn3r1k/pp3p2/2pb1B2/3p3b/3P3P/2PB1q2/P1PKQP2/6R1 b - -|f3f6 e2h5 f6h6 h5h6|739|hg m2
0zGfG|r6r/p1pk2p1/2p2pp1/2b1B2n/4P3/3P4/PPPN2PP/R2R3K w - -|e5c3 h5g3|739|pn m1
1HLB8|r5k1/ppp2rp1/3p3R/4p2P/4Pp2/3P1P2/PPP5/1K4R1 b - -|g8f8 h6h8 f8e7 h8a8|739|sk eg
1Hz8f|rn1qr1k1/1p3ppp/p4n2/4B3/8/P2B1P1P/1PP2P2/R2Q1RK1 b - -|e8e5 d3h7 g8h7 d1d8|739|da
03JSh|r4rk1/ppp1q1p1/3p1pQn/3P2p1/3P2R1/3B3P/PP3PP1/R5K1 b - -|e7f7 g6h7|740|m1
0BqMg|q4r2/1p2p1kp/r2pbn2/8/4P3/1NN2P2/1PPQ2P1/2KR3R w - -|c3d5 a6a1 b3a1 a8a1|740|m2
0NkRr|3r1rk1/5pp1/pp1b3p/2p5/4R3/8/PPPB1PPP/3R2K1 w - -|d2c3 d6h2 g1h2 d8d1|740|da
0hAse|8/1R6/p1p5/3p4/3P2r1/P1k5/5KP1/8 b - -|c3d4 b7b4 d4e5 b4g4|740|sk eg
12Uau|2k4r/ppp3p1/4p3/5p2/5P2/3BP1p1/PP4P1/2R3K1 w - -|g1f1 h8h1 f1e2 h1c1|740|sk
3Jwng|8/5pkp/4p1p1/3pP3/PR3P2/2p4P/5PP1/6K1 w - -|g1f1 c3c2 f1e2 c2c1q|740|eg pr
3Wnhe|5rk1/pp3Qpp/3R4/8/1PB3P1/q3P3/2b2P1P/4K2R b K -|f8f7 d6d8|740|pn m1
4YdAZ|1r4k1/5pp1/5n1p/R7/2pP4/2r1B1P1/5P1P/5RK1 w - -|f1c1 c3c1 e3c1 b8b1|740|pn
7qjmb|8/K7/2nk3p/3Bp1p1/4P1P1/7P/8/8 w - -|d5c6 d6c6 a7a6 c6c5|740|dm
0ABO1|1r4k1/3qpp1p/3p2p1/B1pN4/3b4/P7/5PPP/3Q2K1 b - -|d7f5 d5e7 g8h8 e7f5|741|fk
0Bir2|2k5/pp5p/6p1/2N5/1P5q/P7/6PP/2R4K b - -|c8b8 c5d7 b8a8 c1c8|741|br m2
0Ix0T|r1br2k1/5ppB/2p1p3/p6q/8/P3PN2/1P2QPPP/3R2K1 b - -|h5h7 d1d8|741|br hg m1
0OZpv|r3k2r/1p3pp1/8/pPb1n3/4p1p1/4P1N1/P3BPP1/R1BQRK1q w kq -|g3h1 h8h1|741|br m1
0TSf3|2r5/p4pp1/3k3p/8/8/1Pp4P/2R1KPP1/8 b - -|d6c5 c2c3 c5b4 c3c8|741|sk eg
0VA8z|5k2/5p2/5K2/8/8/1PR5/1r6/8 b - -|b2d2 c3c8 d2d8 c8d8|741|eg m2
0W9mE|8/8/2B2k2/p7/P4PpP/6P1/1rpK4/6R1 w - -|d2c1 b2b1 c1c2 b1g1|741|sk
0XEVv|8/4k3/1r2p2p/p7/2P1KPPp/1P1R4/P7/8 w - -|e4d4 b6d6 d4c3 d6d3|741|eg
0k9Em|5qk1/5pr1/4p2Q/1p1p4/p6P/2P1P3/PP3PP1/R5K1 w - -|g2g3 g7g3 f2g3 f8h6|741|da
0qkpA|q4r1r/1kbn1p2/1nb1pPp1/pp2P1Pp/1PpPN2P/P4B2/1BP3Q1/1K2RR2 b - -|c6e4 f3e4 b7a6 e4a8|741|sk
3bKxX|Q4r1k/2P3pp/8/1p2p3/4P3/p7/1q3PPP/3R1RK1 b - -|f8a8 d1d8 a8d8 c7d8q|741|pr br m2
01xzs|r5k1/2R3pp/p7/4Pp2/1P3P2/4P3/1P3P1r/R4K2 w - -|c7c6 h2h1 f1g2 h1a1|742|sk eg
050sa|4r1k1/4ppb1/p1Np2p1/8/7P/1P2B3/6P1/5K2 b - -|e8c8 c6e7 g8f8 e7c8|742|fk
08HhT|r5k1/1b4p1/4p2p/ppb1P3/2p3rP/P1Pp1N1K/1P3PB1/3R1R2 b - -|b7f3 g2f3 g4h4 h3h4|742|fk
09Q8i|4r2k/ppp3pp/2np4/7Q/8/2P4P/P1P1Nrq1/R2KR3 b - -|c6e5 h5e8 f2f8 e8f8|742|hg m2
0FDmK|3r2k1/5p1p/6p1/1R2P3/1p1p4/1P4P1/5P1P/6K1 w - -|b5b4 d4d3 b4a4 d3d2|742|eg
0G0iB|8/4Q3/3K4/3P2k1/2r1P3/8/8/6q1 b - -|g5g4 e7g7 g4f3 g7g1|742|sk
0I4Wr|2r4k/6pp/Qn1q4/2p1p2P/2Bn1pN1/6P1/P4P2/3R2K1 b - -|b6c4 a6c8 d6d8 c8d8|742|br hg m2
0IDwU|4r1k1/2r2p1p/p1Nbpp2/1p6/nP6/P3PN2/2R2PPP/2R3K1 b - -|e8c8 c6e7 c7e7 c2c8|742|df da
0OEcl|8/7p/1R4p1/5p2/p7/1p1K2P1/1k5P/8 w - -|b6a6 a4a3 d3c4 a3a2|742|eg
0nAL7|r1R3k1/1P3ppp/4p3/8/1n6/8/3P1PPP/6K1 b - -|a8c8 b7c8q|742|pr br m1
3OUGi|5b1r/p2Pk2p/5np1/1Bp1Rb2/8/2P5/P4P1P/2K5 b - -|e7d8 e5e8 f6e8 d7e8q|742|pr
72qUs|8/8/7P/8/2p5/p1knQ3/P6K/8 w - -|e3f4 d3f4 h6h7 f4g6|742|dm hg
0374n|1b2rnk1/ppq2ppp/2p2p2/8/3P4/2P2b1P/PPQBBPP1/3R2K1 w - -|e2f3 c7h2 g1f1 h2h1|743|m2
0Cofx|8/8/7k/2r2P2/3N2p1/6P1/5KP1/8 b - -|h6g5 d4e6 g5f6 e6c5|743|fk
0E01p|3Rn1k1/1q3ppp/p1b5/3Nn3/pPp1P3/5P2/BBP3PP/5RK1 b - -|c6d5 d8e8|743|br hg m1
0Gu8m|6k1/p3rppp/6r1/2pp2q1/PP2n3/4P1PP/5P2/2R1QRK1 b - -|c5b4 c1c8 e7e8 c8e8|743|br m2
5GmRY|8/2P2k2/3q2pp/8/8/2Q5/5K2/8 b - -|d6f4 c3f3 f4f3 f2f3|743|dm pn eg
05VUp|5R2/p1p3rk/8/3P2qr/8/1P1Q4/P4KP1/8 b - -|h7h6 f8h8 g7h7 h8h7|744|m2
0C3k2|r2q1rk1/p4pp1/2p1pb2/2pp4/8/1P1PP3/PBPKNP1R/7R b - -|g7g6 h2h8 f6h8 h1h8|744|m2
0IrFg|r1Q3k1/p1R2ppp/1p6/1r4q1/4p3/4P3/PP3PPP/3R2K1 b - -|a8c8 c7c8 g5d8 d1d8|744|br m2
0h2lT|8/6r1/R1p1kp2/1p1p1p2/1P1P1P1N/4P3/7K/3b4 b - -|e6d6 h4f5 d6e6 f5g7|744|pn fk
0mKwI|8/6R1/2k3p1/pP1p3p/2pP4/7P/3K2P1/1b6 b - -|c6b5 g7b7 b5c6 b7b1|744|sk
291Pi|8/8/7R/6p1/1b1k4/2p3P1/B4P1P/6K1 w - -|h6e6 c3c2 a2b3 c2c1q|744|pr
4YfTa|8/kPK5/8/8/1b6/8/8/8 b - -|b4a5 c7c8 a7b6 b7b8q|744|dm eg pr
00baZ|r7/8/p1k5/1p1p1pn1/3R3p/2P1P2P/5P2/R5K1 w - -|d4h4 g5f3 g1g2 f3h4|745|fk
00luA|r2q1rk1/1b3pp1/p3p3/3n2b1/1pnN1P2/3Q4/PPP1NB2/1K1R1B1R b - -|d5f4 d3h7|745|m1
026vm|rnbq2kr/ppp1n3/3p3p/4P1p1/4Pp2/1QP5/PP4PP/RNB2RK1 b - -|g8h7 b3f7|745|m1
0CuCW|6Rk/3nBppp/1p6/3p4/4q3/Q3P1P1/5P1P/6K1 b - -|h8g8 a3a8 d7b8 a8b8|745|br m2
0RwoN|8/1r4k1/R5P1/5K2/8/8/8/8 w - -|a6f6 b7b5 f5e6 b5b6|745|eg
1Anm1|5r2/1p4p1/pNnpkb1p/4p3/4P1P1/2BP4/PPP4P/2KR4 w - -|d1f1 f6g5 c1d1 f8f1|745|da
1opjD|3r4/4kpp1/p1p1p2p/2b5/2N5/P6P/1PP2nPB/5RK1 w - -|f1f2 d8d1|745|pn m1
4ZiXS|8/6bk/4p1p1/4P3/1Q1P3q/6p1/P4RP1/5K2 w - -|f2f3 h4h1 f1e2 h1g2|745|df
68mBB|6k1/8/2p1p1KP/1p1nPp2/p2P4/5P2/P1P2P2/8 b - -|d5e7 g6f6 e7d5 f6e6|745|dm eg
01tAr|5k2/prr2pp1/4pq2/8/3R4/2pQP1P1/P4P1P/2R3K1 b - -|b7b2 d4d8 f6d8 d3d8|746|m2
03EDn|r2qr1Qk/ppp3pp/2n5/4N3/3P4/2P5/P4PPP/R3K2R b KQ -|e8g8 e5f7|746|m1
0Axem|rnb1k2r/pp2nppp/1q2p3/2bpP3/8/2P2N2/PP3PPP/RNBQKB1R w KQkq -|b1d2 c5f2 e1e2 b6e3|746|m2
0IDc7|r3B2k/pp3Qpp/2ppn3/q3p3/2P5/3P3P/PP6/1K3Rb1 b - -|a5d8 f7f8 e6f8 f1f8|746|br m2
0N5kl|2kr3r/ppq5/3Pb1pp/2p5/2N3n1/2P5/P1P2PPP/R1BQ2K1 w - -|d6c7 d8d1|746|hg m1
0Qqvb|8/r7/8/8/5k2/3KR3/8/8 w - -|d3e2 a7a2 e2d3 a2a3|746|eg
4nIJD|8/8/8/2p1p3/1p1p2b1/1P1N4/2PK1k2/8 b - -|f2f3 d3e5 f3e4 e5g4|746|df
017xQ|2b5/7k/1P6/5N2/6p1/6Kp/8/8 b - -|h7g6 f5e7 g6g5 e7c8|747|fk
041qS|rnbqrk1Q/pp1n2p1/4p3/2bpP1N1/8/8/PPP2PPP/RNB2RK1 b - -|f8e7 h8g7|747|m1
08liU|5Qk1/R4pp1/2p3bp/8/5q2/2P3NP/P1r2PP1/4R1K1 b - -|g8f8 a7a8 f4b8 a8b8|747|m2
0QNFa|8/1K2k3/6p1/8/P2P2pp/8/6P1/8 w - -|a4a5 h4h3 g2h3 g4h3|747|eg
0qMGG|4rk2/7r/R6p/2ppn3/8/2P2P2/P1P3PP/4R1K1 w - -|f3f4 e5f3 g2f3 e8e1|747|da
1IKzP|1r3r1k/3b2qp/p4np1/1p1P4/5R2/2Q3P1/PPP3BP/5RK1 b - -|f6h5 f4f8 b8f8 f1f8|747|pn m2
2TRHy|R7/1p1b4/4p3/4Pp1B/8/1PpP3R/P2k4/1K6 w - -|d3d4 c3c2 b1a1 c2c1q|747|df pr m2
3eTur|6k1/5p2/2b3p1/3p2P1/2pR4/4PP2/1pKP4/rB6 b - -|c6a4 c2b2 a1b1 b2b1|747|tr
3fBuW|3b4/8/1p1k4/4R3/7p/3K2pP/P5P1/8 w - -|d3d4 d8f6 d4e4 f6e5|747|pn
4P81S|2rr2k1/pp3ppp/4p3/8/3P4/1Pn1P1B1/P1R3PP/R5K1 w - -|a1c1 c3e2 c2e2 c8c1|747|df da
7izWa|1k6/pp3p2/1b6/1Pp2Q2/3N4/P3PNK1/q6P/8 w - -|f5e5 b6c7 e5c7 b8c7|747|dm pn
01VxT|5rk1/R4p1p/4p1p1/4P3/P2PNn2/7P/1r3PP1/3R1K2 w - -|d1d2 b2b1 d2d1 b1d1|748|m2
01y4w|r1b2rk1/ppp2ppp/3p4/4q3/P7/3BP2P/1PPQ1PP1/1R2K2R b K -|e5d5 d3h7 g8h7 d2d5|748|da
020eQ|3qr1k1/3b1p2/2p1pPp1/2NpN1Pp/1P1P3n/8/3Q1P2/R5K1 w - -|e5d7 h4f3 g1g2 f3d2|748|fk
03iwX|8/8/8/KP6/4kp1P/8/4bP2/8 b - -|e4f3 b5b6 e2d3 b6b7|748|eg
07Sk0|2r2k1r/pQp2ppp/3q4/3P4/4R1b1/3P2P1/PPP2b1P/2K2B1R b - -|g4f3 b7c8 d6d8 c8d8|748|hg m2
07Y9I|8/5rpk/p1Qr4/1p2pq2/6p1/P1P2P2/1P4PP/3R3K w - -|d1d6 f5b1 d6d1 b1d1|748|br m2
0CC3Q|rn1r2k1/ppp2ppp/8/3q4/4p1b1/PNP1B3/1PP2PPP/R3KQ1R w KQ -|h2h3 d5d1 a1d1 d8d1|748|m2
0EkC2|8/3b1ppp/8/2p1p1k1/2P1P3/3PK3/6PP/3B4 w - -|e3f3 d7g4 f3e3 g4d1|748|sk eg
0TycM|8/8/8/kr6/2K4R/8/8/8 w - -|c4d4 b5b4 d4d5 b4h4|748|sk eg
0VwWg|8/p1k5/8/2P3K1/P1R2p2/7r/5P2/8 w - -|g5f4 h3h4 f4e5 h4c4|748|sk eg
0sbyr|5k2/2R4p/5ppN/8/6P1/3r2KP/8/8 w - -|g3h4 g6g5 h4h5 d3h3|748|df m2
11JQb|r5k1/5p1p/4p1p1/8/pq6/1P5P/Q4PP1/R5K1 b - -|b4b3 a2b3 a4b3 a1a8|748|da
12LpA|r2q1rk1/5pp1/p2b3p/1ppp4/4Q3/P4N1P/1PPB1PP1/R4RK1 w - -|e4d5 d6h2 g1h2 d8d5|748|da
2L7sJ|r3k2r/3b2bp/5qp1/p1B2p2/PpB1p3/1P6/2PRnPPP/1NKQR3 w kq -|d1e2 f6b2 c1d1 b2b1|748|df m2
6mc5G|6k1/5R2/4p1K1/3pP2p/3P4/2Pr4/5PP1/8 w - -|f7f3 d3f3 g2f3 h5h4|748|dm eg
0Cuip|r1b2rk1/2p2Qpp/p7/1p6/7q/1BPP3P/PP3nPb/RNB1RK2 b - -|f8f7 e1e8|749|pn m1
0VXGg|8/p4b1p/Pp1B2p1/3p2pk/4p3/6PP/7K/8 b - -|d5d4 g3g4 h5h6 d6f8|749|eg m2
3Mh8r|8/1B5p/6p1/1P2k1P1/2n2p1P/5K2/8/8 w - -|b7e4 c4d2 f3e2 d2e4|749|df
5GriU|5r2/pp3pkp/4p1p1/3rq3/3P3R/8/PP1Q1PPP/6K1 b - -|e5f6 d2h6 g7h8 h6f8|749|df m2
01fP3|r2qkb1r/p1pnp2p/1p4N1/5p1Q/3P4/2N5/PPP2PbP/R1B1K2R b KQkq -|h7g6 h5g6|750|m1
02S4F|5R2/1r4p1/1r2p1p1/2pp2kp/8/3K4/8/6R1 b - -|g5h6 f8h8|750|eg m1
04RON|7k/p1p2p1p/1p6/8/1P5P/P5B1/2r3PK/8 b - -|c2c3 g3e5 h8g8 e5c3|750|fk
04jQV|8/ppk5/2p4P/6N1/5K2/P2r4/6P1/8 b - -|d3d8 g5e6 c7d7 e6d8|750|fk
054YX|8/1kp5/1p6/1q6/4Q3/8/5K2/8 b - -|b7a6 e4a8|750|eg m1
079TG|8/8/2k5/3pK3/3P2P1/2n5/8/8 b - -|c6b5 g4g5 c3e4 g5g6|750|eg
07hwO|8/5pp1/4kb2/4p3/4N3/5P1p/3r1P1P/5RK1 b - -|d2d3 e4c5 e6d5 c5d3|750|fk
0ARP7|1rR3k1/5pp1/4pn1p/1p6/3P4/3BP3/1r3PPP/2R3K1 b - -|b8c8 c1c8 f6e8 c8e8|750|m2
0Bfjx|2k2r2/8/p2p3p/1p1P1qp1/1PpbQ3/P1P2P1P/R5P1/6K1 w - -|e4d4 f5b1 g1h2 b1a2|750|fk
0CyzE|6k1/1R1p3p/5p2/p1P5/2PK2P1/4P3/7P/r7 w - -|b7d7 a1d1 d4c3 d1d7|750|sk eg
0ELU5|8/1b6/7p/p3kpp1/2p5/P1PpP1P1/1P3K1P/3B4 b - -|e5e4 d1f3 e4e5 f3b7|750|sk eg
0FQpo|r5k1/p3p1b1/2p1P1Pp/7r/4p1R1/4B3/P4P2/1R2K3 w - -|g4e4 h5h1 e1e2 h1b1|750|sk
0PWnG|2r3k1/pp3ppp/2r5/2q2p2/8/8/P1PQ2PP/3R1R1K b - -|c5c2 d2d8 c8d8 d1d8|750|br m2
0d3Bn|8/p2R4/1p6/2p1k1p1/P7/1PP1rPK1/8/8 b - -|a7a5 d7e7 e5d5 e7e3|750|sk eg
0l5ff|5rk1/5Rpp/8/p1p5/P7/1B6/4q1P1/3R3K b - -|f8f7 d1d8 e2e8 d8e8|750|pn m2
0yrSM|2r5/5pk1/4pbp1/pqNp1p2/3P4/1PQ1P3/5PP1/1R4K1 b - -|f6e7 c5e6 f7e6 c3c8|750|da
02awE|2r2rk1/pp3p1p/q2p2pP/6P1/2R5/2Q1P3/4KP2/3R1B2 b - -|c8c4 c3g7|751|m1
09ObR|3r1k1r/pbq2pp1/1p2BP1p/2p5/5Q2/2N2N2/PPP2PPP/3RR1K1 b - -|c7f4 d1d8|751|hg m1
0ALEX|5Rrk/1R6/1p1r4/7p/4P3/8/7P/7K w - -|f8f5 d6d1 f5f1 d1f1|751|eg m2
0EUQb|8/8/8/6PK/3b4/7P/1pk5/1R6 w - -|g5g6 c2b1 g6g7 d4g7|751|hg
0NTOl|4r1k1/4rq1p/p1p3pQ/1bPp4/1P3p2/2P4P/3R1PPB/R5K1 w - -|h6f4 e7e1 a1e1 e8e1|751|br m2
38Bjq|6k1/4K3/5P1B/pp1Pp3/4P3/7q/P7/8 b - -|h3h6 f6f7 g8h7 f7f8q|751|df eg pr
6LInT|7k/8/6Q1/1p1p2K1/5P2/P5P1/7q/8 w - -|g6h6 h2h6 g5h6 d5d4|751|dm eg
02HAo|Q6B/2r1kp2/2Pp4/p6p/P3n1pq/8/1P3PPP/R5K1 w - -|a1e1 h4f2 g1h1 f2e1|752|br fk m2
03X2s|6k1/p3r2p/3Rb1pb/2p5/2P5/1P3p2/2Q1KP1P/8 w - -|e2f1 e6h3 f1g1 e7e1|752|m2
0P0NA|rn2r1k1/p2p1ppp/1p6/3R4/8/5N2/PP3PPP/2R3K1 b - -|e8e7 c1c8 e7e8 c8e8|752|br m2
0Q2Fk|5rk1/p4Qpp/2p5/8/2B5/5P2/P2q1PPP/4R1K1 b - -|f8f7 e1e8|752|pn m1
01YE9|6k1/7p/6p1/1p6/p2pqb2/P2Nr3/1PP3PP/3QR1K1 w - -|d3f4 e3e1 d1e1 e4e1|753|fk m2
08IE5|r4k1r/ppp1Rp2/6p1/3P1bQp/5B2/2q5/P4PPP/4R1K1 w - -|e7c7 c3e1|753|hg m1
0IDTi|8/8/1R3k2/P1pP4/8/6PP/4q3/7K b - -|f6e5 b6e6 e5d5 e6e2|753|sk
0tyri|r1bq1rk1/pp1n2pp/4pb2/4n3/3Q4/2N2NP1/PP3PBP/R1B2RK1 w - -|f1d1 e5f3 g2f3 f6d4|753|da
18IFy|8/1p5r/p1pBk3/2P1p1p1/1R6/1P4K1/8/8 w - -|g3g4 h7h4 g4g5 h4b4|753|sk
8BI0g|2r3k1/5ppp/p3pb2/1p1p1r2/5PQq/1BP4P/PP4P1/R4R1K b - -|h4g4 h3g4 f5f4 f1f4|753|tr
08kPY|r2qnr1k/pp3N1P/5nR1/3p4/5P2/2pQ4/PP3P2/2K3R1 b - -|f8f7 g6g8 f6g8 h7g8q|754|pr m2
0OyYY|6k1/R5pp/p1r1p3/prP5/8/7P/5PP1/3R2K1 b - -|b5c5 d1d8|754|eg m1
0PPCi|r2q1r1k/1ppb1NpB/2nbpn1p/3pN3/p2P4/2P1P1B1/PPQ2PPP/R3K2R b KQ -|f8f7 e5f7|754|hg m1
5C2Ku|3B4/1p4pp/p1p2kb1/3p4/1P1P1PP1/2P2K2/1P6/8 b - -|f6f7 f4f5 g6f5 g4f5|754|tr eg
8pPhU|r7/8/4p3/2kB3P/1R6/1p3PK1/6P1/8 b - -|c5b4 d5a8 b3b2 a8e4|754|dm hg
04f43|8/7p/8/5k2/8/2KbpNP1/7P/8 b - -|d3e2 f3d4 f5f6 d4e2|755|fk
0FyKe|r1bq4/p2n2k1/1ppNprpp/8/3P4/P3P3/1PB2QPP/R4RK1 w - -|f2h4 f6f1 a1f1 d8h4|755|da
0Hjep|8/Pk6/2bb4/4p3/7R/6P1/5P2/6K1 w - -|h4a4 c6a4 a7a8q b7a8|755|hg
0N0dS|4r3/pQ4pk/1pP3N1/3p4/3b4/8/P1P2qPP/5RK1 w - -|f1f2 e8e1|755|pn m1
0VCba|4n1k1/5ppp/3p4/3Pp3/2q5/5P2/2B2KPP/2R1B3 b - -|e8f6 c2h7 g8h7 c1c4|755|da
0X60n|r3r3/pp3pk1/2p1npp1/8/3Pq3/2P1B1P1/PP3P2/R2QR1K1 b - -|e8h8 e3h6 h8h6 e1e4|755|da
16Irb|8/1Q6/1p1q1pkp/2p2P2/P5P1/3P1K2/8/8 b - -|g6g5 b7g7 g5h4 g7h6|755|df eg m2
1Bofv|7r/3k1q2/3b1Pp1/4p1P1/Q2pPn2/P2P4/1BP5/3K2R1 b - -|d7d8 a4a8 d8d7 a8h8|755|sk
36tum|4r1k1/3b1pp1/3q1n1p/2rp4/P4N2/2Q1P2P/4BPP1/RR4K1 w - -|c3b4 c5c1 b1c1 d6b4|755|df da
02Np0|1r1q1rk1/1bp1npp1/1p1p1n1p/p2P4/2PQN3/1P4P1/PB3PBP/R4RK1 b - -|f6e4 d4g7|756|m1
03P8w|r1b2rk1/pppp1ppp/8/3PP3/1P6/2PQB1q1/P2KB3/7R b - -|g3e5 d3h7|756|m1
084ID|2r4k/1p3p1p/p1n1p1pq/3pP1N1/1b1P2Q1/1P6/P4PPP/3R2K1 b - -|b4e7 g5f7 h8g7 f7h6|756|fk
087Dp|r5k1/pp2ppb1/3pbBp1/q7/4P3/2r5/PPPQBPP1/1K1R3R w - -|f6c3 a5a2 b1c1 a2a1|756|m2
09qMn|r4rk1/p2b1p2/1qp2n1p/3p2p1/3N4/3B2PP/PPP3P1/R2Q1R1K b - -|b6d4 d3h7 g8h7 d1d4|756|da
0T7jf|1k5r/pPp2ppp/B7/3b4/6Q1/P1q2P2/2Pr2nP/R4R1K b - -|g2e3 g4c8 h8c8 b7c8q|756|pr m2
0OXST|6k1/R4Rp1/2p4p/2p2P2/2P2r2/1P6/Pr6/7K w - -|f7c7 f4f1|757|eg m1
0icbc|4r1k1/4P2q/3Bp1pp/3p4/p1bP1Q1P/P5P1/6P1/6K1 b - -|c4d3 f4f8 e8f8 e7f8q|757|pr m2
1DjRI|3b3r/2r2pkp/2N1p1p1/p2pP3/P7/1P6/1RR2PPP/6K1 w - -|c6a5 c7c2 b2c2 d8a5|757|da
1rJiT|r6R/8/1PK5/8/8/6k1/7p/8 w - -|h8a8 h2h1q c6c7 h1a8|757|sk pr
4RF7m|8/p6p/2pk2b1/6p1/P1BK1p2/3N1P2/6PP/8 w - -|d3e5 c6c5 d4c3 d6e5|757|df
52hDg|r1bq1r1k/pp4bp/2n2pp1/2p5/2Bp3N/1P2P3/PBPP1PP1/R2QK2R b KQ -|d4e3 h4g6|757|pn m1
01Mwq|r4b2/1p3R2/3kp1p1/1B1p1b2/P2P4/8/1PP1N2r/2K1R3 b - -|a8c8 f7d7|758|m1
03Cnf|8/pp5R/3k4/3Nn3/4P3/1KP5/8/4r3 w - -|h7b7 e1b1 b3c2 b1b7|758|sk
03ooN|r1b4k/p7/1qpQpr1p/1p2n3/2p1B2P/P1N2P2/1P6/2KR4 b - -|e5f7 d6f8|758|m1
03vUT|5r2/pp5k/2p1q1p1/6Qp/P1P1P3/1PP2N2/5P2/6RK w - -|f3e5 e6h3|758|m1
07tu0|6k1/5p1p/6p1/1N6/1b1p1P2/7P/1P4P1/6K1 w - -|b5d4 b4c5 g1f2 c5d4|758|pn
08AYl|3k3r/ppp5/3b1p2/4qbpp/8/P1N1B2P/1PP1QPP1/3R2K1 w - -|c3b5 e5h2 g1f1 h2h1|758|m2
0Gib9|5r1k/6pp/8/1Q6/P2N3q/2P5/1P4PP/R6K w - -|a1e1 h4e1 b5f1 f8f1|758|br hg m2
0QGHR|3r4/8/5PR1/6p1/7k/5K2/8/8 b - -|d8f8 g6h6|758|eg m1
0gxAQ|7Q/8/6p1/p6r/4K3/P6k/8/8 w - -|h8d4 h5h4 e4d3 h4d4|758|sk
0mIqC|8/R7/6p1/2k4p/8/8/2P4r/4K3 b - -|h2c2 a7c7 c5d5 c7c2|758|sk eg
0xLcM|8/8/8/p1p5/b4RK1/PkP5/8/8 w - -|f4f5 a4d7 g4f4 d7f5|758|pn
125bZ|4k3/7R/p7/2pB4/2P1P3/P5P1/1P4K1/4q3 w - -|g2h3 e1h1 h3g4 h1h7|758|sk
00qyT|2rq1rk1/pb2bppp/np2p3/3pP3/3Pn3/P1NQB3/1P1N1PPP/1BR2RK1 b - -|e4c3 d3h7|759|m1
0YHoa|4r1k1/p1q2rRp/1p2pB2/2pbPp1Q/3p4/1P1P4/P1P3PP/R5K1 b - -|f7g7 h5e8|759|hg m1
0djcT|2r5/1p3pk1/pn2p1pQ/3pP3/1P1P3N/2q2NP1/5PK1/7R b - -|g7h6 h4f5|759|da m1
0h81z|r1b1kb1r/ppp2ppp/2n5/4q3/4B3/6P1/PPPPQ2P/R1B1K1NR b KQkq -|f8c5 e4c6 b7c6 e2e5|759|da
1TWMK|8/7P/8/Kbk1p3/6p1/PB3p2/4pP2/8 w - -|h7h8q e2e1q|759|pr m1
7lDHv|8/1p6/8/p5p1/P1kP4/1rP1K3/2R5/8 b - -|b3c3 c2c3 c4c3 d4d5|759|dm eg
05ZNx|7k/1b4p1/1p2Q2p/2p2P2/1P4q1/3R4/5P1P/6K1 w - -|d3g3 g4d1 e6e1 d1e1|760|m2
09z2W|5rk1/p1r3pp/1p4p1/3BP3/3P3q/P3P3/Q5P1/5RK1 b - -|g8h8 f1f8|760|br hg m1
0CaOX|8/8/3pp1p1/8/1k4KP/1p3P2/1Qr5/8 w - -|b2d4 c2c4 d4c4 b4c4|760|dm pn
0CfvA|5R2/8/K3pkP1/8/8/8/6r1/8 b - -|f6g6 f8g8 g6f6 g8g2|760|sk eg
0c345|R7/8/2p3R1/1p6/1kr5/p2K4/8/8 w - -|g6g3 c4c3 d3e4 c3g3|760|sk eg
0iddn|r2r2k1/R2R1ppp/2B5/8/8/2n5/5PPP/6K1 b - -|a8a7 d7d8|760|br hg m1
0ybkc|R7/8/4pk2/p1p5/8/P1KPbP2/2P5/5r2 b - -|f1f3 a8f8 f6e5 f8f3|760|sk
1E5OJ|8/8/8/p3R3/P2P1k2/1P4p1/5pK1/7r w - -|g2h1 f2f1q|760|pr m1
1GAQs|4k3/1p5b/2p1pQ2/5P2/3p1KP1/8/8/7r w - -|f5e6 h1f1 f4e5 f1f6|760|sk
3YKR7|rn1qr1k1/ppp1bppp/8/3P4/2P1bB2/5N2/PP2QPPP/R3KB1R w KQ -|e2e4 e7b4 e1d1 e8e4|760|da pn
5zkI4|8/5k2/3r4/8/P3Q3/8/1P3KP1/3r4 w - -|e4f4 d6f6 f4f6 f7f6|760|dm pn
00c0D|rnb1k2r/ppB2p2/8/3p2p1/3Q2np/2N2NK1/PPP1B1PP/R6R w kq -|g3h3 g4f2|761|da m1
01zUD|8/4r3/1p2P1p1/3P2PN/P2KP3/1P6/7p/5k2 b - -|h2h1q h5g3 f1e1 g3h1|761|fk
05f61|r1b2k1r/pp1pn3/3bpp1p/qN4pQ/B2pP3/3P4/PPP2PPP/1RB1R1K1 w - -|b5d6 a5e1|761|hg m1
0BDyG|8/5pp1/3k3p/1pp1R2P/5PP1/1P2K3/2P5/3r4 w - -|e5e8 d1e1 e3d2 e1e8|761|sk eg
0FPsX|r1bqr2k/p1p2p1p/8/2p1Rp2/8/2N3Q1/PPP2PPP/R5K1 b - -|d8f6 e5e8|761|hg m1
0O9qU|6k1/p1p1r1bp/2p5/2N2p2/2P1bB2/1P6/P5PP/4R2K w - -|h2h3 e4g2 h1g2 e7e1|761|da
0Py7u|4k3/R5p1/4K3/3p2p1/6P1/3r3P/2p2P2/8 b - -|e8f8 a7a8|761|eg m1
0VSkx|8/8/8/2k2p1p/5p1P/3K1P2/8/8 b - -|c5b4 d3d4 b4b3 d4e5|761|eg
0XwUt|8/6K1/7P/4n3/p7/8/k7/8 b - -|a2b3 h6h7 a4a3 h7h8q|761|eg pr
0ZoP2|rn4k1/pQ5p/6p1/4q3/1P6/3p4/P4PPP/R5K1 w - -|b7a8 e5a1|761|br hg m1
0bXHF|r2b2k1/R1pRrppp/4p3/1p2P3/8/4B1P1/PP3P1P/6K1 b - -|a8a7 d7d8 e7e8 d8e8|761|br hg m2
00HzH|2r2Qk1/p2q2p1/1p2p1Np/3p3P/3Pb1P1/2P5/PP3R2/6K1 b - -|c8f8 f2f8 g8h7 f8h8|762|m2
03Nb5|r1b2rk1/ppp2ppp/8/2bP4/7q/1B1Q4/PPP3PP/RNB1R2K w - -|b1c3 h4e1 d3f1 e1f1|762|hg m2
0A8RF|6k1/1p4p1/5r1p/QPq5/P7/8/6PP/R4r1K w - -|a1f1 f6f1|762|br m1
0A9bA|8/2Pk4/1B6/p7/P3P1p1/6P1/3n1K2/8 w - -|f2e3 d2c4 e3f4 c4b6|762|fk
1HyiF|3b4/6kp/4p1p1/p1R5/P3P3/6P1/5P1P/6K1 w - -|f2f3 d8b6 g1f1 b6c5|762|pn
2J3gS|2bQ1k1r/ppP1nppp/2n2q2/8/8/2P2B2/PP3PPP/RN3RK1 b - -|c6d8 c7d8q|762|pr m1
3WqTj|r2qkbnr/1bBp1ppp/8/p7/1p1pP3/P2P1Q2/BPP2PPP/RN2K2R b KQkq -|d8c7 f3f7 e8d8 f7f8|762|df m2
3wrRf|r2qk1nr/2pn1ppp/3b4/pB1Pp3/P3P3/2Q3N1/5PPP/R1B1K2R w KQkq -|b5c6 d6b4 c1d2 b4c3|762|pn
02Li0|r4rk1/ppp2pb1/6p1/4N1qp/2BB1n2/2P2b1P/PP3P1K/R2QR3 w - -|e5f3 g5g2|763|m1
03YKj|r4rk1/pp1qppbp/5np1/n1pP2N1/4N3/3P1Q2/PPP2PPP/R1B2RK1 b - -|d7d5 e4f6 e7f6 f3d5|763|da
0B20n|8/2q3kp/p4pp1/8/3pRQ2/5NKP/2r5/8 b - -|c2g2 g3g2 c7f4 e4f4|763|hg
0BK1w|5R2/8/8/4k3/4r3/2K5/8/8 b - -|e4d4 f8e8 e5d5 e8d8|763|eg
0TYeI|5R2/8/8/3p4/3k4/r7/5K2/8 b - -|d4d3 f8f3 d3d4 f3a3|763|sk eg
0a6QS|r1b1k2r/ppp2pp1/4pq1p/3p4/1b1NP3/2NB1P2/PPP3PP/R2QK2R b KQkq -|f6d4 d3b5 e8f8 d1d4|763|da
0lLSj|8/6P1/1r2PK2/3k4/8/8/8/8 b - -|b6e6 f6f7 e6e5 g7g8q|763|dm eg pr
1WhfW|3r2k1/bp3ppp/2n1p3/nN6/P3P3/2P2N2/5qPP/R1B2RK1 w - -|f1f2 d8d1 f3e1 d1e1|763|pn m2
44GNX|5r2/ppq2pPk/6p1/2p3rp/3p4/3P2PP/PPPB3K/1R3R2 w - -|g7f8q c7g3 h2h1 g3h3|763|df m2
6Tsp1|8/1r2R2k/5K2/7p/6pP/6P1/8/8 b - -|b7e7 f6e7 h7g6 e7e6|763|dm
94RL2|8/3Q1b1k/p5pp/1pP1K2P/1P3P2/P7/6q1/8 b - -|g2e2 e5f6 e2b2 f6f7|763|dm pn
01qax|r4nk1/pp5p/2pBp2K/2Pp2P1/3Q4/7P/PPB1q3/8 b - -|e2c2 d4g7|764|m1
04Ljg|3r4/pp2Rppk/7p/8/3b4/1B6/PPP3PP/2K5 w - -|e7f7 d4e3 c1b1 d8d1|764|br m2
04jun|1R6/8/8/8/6p1/8/r6k/5K2 b - -|g4g3 b8h8|764|eg m1
04vYE|6k1/pbb2p2/1p4pp/4q3/P1BpP1P1/1P5P/2PNQP2/6K1 w - -|c4d3 e5h2 g1f1 h2h1|764|m2
053Mo|8/p1k2ppp/1p1n4/2PP1P2/BK3B1P/P7/4rP2/8 b - -|b6c5 b4c5 e2e4 f4d6|764|pn
0Ab9p|6k1/1R4p1/7p/7P/4n1PK/8/1P3r1N/8 w - -|b7e7 f2h2|764|hg m1
0FMAL|5k2/pp2qpp1/1b1pb3/4pBp1/3n4/2rQ3R/P2N1PPP/R5K1 b - -|c3d3 h3h8|764|br m1
0JhFX|r1b2rk1/6p1/p1p1p2p/3p4/2p2PRq/P1P1PQ1P/2P5/1RB4K b - -|h4h5 g4g7 g8g7 f3h5|764|da
0S04w|8/5Q1k/p4P2/8/6P1/3q4/2p4K/8 b - -|h7h6 f7g7|764|eg m1
0WUmV|r3r1k1/pR3bp1/2p2B1p/4Q3/8/2N5/P1q2PPP/4R1K1 w - -|e5g3 e8e1|764|hg m1
0u0Ix|8/5p2/K5p1/8/5P2/1P4kP/8/8 b - -|g3f4 b3b4 f7f5 b4b5|764|dm eg
1E70l|4r2k/6pp/p4p2/3Q4/8/8/PP1p2PP/3q1R1K w - -|f1d1 e8e1 d1e1 d2e1q|764|pr br m2
2xYfc|2b2rk1/2b2Qpp/2p5/ppN5/3P3q/1BP4P/PP3PP1/4R1K1 b - -|f8f7 e1e8|764|pn m1
3ga9V|4k3/5R2/5pK1/8/6r1/8/8/8 w - -|g6f6 g4f4 f6e5 f4f7|764|sk df eg
3yDPh|3r2k1/p2Pnp1p/1p6/3B1p2/3P1p2/P5P1/1P3P1P/2R3K1 b - -|e7d5 c1c8 g8f8 c8d8|764|pn
41sd2|r1b2rk1/ppp2Rpp/8/8/2B5/2P1q3/P1P3PP/R2Q3K b - -|f8f7 d1d8 e3e8 d8e8|764|pn m2
00DPQ|2k4r/pp3pp1/4pn2/2np2p1/8/1B1P1Pq1/PPPN1R2/R2Q3K w - -|f2h2 g3h2|765|m1
00EDa|r1bk3r/ppp1np1p/3p2pP/1N2P1q1/2BP1n2/8/PPP3P1/R1BQ2KR w - -|e5d6 g5g2|765|m1
037Me|r5k1/pp3pbp/1qpp4/3p1N2/2P1rQ2/8/PP3RPP/1RB4K w - -|f4g5 e4e1 f2f1 e1f1|765|br m2
040dy|1r1n3R/8/p2b1q1k/1p1B3P/2pP2Q1/2P3P1/PP3P2/6K1 b - -|f6h8 g4g6|765|m1
0ZGwK|8/8/7p/8/3R4/P3k3/1r4PP/5K2 w - -|d4d6 b2b1 d6d1 b1d1|765|eg m2
0oHSu|7r/6k1/3p2p1/p1p3P1/2B4P/P1P1KP2/1P6/8 w - -|c4e6 h8e8 e3d3 e8e6|765|pn
11LnF|8/8/2p5/2Pp4/3B3p/2P2RqP/6P1/3k2K1 b - -|g3e1 f3f1 e1f1 g1f1|765|pn
11nmN|8/7R/4p3/1P2k3/1r6/8/5K2/8 b - -|b4b5 h7h5 e5d4 h5b5|765|sk eg
032NX|7k/1ppq1p2/3p1n1p/p2Pp2b/P1P1P2P/3Qb3/1BB3PK/R7 w - -|d3e3 f6g4 h2g1 g4e3|766|fk
07l35|4r1k1/2b2pp1/ppp1q2p/8/3P4/2N2Q1P/PP3PP1/3R2K1 w - -|d4d5 e6e1 d1e1 e8e1|766|m2
0P9Eq|3rk3/pp3Pr1/8/7B/1n1p1q1b/6B1/PP3PK1/4RR2 b - -|e8f8 e1e8 d8e8 f7e8q|766|pr m2
0TqTL|8/2k5/7r/5K2/R7/4P3/8/8 w - -|f5e4 h6h4 e4f5 h4a4|766|sk eg
0fsiu|4rqk1/5pp1/7p/Rb1pn3/3B4/2P4P/1P3PP1/4Q1K1 w - -|a5b5 e5f3 g2f3 e8e1|766|da
023wk|r1b1kb1r/pp2pppp/1qnp4/6B1/3NP1n1/2N5/PPP2PPP/R2QKB1R w KQkq -|d4b3 b6f2|767|m1
02VTF|3r1rk1/pp3p1p/2npqp2/4pN2/4P3/2P3Q1/P4PPP/R4RK1 b - -|g8h8 g3g7|767|m1
0BJg0|r1bqr1k1/ppp2ppp/2np1N2/8/4Q1n1/5NP1/PPP1PPBP/R1B2RK1 b - -|d8f6 e4e8|767|hg m1
0D2v3|3r4/8/7p/p1b5/1pB2PP1/k6P/P7/4NK2 b - -|d8d4 e1c2 a3b2 c2d4|767|fk
0R85D|r3kb1r/p1q2ppp/2n1p3/2p1N1B1/2PpQ3/PN6/1P3PPP/R4RK1 b kq -|c7e5 e4c6|767|hg m1
0ZGhq|2k3nr/pp4pp/2n5/3N4/5B2/8/Pq4PP/2RR2K1 b - -|g8e7 d5e7|767|pn m1
1YelJ|1rb2rk1/pp1p1Qpp/8/8/2B5/8/Pq3PPP/R3R1K1 b - -|f8f7 e1e8|767|pn m1
2rpq8|4B3/8/7p/2K5/1P4kP/3p4/8/8 w - -|b4b5 d3d2 e8g6 d2d1q|767|eg pr
2z2v3|1R6/P2r1k2/8/P7/2r5/7P/2p2PPB/2R3K1 w - -|a7a8q d7d1 c1d1 c2d1q|767|pr br m2
3mD0A|4nnk1/3q1p1p/4p1pQ/2P5/8/2R4R/5PPP/3r1BK1 w - -|c5c6 d1f1 g1f1 d7d1|767|df m2
026Uy|1r6/1P4R1/2P5/8/5k1p/7K/8/8 w - -|h3h4 b8h8 g7h7 h8h7|768|eg m2
09Lts|8/8/2p1pk2/p1Pp1p2/1p1P1Np1/1P2P1P1/P1R2n2/3n3K w - -|h1g2 d1e3 g2f2 e3c2|768|fk
0NO4h|k2r4/pp6/2p4p/8/4P1Q1/3R4/PPP3PP/1K4q1 w - -|g4d1 g1d1 d3d1 d8d1|768|br m2
0OPrQ|r4r1k/2pb2pp/p4q2/1p1QR3/8/2P5/PPB2PPP/RN4K1 w - -|e5h5 f6f2 g1h1 f2e1|768|br fk m2
13YZO|3R4/pB2p1k1/4q1pp/1Q3p2/1n6/6P1/4pP1P/6K1 w - -|b5b4 e2e1q b4e1 e6e1|768|pr
1BU46|4r1k1/6pp/p7/1pp1nbp1/3p4/P1P5/1B1R1PPP/4R1K1 w - -|c3d4 e5f3 g2f3 e8e1|768|da
1Fe0u|r2q1rk1/4n1pp/p4p2/4p3/3b4/P2Q2N1/1P1B1PPP/2R2RK1 w - -|g3e2 d4f2 f1f2 d8d3|768|da
1lnl5|r2qk3/ppp1pr2/3pb2R/4n2B/4P3/2P5/P1P2PP1/2KR2N1 b q -|d8d7 h6h8|768|pn m1
2bA5V|k3r3/pp1RP3/7p/5p2/4n2K/2P5/P6P/8 b - -|e4f6 d7d8 e8d8 e7d8q|768|pr br m2
31Obv|3k2r1/1pp2Q1p/1p1p2r1/8/1P2P3/P6B/4RPpq/6K1 w - -|g1h2 g2g1q|768|pr m1
001pC|r4rk1/pp3ppp/3b4/2p1pPB1/7N/2PP3n/PP4PP/R2Q1RqK w - -|f1g1 h3f2|769|m1
00HEh|3R1rk1/pp3ppp/2p3b1/2n3P1/2B2q1P/5N2/PPP1QP2/4R1K1 b - -|f8d8 e2e8 d8e8 e1e8|769|m2
04GZH|rnb2rk1/pp3p1p/6pB/q7/2p5/4P3/P2NBPPP/Q3K2R b K -|f8d8 a1g7|769|m1
09RHB|8/1R6/8/4pK2/5bpk/8/8/8 b - -|g4g3 b7h7 f4h6 h7h6|769|m2
0Kb8e|2bq2nr/p3pkb1/6p1/3B4/5B2/6Pp/PrP2P1P/R2QK2R b KQ -|e7e6 d5e6 c8e6 d1d8|769|da
0MpJ4|6k1/1R5p/5Kp1/p4pP1/7r/5P2/8/8 b - -|h4d4 b7b8 d4d8 b8d8|769|eg m2
0O47h|3r1r1k/2R2B1p/1p1P2p1/p3bp2/P3p3/1P1RP1BP/5PP1/6K1 b - -|e4d3 g3e5|769|hg m1
0PO7M|r1b2rk1/1pq1bppp/p1n1pn2/8/3PN3/2NQBP2/PPB3PP/R4RK1 b - -|c6b4 e4f6 g7f6 d3h7|769|da m2
0Sqea|8/6p1/p5p1/1p6/6P1/r1k4P/P3RPK1/8 b - -|c3d3 e2e3 d3d4 e3a3|769|sk eg
124dG|7R/8/kp6/8/4PK2/r7/8/8 b - -|a3a1 h8a8 a6b5 a8a1|769|sk eg
170eP|r1bqr1k1/pp1n1pbp/6p1/3pn3/8/1NP2NP1/PP3PBP/R1BQR1K1 w - -|d1d5 e5f3 g2f3 e8e1|769|da
1HoSZ|2r2rk1/1p2bppp/p1n5/3q4/4NB2/1PPP1Q2/6PP/1R3R1K b - -|f7f5 e4f6 e7f6 f3d5|769|da
2Km06|1rR3k1/1P3ppp/8/8/pP6/1b6/6BP/6K1 b - -|b8c8 b7c8q|769|pr br m1
3j1Tk|4Rrk1/1p3ppp/p2N1p2/8/8/8/Pq3PP1/4RK2 b - -|b2a2 e8f8 g8f8 e1e8|769|df m2
6QYNK|8/7k/1p3r2/pR4Qp/P2Pp2K/4P1P1/8/5q2 w - -|g5h5 f6h6 h5h6 h7h6|769|dm pn
6mO8e|8/p7/1p3P2/3b1k1p/5Pp1/P2KB1P1/8/8 b - -|d5e4 d3d4 f5f6 d4e4|769|dm eg
00LWX|2r4k/5p2/4pNp1/6Pp/q6P/7r/2PQ4/1RKN4 w - -|d2b4 c8c2|770|m1
02HEw|3Q4/7k/6p1/P3BpP1/5P1p/4P2P/2r1K3/7q w - -|e2d3 h1d1|770|m1
0GshR|1Q6/n4kp1/8/p2pPB1p/6KP/1P4P1/P7/5q2 w - -|g4h5 f1f5|770|hg m1
1rDYd|5rk1/5p1p/p4Qp1/3pp3/2q5/5P2/3B1K2/6R1 b - -|c4d4 d2e3 d4e3 f2e3|770|dm
21TVN|5rk1/p4Qpp/1q6/8/6n1/1B4B1/PP3PPP/4RbK1 b - -|f8f7 e1e8|770|pn m1
4yIOR|8/p1p3k1/1b1pQ2p/5rp1/1P1P1Pn1/P5Pq/4N2P/3R1RK1 w - -|e6d7 f5f7 d7f7 g7f7|770|dm
03JRQ|1r6/5pBp/p7/1p6/4p1Pk/7P/bPP1B1K1/8 b - -|a2d5 g7f6|771|m1
084Ej|r3r1k1/pbp2p1Q/1pnq1Bp1/4p3/3P1R2/2PB4/PP4PP/R5K1 b - -|g8h7 f4h4 h7g8 h4h8|771|m2
08VfK|4r1k1/p1pb2pp/1bp1rpq1/2BpP3/3Q4/1N6/PPP2RPP/5RK1 b - -|f6e5 f2f8 e8f8 f1f8|771|m2
0ClkB|rn3k1r/pp3ppp/2p2p2/8/6Q1/3B3P/q4PP1/1R1KR3 b - -|a2d5 g4c8 d5d8 c8d8|771|m2
0D9pA|3Q3k/1p2r1pp/pq2N3/4np2/8/P6P/1P3PP1/3R2K1 b - -|b6d8 d1d8 e7e8 d8e8|771|m2
0IHRR|5r1k/p2R3p/6p1/6rq/1Q3p2/2P3B1/P1P2P2/5RK1 b - -|f4g3 b4f8|771|hg m1
0ISe9|1r1r4/p1k3bp/B3p1pn/1nN5/4PP2/2P5/PPK3PP/R1Bb2NR w - -|c2b1 b5a3|771|pn m1
0XL3a|r6k/p1p3pp/1b1p4/3Qp1q1/2P5/1P3r1P/P2R1P2/R4K2 b - -|f3h3 d5a8 g5d8 a8d8|771|br hg m2
1LDms|5rk1/1p3pp1/1p3b1p/n7/4N3/3R2P1/r4PKP/4R3 b - -|f8e8 e4f6 g7f6 e1e8|771|da
1MnRt|3k4/p3p1b1/1p4pp/4Pp2/2P5/1PB3P1/P4K1P/8 b - -|d8d7 e5e6 d7e6 c3g7|771|da eg
1yOn9|8/p5k1/1p2r2p/2p1Pp2/P1Pq4/2Q1R3/6P1/6K1 b - -|e6e5 c3d4 c5d4 e3e5|771|df pn
3KnfJ|R7/6pk/bp3r1p/3pN3/1P1P4/8/P3prPP/4R1K1 w - -|a8a6 f2f1 e1f1 e2f1q|771|pr m2
03cn7|3r4/pp3B1p/2pB2pk/2P2p2/4nP1P/P3PK2/5P2/R7 w - -|a1b1 e4d2 f3e2 d2b1|772|fk
03lYh|8/7P/5n2/8/8/pk6/1p6/1K6 w - -|h7h8q a3a2|772|m1
07HlA|5rk1/5pp1/Q6p/1p6/5qn1/1PN2P2/1PP1R1P1/3R2bK w - -|h1g1 f4h2 g1f1 h2h1|772|m2
09oaS|6r1/p1p4k/PpP2r1p/3PN3/8/4R1n1/1R4P1/6K1 w - -|e5d7 f6f1 g1h2 f1h1|772|m2
0U6vs|r1q1k2r/pQ3p1p/2n1pp2/5b2/3P4/2P2N2/P4PPP/R3KB1R w KQkq -|f1b5 c8b7 b5c6 b7c6|772|hg
0YEsf|1r1q2k1/pp2rp2/2pb2pp/5Q2/3P4/2PB1N2/PP3PPP/R3RK2 w - -|f5f6 e7e1 a1e1 d8f6|772|da
0gMjH|8/p7/5k1p/2p3p1/2n1B1P1/4P2P/PP4K1/8 w - -|g2f3 c4d2 f3e2 d2e4|772|df
1bFd9|2b2rk1/r1q2Npp/2p2b2/1p6/4Q3/7P/BPP2PP1/R4RK1 b - -|f8f7 e4e8|772|pn m1
5DBBZ|8/8/4P3/6N1/8/pk3P1P/8/1Kn5 w - -|e6e7 a3a2 b1c1 a2a1q|772|df eg pr
008cl|r3k2r/ppp2p1p/2n1pp2/7q/2PN2b1/2BP1Pb1/PP2B1P1/R2Q1RK1 w kq -|f3g4 h5h2|773|m1
02gEE|3rr2k/5ppp/p4Q2/1p1P3b/3BP3/1B3P2/P3K3/6R1 b - -|g7f6 d4f6|773|m1
03wQS|5r2/p1pk4/1p2pB2/1q1n2P1/4Q3/2PP4/1P1K1P1P/3R3R w - -|h1e1 b5b2|773|m1
0V8hy|8/1p3ppk/p2p3p/3PpP1K/P2pP2P/1PbP2P1/8/3B4 w - -|g3g4 g7g6 f5g6 f7g6|773|eg m2
0d4en|2kr3r/pp3pp1/1q2P2p/3pn3/2p3P1/2P1P3/PPBK2P1/1R1Q3R b - -|b6e6 c2f5 c8b8 f5e6|773|pn
0xqvB|3rr1k1/1pp3pp/p4p2/3PnP2/3R2n1/2N5/PPB3PP/4R1K1 w - -|h2h3 e5f3 g2f3 e8e1|773|da
16y1T|4k3/2R5/8/3P4/2pK4/5P2/8/5r2 w - -|d4c4 f1c1 c4d3 c1c7|773|sk eg
012tD|1Q6/5ppk/7p/2pr4/4p3/4P3/2p2PPP/R5K1 w - -|b8b2 d5d1 a1d1 c2d1q|774|pr br m2
018KD|k6r/1b5p/6p1/1P6/3Q1P2/PP2R3/3K3P/6q1 b - -|g1h2 e3e2 h2e2 d2e2|774|dm
01Nco|8/3R2p1/2p2pkp/1bB5/pP1K2P1/P4P2/4r2P/8 w - -|h2h4 e2d2 d4c3 d2d7|774|sk
024fF|1k5r/ppp5/nr3pRp/4pB2/3pPP2/qP1P3P/2PQ1P2/1K4R1 b - -|a6b4 g6g8 h8g8 g1g8|774|br m2
0BOHK|2k5/2P5/8/1N1pp2p/6pP/4K1P1/8/8 w - -|b5c3 d5d4 e3d2 d4c3|774|eg fk
0E8AU|5rk1/6pp/p4p2/1p3P2/2q5/P5Q1/1Pr3PP/4RR1K w - -|e1e7 c4f1|774|hg m1
0MqeM|7r/pQ3Npk/1b4bp/4r3/8/8/PP3qPP/R1B2RK1 w - -|f1f2 e5e1|774|pn m1
0QowZ|r3r1k1/1pp1q1pp/3b4/5p2/3QN3/8/PP3PPP/3RR1K1 w - -|e4d6 e7e1 d1e1 e8e1|774|br m2
0kzS0|2k4r/1b3pp1/2n5/p1p1pPq1/Pp1pP3/1P1PNR1r/2PN1QB1/2R3K1 w - -|e3c4 h3h1|774|pn m1
1EJBy|8/8/5N1p/5p2/8/4rk2/R7/4K3 w - -|e1d2 e3e2 d2d3 e2a2|774|sk
1aTBv|8/8/4p3/6p1/1p4P1/2pKP3/7R/1k6 w - -|d3c4 c3c2 c4b4 c2c1q|774|eg pr
22KuY|6rk/6Qp/8/4B3/3pn3/1P6/P1q3PP/5R1K b - -|g8g7 f1f8|774|pn m1
2NJLN|8/8/8/pp2k1Pn/3p3P/1PpK1P2/P3B3/8 w - -|a2a3 h5f4 d3c2 f4e2|774|df
051ka|7k/1q1r2Np/1p4p1/p3n3/4P3/1QP1P2P/PP4P1/5RK1 b - -|d7g7 f1f8 g7g8 f8g8|775|m2
07HA0|8/6kp/6p1/3n4/4q1PP/2p5/B7/5QK1 b - -|d5e3 f1f7 g7h8 f7f8|775|m2
0G5V0|r1bqr1k1/ppp2ppp/2n5/8/2pPn3/2P5/PB1NQPPP/R3R1K1 b - -|e4d2 e2e8 d8e8 e1e8|775|br m2
0fivA|rnb1kb1r/pp3ppp/1qp1p3/3pP3/3P4/2Q2N2/PPP2PPP/R1B1KB1R w KQkq -|c1e3 f8b4 e3d2 b4c3|775|pn
4OcZx|4rk1r/pp3pp1/3b4/3q1b1p/3P4/4B2P/PP1Q1PP1/R3R1K1 b - -|g7g6 e3h6 f8g8 e1e8|775|df da
5vO5C|8/1p3K2/1p6/p1k5/P7/1P4P1/8/8 b - -|c5b4 g3g4 b6b5 g4g5|775|dm eg
01czg|4kr2/p3n3/2p4Q/2PpP1N1/2pB1p2/q1P5/1r3PPP/1R4K1 w - -|b1b2 a3a1 b2b1 a1b1|776|br fk m2
07WYg|4r1k1/2q4p/p4Rp1/1pp5/8/2P5/PPQ3PP/7K w - -|h2h3 e8e1 f6f1 e1f1|776|m2
0GyOM|8/n6K/P3k1p1/4p3/6PP/2N2p2/8/8 w - -|h7g6 f3f2 c3e4 f2f1q|776|eg pr
2Ef2h|5bk1/1Q3p1p/p2Np1p1/3nP3/P4P2/1P4PP/7K/2N2q2 b - -|f1c1 b7f7 g8h8 f7f8|776|df m2
2T9B6|6R1/P7/8/8/8/5p1k/1r5p/7K w - -|a7a8q b2b1 g8g1 h2g1q|776|pr m2
928Td|r5k1/p1p5/1p1p1r2/3P4/8/4qR1P/PP4K1/R2Q4 b - -|e3g5 f3g3 g5g3 g2g3|776|dm pn
0162G|2r1kb1r/1p3ppp/p7/3ppP2/8/1P1PBP2/P4RPP/R5K1 w k -|a1c1 c8c1 e3c1 f8c5|777|pn
021Lo|r2qk2r/pp2bppp/2n5/3Bp3/6b1/2P2N2/P4PPP/R1BQ1RK1 w kq -|d5f7 e8f7 f3g5 e7g5|777|hg
05lpm|5k2/p5p1/2p4q/2Pp1Q1B/3b4/6P1/P5KP/8 b - -|d4f6 f5c8 f6d8 c8d8|777|m2
0Bd6X|rn2kbnr/ppp1qppp/8/4p3/2B1P3/5Q2/PPPP2PP/RNB1K2R w KQkq -|e1g1 e7c5 g1h1 c5c4|777|fk
0Qh7y|2k4r/ppp2pp1/2p5/2b5/4P1Q1/8/PPPR1PPq/3R1KNr b - -|c8b8 d2d8 h8d8 d1d8|777|br m2
0lmvW|3Q1nk1/pp1b2p1/7p/8/2P1N3/1P1p2P1/P4P1P/6K1 w - -|e4d6 d3d2 g1g2 d2d1q|777|pr
13qxX|r1bq1rk1/pp2bppp/2p1p3/3pP1n1/3P4/2PBP3/PP3QPP/RNB2RK1 w - -|f2h4 g5f3 f1f3 e7h4|777|da
1Qn74|r4rk1/p2q1ppp/3b1B2/1PQp4/4p3/P6P/4BPP1/R4RK1 w - -|c5d5 d6h2 g1h2 d7d5|777|da
2AeSa|5kr1/6p1/p1q1pp2/1p1n4/4Q3/2R5/PPB2PPP/6K1 b - -|c6d6 c3c8 f8e7 c8g8|777|sk df
2GXBS|2kr2n1/2pp1p2/p3p3/P3P2q/1P2N1p1/6P1/1P3PK1/R1R5 b - -|h5f5 e4d6 c8b8 d6f5|777|pn
00oNP|6k1/2r5/4p3/p2pb1pP/R5P1/1P6/PP3r2/1K2R3 w - -|e1e5 f2f1 e5e1 f1e1|778|eg m2
058Jw|4r1k1/q4pp1/b1pR3p/p4B2/2PnQ3/1PN4P/P4PP1/6K1 b - -|e8e4 d6d8 e4e8 d8e8|778|m2
06xcF|r1b3k1/2q4p/p3p1pQ/3N1r2/8/8/PP3PPP/3RR1K1 b - -|e6d5 e1e8 f5f8 h6f8|778|m2
06zTv|r4k1r/2R2ppp/4p3/2QpP3/6P1/8/q2BKP1P/8 b - -|f8g8 c7c8 a8c8 c5c8|778|br m2
09LYv|5rk1/p3qp1p/4p1pQ/8/4p2R/PP6/2r2PPP/4R1K1 b - -|f8c8 h6h7 g8f8 h7h8|778|m2
09wxt|4r3/kp5p/5Rp1/8/4n3/2P5/PP3PPP/5K2 w - -|f6f7 e4d2 f1g1 e8e1|778|br m2
0Ahyx|B7/8/6p1/4bbk1/8/5R1P/4PPK1/8 w - -|a8e4 f5e4 g2g1 e4f3|778|pn hg
0Fd1j|8/6k1/6p1/6Kp/7P/3R1P2/8/5r2 w - -|f3f4 f1g1 d3g3 g1g3|778|eg m2
0IKoR|8/6p1/7k/2R5/3Pp2q/4P3/5P2/2R2K2 w - -|c5d5 h4h1 f1e2 h1c1|778|sk
0KYh9|6k1/R7/7P/8/2K1P1P1/1p6/pr6/8 w - -|h6h7 g8h8 a7a8 h8h7|778|eg
0UWQK|6k1/ppp3pp/7r/5P2/P3q1N1/1P6/3Pr1RP/2B3RK b - -|h6h4 g4f6 g8f7 f6e4|778|pn
2GTnC|4B3/p2Pk3/8/P5p1/5rP1/6K1/8/8 b - -|f4a4 d7d8q e7d8 e8a4|778|da pr
47Rpr|2r3rk/1p4pp/p2Bbpn1/3p3R/4P3/P6P/4Q1P1/6K1 b - -|d5d4 h5h7 h8h7 e2h5|778|df m2
8Lwt8|4b1k1/5pp1/8/pp2p2p/2p1P2q/2P4P/PP3PPK/4Q3 b - -|g7g5 g2g3 h4e4 e1e4|778|tr
8Npce|8/8/6pp/1K6/5kP1/P7/8/8 b - -|f4g4 a3a4 g4f4 a4a5|778|dm eg
03lri|r4rk1/ppb2p1p/2nqppb1/3p4/5PPN/1B1P3P/PPP1N3/R2Q1RK1 w - -|f4f5 d6h2|779|m1
0AXHd|4R3/2b2k2/Q1P2p2/8/1p6/1P6/P1r2PP1/6K1 w - -|a6c8 c2c1 e8e1 c1e1|779|m2
0Df5w|r2k4/pp1n2p1/2ppB2p/8/4P3/3PK3/PPP5/5R2 b - -|d7c5 f1f8 d8e7 f8a8|779|sk
0vFpp|5rk1/5qp1/p1p5/3p2B1/4p3/1PN3Q1/P1P2nPP/3R2K1 w - -|d1f1 f2h3 g2h3 f7f1|779|da m2
1bpzg|5rk1/5R1p/5Kp1/4P3/2Q2P2/8/1p3q2/8 b - -|b2b1q f7f8 g8f8 c4f7|779|df da m2
01TXv|Q1bk3r/2p2pNp/8/3PP3/2p3q1/B1P5/6BP/7K w - -|a8c6 g4d1 g2f1 d1f1|780|m2
05em4|r3r3/p2qkppp/3b4/2pQ4/8/4P3/PP3PPP/RN2K2R w KQ -|e1g1 d6h2 g1h2 d7d5|780|da
0LX0d|r5k1/p1p2ppp/2Q5/4rq2/8/1P6/P4PPP/R3R1K1 b - -|a8e8 c6e8 e5e8 e1e8|780|br m2
0R8u2|6k1/6p1/1p5p/p4Q2/4P3/2Pq4/PP1r4/1K2R3 w - -|b1a1 d2d1 e1d1 d3d1|780|br m2
0z3WJ|2R5/8/1k6/8/K7/8/8/5r2 b - -|f1b1 c8b8 b6c6 b8b1|780|sk eg
21I1m|2r1r1k1/1b3N1p/p4q1B/1p2np2/1n6/1B6/PP2Q1PP/R3R1K1 b - -|e5f7 e2e8 c8e8 e1e8|780|pn m2
33OwC|3r2k1/1R3ppp/2P5/8/4N3/1n6/5PPP/3r1R1K w - -|f1g1 d1g1 h1g1 d8d1|780|df br m2
7PweM|8/6k1/b3R1pp/p2p4/2p5/5R1P/P2q4/1B4K1 b - -|d2d1 f3f1 d1f1 g1f1|780|dm
036MU|2r4k/pB4p1/1b1B4/1b5p/5P2/6P1/P6P/7K w - -|b7c8 b5c6|781|eg m1
050dC|8/4p3/8/8/5R2/r2k2PK/8/8 b - -|e7e5 f4f3 d3e4 f3a3|781|sk eg
07OAB|2r3k1/p4ppp/3Qb3/8/2qPN3/P3P1P1/1r3RPP/R6K w - -|f2b2 c4c1 a1c1 c8c1|781|br m2
0B2tB|7k/1R5p/3p4/3P1N1n/8/6PP/r4PBK/4r3 b - -|a2f2 b7b8 e1e8 b8e8|781|m2
0UKq8|r1b1r1k1/pp1n1ppp/2n1p3/3pP3/2p2P2/2P1P3/PqBN1BPP/R1Q1K2R b KQ -|b2c3 c2h7 g8h7 c1c3|781|da
0aOTM|2q2k2/1p6/p3p3/3p3Q/2PP4/1P5K/6P1/8 b - -|d5c4 h5h8 f8e7 h8c8|781|sk eg
0eDBl|2rr2k1/1Q1R1ppp/p3p3/4q2n/8/2N5/PPP2PPP/1K5R b - -|d8d7 b7c8 d7d8 c8d8|781|br hg fk m2
10D1f|r1b1k2r/ppqp1pp1/4pn1p/2b5/3Q4/2N3P1/PPP1PPBP/R1B2RK1 w kq -|d4c4 c5f2 f1f2 c7c4|781|da
19hxi|r5k1/ppp2pp1/1n1p3p/5P2/2q3P1/6B1/2N1R3/5QK1 b - -|b6d7 e2e8 a8e8 f1c4|781|da
22e0W|r2qr1k1/pp2nppp/8/1P1p4/P1pPb3/2P1PB2/1B4PP/R2Q1RK1 b - -|e7f5 f3e4 e8e4 f1f5|781|df da
2dTcq|8/8/3rk1p1/4p1Pp/4K3/7P/3R4/8 w - -|d2d6 e6d6 h3h4 d6e6|781|dm
04KbO|2N5/8/1P2p2p/3b1k2/5p2/8/5K1P/8 b - -|d5c6 c8e7 f5e5 e7c6|782|fk
0L6mA|8/5Kp1/6Rp/5P2/3k2P1/4q3/8/8 b - -|d4e5 g6e6 e5f4 e6e3|782|sk
13K6D|8/p4p2/1p2pk2/5p1p/1P3P2/P3P1PP/R3K3/7r w - -|h3h4 h1h2 e2d3 h2a2|782|sk eg
2XCxN|8/p7/4p3/4PPBp/2p4K/2P2kp1/1P6/8 w - -|f5e6 g3g2 h4h5 g2g1q|782|eg pr
4QY8v|8/8/7k/1R4pp/8/6PK/2r4P/8 w - -|b5a5 g5g4 h3h4 c2h2|782|df eg m2
589Ga|3r2k1/p4p2/1p3Qpp/2p5/2P5/P3R1PP/1P3P1K/5q2 b - -|d8d1 e3e8 g8h7 f6f7|782|df m2
7nIk1|r5k1/ppp2pbp/8/5p2/1n6/PPP1P3/3B2PP/RN4K1 b - -|b4c2 a1a2 c2e3 d2e3|782|tr
016Im|3r2k1/ppp5/1b6/5Npp/6p1/1P1p2P1/PB1Pn1KP/4R3 b - -|d8d5 f5e7 g8f7 e7d5|783|fk
03aKF|2b1k1nr/3n1ppp/1q1Qp3/8/1B2P3/8/1PP2PPP/3K1B1R b k -|g8f6 d6e7|783|m1
0C4sg|5rk1/1pR5/p3p2p/1b1pN1p1/5P1P/3P2P1/PP6/1K6 w - -|e5g6 b5d3 b1c1 d3g6|783|fk
0VasO|R7/5pn1/4p1k1/p2pP1P1/Pb1P2Pp/1r5P/1n2N3/2B3K1 b - -|b3h3 e2f4 g6g5 f4h3|783|da fk
0X4JQ|8/8/8/r4kp1/p5R1/P5K1/8/8 b - -|f5e5 g4g5 e5d4 g5a5|783|sk eg
0qqeX|1R6/7p/6k1/8/1K6/1P4P1/P1b5/6r1 b - -|g1g3 b8g8 g6f5 g8g3|783|sk
0wCGa|r4rk1/pp1n1pbp/3q2p1/3B4/8/P6P/1P1Q1PP1/2R2RK1 b - -|d7f6 d5f7 f8f7 d2d6|783|da
3TzjM|5rr1/p4k2/2p2nb1/3pB3/6Q1/P1NB4/5P2/6K1 w - -|d3g6 g8g6 g4g6 f7g6|783|pn
01I0q|2k2n1r/prp3pp/8/Q1RP4/2N1Pq2/P7/1P3PPP/5RK1 w - -|f1c1 f4c1 a5e1 c1e1|784|hg m2
03gvn|8/6pk/4B1rp/p4p2/5P1P/4QP1K/1q6/R6R w - -|e6f5 b2g2|784|m1
07qKA|3r2k1/1p3pp1/p4q1p/2P5/1Ppr4/P3R2P/2Q2PP1/4R1K1 b - -|d4d2 e3e8 d8e8 e1e8|784|m2
0boZn|4r2k/1b4pp/5r2/pp6/3P4/P1Q5/B1P2RqP/5R1K w - -|f2g2 f6f1|784|pn hg m1
0fT5c|4r1k1/R4ppp/3p4/3n4/7q/5B2/PP3PP1/3Qr1KR w - -|d1e1 e8e1|784|hg m1
1HNRf|r1b2rk1/1p3ppp/p7/1p1Bp3/8/2P5/PP3PPP/2KR3R b - -|f8d8 d5f7 g8f7 d1d8|784|da
25bnx|5rk1/3q1ppp/1pN5/pP1p4/P7/4P3/5PPP/2Q3K1 b - -|f8c8 c6e7 d7e7 c1c8|784|df da
37yGq|7r/1pp1qpk1/p3p3/4P1P1/3p1R2/2P3K1/PPQ5/8 b - -|e7g5 f4g4 g5g4 g3g4|784|dm pn
3AsXh|2r2rk1/q2b1pp1/p6p/2bPp3/2P1P3/4B1PP/5QB1/2RR2K1 w - -|h3h4 c5e3 f2e3 a7e3|784|pn fk
5YS3t|6R1/4k3/8/3p2N1/6r1/7p/8/7K w - -|g8g7 e7f6 g7f7 f6g5|784|dm
0B2w7|r2q1rk1/p4pp1/1p1p3p/2p3nn/4P3/P1PPB2P/RP2N1PK/4QR2 w - -|e1h4 g5f3 f1f3 d8h4|785|da
0FOZ0|5k2/p3pp1p/b5p1/3p4/4P3/8/r4PPP/2KR3R w - -|d1d5 a2a1 c1d2 a1h1|785|sk
0LGVv|2k5/ppp5/2p3P1/5r1p/1P3p2/8/P4R2/6K1 b - -|f5g5 f2g2 g5g6 g2g6|785|dm eg
0XgE1|1Q3qk1/3P1ppp/1p6/2p5/8/8/5PPP/4R1K1 b - -|f8b8 e1e8 b8e8 d7e8q|785|pr fk m2
1IEuj|rnbq1rk1/ppp2pp1/4p2p/8/1b1P1P2/2NB4/PP3PPP/2RQK1NR b K -|d8d4 d3h7 g8h7 d1d4|785|da
1rBJo|r3r1k1/2pQ1ppp/p7/1pb5/8/1P6/1PPP1qPP/R1B2RK1 w - -|f1f2 e8e1|785|pn m1
3Hvf6|8/8/4R3/p7/1pP3k1/1P3p1r/P7/4RK2 w - -|e6e4 g4g3 e4g4 g3g4|785|dm eg
3enGm|8/1p6/2p2k2/2P1b3/1P1Np2p/2K1N2P/6P1/5b2 b - -|f1d3 e3g4 f6g5 g4e5|785|df
3mhzt|r2qkb1r/pp1npppp/2p2nb1/8/2NP1BP1/2N4P/PPP1QP2/R3KB1R b KQkq -|b7b5 c4d6|785|pn m1
03QYw|2q3k1/5pp1/p3b1Qp/1pbB4/8/P1r2PB1/7P/3RR2K b - -|f7g6 d5e6 c8e6 e1e6|786|fk
03fGe|3r2k1/2p3p1/2p1pn2/3q3p/2Q1pP2/6PP/PPP5/1K2R1B1 w - -|c4c3 d5d1 e1d1 d8d1|786|br m2
0AI8T|1k6/p6p/8/1p2r3/2r3P1/1K5P/PP4R1/3R4 w - -|d1d7 e5e3 d7d3 e3d3|786|eg m2
0DBAn|1r2r1k1/pNp3pp/1b6/3pq3/6b1/1Q2B3/PP3PPP/R3R1K1 w - -|e3b6 e5e1 a1e1 e8e1|786|br m2
0KcJG|2k3r1/2p5/pp5p/4P1b1/6K1/2N5/PPP5/5R2 w - -|g4f5 g8f8 f5e6 f8f1|786|sk
0TXpF|8/8/5k2/pr4p1/6P1/5RK1/8/8 b - -|f6e5 f3f5 e5d4 f5b5|786|sk eg
0ery9|1nb1k2r/4rq1p/4pp2/1Q6/p1BP4/8/1PP3PP/qNK1R1NR b k -|c8d7 b5b8 d7c8 b8c8|786|hg m2
0lPwu|5rQk/1p1n1P1p/p4q1P/2p4p/2BpP3/3P4/PPP5/R3K3 b Q -|f8g8 f7g8q|786|pr m1
0yUg6|2rr2k1/5pp1/5q1p/5PP1/1bN1R2P/pP6/P1Q5/1K5R b - -|f6f5 e4e8 d8e8 c2f5|786|da
55oYv|r4rk1/1pp3bp/p1np2p1/8/2QP2pN/N1P1P1q1/PP4P1/2K4R b - -|g8h8 h4g6|786|pn m1
02zwj|r4rk1/ppqn1ppp/2pb1p2/8/3Pb1PN/4B2P/PPPQBP2/R4RK1 w - -|e2d3 d6h2|787|m1
03Pkr|3q4/4kr2/p4N2/1pPpP3/3P2Q1/P7/5K2/8 b - -|d8f8 g4d7|787|m1
0O8fL|8/3k4/pb1p1p2/1p3r2/4p3/1PP4P/P1R2PP1/3R1K2 w - -|f1e2 f5f2 e2e1 f2c2|787|sk
0Vx9N|6k1/5pp1/3p3p/p2Np2B/b1Pp4/q5P1/P6P/K1R4R w - -|h5d1 a3c1|787|hg m1
0aGl8|4q1rk/6rp/p2P3R/2pP1p2/P1p2P1Q/2Nb3P/1P3RP1/6K1 w - -|h4f6 e8e1 g1h2 e1f2|787|df
1qQ6V|8/3k1p2/p1p3p1/1pPbP1Pp/1P1K3P/P2N4/8/8 b - -|d7e6 d3f4 e6f5 f4d5|787|df
3nb7a|r1b1kbnr/ppNp1p1p/3q2p1/n3p3/2B1P3/5Q2/PPPP1PPP/R1B1K1NR b KQkq -|d6c7 f3f7 e8d8 f7f8|787|df m2
0AHve|8/8/8/1R1P4/8/3K4/1p5r/3k4 b - -|b2b1q b5b1|788|hg m1
0Bzwq|4r1k1/p1p2ppp/1b1p2q1/8/8/B6Q/P4PPP/4RBK1 b - -|e8e1 h3c8 e1e8 c8e8|788|m2
0DHT1|r3r1k1/pp3pp1/4p2p/1P1pPq2/P1pP4/2PnR3/2Q1NPPP/5R1K w - -|f2f4 d3f2 f1f2 f5c2|788|da
2ODrH|6k1/pb2q1pp/1p2p3/2p1N2r/2Pp1P1r/3P2Q1/PP3RPP/4R2K w - -|h2h3 h4h3 g3h3 h5h3|788|pn
2jgcl|r4rk1/pb3Qpp/1p1R4/2p5/2B5/2N5/PPP3Pq/1K1R4 b - -|f8f7 d6d8 a8d8 d1d8|788|pn m2
4ymef|8/2B5/1Pk1n3/6p1/6P1/5K2/8/8 b - -|e6c7 b6c7 c6c7 f3e4|788|dm
5LAFz|5nk1/p1Q2p1p/1p1N2p1/4q3/P1p5/5P1K/6PP/8 b - -|c4c3 c7f7 g8h8 f7f8|788|df m2
04VTC|8/5p2/2p1p1p1/3pPq1P/kPpP1P2/2P3K1/3Q4/8 b - -|g6h5 d2a2 a4b5 a2a5|789|eg m2
0HEoq|R7/2k5/8/p1p5/8/1r4P1/6PK/8 b - -|c7b6 a8b8 b6c6 b8b3|789|sk eg
14orX|3q1rk1/1Q3p2/3b1ppp/1p1p4/3P4/4PN2/PP3PPP/2R3K1 w - -|b7d5 d6h2 g1h2 d8d5|789|da
3Wgk6|1k6/p2rq3/1p6/2pQn1p1/1P4Pp/P1R2P2/2R3P1/6K1 w - -|d5g8 d7d8 g8d8 e7d8|789|dm
8ybjo|r7/6pp/k3pn2/8/2R5/ppBNP3/5PPP/6K1 w - -|d3c5 a6b5 c4b4 b5c5|789|dm
01iOm|r2q1rk1/ppp2ppp/3p4/2b1n3/4PQ2/1BPP3P/PP3PP1/R3KN1R w KQ -|d3d4 e5d3 e1d2 d3f4|790|fk
01qn2|r6k/1b2rpp1/5q1B/1pppbP1Q/p3P1RR/P2P3P/B5P1/7K b - -|g7h6 h5h6 f6h6 h4h6|790|m2
1FQ5a|8/p4rk1/b1p1Rnp1/3p2Qp/1p1P4/5P2/2P2KPP/8 w - -|e6c6 f6e4 f2e3 e4g5|790|pn
1Owds|6k1/6PB/1r5b/8/2p5/5K2/P5R1/8 b - -|g8h7 g7g8q|790|pr m1
2R0FW|6k1/b4pp1/p3p2p/1p1rP3/1Pn4N/P1Q4P/5qPB/5RK1 w - -|f1f2 d5d1 c3e1 d1e1|790|pn m2
2fUTc|rn4k1/pp5p/5qp1/4b3/6b1/1QP2N2/PP4PP/R1B2K2 b - -|f6f7 b3f7 g8f7 f3e5|790|df
3j9UV|5k2/2pK2p1/1p2P2p/p7/8/1P2P3/r5PP/8 b - -|a2g2 e6e7 f8g8 e7e8q|790|df eg pr
5c4YX|r5k1/3P3p/3R2p1/p1p3q1/Pp6/1P3Q1p/7P/7K b - -|g5c1 d6d1 c1d1 f3d1|790|dm
015i1|r2q1rk1/pp1bnpp1/2n1p3/2b1P1NQ/3p4/P7/1P3PPP/RNB2RK1 b - -|e7g6 h5h7|791|m1
01HU7|2R3k1/8/1p2pBq1/3bP2p/8/5P2/5KP1/8 b - -|g8h7 c8h8|791|m1
02J8s|r4rBk/ppp2pp1/2nqp3/3p4/3P2b1/2P1PNP1/PPQn1PP1/R3K2R b KQ -|h8g8 c2h7|791|m1
089rt|1n4rk/4R3/2p2q1p/p2p1P2/5P2/1P6/8/2R2Q1K w - -|e7e6 f6h4 f1h3 h4h3|791|m2
0FrOg|6k1/6pp/4p3/p7/P6r/8/3B1PP1/R4K2 w - -|d2a5 h4h1 f1e2 h1a1|791|sk
0p9Co|8/7p/pB4p1/Pk1b4/4p2P/1rp1P1P1/4KP2/3R4 b - -|b5c4 d1d4 c4b5 d4d5|791|df
1jaum|8/6p1/pR2pk1p/8/2P1n1P1/1P3N2/1r3PKP/8 w - -|b6a6 b2f2 g2g1 f2f3|791|df
1oon0|4rk1r/p3Qpp1/2p1p3/2B5/7p/1P5P/6P1/3R2K1 b - -|e8e7 d1d8|791|pn m1
1tECP|5bk1/3R1p2/6p1/r7/2Q5/1K6/1PP5/6q1 b - -|g1g5 c4f7 g8h8 f7f8|791|df m2
34TP7|r2q2k1/ppp1b1p1/3p2p1/8/4Pr2/1P5P/PBPQBP2/2KR4 w - -|d2f4 e7g5 f4d2 g5d2|791|pn
011ON|2k5/1n3ppp/p7/3P4/4n3/8/P4PPP/1R3K2 w - -|f1e2 e4c3 e2d3 c3b1|792|fk
025U2|R7/8/2p2r1k/P4p1p/3PpP1q/6p1/3B2Qr/6RK w - -|g2h2 h4h2|792|m1
069i5|8/6pk/2pBp2p/3PPq2/3P4/8/Q3b1PP/1R5K w - -|a2e2 f5b1 e2d1 b1d1|792|br hg m2
09ahN|5rk1/ppp1qrp1/3p3p/3Pp3/2P1Q2n/1PB2P2/P5PP/4RRK1 w - -|g2g3 h4f3 f1f3 f7f3|792|fk
0AmGA|2r1r1k1/pp3ppp/1n1b4/4NbP1/3P1P2/7P/PP1B1K2/2R3R1 b - -|g8h8 e5f7 h8g8 f7d6|792|fk
0O483|8/b7/P7/8/5P2/5Bkp/6b1/7K w - -|f3g2 h3g2|792|eg m1
0OXq7|r3r1k1/pp1q1p1p/2p3pB/3n4/3P4/5Q2/PP3PPP/2R1R1K1 w - -|c1c5 e8e1|792|br hg m1
0SgpU|rn1q1k1r/pp1b2p1/4NbBp/8/8/8/PP4PP/RNBQ1RK1 b - -|d7e6 d1d8|792|pn m1
0ejq7|7r/ppp2rk1/8/3q3p/6bR/2Q3P1/1K4P1/4R3 b - -|g7f8 c3h8|792|hg m1
0mv36|8/5K2/8/3B2P1/8/3k4/4p3/8 w - -|d5c4 d3c4 g5g6 e2e1q|792|pr hg
1k7K0|8/4b2p/4k1p1/4p1P1/bp1pP1B1/3P2K1/2PB4/8 b - -|e6d6 d2b4 d6c7 b4e7|792|sk df eg
2mUFc|r7/pp3pbk/2p1b1Pp/8/8/P2PPN2/1P3PP1/2K4R b - -|f7g6 f3g5 h7g8 g5e6|792|pn
3giOA|r1q3k1/1p1n2pp/2p1r3/p2nR1N1/3P4/P5P1/1P3P1P/R2Q2K1 w - -|g5e6 d7e5 d4e5 c8e6|792|df da
40lu6|8/p6k/1p2PP1p/8/3p2P1/8/q4QK1/8 b - -|a2d5 f2f3 d5f3 g2f3|792|dm eg
4JhwU|6k1/2p1q3/1p1p2p1/pP1Pp1P1/1n2P3/1P2Q2B/1P1K4/8 b - -|e7f7 h3e6 g8g7 e6f7|792|pn
0BJD1|r2qr3/1pp2pk1/pb1p4/6p1/3P4/5PN1/PP3P1P/R2Q1RK1 b - -|d8f6 g3h5 g7g6 h5f6|793|fk
0ehRb|5k2/5ppp/3P4/4Pbb1/1Bp2N2/8/1P4PP/6K1 b - -|g5f4 d6d7 f8g8 d7d8q|793|da eg pr br m2
0lT1H|8/1p3p2/p1p4k/5R1P/1P1P1K2/8/P7/6r1 w - -|f5f7 g1f1 f4e5 f1f7|793|sk eg
0yL2D|3rn3/pb3k1p/1pp2pp1/8/1N6/1P1N1P2/P1P1K1PP/3R4 b - -|c6c5 d3e5 f6e5 d1d8|793|da
2MdDl|2kr3r/ppp3pp/2n1q3/4pp2/4P3/3P1B2/PPP3PP/R2Q1RK1 b - -|f5f4 f3g4 e6g4 d1g4|793|pn
02Mk5|r1bqk1nr/pppp3p/2n2pp1/3Q4/2BBP3/8/PPP2PPP/RN2K2R b KQkq -|c6b4 d5f7|794|m1
0A658|2r3k1/p4p1p/2p3p1/2Q5/2N1q3/8/PP3P1P/1K5R w - -|b1a1 e4h1|794|br hg m1
0Y24w|6Q1/kpp4p/p4pb1/P3p3/1P2P3/3q4/5PPP/1R4K1 w - -|b4b5 d3b1|794|br hg m1
2XRNZ|8/6p1/2k3p1/3R3p/2pK1P1P/2P3P1/r7/8 w - -|d4c4 a2a4 c4d3 c6d5|794|df eg
3cU9L|4k3/5N2/3PP1p1/5p2/4n1r1/8/8/5K2 b - -|f5f4 d6d7 e8e7 d7d8q|794|pr
8czHY|8/7p/5p2/4p3/8/3pk1P1/5RK1/8 w - -|g2f1 d3d2 f2e2 e3d3|794|dm eg
00H8a|5bk1/2R4p/6p1/8/2b1NP1P/4P1K1/r7/8 b - -|c4d3 e4f6 g8h8 c7h7|795|m2
018YV|b4rk1/p1q2pbp/4p1p1/1PPp4/7r/1Q2BP2/P1N3PP/4RR1K w - -|e3f2 c7h2|795|m1
02xnk|8/6k1/1n2pr2/1R4Kp/p6P/P7/1P2R3/8 w - -|b5b6 f6f5|795|eg m1
0342j|r2qkbnr/1b1p1ppp/p3p3/n3P3/2p1N3/5N2/PPPPQPPP/R1B2RK1 b kq -|g8e7 e4d6|795|m1
03odo|r2q1rk1/1p2nppp/p7/3pPP1b/2nN4/P1PBB3/2P3QP/R3K1R1 b Q -|c4e3 g2g7|795|m1
03tOe|r4rk1/p5pp/8/3R1pN1/P4n2/8/5PPP/R5K1 w - -|d5d4 f4e2 g1f1 e2d4|795|fk
08109|4r1k1/p5pp/2r2p2/2B5/3pNP2/6P1/P4K1P/4R3 b - -|d4d3 e4f6 g7f6 e1e8|795|da
0G8G2|3r1rk1/pp3pbp/2p3p1/4n3/8/2P2R2/PP2NPPP/R1B3K1 w - -|f3g3 d8d1|795|br m1
0P1nb|2r3k1/5ppp/5b2/2RRp3/4P3/4qP2/P1p3PP/3Q3K b - -|c8c5 d5d8 f6d8 d1d8|795|br m2
0RjO3|5r1k/2b2p1p/p3b3/7n/1Q3P1q/8/PP3RP1/6K1 b - -|c7f4 b4f8|795|hg m1
0Zkvp|8/7r/5kp1/1K4p1/pR4P1/P7/7P/8 w - -|b4b2 h7b7 b5c6 b7b2|795|sk eg
1ERqI|r3k3/1p1n4/p1b4r/6R1/8/1BP5/P1P2PpP/3R2K1 b - -|e8d8 g5g8 d8c7 g8a8|795|sk
1LUTz|r1b2rk1/ppqn1ppp/2pb4/3p2B1/3P2n1/2N2N2/PPP2PPP/R2QRBK1 w - -|h2h3 d6h2 g1h1 g4f2|795|df m2
2Qg1f|8/2R2bpk/8/5K2/8/7p/8/8 w - -|c7f7 h3h2 f5g4 h2h1q|795|eg pr
2UCVd|4rr2/Nkn3pp/1p3p2/1P6/1QPN1P2/P5PP/1K2p3/8 w - -|a7c6 e2e1q b4e1 e8e1|795|pr
3YHIE|r2k4/pp2bpp1/3p2p1/2pP4/N1P1PPn1/1P3B2/P1KR3r/6R1 b - -|g4e3 c2d3 h2d2 d3d2|795|dm
4JLSf|r1bqkb1r/p1pp1ppp/1p6/4P3/3Q4/6P1/PPP1B1PP/RNB1K2R w KQkq -|e1g1 f8c5 d4c5 b6c5|795|pn
5q6j9|6k1/5p2/2r4Q/8/p2pp1Kp/8/5P2/8 w - -|h6g5 c6g6 g5g6 f7g6|795|dm pn
01R6L|2k5/8/1K1Q4/2P5/8/8/8/1q6 w - -|b6c6 b1b7|796|eg m1
02KUw|r1bqk2r/pp2bppp/2p5/3n1nNQ/2Bp4/2P5/PP3PPP/RNB1R1K1 b kq -|e8g8 h5h7|796|m1
02fUl|r3k2N/ppp3pp/8/2bBp3/7q/3PB3/PPP1b1PP/RN4KR w q -|e3c5 h4e1|796|m1
02syQ|1r1qr1k1/p1p2ppp/5b2/3p4/4n3/1P3Q1P/P2NRPP1/2B1R1K1 b - -|e4g5 e2e8 d8e8 e1e8|796|fk
07DJR|2r2rk1/1bqp2pp/p3p3/7P/1p1nP3/1P2RP2/P1PQB3/1K1N3R w - -|d2d4 c7c2 b1a1 c2c1|796|m2
098Co|5k2/R7/p2K4/1p2P2p/8/3p4/P7/8 w - -|a7h7 d3d2 d6c7 d2d1q|796|eg pr
09Jel|5r1k/p3R2p/1p5Q/5p2/8/1P4P1/Pq2rPBP/5RK1 b - -|e2e7 h6f8|796|hg m1
0C9dk|1bb2rk1/2q3pp/r3pp2/p1Np4/3P4/2P5/PP1BQPPP/R3R1K1 w - -|c5a6 c7h2 g1f1 h2h1|796|m2
0ZNXU|5rk1/1p5p/p5p1/3P4/8/P4P2/3Qp1PP/4Rq1K w - -|e1f1 e2f1q|796|pr m1
0bVDU|1r2k3/5nR1/p1p1p3/2Bp2p1/1P4P1/P5K1/8/8 b - -|e6e5 g7g8 e8d7 g8b8|796|sk
0h3Q1|8/8/2b2R2/3p2kp/8/r1P1P3/2P4r/2K2R2 w - -|f6c6 a3a1 c1b2 a1f1|796|sk eg
2RJOe|r7/pp3k2/8/5b2/8/4N1RP/PP1p2P1/K1rR4 w - -|d1c1 d2c1q|796|pr m1
3D13T|2r3k1/1b3Rp1/p1q1p1Pp/3pP3/Np3P2/1P1Q4/1Pn5/1K5R w - -|h1c1 c2a3 b1a2 c6c1|796|df da
4RGSi|7k/1p4rq/p1p2Q2/2Pp4/1P1P2R1/P3P1KP/8/8 w - -|g3f3 h7h3 f3e2 h3g4|796|df
02i1V|2R5/5p1k/4p1p1/2Q1P2p/1pP2P1P/6PK/r7/3q4 w - -|c5f8 d1f1|797|m1
05EcU|8/3q1k1p/6p1/pp1p4/6n1/1PQ1PP2/8/3R2K1 w - -|f3g4 d7g4 g1f2 g4d1|797|fk
07ehj|r1bqk2r/pppn1pp1/3p1B1p/4p3/1bP5/2NP1N2/PP2PPPP/R2QKB1R b KQkq -|d7f6 d1a4 c8d7 a4b4|797|fk
09yH6|r4q2/1pp4k/pb1p1Bpp/4P3/3n1Q1N/7b/PP3PPP/R4RK1 w - -|g2h3 d4e2 g1h1 e2f4|797|fk
0ALun|1r4k1/5pp1/pNpPp2p/P3P3/5n2/8/1P3PPP/4R1K1 w - -|e1c1 f4e2 g1f1 e2c1|797|fk
0ScDr|4rrk1/1p1R1p1p/p5n1/P6q/3BQp2/8/5PPP/3R2K1 w - -|e4b7 h5d1|797|br hg m1
0uT85|4rQk1/1b1pP2p/p1qB1pp1/1p3p2/8/2P5/PP3PPP/3R2K1 b - -|e8f8 e7f8q|797|pr m1
23BV9|8/p3Bk1p/6p1/8/8/5P2/P1p3PP/R2r3K w - -|a1d1 c2d1q|797|pr br m1
25hCa|8/7P/4p3/2PpP3/8/5K2/6pk/8 b - -|g2g1q h7h8r|797|pr m1
2y7yL|8/3Q1pkp/p5p1/1p1p4/1PnP4/6P1/P3rPKP/8 w - -|d7d5 c4e3 g2f3 e3d5|797|pn
4d0Pu|8/8/2p3K1/2k1r2R/7P/8/8/8 b - -|c5d4 h5e5 d4e5 h4h5|797|dm eg
7sCXg|8/2R5/pk2K3/1p5p/2p1B3/P1P5/6pr/8 w - -|c7c6 b6a5 e4g2 h2g2|797|dm
03vyj|2k5/2p2R2/2Pp1p2/r3p1p1/8/1P1P4/2PK1P2/8 b - -|a5c5 f7f8|798|eg m1
04BFR|3r3k/5p1p/p6b/4N2P/3NP3/3Kn3/P1r5/6R1 b - -|c2a2 e5f7|798|m1
06k0H|5r1k/pp5p/3p3q/4p1N1/3p1nR1/3P4/PPP4P/6RK b - -|b7b6 g5f7 f8f7 g4g8|798|m2
0CjgC|2r1r1k1/5ppp/p7/3b4/P4p2/2P2N2/5PPP/1R2R1K1 b - -|c8c3 e1e8|798|br hg m1
0MriY|8/2k2p2/4p3/1PKpP3/r2P4/PR6/8/8 w - -|b3f3 a4c4|798|eg m1
0ShxP|1r2r1k1/1b3pbp/p2p2p1/1p1P4/6B1/1P4P1/P3NP1P/3RR1K1 b - -|g7c3 e2c3 e8e1 d1e1|798|hg
1Cwo5|8/3k4/3p4/r5p1/2P1P1P1/2K2N2/1P6/8 w - -|b2b4 a5a3 c3d2 a3f3|798|sk
1pbKz|4rQ1k/1p2P2p/2p5/p4p2/1P4p1/2P3P1/P4RKP/1q6 b - -|e8f8 e7f8q|798|pr m1
3Dz6J|2R2rk1/p4p2/5Bpp/8/8/4nP2/r5PP/2R4K b - -|e3d5 c8f8 g8f8 c1c8|798|df m2
4dyV5|r3k1nr/ppp1qppp/8/3Pn3/2P2p2/2PB1Q2/P4KPP/R1B1R3 b kq -|e5d3 f3d3 e7e1 f2e1|798|pn
037Gj|2r5/p3kp2/4p3/q2pP2p/6p1/NP1b4/PQ3PPP/3R2K1 w - -|d1d3 a5e1|799|m1
0DDeN|6k1/p5r1/1p6/2pN3p/3b4/3P4/PPP2p1P/5R1K w - -|d5f4 g7g1 f1g1 f2g1q|799|pr m2
0V4iw|8/1q4pk/4rpbp/p1p5/1pPp2P1/3P1N1P/P1P2PQ1/2R2K2 b - -|a5a4 f3g5 h6g5 g2b7|799|da
0fGq2|r1b2rk1/pp3pp1/4p2p/2qpP3/3P1P2/3B4/P1PQK1PP/R6R b - -|c5d4 d3h7 g8h7 d2d4|799|da
1doNR|rnbq1rk1/1p2bppp/p2p4/8/4Pp2/1NN1Q3/PPP3PP/2KR1B1R w - -|e3f4 e7g5 f4g5 d8g5|799|pn
3ZpIs|6R1/kp4P1/8/3r4/p7/7P/6K1/8 b - -|a4a3 g8a8 a7a8 g7g8q|799|df eg pr
4JL3n|3rr1k1/p6p/1p3Bp1/2p5/1n6/5N2/bP3PPP/2KRR3 b - -|b4d3 d1d3 d8d3 e1e8|799|df
0V4IF|8/pp6/4nk2/7R/7P/8/r2K1P2/6R1 w - -|d2e1 a2a1 e1e2 a1g1|802|sk
0eEGb|rn2r3/p6p/2p1pkpP/1p4p1/3P1q2/4R3/PPPQ1P2/2K3R1 b - -|g5g4 e3e6 e8e6 d2f4|805|da
1GRVJ|r4rk1/2p1bppp/ppNq4/3Q1b2/3P4/4P3/PP3PPP/R1B1K2R b KQ -|d6d5 c6e7 g8h8 e7d5|805|hg fk
0Pmg1|r1b2b1r/pp3kp1/4pn1p/8/3n4/6Q1/PPP2PPP/RNB2RK1 w - -|b1a3 d4e2 g1h1 e2g3|806|fk
052j3|1k1rr3/p4ppp/2qN4/P1B5/8/2P1Q3/P4PPP/RN4K1 w - -|d6e8 d8d1 e3e1 d1e1|810|m2
26NDF|2r3kb/1p1R1N2/p3pn1p/q5p1/6PQ/B4P2/PP5P/1K2R3 w - -|h4h6 a5e1 d7d1 e1d1|811|hg m2
05U9v|rn6/1k1R2p1/1pp5/8/5Q2/p7/q4PPP/3R2K1 b - -|b8d7 d1d7 b7a6 f4a4|812|m2
2HQnI|r1b1k2r/2pn3p/2p5/p3p3/1b5Q/2pBBP2/PPP3qP/R3K1R1 w Qkq -|g1g2 c3b2 e1e2 b2a1q|816|da pr
0W89L|1rb3k1/2q1bp1p/3n2pQ/1p1Pp3/2p1N3/1P4N1/2B2PPP/4R1K1 b - -|e7f8 e4f6 g8h8 h6f8|817|df m2
0M0fW|2k5/pp1r1rp1/2Q5/2P1P1qp/1R3p2/P1P5/5P2/1R3K2 b - -|b7c6 b4b8 c8c7 b1b7|820|m2
1FyrX|2r2r1k/1p4pp/p3Q3/3p4/8/5BPK/1q5P/3R4 b - -|f8f3 e6c8 f3f8 c8f8|820|hg m2
0gMcY|r1b1r1k1/ppp2ppp/2n5/3Q4/5P2/8/PPPRB2q/2K1R3 b - -|e8d8 d5d8 c6d8 d2d8|821|br m2
6xXnU|r3k1nr/4ppbp/p2p2p1/qp1P4/4P3/1B3P1P/Pn1BKP2/RN1Q3R w kq -|d2a5 b2d1 h1d1 g7a1|822|tr da
0CL4I|6k1/1p1R1ppp/2r1p3/8/1b2N3/7P/r4PP1/1R3K2 w - -|b1b4 c6c1 d7d1 c1d1|823|m2
0FVXK|r4k1r/ppq2p2/3pbQ2/2p1n3/4P3/3P4/PPP1B1PP/R4RK1 b - -|c7e7 f6h8|823|hg m1
1Vlyo|2r3k1/p4ppp/3p2q1/8/8/2R1PQ2/P4PPP/5R1K b - -|c8c3 f3a8 c3c8 a8c8|828|br m2
1Nar1|3r2k1/p4ppp/B7/4P3/3r4/3b4/PP4PP/3RR1K1 w - -|e1e3 d3a6 d1d4 d8d4|829|hg
0Ch44|3rr3/p5pk/1ppBR2p/2P2p2/1P1P4/1Q6/3q1PPP/1R4K1 w - -|b1e1 d2e1 e6e1 e8e1|831|br m2
02Jv8|1r4k1/p2R2pp/1pN1p3/8/8/8/bP3PPP/6K1 b - -|b8c8 c6e7 g8f8 e7c8|833|fk
1vc6P|1r6/1P6/1R2pk2/P7/8/5P1p/8/1K6 w - -|a5a6 h3h2 b1a2 h2h1q|835|eg pr
0SwNB|8/3b1pk1/2p5/3nP1pp/1P3p2/7P/2B2KP1/B7 b - -|d5b4 e5e6 g7f8 e6d7|837|da
0YxTN|5r2/p2k4/4p1Bp/1pR1P3/3n4/1P6/P5PP/6K1 w - -|g6e4 d4e2 g1h1 f8f1|838|br m2
02Pxu|6k1/R7/6K1/7P/8/6p1/8/7r b - -|g3g2 a7a8|839|eg m1
0KJCl|6k1/p3pr1p/bp1pN1p1/3P2Q1/1q3PP1/8/P1R5/2K5 b - -|a6d3 c2c8 f7f8 c8f8|839|m2
1VKXL|r2qr1k1/1p3ppp/p7/b1pPn3/P3P1b1/2N2N2/1PQ1B1PP/R4RK1 b - -|d8f6 f3e5 f6e5 e2g4|843|df da
0DHuH|1n3rk1/5rpp/2p1p3/8/4QP2/PPq2N2/2P3PP/3R1K1R w - -|f3g5 f7f4 e4f4 f8f4|847|fk
2vF3C|8/5k2/3P1P1K/1pp1B3/p7/P4r2/1P6/8 b - -|f3f5 d6d7 f5e5 d7d8q|847|pr
0HkvO|2Rr2k1/pp1Prppp/8/1P6/P4b2/6NP/6K1/3R4 b - -|e7d7 c8d8 d7d8 d1d8|848|br m2
0Iz1U|3r2rk/p4Q2/1p3p1p/2p2Bq1/4P3/2P1b1PR/P6P/5K2 b - -|e3c1 f7h7|856|m1
0EYiI|r2n2k1/p3q2p/4bpp1/1p2p3/Q7/PNP1P1BP/5PP1/R5K1 w - -|a4b4 e7b4 a3b4 e6b3|859|df
1hjue|3r4/8/p5pp/1p1k4/8/2R2P1P/P5K1/8 b - -|b5b4 c3d3 d5c4 d3d8|859|sk eg
0adqc|8/1p6/p1p1k3/5p2/P1PPpB1p/bP2K1PP/8/8 w - -|g3g4 a3c1 e3e2 c1f4|862|sk df eg
0Bya9|6k1/pppb2p1/2np3b/4p2Q/4Pq2/2PP1P2/PP1N2P1/1K1R4 b - -|d7e6 h5e8 g8h7 e8e6|863|fk
0Stic|r3k1n1/pbpp4/1pqb2N1/4p2p/8/1Q2nP2/PP5P/RN3RK1 b q -|e3f1 b3g8 d6f8 g8f8|863|hg m2
22UpY|6k1/pp4pp/8/3N4/3np3/4b3/4r1PP/1K3R2 b - -|e3d2 d5e7 g8h8 f1f8|863|br m2
1ea9p|r5k1/ppp2ppp/6n1/8/4N3/2P3R1/Pq4PP/R2Q3K w - -|d1b3 b2a1 b3b1 a1b1|866|br hg m2
0VKAE|7r/1bb2pk1/2p2qpp/2P1p3/3pPn2/1B1P3P/3B1PPN/2Q2RK1 w - -|h2g4 f4e2 g1h1 e2c1|867|fk
0WoTU|r4r1k/1b6/1b2pqBQ/1p1p4/1p6/P7/2P2PPP/R3R1K1 b - -|h8g8 h6h7|867|m1
00Rcs|3k4/ppp2p1r/4p2P/5n2/3Pp1N1/2P2K2/P1P3P1/7R w - -|f3e4 f5g3 e4f4 g3h1|869|fk
0cH1W|2k5/ppp5/8/2P5/3P2q1/B1P1pp2/P3R1PP/R4K2 w - -|g2f3 g4f3 f1g1 f3e2|869|df
0O1rq|4r2k/2p3pp/1pP5/5p2/R2P1P2/2q5/7P/5Q1K b - -|e8e1 a4a8 e1e8 a8e8|873|br m2
0WCKY|8/p7/4k3/1pRp1bp1/3P4/1P3P2/Pn2KP2/8 w - -|c5b5 f5d3 e2d2 d3b5|874|fk
0vHMM|8/R4Rp1/P1K4k/8/r4P2/2r5/8/8 w - -|c6b7 a4b4 b7a8 c3c8|874|eg m2
0MQUt|rnb2knr/8/p2qppBp/3p2p1/Q2P4/5N2/PP3PPP/RN2K2R b KQ -|g8e7 a4e8 f8g7 e8f7|875|m2
0Mia5|8/5p1k/5N1p/6p1/8/3q1BP1/5PKP/8 b - -|h7g6 f3e4 d3e4 f6e4|876|fk
07VCW|4k2r/p1p2pp1/7p/4n3/8/3b2P1/PrP4P/R2BK1NR w KQk -|c2d3 e5d3 e1f1 b2f2|878|m2
2vIWY|5r2/R1R2pk1/p5p1/6P1/1PK4P/8/8/7r w - -|a7a6 h1c1 c4b3 c1c7|878|sk eg
05mag|b1r3k1/Q3bppp/4pn2/1p3n2/4pP2/6PB/1PP4P/2B2RK1 w - -|h3f5 e7c5 a7c5 c8c5|880|fk
1RnuM|rn1q1rk1/pp4pp/2pb1pn1/3p4/3P2PB/2N2N1P/PPPQ1P2/R3K2R w KQ -|e1c1 d6f4 d2f4 g6f4|880|pn
4u9qK|r4rk1/p2b2pp/2pb3q/n4p2/B3pn2/2NP2QP/PPP2PP1/RNB2RK1 w - -|c1f4 d6f4 g3f4 h6f4|881|tr
0s4q6|4r1k1/2q2p1p/p5p1/1p1R3r/4p3/1B3QP1/PPP2P2/1R3K2 w - -|f3e3 h5h1 f1g2 h1b1|882|sk
26jP2|3r2k1/1p4pp/2pbp2r/p6P/4N3/P2PP3/1P4R1/2KR4 b - -|h6h5 e4f6 g8h8 f6h5|882|pn
0eP9W|r1b1rk2/1p2bppB/1q2p3/p2pn1B1/7P/P3P3/1PQN1P2/R3K1R1 b Q -|g7g6 g5h6|883|m1
200x4|6k1/1N4pp/p1N1p3/1p6/3r4/r2P3P/Pn4P1/5R1K b - -|d4d3 c6e7 g8h8 f1f8|885|br m2
0rt6a|r3k2r/ppp1nppp/8/2q1n3/6b1/1P3N2/P1PNBPPP/R2Q1RK1 b kq -|e8c8 f3e5 c5e5 e2g4|886|df da
15aRs|8/7k/4q1p1/8/2P1p2P/1P3pP1/P2Q1PK1/8 w - -|g2f1 e6h3 f1e1 h3h1|886|eg m2
1iRLi|8/1p4P1/pP4k1/P2b4/3K4/8/8/8 b - -|g6g7 d4d5 g7f6 d5d6|887|dm hg
1o7DF|5k2/pbP2p2/3b2p1/3N4/BP5r/P7/5PP1/4RK2 w - -|e1c1 h4h1 f1e2 h1c1|887|sk
02wKw|6R1/ppp3P1/3k4/2qp4/8/1P6/PK6/8 b - -|d6e6 g8e8 e6d7 g7g8q|889|pr
09vi3|1k3r2/1p2Q3/p1q4b/3p4/3P1P2/2P1N3/1P1K4/8 b - -|h6f4 e7f8 b8a7 f8f4|889|hg fk
0SCs6|8/pp1k1ppp/1npN4/8/1QP5/1P6/4qPPP/3R2K1 w - -|d6f5 e2d1 b4e1 d1e1|889|hg m2
0SaS9|r4Bk1/p4p1p/1p2p1p1/3bP3/q2b2Q1/8/PP3PPP/R3R1K1 w - -|f8a3 d4f2 g1f2 a4g4|893|da
0Cjop|r1bqkb1r/pp1pn1pp/3Q1n2/4N3/2B1p3/8/PPP2PPP/RNB1K2R b KQkq -|e7g6 c4f7|894|m1
0pGnW|5rk1/1Q3pp1/4p2p/p3P3/2q5/5R2/P5PP/5R1K w - -|f3f7 c4f1 f7f1 f8f1|894|br m2
3pw2D|8/kpR5/2p5/5P2/8/8/pr4P1/3R2K1 w - -|d1a1 b2b1 a1b1 a2b1q|894|eg pr
0wyak|7R/1p6/p1p3kR/P2p2p1/1P1P2r1/1r2P3/3K4/8 b - -|g6f5 h8f8 f5e4 h6e6|895|eg m2
107bq|r4rk1/pp3pp1/2pp1n1p/4p3/2PnP3/2NP1BPq/PP3P1P/R2QK2R w KQ -|c3e2 d4f3|895|hg m1
00KMV|1r3k2/1p1q1p2/p2p1np1/2pP2bp/2P1P1n1/1PQ3P1/P3N1K1/3N1R1R b - -|f6e4 c3h8 f8e7 h8b8|896|sk
0Llps|8/8/5k2/1R3pp1/8/4PKP1/7r/8 w - -|b5c5 g5g4 f3f4 h2f2|896|eg m2
0VEYH|3r4/p2rk3/1p2p2p/5p2/2PPKP1P/1P6/3R4/3R4 w - -|e4e5 d7d5 c4d5 d8d5|896|eg m2
0Zegs|5rk1/1pp2p2/p6Q/4N3/2P5/1Pq4P/P4PP1/R5K1 w - -|a1e1 c3e1 g1h2 e1e5|896|hg fk
2nWZ0|2k4r/3b2p1/R1n2p2/3p4/3P4/2P1r1B1/3N2RP/6K1 b - -|e3c3 a6a8 c8b7 a8h8|899|sk
03XGG|1b3r1k/p5p1/4Q2p/3p2p1/5q2/5P2/P6P/4RR1K w - -|e6d5 f4h2|900|m1
0nn1V|r3kb1r/pp4pp/2q1p3/3pP1B1/3n4/8/PP4PP/RN1Q1RK1 w kq -|d1d4 f8c5 g5e3 c5d4|900|pn
15cjE|r2q1rk1/pbpn1ppp/1p6/4N3/8/3B4/P2BQPPP/R3K2R w KQ -|e1g1 d7e5 e2e5 d8d3|900|df da
1aXHQ|r4rk1/pppb2pp/2n1p1p1/4Pq2/2P5/5NP1/PP3PKP/RN1Q1R2 b - -|c6e5 f3e5 f5e5 d1d7|900|df
088Ur|3b4/p4pk1/1p1N2p1/1P5p/8/7P/P4PP1/6K1 b - -|d8c7 d6e8 g7h6 e8c7|901|fk
1kHJ8|6k1/3q1ppp/p7/1pp3P1/3p4/3PBQPP/PPP5/6K1 b - -|d4e3 f3a8 d7c8 a8c8|901|eg br m2
1zpkV|r5k1/3Q1ppp/p7/1pb5/5q2/1PN5/1PP2PPP/4R1K1 w - -|d7d5 f4f2 g1h1 f2e1|902|br fk m2
25bMR|6k1/p3qn1p/1p6/2pQpp2/8/2P3BP/PP4P1/6K1 w - -|g3e5 e7e5 d5a8 g8g7|902|dm
0oUB5|r1bk2nr/1pp2ppp/8/p1b1n3/4P3/P1N5/1PPB1PPP/2KR1B1R b - -|c5f2 d2g5 d8e8 d1d8|903|da m2
00pmn|8/P6p/6p1/1k6/3pq3/1PP5/6PP/3Q2K1 w - -|d1d4 e4e1|904|eg m1
07uNx|3Q4/5pkp/4P1p1/8/7P/6P1/rr3n2/5RK1 w - -|e6f7 f2h3 g1h1 b2h2|904|m2
0DaNi|r2qk2r/p1pb2pp/1pnp1N2/2b1p1N1/2P1P3/5Q2/P2BBPPP/R3K2R b KQkq -|g7f6 f3h5 e8e7 h5f7|905|m2
0Q1bE|2r1r1k1/pR3ppp/1p6/1Pb5/2B5/2P1n2P/5PP1/5RK1 w - -|f2e3 c5e3 g1h1 c8c4|906|da
0qKcd|2br2k1/r1p2pp1/p1n4p/1p1Np3/4P3/5N1P/PPP2PP1/3RR1K1 b - -|c8e6 d5e7 c6e7 d1d8|906|df da
0DIfp|6k1/pp3p1p/3p1Qp1/3P4/6rP/1P1b4/P1q1rP1K/2R2R2 b - -|c2d2 c1c8 e2e8 c8e8|907|m2
0DVsQ|3r3k/1p4p1/p1n3Bp/2b1p3/4Q3/2P5/PP3qPP/5RK1 w - -|f1f2 d8d1 e4e1 d1e1|907|pn m2
0h8mi|4r1k1/pp3p1p/2p3pB/5q2/3bNQ2/8/PP4PP/4R2K b - -|f5f4 e4f6 f4f6 e1e8|907|da m2
0KHJe|5bk1/3R3p/4npp1/8/6N1/7P/5KP1/2r5 b - -|f6f5 g4f6 g8h8 d7h7|908|m2
0rjl3|1R6/6pk/8/5KPp/8/7r/8/8 b - -|h5h4 g5g6 h7h6 b8h8|909|eg m2
5uB9D|8/8/1N6/2k5/1pp4p/4K2P/8/8 w - -|b6a4 c5b5 a4b2 c4c3 e3d3 c3b2|909|dm eg
0Pqjj|Q4b1r/p1p3pp/6k1/8/8/5R2/PPqP1PPP/R1B3K1 w - -|f3f8 c2d1|910|br m1
0kSqr|3R4/Pp3kpp/4p3/8/8/4Br2/Pq3P1P/5K1R b - -|b2b1 f1g2 b1g6 g2f3|910|dm
00FON|1k6/8/8/6p1/1pp5/p4PP1/N1P4P/7K w - -|h2h4 b4b3 c2b3 c4b3|911|eg
0BqNv|4Rbk1/p7/3r1PK1/1ppB4/8/8/P1P5/8 b - -|d6d5 f6f7 g8h8 e8f8|911|df m2
0L6uG|3r2k1/1b3ppp/p1q1p3/5P2/P1pr4/4Q3/BPP3PP/1R3RK1 w - -|f5e6 c6g2|911|m1
0P5CJ|5r1k/p5pp/5q2/1p6/8/1P1QN3/P3n1PP/R4r1K w - -|a1f1 f6f1 e3f1 f8f1|911|br m2
0rGco|3Q4/5pkp/8/1p2p3/2q1r3/2N3P1/7P/5R1K w - -|c3e4 c4f1|911|hg m1
0thqN|8/3R3p/6pk/8/5PP1/2q4P/1p5K/8 b - -|b2b1q g4g5 h6h5 d7h7|911|df m2
1NhBz|2r3k1/1b2qp1p/p3p1p1/1pN5/8/P3Q2P/5PP1/2R3K1 b - -|e7d6 c5b7 c8c1 e3c1|911|hg
06uYP|5rk1/6p1/nq2pb1p/3p4/1P1P4/P5P1/4PnBP/1N1QR1K1 w - -|g1f2 f6d4|912|da m1
086ae|r2q3r/p3kppp/3bb3/1B6/8/4N3/PP1Q1PPP/R4RK1 w - -|f1e1 d6h2 g1h2 d8d2|912|da
0JCi1|5r2/p5pk/1p1R4/4p3/1P2Pp2/PBR4p/5q2/1K6 b - -|h3h2 c3h3 f2h4 h3h4|913|m2
0apoz|r1bqrk2/1p3p1B/3p4/1P1N3p/p1P5/1n2PN2/1Q3PP1/1K1R4 b - -|c8e6 b2h8|913|m1
0zut3|8/5k2/5p2/5P2/7K/8/8/8 b - -|f7e7 h4h5 e7f7 h5h6|913|dm eg
16CLq|r2qk2r/ppp1bppp/2np4/8/4PQ2/2NP3B/PPP2B2/R3K2R w KQkq -|e1c1 e7g5 f4g5 d8g5|913|pn
243rb|2r3k1/pb5p/4N3/5r2/8/7p/PP3b1B/2R2RK1 w - -|f1f2 c8c1 f2f1 f5f1|913|hg m2
01Ie5|8/3R3p/6pk/5p2/5PP1/1r5P/r2B1K2/8 b - -|b3b2 g4g5 h6h5 d7h7|914|df m2
0MWTb|8/8/4kp2/7p/2q1BN2/5PK1/6P1/8 b - -|e6f7 e4d5 c4d5 f4d5|914|fk
0pFN3|8/3R3p/6pk/8/6PP/r2BKP2/8/6r1 b - -|g1h1 g4g5 h6h5 d7h7|915|df m2
1OcuO|5k2/5p1p/6p1/p7/3P1PKP/2Q3P1/PP6/3q4 w - -|g4g5 d1h5 g5f6 h5f5|915|eg m2
1aTus|2R5/2P2ppk/8/B7/p3r2p/6bP/6P1/5K2 b - -|a4a3 c8h8 h7h8 c7c8q|915|df pr
0A2V0|6k1/5ppp/r4n2/2b5/5P2/2P1p1P1/PP2Q2P/6K1 w - -|e2a6 e3e2 g1g2 e2e1q|916|da pr
0e597|3r1k2/7R/p7/5p2/8/KPBb4/P4PPP/1r6 b - -|d8c8 h7h8 f8f7 h8c8|916|sk
0fAUB|6k1/5pp1/p4n1p/1p2p3/8/4B2P/P2R1PPK/2r5 b - -|f6e4 d2d8 g8h7 e3c1|916|da
0L3C4|r2qkb1r/ppp1pppp/2n5/4N2b/2BP4/2n4P/PPP2PP1/R1BQK2R b KQkq -|h5d1 c4f7|917|m1
1hkt5|r1bq1rk1/p2pbpp1/1p2pn1p/8/2PQP2B/2N5/PP2BPPP/R4RK1 w - -|f2f3 e7c5 d4c5 b6c5|917|pn
073Wk|r5r1/pp5k/n2p1q1p/2pP1R2/2P5/P1NBp1bP/1P4P1/R5KQ b - -|f6d4 f5f7 h7h8 f7h7|918|da m2
0XUNv|6k1/2B2pp1/1p3q1p/p1p1nP2/P1Pp4/1P1n3Q/4r1PP/1R4RK w - -|c7e5 d3f2|918|m1
03Vfo|r2r2k1/pp2bppp/2N1p3/3q4/3P4/P3B2P/1P2bPP1/R2Q1RK1 b - -|e2d1 c6e7 g8h8 e7d5|919|hg fk
0TQuM|5rk1/6pp/2p5/1p1pPN2/1P1Pq3/P7/4Q3/2K2R2 b - -|e4e2 f5e7 g8h8 f1f8|919|df da br m2
0tGJc|5rk1/p5p1/b1P1p2p/4P3/P2B2Q1/8/1Pq2PPP/R5K1 w - -|d4c3 c2f2 g1h1 f2f1 a1f1 f8f1|919|br
0Sbgv|8/4b2R/P4k2/2pP4/1p3P2/r7/1K6/8 b - -|a3a6 h7h6 f6f5 h6a6|920|sk
6mfaX|3r1r1k/1pp2P2/p6p/7q/PPB5/6Q1/5P2/4nK2 b - -|d8d1 g3g8 f8g8 f7g8q|921|pr m2
2kqR6|3r1r2/2k1q1p1/p1pp3p/1p2p3/4P2P/1BP5/PP1R4/2K3Q1 b - -|f8f4 g1a7 c7c8 a7e7|922|sk
0Jtd7|r6r/pp1k1Q1p/2b1p3/5p2/2p5/P3P1B1/4q2P/b4RK1 b - -|d7c8 f7c7|923|m1
1JhIU|5rk1/pp1Q1ppp/2p3n1/1q1p2P1/8/2P2R2/PP4PP/5R1K w - -|f3f7 b5f1 f7f1 f8f1|923|br m2
1duNj|2r3k1/1pr2ppp/p3p3/3p4/Pn1P1P2/2B1Q1Pq/1P5P/2R2RK1 b - -|h3f5 c3b4 c7c1 f1c1 c8c1 e3c1|923|hg
08cZX|6k1/pp2p2p/3p2p1/8/1P2P3/P2P2qP/5rP1/2R2QK1 b - -|f2a2 c1c8 g8g7 f1f8|924|m2
0urF2|2kr4/ppp2ppp/2n5/8/1P1PrP2/q4bP1/P3N2P/1R1Q1RBK w - -|f1f3 a3f3|924|hg m1
0MVAE|rnb2rk1/pp3ppp/1q2pn2/3pN3/3P1P2/3B4/PP1Q1PPP/RN2K2R b KQ -|b6d4 d3h7 g8h7 d2d4|926|da
0bqNX|7k/ppb1q1pp/8/4p3/1PB1P2P/P4QPK/3p4/2r2R2 b - -|d2d1q f3f8 e7f8 f1f8|926|br m2
19YtT|6rk/p4R2/1p5p/2p5/4R3/P1P1P2K/1P4r1/8 w - -|e4h4 g8g3|926|eg m1
1Dt6R|8/7p/5rp1/R4k2/4p3/7P/5PP1/5K2 b - -|f5f4 g2g3 f4f3 a5a3 e4e3 a3e3|926|eg
0qeh1|r4r1k/pp3p2/1np4q/6N1/1n1P1Q2/8/PP3PPP/R4RK1 b - -|f7f6 g5f7 f8f7 f4h6|927|da
25dga|7k/1p5p/7b/2p1p3/8/QBP5/P4RPP/1r4K1 w - -|f2f1 h6e3 g1h1 b1f1|927|df br m2
0oo4Y|r4rk1/5qbp/p1n1R1p1/1p1n4/3P4/1B6/PP3PPP/RNBQ2K1 w - -|b3d5 f7f2 g1h1 f2f1 d1f1 f8f1|928|br
026wE|1rbr2k1/ppN2ppp/3p4/4n2q/8/1B4Q1/PPP2PPP/3RR1K1 w - -|e1e5 h5d1 e5e1 d1e1|929|hg m2
0M6B9|4r3/p2R3p/1p6/2p2k2/2P3n1/1P6/PB3KP1/8 w - -|f2f3 e8e3|929|m1
2loMS|R7/8/8/1Kp5/7p/1Pkp4/8/8 w - -|a8h8 d3d2 h8h4 d2d1q|929|eg pr
0PO7X|q3r3/7p/p2p2pk/2p1r3/2B5/2Q1nN1P/PP4P1/5RK1 w - -|f3e5 a8g2|930|m1
5JbYk|8/8/5k2/1p1p4/p1pP2P1/P1Pbp1K1/1P6/3B4 w - -|g3f4 e3e2 d1e2 d3e2|930|tr eg
06fev|7k/ppp3p1/5pQp/8/8/1P6/PB1q1PPP/4rRK1 w - -|b2f6 e1f1 g1f1 d2d1|931|df m2
048dz|r1b1kb1r/p1qnpppp/2p5/4p1N1/1p1P1Q2/1BN5/PPP2PPP/R3K2R b KQkq -|e5f4 b3f7 e8d8 g5e6|932|m2
0iL7O|6r1/p1pk2r1/P3p2p/3pP3/2pPpq2/2P5/5RPP/R3Q1K1 b - -|f4h4 f2f7 g7f7 e1h4|932|da
1AME7|7r/pp2n3/8/2pp1n2/1Nk5/2P4P/PP4P1/R1B2K2 w - -|b2b3 c4c3 b4d5 e7d5|932|tr
0CPLm|3rR1k1/p4p1p/2p3p1/8/5b2/1B5q/PPP4P/4Q1K1 b - -|d8e8 e1e8 g8g7 e8f7 g7h6 f7f4|933|fk
0MrnW|8/2p2k2/1p1p1bp1/2nPp3/p1P1Pp2/P6r/1PQN1qRK/3R4 w - -|h2h3 f2h4|933|m1
0fwXI|6k1/3r1ppp/4b2q/p4B2/P4R2/5Q1P/5PP1/6K1 b - -|e6f5 f3a8 d7d8 a8d8|933|br m2
0ohPn|4rr1k/6pp/8/8/4R1Q1/5P2/3q2PP/2R4K w - -|c1e1 d2e1 e4e1 e8e1|933|br m2
052qY|7k/p1p3p1/1p5p/2q5/5R2/1P1Q3P/P1P3P1/4r2K w - -|h1h2 c5g1 h2g3 e1e3 d3e3 g1e3|934|fk
0KM0D|1n2r1k1/rb5R/p7/5p2/1P3N1P/2P5/P1K1N1P1/4R3 w - -|h7c7 b7e4 c2b2 a7c7|934|da
0jDS8|8/p7/1k6/5K2/1pp5/6P1/PP6/8 w - -|g3g4 c4c3 b2c3 b4c3 g4g5 c3c2|934|eg
1bZT0|3r3k/ppp3pp/8/2b5/6R1/N1P3Q1/PP2q1PP/R6K w - -|g3h4 d8d1 a1d1 e2d1 h4e1 d1e1|934|br
5SeRx|4r3/6k1/1n2Pqp1/2p3N1/1pP1Q3/p7/PP3P2/1K4R1 w - -|e4b7 e8e7 b7e7 f6e7|934|dm
5j8A1|8/8/8/4K3/8/6k1/2p4p/5R2 w - -|e5e4 g3g2 f1c1 h2h1q|934|eg pr
04tyZ|5k2/p7/1p1Q4/1P1p2p1/P2b2q1/2p4p/2B2P1P/5K2 b - -|f8e8 c2g6|935|m1
0KKDy|6k1/6pp/p1N5/1p2p3/1P2r3/P2n2P1/7P/5R1K b - -|e4e3 c6e7 g8h8 f1f8|935|br m2
0SIxa|rn3rk1/1p3ppn/2p1p1B1/3p2P1/3P1P2/1Pb1P3/1BP4Q/q1KR2NR w - -|b2a1 a8a1|935|m1
5jDWO|8/8/4p1P1/4k2K/5p2/8/8/8 b - -|e5f6 h5h6 f4f3 g6g7 f6f7 h6h7|935|dm eg
5rwh3|8/8/r1k1N3/4B1pp/5p2/1p3P2/6PP/5K2 w - -|e6d4 c6d5 d4b3 d5e5|935|dm
6Yf13|6k1/p6p/2p1pQp1/P1bpP1r1/8/1P5P/1Bq3PK/R7 w - -|f6e6 g8g7 e6f6 g7h6 f6g5 h6g5|935|dm
1ICIR|4r2k/6pp/1R5r/3p4/2p2N2/6qP/4Q1P1/5R1K b - -|e8e2 b6b8 e2e8 b8e8|936|br m2
1VzXE|rnb2rk1/ppp2Qpp/3p4/2b5/2B3Nq/2P4P/P4PP1/RNB1R1K1 b - -|f8f7 e1e8|936|pn m1
03pN4|r2qr1k1/pp3ppp/8/3p4/6n1/2PQP1PN/PP5P/RN2K2R w KQ -|h3f4 e8e3 d3e3 g4e3|937|fk
0Jamc|r3r1k1/pp3p1p/3p1q2/2pPnp2/2P2Q2/7P/PP3PP1/2RN1RK1 b - -|e5d3 f4g3 g8h8 g3d3|937|fk
0eNHv|rqn2k1r/1b1Qnppp/1p2p3/1N2P3/5PP1/1P6/P1P3BP/R4RK1 b - -|b7g2 d7d8|937|m1
0wpN3|8/6R1/4pp1p/3k4/3r4/4K1P1/5P1P/8 b - -|d5e5 f2f4 d4f4 g3f4|937|eg
0chef|rn1qkb1r/pp2n1pp/2pp4/4N3/2B1P1b1/4B3/PPP2PPP/RN1Q1RK1 b kq -|g4d1 c4f7|938|m1
1bX4y|2r5/8/1P6/4kpB1/4p2K/6PP/8/8 b - -|c8b8 g5f4 e5d5 f4b8|938|sk
12saM|8/6p1/1r4k1/4Pp2/2p2P2/5KP1/1P6/7R w - -|h1h2 b6b3 f3f2 b3b2 f2e3 b2h2|939|sk eg
2Yjri|8/1B5p/4k1p1/3p1bP1/1b1PpB2/1P2P3/1K6/8 b - -|f5g4 b7c8 e6e7 c8g4|939|sk eg
0Kqgt|2b2rk1/p4B1p/2pR2pQ/7n/Nr6/8/PPP3qP/2K2R2 b - -|f8f7 d6d8 f7f8 d8f8|940|fk m2
09Evj|r1b1qrk1/3p1p1p/pbp1pP2/8/7N/8/PPP2PPP/R2Q1RK1 b - -|e8d8 d1g4 g8h8 g4g7|941|m2
04Hrx|3r4/5p1p/8/7R/5p2/5k2/PbP4P/3K2R1 w - -|d1e1 b2c3 e1f1 d8d1|942|m2
0Jzka|r2qr1k1/ppp2p1p/2n2p1Q/5P2/8/3p1R1P/PP2N1P1/R5K1 b - -|d3e2 f3g3 g8h8 h6g7|942|m2
0nCPP|4B3/8/4kpp1/3p3p/3KbP1P/6P1/8/8 b - -|e6f5 e8d7|942|eg m1
02EhR|3rk2r/pp3pp1/4p3/4P2p/q2nQ2P/P3B3/5PP1/R4RK1 w k -|e4b7 d4e2 g1h1 a4h4|943|da m2
0AJ1B|6k1/pp3pp1/3p3P/2p4P/2Pb1P2/qP6/P1QR3N/1K2r3 w - -|d2d1 e1d1 c2d1 a3b2|943|m2
0DB0b|r1b2rk1/pp1p1p1p/4pP2/4qRp1/1PB1P1Q1/P7/6PP/R6K b - -|e6f5 g4g5 g8h8 g5g7|943|m2
0HeJV|4r1k1/ppp2pp1/7p/8/5NbP/2PBq1r1/PPQ4K/R3R3 b - -|e3f4 e1e8|943|hg m1
0I0SP|7k/pb3p1p/1p1pp2B/2r4P/4P3/q1P2P2/P1PQ4/1K4RR w - -|h1h2 c5b5 b1a1 a3b2|943|m2
0RCUP|2kr4/ppp2ppp/2n5/4p3/4q3/4BN2/PPP1QPPP/2K5 b - -|c8b8 e3a7 b8a7 e2e4|943|da
0ghWb|r4b2/pp2k3/2pNp3/4P3/3P1npq/5Q2/PP3R2/2KR4 w - -|f3f4 f8h6 f4h6 h4h6|943|pn
1kqbq|5k2/pp1P3p/4P1pP/2p2rB1/2P5/1P3p2/P4K2/8 b - -|f5g5 d7d8q|943|pr m1
3TB9V|8/8/6P1/8/1k2B3/2p5/5K2/r7 b - -|b4b3 g6g7 b3b4 g7g8q|943|pr
3UaSz|5r1k/pp4pp/1n6/4P3/2bP4/P6P/1PP3P1/1Q4K1 w - -|g1h2 f8f1 b1f1 c4f1|943|tr
01lB9|1qkr3r/pp1b2p1/5p2/3Pn2p/2Pp1B2/P2B2P1/1Q3P1P/1R3RK1 w - -|b2d4 e5f3 g1g2 f3d4 f4b8 c8b8|944|fk
09Lnv|r4k2/ppq2pp1/2p1p1pr/8/3P1n2/5QN1/PPP2PPP/R4RK1 w - -|g3e4 f4e2 g1h1 c7h2|944|da m2
0cqb0|6k1/6bp/4p1p1/p2pP3/q2r2P1/P3Q2P/1P1R3K/8 w - -|e3d4 a4d4 d2d4 g7e5 h2g2 e5d4|944|df fk
0dm3n|8/3Qbpk1/6p1/4q2n/1PN2p2/5P2/6PP/3r1B1K w - -|c4e5 d1f1|944|br hg m1
2OX2z|3r4/8/K7/1R6/2k5/8/8/8 w - -|a6a5 d8a8 a5b6 a8b8 b6c7 b8b5|944|sk df eg
8oanS|8/2P1k3/1K6/8/p7/P7/1Pb5/8 b - -|e7d7 b6b7 c2e4 b7b8|944|dm eg
01S2P|r4rk1/5qpp/p1p1p3/3pB3/6Q1/8/PPP2PPP/R3R1K1 w - -|e1e3 f7f2 g1h1 f2f1 a1f1 f8f1|945|br fk
0YvvV|r2qr2k/ppp2R2/6Q1/8/6b1/P7/1PP1n1PP/R6K b - -|d8h4 g6g7|945|m1
0fh9Y|6k1/p1r1rQpp/p1pN4/3n4/3q4/7P/PP2RPP1/4R1K1 b - -|e7f7 e2e8 f7f8 e8f8 g8f8 e1e8|945|df
0ondI|2krr3/1p5p/1P2q3/Q1P2p2/4p3/P2p2P1/5P1P/R4BK1 b - -|e4e3 a5a8 c8d7 a8b7|945|df m2
1fxr1|2k4r/2p3p1/5rp1/1pR5/8/2P4P/5PP1/R5K1 b - -|c7c6 a1a8 c8d7 a8h8|945|sk eg
01wS5|b5rk/6p1/qNpQR2p/5p2/3P4/5P2/1P4PP/6K1 b - -|a6b6 e6h6 g7h6 d6h6|946|m2
03X8P|6k1/p4p2/P3p2Q/1p4P1/6q1/1KP5/1P6/8 w - -|h6f6 g4a4|947|eg m1
0IGhg|5rk1/ppq3pp/2p5/7r/4N3/1PQ2P1b/P5P1/2R2R1K w - -|g2h3 h5h3 h1g1 c7h2|947|m2
0Ye8L|2r1k1Q1/3p1r2/pq1Pp2p/1p6/4P3/8/PPP1B1PP/2K5 b - -|f7f8 e2h5 e8d8 g8f8|947|df m2
1HQPc|8/8/pR6/1p4pk/r7/3K2PP/5P2/8 b - -|a4a2 g3g4 h5h4 b6h6|947|eg m2
3kZ0E|r3k1nr/ppp3pp/2Bb1p2/3q4/4pP2/1P2P1QP/PBPP2P1/R3K2R b KQkq -|d5c6 g3g7 e8c8 g7h8|947|tr
0FY0C|1n1k1b1r/Rb1pp1pp/1Nq5/2p2p2/3P4/4P1PK/5PP1/3Q1BNR w - -|d4c5 c6h6 d1h5 h6h5|948|m2
0YrWG|r3r1k1/p4p2/1p4pp/8/3Q4/7R/PPq2PPP/R4K2 w - -|h3h6 c2e2 f1g1 e2e1 a1e1 e8e1|948|br
0att6|2kr3r/pp1q1pb1/2pp4/4n3/1PP1B3/3P4/P3P2p/1RBQ1R1K b - -|d8g8 e4f5 d7f5 f1f5|948|pn
1cKbE|rnbqkb1r/3p3p/p1p1Bnp1/1p6/4P3/1P6/PBP2PPP/RN1QK1NR b KQkq -|d7e6 d1d8 e8d8 b2f6|948|df
4NZQt|r6k/4p2p/3p1qp1/3P4/2N1R1P1/1P6/p1P1Q3/K7 w - -|c4b2 f6b2 a1b2 a2a1q|948|df pr m2
1AHdo|rn1qkb1r/pbppp2p/1p3p2/6Nn/3P3B/4P3/PPP2PPP/RN1QKB1R b KQkq -|f6g5 d1h5|949|hg m1
1tgRF|4k3/Rr6/6P1/4NK2/1r3P2/6P1/8/8 w - -|g3g4 b7a7 g6g7 a7g7|949|hg
1v68Z|8/1kp4P/1p2p3/4P1r1/8/5K2/p7/7R b - -|g5h5 h1h5 a2a1q h7h8q|949|eg pr hg
7qxQf|8/1p6/2p2n2/p1p5/P1P3BK/P3k1P1/7P/8 b - -|f6g4 h4g4 e3d4 h2h4|949|dm
07OHG|5Q2/p5pk/1p2p2p/1R6/2RPp3/2P1q3/5nPP/5B1K w - -|h1g1 f2h3 g1h1 e3g1|950|da m2
0N4v8|8/p2r1p2/1p4pk/1P1p1q1p/P2R1P1P/6P1/3Q1K2/8 b - -|f5e6 f4f5 h6g7 f5e6|950|da
18icl|3r2k1/pp4pp/2pp4/4Q1N1/2r3qP/3R4/PP6/K2R4 w - -|d3d6 g4d1 d6d1 d8d1|950|br m2
59vp9|5r1k/p1p5/1p1p2pp/4b3/5P1B/2P1P2b/PP1R2p1/3R2K1 w - -|f4e5 f8f1 d1f1 g2f1q|950|pr
7I3xK|4r1k1/p2R3p/6pQ/5p2/5P2/2q4P/6P1/6K1 b - -|c3c5 g1h2 c5e7 d7e7|950|dm
0399s|r1bq1b1r/ppp1nQpp/2nkpp2/3p1P2/3P4/2NBP3/PPP3PP/R1B1K1NR b KQ -|e7f5 c3b5|951|m1
0UaWP|3r2k1/pp3pbp/2n1b1p1/2p5/4P3/6P1/PPP2PBP/R1B1NK2 w - -|c2c3 e6c4 f1g1 d8d1|951|pn
5Da4K|5nQk/1pp1n1pP/1p6/4pP2/1P2P3/1BP4P/P7/2q3BK b - -|e7g8 h7g8q|951|pr m1
04e2n|5k1r/r4pp1/1qRbp3/p7/Q2P1P2/P2B2P1/3B3P/6K1 b - -|b6b2 c6c8 f8e7 c8h8|952|sk
0AJj3|2r3k1/1Rp3pp/5p2/1Q6/2nP4/2P1qPB1/6PP/6K1 w - -|g3f2 e3c1 f2e1 c1e1|952|m2
0BJAl|8/1p1q4/k2P4/2Qp1b2/8/8/1P4P1/K4R2 w - -|c5c7 d7a4|952|m1
0BL0C|2r4r/pp3kp1/4p2p/q2pPn2/3N4/2PQ4/PP3P1P/R3K1R1 b Q -|f5d4 d3g6 f7e7 g6g7 e7d8 g7h8|952|df
0QXvw|2r5/p5Q1/7p/kp6/q7/N4P2/KP4PP/8 b - -|b5b4 g7a7|952|m1
0Xuss|8/2p5/ppk3p1/5pN1/P1P2P1p/5PnP/5QK1/2Bq4 w - -|c1e3 d1h1|952|m1
0bzDp|R7/8/8/1p3rk1/4Kp1p/5P1P/8/8 b - -|b5b4 a8g8 g5f6 g8f8 f6e6 f8f5|952|eg
0eewk|5q2/3Q4/3P3k/6p1/8/P5K1/6P1/8 w - -|d7e7 f8f4 g3h3 f4h4|952|eg m2
25C7P|2k1r3/pppn1Npp/4n3/q1b5/2Q5/2N1B3/PP3PPP/3R2K1 b - -|c5e3 f7d6 c8b8 d6e8|952|pn
91xK3|8/2p5/3p1k2/p1pP4/2P2P2/1P4Kp/P5n1/1B6 b - -|g2f4 g3f4 h3h2 b1e4|952|dm hg
093e9|r6k/7p/2p1q1pQ/1p2p3/1P1pP1P1/3P4/p1P5/K4R2 b - -|e6g4 f1f8 a8f8 h6f8|953|m2
0BXOg|3r2k1/Bpp2ppp/3b4/3N4/2P5/P4qPP/1P2rP2/1K1Q3R b - -|d6e5 d5e7 g8f8 d1d8|953|da m2
4Q5wS|b7/5k2/PP6/3pppp1/8/r1N2P2/6P1/1R4K1 b - -|a3c3 b6b7 a8b7 a6b7|953|tr
06uwS|8/8/5p1p/5k2/4p1bP/6K1/2N2P2/8 b - -|g4d1 c2e3 f5e6 e3d1|954|fk
0EAtF|2q2rk1/r4pbp/p3b1p1/1pP1p3/1P1nN2P/P3QB2/4NPP1/1R3RK1 b - -|c8c6 e4f6 g7f6 f3c6|954|da
8Q7Wj|8/8/5N2/p7/2p1p3/P1p2k2/2K5/8 w - -|c2c3 e4e3 f6d5 e3e2 c3d2 f3f2|954|dm eg
0E0Eh|3r2k1/p4pp1/1pq1pP2/4P1N1/2b5/6QR/PB2nP1P/4R1K1 w - -|e1e2 d8d1 e2e1 d1e1|955|m2
0WLkt|r3k2r/1bq2pp1/pp6/2bP4/2PN4/3Q2Pp/PP5P/4RR1K b kq -|e8f8 d4e6 f8g8 e6c7|955|pn
0u4sr|2r3k1/Q3qppp/p7/1p1Np3/4b3/4P3/PP4PP/2R2RK1 b - -|e7a7 c1c8|955|hg m1
1OPjK|5r1k/6pp/4Q3/8/1p6/7B/P4qPP/4R2K w - -|h3g4 f2f1 e1f1 f8f1|955|br m2
1m1tB|8/5k2/p1pB4/Pp3P2/1P1K4/8/5b2/8 w - -|d4e5 f2g3 e5d4 g3d6|955|sk df eg
8LfJ7|r3k2r/pp1b2pp/4p3/3p2P1/2p1qP1P/2P1P2B/PP6/R2QK2R w KQkq -|d1h5 g7g6 h5e2 e4h1|955|dm
0MoIF|r2q1rk1/pbppb1pn/1p2pp1B/4P2Q/8/2PB4/PP1N1PPP/R3R1K1 b - -|g7h6 h5g6 g8h8 g6h7|956|m2
0OvfC|8/p7/1p6/2p3Rp/r1k2Pp1/6P1/3r1PK1/5R2 b - -|d2d5 f1c1 c4b3 g5d5|956|df eg
1kcOT|7r/6Rp/1pPk1p2/1Pb1p3/3r4/8/5PPP/4R1K1 b - -|d4d2 g7d7 d6e6 d7d2|956|sk
4fwMY|2r5/1R5P/8/k7/8/6P1/2p2PK1/8 w - -|b7c7 c8c7 h7h8q c2c1q|956|eg pr hg
0SJP3|r3r3/4Rpkp/p3pq2/1pp5/2P5/P3PQ2/5PPP/R5K1 w - -|e7e8 f6a1 f3d1 a1d1|957|br hg m2
0pct8|2r2k2/5n1R/p3n1p1/N3Bp2/2p2P2/P1P4P/2K5/8 b - -|f7e5 h7h8 f8e7 h8c8|957|sk
6gzqR|r6k/pp2P1n1/2p5/6q1/4Q3/2P1b2P/PP4P1/5R1K b - -|a8e8 f1f8 e8f8 e7f8q|957|pr m2
0mPC0|8/4b3/4k3/4P2p/3B3P/1p1K4/8/8 b - -|e7c5 d4c5 b3b2 d3c2|958|eg hg
1bVdX|2r5/5pp1/8/r2p3k/P5R1/4PK2/8/6R1 b - -|g7g6 g1h1|958|eg m1
0ABX8|3r2k1/p3bppp/1p1Pp3/1Q6/1P3P2/8/2q3PP/3RR1K1 b - -|d8d6 b5e8 e7f8 d1d6|959|pn fk
0EhFq|1N3kn1/2p2b2/p2p1qp1/3P3p/2PQ4/4P3/PP4PP/6K1 b - -|a6a5 b8d7 f8e7 d7f6|959|fk
1cK7I|r2q1rk1/1b3pBp/p2p1b2/1p1PpP2/3p4/3P2Q1/PPP1N1PP/R4RK1 b - -|f6g7 f5f6 d8f6 f1f6|959|pn
4ghGf|r2q1b1r/1ppkp1p1/p4pQp/3pB3/3P4/2P1PP2/PP4PP/R3K2R w KQ -|g6f5 e7e6 f5c2 f6e5|959|dm
07EIF|rnb1qrnk/ppp2pbp/3pp1p1/1N4B1/2PP4/4PN2/PPQ1BPPP/R4RK1 b - -|a7a6 b5c7 e8c6 c7a8|960|fk
0Fvdo|8/8/8/7k/8/5q2/P4P1K/4R1R1 w - -|g1g3 f3f2 h2h3 f2e1|960|fk
0M8rx|8/8/p7/1p3R2/4P3/KPk2P2/P5r1/8 w - -|e4e5 b5b4 a3a4 g2a2|960|df eg m2
0OaJ0|8/2p3r1/pp6/4p1kP/P1Pb2P1/1P3R2/4KP2/8 b - -|g5g4 f3g3 g4h5 g3g7|960|sk
0YjFP|8/4k3/R4pp1/3Pp2p/2P1NnK1/1r5P/5PP1/8 w - -|g4h4 f4g2|960|m1
1YfZo|6k1/p4pp1/1p4q1/8/3Q3b/P3P3/1P3K2/5R2 w - -|f2e2 g6g2 e2d3 g2f1|960|df
02g8I|5rk1/3n2pp/1qp1n3/pp2p1Q1/4P3/N1PP2RP/P1B3P1/7K w - -|g5e7 f8f1 h1h2 b6g1|961|m2
0VFpg|1r2r1k1/4q1pp/p3B3/4p2P/4b1Q1/P7/2P2P2/bN2K1R1 b - -|e7e6 g4g7|961|m1
1Fii3|8/6N1/p1p1n3/2k1P2P/8/8/1pK5/8 b - -|e6g7 h5h6 g7e6 h6h7 b2b1b c2b1|961|eg
1iSzX|r1b1kb1r/pp3pp1/2q2n2/3pp2p/4P2P/3B1PP1/PPP1Q3/RNB1K2R b KQkq -|d5e4 d3b5 c8d7 b5c6|961|pn
23sDE|3r2k1/p2P1p1p/1pp2bpQ/3p4/3P4/2q2B1P/4RPPK/8 b - -|c3d4 e2e8 d8e8 d7e8q|961|pr m2
0LyoM|r5r1/pp3p1k/5Pp1/6QR/8/5R1P/4q1P1/7K b - -|g6h5 g5h5|962|m1
0Zkc5|8/8/8/3rpkpp/5p2/5P2/4RKPP/8 b - -|e5e4 f3e4 f5e6 e4d5|962|da eg fk
0jN8M|2rr4/1pp3qk/3p2nb/pN2p2Q/2P1B3/P2P3P/1P3P2/R4RK1 w - -|e4b7 g6f4 g1h1 f4h5|962|da
0DAn2|2r2r1k/5p2/4pqp1/3p2N1/1n3P2/P7/6PP/R3QR1K b - -|b4c2 e1h4 h8g7 h4h7|963|m2
0GR63|r4b1r/2k2ppp/3qpn2/p1pb2Q1/8/2NB4/PPP2PPP/4RK1R b - -|c5c4 c3b5 c7b6 b5d6|963|fk
0LGMa|r2q1rk1/4bp1p/p1n1bn1Q/1p1p4/P1pP4/2P2N2/1PB2PPP/RN2R1K1 b - -|f6g4 h6h7|963|m1
0QwwK|r4rk1/pb1q2pp/1n6/3p2B1/2pNn1B1/4P3/P4PPP/1R1Q1RK1 b - -|d7f7 g4e6 e4g5 e6f7|963|pn
0br3R|r4r1k/pp5P/3pn1R1/4p3/1P2B2q/2p1P3/P1P2PP1/R2QK3 w Q -|g6e6 h4f2|963|m1
11QKG|r4r2/1p1q2pk/p1p1p1P1/P2nQ2n/3P4/6RP/5P2/R5K1 b - -|h7h8 e5h5 h8g8 h5h7|963|hg m2
1asAb|r3k2r/pp3p2/2n2n1p/q4bp1/2P1P3/P1P3B1/5PPP/R2QKBNR w KQkq -|e4f5 a5c3 d1d2 c3a1|963|df
1mtqV|3R2k1/p4rpp/bp6/1N2bp2/1P2p3/P3P1P1/4BPP1/6K1 b - -|f7f8 e2c4 g8h8 d8f8|963|df br m2
7ih6z|7k/p4pp1/b6p/8/8/P2p2Q1/1P2qPPP/2R3K1 w - -|g3b8 h8h7 h2h3 d3d2|963|dm
01vlR|1r2k1nr/N3pp1p/6p1/8/8/8/PbP2PPP/R1B1K2R w KQk -|a1b1 b2c3 e1e2 b8b1|964|da
0AFRX|3rrq1k/2p3pB/pbn2p1p/1p1bP3/1P1p2PN/P2Q2NP/2P4K/R4R2 b - -|d5c4 h4g6 h8h7 g6f8|964|da fk
0CAsd|8/8/8/p7/8/3Q3P/r3r1PK/3k4 b - -|a2d2 d3b1|964|m1
0PkCr|r4r2/6bk/pqP3pp/1pp1p3/4Pp2/1QN2P2/PP4PP/2R2RK1 w - -|a2a4 c5c4 g1h1 c4b3|964|da
0UWmv|r2q1rk1/ppp3p1/7p/3p1n1Q/8/5Nb1/PPP3PP/RNB2R1K w - -|h2g3 f5g3 h1g1 g3h5|964|fk
1H7J2|3r2k1/rb3p1p/p5p1/1pn1B3/3b4/7N/P1B2PPP/3RR1K1 b - -|d4e5 d1d8 g8g7 e1e5|964|hg
2y7o9|6k1/5p2/p4rp1/5q1p/1pP1RP1P/1P6/P2Q2PK/8 w - -|g2g3 f5e4 d2d8 g8g7|964|dm hg
5acUC|5rk1/2P2ppp/3Qp3/1P1p4/2q5/P5P1/5PKP/8 b - -|f8c8 d6d8 c8d8 c7d8q|964|pr br m2
07ZWX|6k1/pp4p1/2p5/5r2/4n2Q/8/PPq2PPP/4R1K1 w - -|h4e4 c2f2 g1h1 f2f1 e1f1 f5f1|965|br
0Awx6|1r4k1/5pqp/p1pbb1p1/2pp4/5P2/P1NP2Q1/1PP3PP/4RRK1 w - -|c3a4 g7d4 g1h1 d4a4|965|fk
0oREN|r3k1nr/pp3ppp/2q1b3/8/1b6/2N5/PP1B1PPP/2RQKB1R b Kkq -|a8d8 f1b5 c6b5 c3b5|965|pn
0FMPy|8/2Qnkppp/2p2q2/7B/7P/6Pb/P1r2P2/4R1K1 b - -|e7f8 c7c8 f6d8 c8d8|966|m2
0Tci7|6b1/r1p4R/1p4R1/2n1kp1p/7P/4P1P1/5PB1/6K1 b - -|g8h7 f2f4|966|m1
0aGr2|3r4/4k3/1B4pp/8/1P6/2P1KP2/7P/8 b - -|d8d6 b6c5 e7d7 c5d6|966|pn
0pPMf|5rk1/ppp3pp/3p4/3Pp3/2PnNP2/8/PP4PP/5RK1 w - -|f4e5 d4e2 g1h1 f8f1|966|df br m2
1LHzP|6k1/1r3pp1/3Bb2p/p2p1q2/2p5/P1P4P/3RNPP1/3Q2K1 w - -|d1c1 b7b1 d2d1 b1c1|966|pn
1W6Fe|2b1r1k1/5pp1/2p5/1pP1p3/1P1pP1q1/3P4/1BQ3K1/R4N2 w - -|f1g3 g4h3 g2g1 h3g3|966|df
1fQGZ|8/1R3pkp/r5p1/6P1/3N1P2/4P2P/1p5K/1r6 b - -|a6a2 d4e6 g7h8 b7b8|966|pn m2
7NLeO|1r1qk2r/1p3ppp/p1npbNn1/2p1p3/2P1P3/P2P1NP1/1P3PBP/1RBQ1RK1 b k -|d8f6 c1g5 e6g4 g5f6|966|tr
01FCo|1k2r2r/1Pp2pb1/1n1p3p/3Pq1p1/1Q1NP3/2P2P2/P4R1P/R3K3 b Q -|g7f6 d4c6 b8b7 c6e5|967|fk
0IDcd|4r1k1/ppp2pp1/1r1n2np/8/3N3R/P1PQP3/1B1RKPP1/8 w - -|h4h1 g6f4 e2e1 f4d3 d2d3 b6b2|967|pn
0hhJ6|R7/3r2pk/1Bn1N2p/1p6/1n3P2/p6P/6PK/8 b - -|a3a2 e6f8 h7g8 f8d7|967|da fk
0r1ki|5r1k/6bp/Q3B1p1/1Pp5/3q1B2/8/1P3nPP/3R1R1K w - -|f1f2 d4d1 f2f1 d1f1|967|hg m2
0Edyl|1r4k1/5ppp/pqPBp3/3p4/2b5/Q4N1P/1r3PP1/R2R2K1 w - -|d6b8 b6f2 g1h2 f2g2|968|m2
0IiMz|r1b2rk1/pp1p2bp/q3p1p1/2p3B1/4P2R/1PNP1P2/1PPQ1P2/2KR4 w - -|g5h6 a6a1 c3b1 a1b2|968|m2
0J12v|3r4/pp2rp2/k1p1b2p/6p1/1P1q4/P6P/2Q3PK/1B3R2 b - -|e6c4 c2a4 a6b6 a4a5|968|m2
0MSZt|2r2r1k/1bq4p/p4B2/4p3/1nBpP3/5P2/1PP3QP/2KR2R1 b - -|f8f6 g2g8 c8g8 g1g8|968|m2
1uXsD|5b2/5p2/5R2/r2k3p/3B2pN/4P1Pn/2K5/8 b - -|h3g5 f6f5 d5c4 f5a5|968|sk fk
2muXI|rnb2rk1/pppp1qpp/4p3/6Bn/2PP2PP/P1PQ4/4P3/R3KBNR w KQ -|g4h5 f7f1 e1d2 f1a1|968|sk
0GvVQ|3r2k1/pp2Npp1/3P2np/4p3/1P6/1r4P1/6KP/3RR3 b - -|g6e7 d6e7 d8e8 d1d8 f7f6 d8e8|969|pn
1ScFL|3r2k1/5pp1/1p5p/P7/1P6/5QP1/1q3PP1/R5K1 w - -|f3a3 d8d1 a1d1 b2a3|969|df
1ojK4|r1k4N/ppp3pp/8/3Q1b2/1b1n4/3B4/PPKN1qPP/R1B5 w - -|c2b1 f5d3|969|hg m1
1oxpT|7r/pp3kp1/2p1ppp1/2b1P2r/2P2P2/1P1pP1P1/PB4KP/3RR3 w - -|d1d3 h5h2 g2f3 h2b2|969|sk
22oBc|8/8/8/1Q2P2p/8/kp6/7P/6K1 w - -|b5b4 a3b4 e5e6 b3b2|969|hg
066HE|r3k2r/1p3pp1/p3p1p1/4R3/2Pp2n1/1P1P1B1q/P4P2/RN1Q2K1 w kq -|e5g5 h3h2 g1f1 h2f2|970|m2
0Vn2b|r5k1/5p2/3q3p/3P2pP/1R2B3/PK2P3/1B4R1/8 w - -|e4d3 d6d5 d3c4 d5g2|970|fk
20hlg|5rk1/1p2qpp1/p2bp3/3p4/5PN1/1P2Q2P/P3R1P1/R5K1 w - -|g4e5 d6c5 a1c1 c5e3|970|pn
2kWkz|3rk2r/b1p1nppp/p1p5/4P3/N5P1/2P2N1P/PPb2P2/R1B1K2R w KQk -|b2b3 d8d1 e1e2 d1h1|970|sk
073l1|6k1/5ppp/2b1p2q/4P3/1P1P4/4r3/B4RPP/2Q3K1 w - -|c1c6 e3e1 f2f1 h6e3 g1h1 e1f1|971|df br
0ExWO|6k1/5ppp/1pN3n1/1P1P4/2N2bQ1/1P4PP/5q2/7K b - -|f4g3 g4c8 g6f8 c6e7 g8h8 c8f8|971|df
0S6VI|r4rk1/5ppp/2pRbn2/p7/1q1BP3/5Q1P/PPP2PP1/2K2B1R w - -|f3a3 b4e1|971|m1
0abZ0|6R1/8/8/7p/5p1k/4r3/6PK/8 b - -|f4f3 g2g3|971|eg m1
14TCD|r6k/4qQp1/2p1P2p/1p1p4/pP1P4/P3R3/6PP/6K1 b - -|e7f7 e6f7 a8f8 e3e8 h8h7 e8f8|971|pn
14s1M|5k2/4bp1p/p1p2qp1/1pPrNp2/1P6/P6P/4QPP1/4R1K1 b - -|e7d8 e5d7 d5d7 e2e8 f8g7 e8d7|971|df fk
1Etsc|7k/7p/Q2Ppq1P/5p2/p4Pp1/2P3P1/8/6K1 b - -|f6c3 a6a8 c3c8 a8c8|971|eg m2
3z1uv|1r1q2k1/p2P1ppp/1bp5/5Q2/8/1P6/P5PP/4R2K b - -|d8c7 e1e8 b8e8 d7e8q|971|pr m2
0OOff|3r1k2/p7/1p2p2p/4p3/4P3/P2b2PP/1P6/2R2B1K w - -|c1d1 d3e4 h1g1 d8d1|972|da
12Owx|2kr4/1p1q4/p1pb4/3p1p2/3P4/P2BPPp1/1PQ1K1Rr/6R1 b - -|d8h8 d3f5 d7f5 c2f5|972|pn
1S2gw|rnbqkbnr/pp2pppp/2p5/8/4NB2/3P4/PPP1QPPP/R3KBNR b KQkq -|b8d7 e4d6|972|pn m1
1aCqq|7k/p1p3pp/8/2b1nrQ1/2B1q3/5N1P/Pr2N1P1/3R1K1R b - -|f5g5 d1d8 c5f8 d8f8|972|br m2
1n15n|8/5KN1/4p3/4P2p/2k4P/3p2P1/p7/B7 w - -|g7e6 d3d2 e6f4 d2d1q e5e6 d1a1|972|pr
5OhZy|3r2k1/3P1pp1/7p/2r5/p7/qp1Q3P/4RPPK/8 b - -|a3b4 e2e8 d8e8 d7e8q|972|pr m2
04PCA|8/2R4p/6pk/5p2/1rBP1KPP/4PP2/8/2r5 b - -|b4c4 g4g5 h6h5 c7h7|973|df eg m2
0EESK|r2qk2r/pp1nnpp1/4p2p/bN1pP3/2pP1Q2/P4N1P/1PP2PP1/R1B2RK1 b kq -|e7g6 b5d6 e8e7 f4f7|973|m2
0PWeF|8/1bP2kpp/8/P7/8/8/2K2pBP/8 w - -|c2d3 b7g2 c7c8q f2f1q|973|eg pr hg
0VEWZ|r4rk1/ppp2ppp/8/3P4/1bP5/1P1bB3/P2N1PPP/R3K2R w KQ -|e1c1 b4a3|973|m1
0xpbk|2K4R/1R2nkp1/r3p3/3pP2P/2p2r2/5B2/2P3P1/8 w - -|c8d8 a6a8 d8d7 a8h8|973|sk
13DSH|3rk1nr/1pp1qp1p/p5p1/3QP3/8/P7/1PP2PPP/2KR1B1R w k -|d5b7 e7g5 c1b1 d8d1|973|df
1Yv4X|rnb4r/pp3kbp/2p1q1p1/8/3P4/2Q1B3/PPP2PPP/R3KB1R b KQ -|h8e8 f1c4 e6c4 c3c4|973|pn
2bzsf|6k1/1PK2p2/6p1/8/8/8/1r5p/2R5 b - -|b2c2 c1c2 h2h1q b7b8q|973|eg pr hg
06O7t|r1b1k1nr/pppp2pp/2n5/8/8/2bQ4/PqP1PPPP/RN2KBNR w KQkq -|d3c3 b2c1|974|m1
07xF8|8/7p/1p4p1/p1nkp3/8/P3K2P/2PB2P1/8 b - -|c5e4 c2c4 d5c4 e3e4|974|df
0NY8a|r1r5/k4p1p/6pP/6P1/1Q1PPP2/1p2K3/qPp5/R3R3 b - -|a2a1 e1a1|974|hg m1
0jN3G|8/5r2/8/2nK2k1/5pP1/5R2/8/2B5 w - -|d5c5 f7c7 c5d4 c7c1|974|sk
1GIfo|3r1r1k/2p3pp/5b2/2QR4/8/2N2P2/PPq3PP/R5K1 b - -|d8d5 c5f8|974|hg m1
1ibXL|r4rk1/ppp2p2/2np3p/2b1p1q1/2B1P3/2NP1PP1/PPPQ4/R3K2R w KQ -|e1c1 c5e3 c3d5 e3d2|974|pn
1vduw|4r1k1/pQ3ppp/1B6/2r5/3q4/6PP/PP3R2/R5K1 b - -|a7b6 b7f7 g8h8 f7e8|974|br fk m2
4NVSS|1k3r2/ppp2P2/4Q3/q7/PbP4p/1P1P4/2K1N1r1/3R4 b - -|b4a3 e6e8 f8e8 f7e8q|974|pr br m2
144YP|4r1k1/Q5pp/4P3/3q1P2/1rp3P1/1b1p4/3R3P/4R1K1 b - -|c4c3 a7f7 g8h8 f7e8|975|br fk m2
17gdK|rnq2rk1/pp1b2p1/2pb2np/3p4/3P1pB1/2N2N1Q/PPP2PPP/R1B2RK1 w - -|f1e1 d7g4 h3g4 c8g4|975|tr
0Ckr9|r7/pp6/5k2/2q1pn2/2P5/2N2P2/PPP3PP/R2QR1K1 w - -|g1h1 f5g3 h2g3 a8h8|976|m2
0DgvD|2kr4/pp2bQ2/4p1p1/8/2P2PP1/PB5P/KP6/7q b - -|c8d7 b3a4 d7c7 f7e7|976|df
0Jfan|3r2k1/pp6/6Pp/4Q1p1/2P5/P2p2P1/1P3K1q/3R4 w - -|f2e3 h2e2|976|m1
0KmcA|3r4/1R6/6kp/P3b3/4p3/4P2P/2p2PP1/1R4K1 w - -|b1c1 d8d1 c1d1 c2d1q|976|pr m2
0MpZx|1k5Q/1ppn4/8/7p/P5pP/3P3q/1PP2r1P/R6K b - -|b8a7 h8d4 c7c5 d4f2|976|fk
16pfv|r4rk1/ppp3pp/3bR3/3p4/3p3q/1B6/PPP3PP/RNBQ2K1 w - -|e6d6 h4f2 g1h1 f2f1 d1f1 f8f1|976|br
1jC9w|8/3R4/4kP2/p2pB3/3Pp3/8/r1p4P/7K w - -|d7c7 a2a1 h1g2 c2c1q c7c1 a1c1|976|pr
2ejlu|2k2r2/ppp5/8/1PP1p2p/P5p1/1r4P1/1B1q3R/2K1R3 w - -|c1d2 b3b2 d2c3 b2h2|976|sk hg
39Wzw|8/8/P7/8/7p/2p5/4K1k1/8 b - -|h4h3 a6a7 c3c2 a7a8q|976|eg pr
07nGX|5bk1/3N1p2/4p3/r3P1pp/2R5/6P1/5P1P/6K1 b - -|a5d5 d7f6 g8g7 f6d5|977|fk
0JjMa|2q3k1/5ppp/7r/pp6/8/PP1QP1PP/2P2P1K/5R2 w - -|f1d1 c8h3 h2g1 h3h1|977|m2
0uFBS|8/3R1k1p/5p1P/1p2p3/n1r5/PKP2P2/5Br1/3R4 b - -|f7g6 d7g7 g6f5 g7g2|977|sk
0A7YZ|r2qr3/1pp2kpp/1p3n2/3pn3/8/2PB4/PP3PPP/RN1QR1K1 w - -|b1d2 e5d3 e1e8 d8e8|978|hg
0BmwD|r2q2k1/5ppp/1p2p3/2P5/3p4/1P2PP2/P3QP1P/2R3K1 w - -|e3d4 d8g5 g1f1 g5c1|978|fk
0GGWL|r4rk1/1p3pp1/pR2b3/2pNb3/4P2p/5P2/PPP5/2K2B1R b - -|a8d8 d5e7 g8h7 h1h4|978|m2
0GyKc|r2q4/5r1k/p2p2p1/5p2/PpBBPP2/8/5K2/7R b - -|h7g8 h1h8|978|pn m1
0KRNV|r7/8/7p/Pp2kpp1/1P6/1R1RKP1P/2r3P1/8 w - -|g2g3 f5f4 g3f4 g5f4|978|eg m2
0gh6N|r1bq1knr/pp2p1bp/2np2p1/2p3N1/4P3/1QPP4/PP3PPP/RNB1K2R b KQ -|g8f6 b3f7|978|m1
0kwYG|r1bqr1k1/p4ppp/3b1n2/8/3p4/1PN4P/PB2BPP1/R2Q1RK1 w - -|d1d4 d6h2 g1h2 d8d4|978|da
0rLsw|8/6p1/6p1/1p1k1pP1/1Pp2P2/7P/P2K4/8 w - -|d2c3 d5e4 a2a4 b5a4|978|eg
1Uhvw|r1b1k3/ppp2p1p/3p4/8/7B/8/PPP1r2P/2KRR3 b q -|c8g4 e1e2 g4e2 d1e1 e8f8 e1e2|978|pn
1bZ4L|8/5pk1/7p/8/RP6/7P/PKR3P1/3rr3 w - -|a4a3 d1b1 b2c3 e1e3 c3c4 e3a3|978|sk eg
0N31o|r4rk1/pp3pp1/1qpbbn1p/3pN3/3P4/1PNB4/P1P2PPP/R2QR1K1 b - -|b6d4 d3h7 f6h7 d1d4|979|da
0OwmM|r1bqkb1r/1p1n1ppp/p3p3/4N3/3p1P2/2N5/PPP3PP/R1BQ1RK1 w kq -|d1d4 f8c5 d4c5 d7c5|979|pn
0ftFt|2kr2nQ/p1p5/1p1p3B/2b5/4P1q1/8/PPP4P/R1K1R3 w - -|h6e3 c5e3 e1e3 g4g1 c1d2 g1a1|979|sk fk
0ht4G|3rr1k1/1p1R1ppp/p1p3q1/2Q5/2P1N3/1P3P2/P5PP/4R1K1 b - -|d8d7 e4f6 g7f6 e1e8 g8g7 c5f8|979|da
0qSzH|8/8/8/5kp1/5r2/4K3/1R6/8 b - -|g5g4 b2b5 f5f6 e3f4|979|df eg
1ZfF8|Q7/P4pk1/6p1/8/1pRp1P2/1P1Pb1Pp/4q2P/5RK1 w - -|g1h1 e2f1|979|hg m1
1qU8l|4r3/5p2/3kq3/p2p4/2p2Qp1/2P3P1/PPB2PPK/8 b - -|d6c6 c2a4 c6b7 a4e8|979|sk
2DKAV|2r4k/6pp/8/B7/1p6/2p3P1/5P1P/1R4K1 w - -|g1f1 c3c2 b1e1 c2c1q e1c1 c8c1|979|pr
3EycN|r3k2r/1pp2pp1/2np4/p1b1p3/P3P3/2N5/1PPPN1Rp/R1BQ2qK w kq -|g2g1 h2g1q|979|da pr m1
4PaG6|7k/2R3P1/pp1p3p/3B2b1/PP2P3/2r3P1/5PK1/3q4 b - -|h8h7 g7g8q|979|da pr m1
049Js|1r5k/5pb1/nrbRp1pp/1Np1P3/p1P1NB1P/P7/1P3PP1/2K1R3 w - -|e1d1 c6e4 d6b6 b8b6|980|hg
0E8f7|r3kbnr/pbpp2pp/1p6/4PpB1/8/2NP2P1/PPP1Q2P/R3KB1q b Qkq -|h7h6 e2h5 g7g6 h5g6|980|m2
0GAkN|1r6/6pp/1p4r1/p1b3k1/5R2/P5P1/1P2R1KP/8 b - -|b8d8 e2e5 g5h6 f4h4|980|m2
0Ljrm|4Q3/8/3q3k/3p2pP/4p3/7P/5P2/6K1 b - -|d5d4 e8h8|980|eg m1
250rk|4r1k1/pp1Q1pbp/2p3p1/7q/8/1P6/P3nPPB/1B3R1K b - -|g7e5 d7e8 g8g7 e8e5 h5e5 h2e5|980|hg
2GBI1|7Q/pk6/1p6/8/8/3n4/P1p3P1/6K1 w - -|h8g7 b7a6 g7d4 c2c1q|980|dm pr
0LeGn|6k1/pb6/1r3r1p/2RN1Bp1/8/4P2P/P4PP1/6K1 b - -|f6f5 d5e7 g8f8 e7f5 b6b1 g1h2|981|fk
0YXOU|8/8/8/8/p2R3p/P7/1PK2kr1/8 w - -|d4h4 f2g3 c2c3 g3h4|981|da eg
0bMEv|R7/8/8/8/3k4/4p3/6r1/4K3 b - -|g2g4 a8a4 d4c3 a4g4|981|sk eg
0tG9M|8/2pb4/1p6/3p1k1p/P2P2p1/1P4K1/2PB3P/8 w - -|d2f4 h5h4 g3h4 f5f4|981|df eg
56IIh|8/4k3/7R/5p2/KP6/4r2p/6P1/8 w - -|h6h3 e3h3 g2h3 f5f4|981|dm eg
02yoc|4k3/7R/1pp3r1/8/P3r2p/1B3K2/1PP5/8 b - -|e4b4 b3f7 e8e7 f7g6|982|da fk
0CuNM|4r1k1/1p3Qpp/1p1p4/2p5/3Pr3/q1P1P3/P5PP/4RRK1 b - -|g8h8 f7f8 e8f8 f1f8|982|br m2
0LnE4|r2r2k1/1p1b2Pp/pqnP4/4pp2/1P3Q2/P4N2/1B3PP1/R3KB1R b KQ -|e5f4 f1c4 d7e6 c4e6|982|m2
0Oldh|1R6/8/8/2k3p1/1p4r1/1P6/1KP5/8 b - -|c5d4 b8b4 d4e5 b4g4|982|sk eg
0QGW4|5n2/1R4pp/p4pk1/5N2/2r3P1/7P/6P1/7K b - -|h7h5 b7g7|982|m1
0SaJV|3q1rk1/rpp2ppp/5b2/p1p2P2/5P2/Q4B2/PPP3PP/R4RK1 w - -|a3c5 f6d4 c5d4 d8d4|982|fk
0tFkq|r2q1rk1/1bp2ppp/p3p3/1p1pP3/1P3B2/2P1K3/P2n3P/RBQ4R w - -|c1d2 d5d4 c3d4 b7h1|982|da
1Bl3S|1r5k/4R1p1/2p4p/N1n5/P7/1Br5/5PPP/1R4K1 w - -|b3a2 b8b1 a2b1 c3c1 e7e1 c1e1|982|br fk
1YXip|3r2nr/p1p1k1Bp/2Q1pp2/8/2p5/5P2/Pb2PP1P/4KB1R w K -|f1g2 b2c3 e1f1 d8d1|982|br m2
1zLB2|r3k2r/pp2qppp/2pp1n2/3Pn3/Qb2P1b1/2NBBN2/PP3PPP/R3K2R w KQkq -|a4b4 e5d3 e1d2 d3b4|982|hg fk
6itAp|4r3/p1P3k1/5p2/2R3p1/P6p/7P/3prPPB/2R2K2 w - -|c7c8q e2e1 c1e1 d2e1q|982|pr m2
08IXi|1Q6/2K3pp/k3p3/5p2/8/5P2/3p2PP/8 b - -|d2d1q b8b6|983|eg m1
08yAx|r6r/pp2pp1k/3p2pP/q1pP1P2/3n4/3P4/PPP2Q2/2K3RR b - -|a5a2 f5g6 f7g6 f2f7|983|m2
0CshS|2rr2k1/p4pp1/4pq2/6p1/1P1N2P1/P2Q2P1/5PK1/R6R b - -|d8d4 d3h7 g8f8 h7h8 f8e7 h8c8|983|sk
0ESdY|rr4k1/6p1/1P3p1p/p1R1p3/8/4P3/1R3PPP/6K1 b - -|a8a6 b6b7 g8h7 c5c8|983|eg
0HC4g|6R1/1P3p2/N4k2/4n1p1/7p/5P1P/3r2PK/8 w - -|b7b8q e5f3 h2h1 d2d1|983|pn m2
0UHwR|2r1n2k/p3qRp1/1p4Qp/3BP3/1P1p4/P5PP/8/6K1 b - -|e7e5 f7f8|983|m1
23BqQ|8/2R5/8/1p6/2b4P/P5P1/2pK4/1kB5 w - -|c7c4 b5c4 a3a4 c4c3 d2c3 b1c1|983|df hg
00fZM|5rk1/1q3r1p/3p2RQ/3p4/3B4/2P2P2/P5PP/6K1 b - -|h7g6 h6h8|984|m1
13tvI|r6k/pppb1p2/5b2/3P4/2B1N1qP/3Q2Pn/PPP2P1K/R7 b - -|d7f5 e4f6 f5d3 f6g4|984|hg
1J3f9|8/5Q2/p3p1pk/8/1P1P4/P6p/8/5KBq w - -|f1f2 h1g2 f2e3 g2g1|984|df
22L3m|6k1/5p2/p1n2Bpp/Pp2p3/1b2N3/8/1r3PPP/2R2K2 b - -|g6g5 c1c6 b2b1 f1e2|984|hg
0S99e|6k1/3B1r1p/1p4p1/4Q1K1/5PP1/4P3/7q/8 b - -|f7d7 e5e8 g8g7 e8d7|985|fk
0Txol|2kr1b1r/ppp2ppp/8/3q4/8/3P2P1/PPP1RQ1P/R1B3K1 w - -|f2a7 f8c5 a7c5 d5c5|985|fk
0coVo|8/7p/8/6P1/3K4/1k6/8/8 b - -|b3b4 d4e5 b4c3 e5f6 c3d3 f6g7|985|eg
0lr4o|5rk1/2N2pb1/3p2p1/1p2n1p1/1P1BP3/r2P4/b1BR2PP/1R4K1 w - -|b1a1 e5f3 g2f3 g7d4|985|da
0pwhq|5bk1/5p2/p5p1/7p/3P4/2Q1K1P1/r4P1P/8 w - -|c3b3 a2a3 b3a3 f8a3|985|pn
13jYn|r4rk1/1p1q2pp/1pp1p1n1/8/2P1Bn2/8/PP4PP/R1BQ1RK1 w - -|d1d7 f4e2 g1h1 f8f1|985|df da br m2
1GU50|r5k1/pp1n2pp/3b3q/3N4/2P1R3/5r2/PP3PPP/R2Q2K1 w - -|d1f3 h6h2 g1f1 h2h1 f1e2 h1a1|985|sk
22sh9|2r3k1/5ppp/4pn2/p3N3/3P4/4PQ2/3q1PPP/5RK1 w - -|f1a1 c8c1 a1c1 d2c1 f3d1 c1d1|985|br
3iOlo|8/8/5P1P/5kP1/8/6K1/8/7r b - -|f5g5 f6f7 h1f1 h6h7 f1f7 h7h8q|985|eg pr
6clrz|6k1/5pp1/2Qp3p/2qP4/8/7P/6PK/8 w - -|c6c5 d6c5 d5d6 g8f8|985|dm
0Aox8|4Rbk1/pp1n2pq/2p5/8/2P3Q1/1P6/P4P2/6K1 b - -|d7f6 g4e6 g8h8 e8f8|986|df
0C78f|8/p5k1/1p4pp/5p2/P1pP1P2/2P4P/1PQBrqP1/1R5K w - -|b1d1 f2g2|986|m1
0J2sb|8/8/8/4KpPk/1p5P/8/8/8 w - -|e5f5 b4b3 g5g6 b3b2 g6g7 b2b1q|986|eg pr
0N5pR|r2qkb1r/1p3ppp/p2p1n2/2nPp3/1Q2P3/2N2N2/PP3PPP/R1B1K2R w KQkq -|c3a4 c5d3 e1e2 d3b4|986|fk
0QTfA|r1bqk2r/1p3ppp/1np5/4N3/p1BPP3/P7/3Q1PPP/R3K2R w KQkq -|e5f7 b6c4 f7d8 c4d2|986|hg
0YWYB|N1bk1b1r/pp1p1pp1/5n1p/8/4qB2/2Q5/PP3PPP/R3KB1R w KQ -|f4e3 f8b4 e1c1 b4c3|986|pn
0uqRP|6k1/6pp/4p3/1P6/P7/2rp4/5PPP/R5K1 w - -|a4a5 d3d2 a1d1 c3c1 g1f1 c1d1|986|pn eg
19Gjc|2r5/7k/p2p2bp/1p1Q4/5b2/8/PPq4P/K2R1R2 w - -|f1f4 c2c1 d1c1 c8c1|986|br m2
1cjza|5k2/7R/6p1/5b2/3B1P2/2K3P1/r7/8 w - -|h7c7 a2c2 c3b4 c2c7|986|sk
1oPA4|r2b2k1/1p1b3p/pq1pNr2/8/4P3/2N3Q1/PPP3PP/n4R1K b - -|f6g6 f1f8|986|pn m1
23qA4|8/p2r4/5pk1/3Bb1p1/2P3P1/1P5r/P2R2K1/8 w - -|g2h3 d7h7 h3g2 h7h2 g2f3 h2d2|986|sk
3QL5I|6R1/8/8/4pn2/6p1/3k2P1/6K1/8 w - -|g8g4 f5e3 g2f3 e3g4 f3g4 e5e4|986|dm fk
0bwh3|5r1k/pp5p/2p5/2Pp2p1/3PP3/1P4QP/P1B1RKPq/4R3 w - -|g3f3 f8f3 f2f3 h2f4|987|df pn m2
0j56x|6k1/p4pp1/7p/6b1/1P6/3B1QPK/1q5P/8 b - -|b2b4 f3a8 b4f8 d3h7 g8h7 a8f8|987|df
0peZ1|4n1k1/p4pp1/2p1n2p/4q3/1P2N3/P2PQ3/B1P2PPP/6K1 w - -|a2e6 e5a1 e3c1 a1c1|987|br m2
29dMo|3r4/1b4bk/2q2nQp/2P1pPp1/1P6/6NP/4p1P1/3R2K1 b - -|h7g8 d1d8 f6e8 d8e8 c6e8 g6e8|987|hg
0PmYA|8/2p5/4Npk1/8/6K1/6P1/p4rP1/Rn6 b - -|f2g2 e6f4 g6f7 f4g2|988|fk
0fVN0|6k1/pp3pp1/2p4p/8/6q1/1N1P2Pn/PP1Q1PKP/4R3 w - -|d2e2 h3f4 g2g1 f4e2|988|pn
0j5w3|2Bn4/kpR3Bp/p7/8/PP6/2P2KP1/1r6/4b3 w - -|g7f6 b2f2 f3e3 f2f6|988|sk
0oEUu|r1r3k1/p4pp1/Q3p1p1/8/8/5q2/PPP4P/1K1R3R b - -|f3c6 d1d8 c8d8 a6c6|988|df
10niv|3Q4/7k/p7/1p1Bp3/4P1Pp/P1N3n1/1P3RP1/2q3K1 w - -|c3d1 c1d1 f2f1 d1f1 g1h2 f1h1|988|hg
1WXLG|8/7p/p2R3k/5K2/2p5/2Pp2P1/Pr5P/8 b - -|h6h5 g3g4 h5h4 d6h6|988|eg m2
1qkvq|3q1k1r/4r2p/pp1b1Np1/2p5/8/8/P3Q1PP/3RR1K1 w - -|d1d6 d8d6 e2e7 d6e7 e1e7 f8e7|988|hg
22X7l|2r3k1/4qp1p/6P1/1p5R/4p3/PQ2P3/2pr1P2/6RK b - -|h7g6 g1g6 g8f8 h5h8|988|pn m2
3yapR|K1k5/P3n3/8/7p/8/8/8/8 b - -|c8d7 a8b7 d7d6 a7a8q|988|eg pr
7DTfS|rn1k4/pp4pp/3BP3/1B1P1b2/8/8/P5PP/5K2 b - -|a7a6 e6e7 d8c8 e7e8q|988|df pr m2
00cud|8/5p2/6p1/1p1N1k2/1PbK4/2P3P1/8/8 b - -|c4f1 d5e3 f5e6 e3f1|989|fk
09uk2|1N6/4k1p1/P2Npp1p/r3P3/8/6Pn/4K3/8 b - -|f6e5 b8c6 e7d6 c6a5|989|fk
0GXIx|2k5/pp6/2nQ2p1/2Nppqp1/3P4/2P1nP1r/PP3R1p/4R2K w - -|e1e3 f5b1 e3e1 b1e1 f2f1 e1f1|989|fk
0UiV2|5r1k/6pn/4R3/p4r1Q/8/P5PK/1P2P2P/4b3 w - -|h5g4 h7g5 g4g5 f5g5|989|fk
0u3BY|2r3k1/5ppp/1p2r3/pPb4P/P3Pq2/2R2P2/2KN3P/5QR1 b - -|c5g1 c3c8 e6e8 c8e8|989|br hg m2
0yyU4|2r5/5kb1/p2p2p1/4pbq1/8/8/PPPn4/1NKRQ2R w - -|e1d2 c8c2|989|pn m1
1epvO|2r3k1/5ppp/p3pqn1/1p6/8/1P1Q2P1/P4P1P/1B2R1K1 b - -|g6e5 d3h7 g8f8 h7h8 f8e7 h8c8|989|sk
069H6|3r2k1/3P1pp1/1r5p/8/8/8/6PP/2RR3K b - -|b6b7 c1c8 b7d7 c8d8 d7d8 d1d8|990|eg
0M6L1|2r3k1/2P3pp/q7/1p1Qp3/1P6/1N5P/6P1/6K1 b - -|g8h8 d5d8 c8d8 c7d8q|990|pr br m2
0SOuZ|1R6/6k1/7p/5n2/5N2/7P/1pr2bP1/4BK2 w - -|b8b2 f5e3|990|m1
0TOJp|r2b3r/pp3p2/2p2p1p/4kP2/1NPpP3/1P6/1P4PP/R4RK1 b - -|e5e4 a1e1|990|m1
0sSQM|r5k1/pppb2p1/4p2p/3pP3/8/2PBP1P1/PP1K2P1/5R2 b - -|a8f8 d3h7 g8h7 f1f8|990|df
1P3JV|2k5/1p4Qp/p7/3r4/8/8/PPP2qPP/2K4R w - -|g7g3 f2d2 c1b1 d2d1 h1d1 d5d1|990|br
1hx24|8/5Rpk/7p/1pbNp3/4r3/7P/5PP1/6K1 b - -|b5b4 d5f6 h7g6 f6e4 g6f7 e4c5|990|pn
3TY2F|6rk/1b3pBP/p3pPp1/2q1p3/7R/3r2N1/1P6/R3K3 b Q -|g8g7 f6g7 h8g7 h7h8q|990|df pr m2
0AIaM|2kr3r/1p2bppp/p1n5/2pN4/2b1PB2/2N2P2/1PP3PP/2KR3R b - -|h8e8 d5b6|991|m1
0EHvK|4r3/p1kn4/1ppR4/5PN1/8/3R1P1B/PbP1rK2/8 w - -|f2g3 b2e5 f3f4 e5d6|991|fk
0YvqQ|5rk1/1ppq2pp/3p2b1/p2P2r1/4Pp2/P2P1Q1B/1P5P/2R2R1K b - -|d7f7 h3e6 f7e6 d5e6|991|pn
0Ex55|5rk1/R7/1p2p2p/4P1p1/3P2B1/4n2P/PP2Q2P/5qK1 w - -|e2f1 f8f1|992|m1
0UAPc|r2q1rk1/1pp2ppp/2nb4/p2Q4/3P4/2P1BN1P/PP2P3/2KR1B1R w - -|e3g5 d6f4 g5f4 d8d5|992|da
2QUwp|8/4kp2/4pRp1/1p2P3/p1pP4/P1P3n1/1P2K3/8 w - -|e2f3 g3h5 f3g4 h5f6|992|tr
4FKzD|8/8/8/2p5/3p4/k1pK4/2B5/8 w - -|d3c4 a3b2 c2d3 c3c2 c4c5 c2c1q|992|eg pr
00CtS|Q5k1/5q2/p2p4/b1p1pr2/P7/6P1/4KP1R/8 b - -|g8g7 a8h8 g7g6 h8h6|993|m2
0BejX|r1bk1b1r/ppN2ppp/2n1p3/3p4/3PnB2/2PB1N2/Pq3PPP/R2QK2R w KQ -|c7a8 b2f2|993|m1
0FBdY|2r5/pp3pk1/6p1/1qnp4/8/rNP1PPP1/PQ4P1/R5K1 b - -|a3a4 c3c4 g7g8 c4b5|993|da
0IxQB|6r1/2R5/1p3p2/1P1k3K/5r2/8/3R3P/5b2 b - -|d5e5 c7e7 e5f5 d2d5|993|m2
0X3Mw|r2r3k/3P1p1p/6p1/p1R5/2p5/8/P4PPP/3R2K1 b - -|a8a7 c5c8 a7d7 c8d8 d7d8 d1d8|993|eg
0YPQY|6k1/7p/2pNP1p1/1pPp2b1/1P1q4/5Q2/5KR1/8 w - -|f2g3 d4h4|993|m1
0lrGu|4rk2/p4p2/2R4p/3p2p1/3Pn3/P7/1r3PPP/2B1RK2 w - -|c1b2 e4d2 f1g1 e8e1|993|df da br m2
0y9HQ|8/p3R3/1p6/8/1P1p2r1/3P1k1p/7K/8 b - -|g4g3 e7f7 f3e2 h2g3|993|df eg
14pLb|r2qk1nr/pp1bbppp/2n5/1B1p4/3N4/2N5/PPP1QPPP/R1B1K2R w KQkq -|c3d5 c6d4 b5d7 d8d7|993|hg
1FiSX|8/8/5P2/3pP3/b2P2P1/1NK3P1/p7/1k6 w - -|b3a1 b1a1 f6f7 a1b1 f7f8q a2a1q|993|pr hg
5EpBy|5bk1/2PQ1ppp/5p2/8/1p6/7P/5PPK/2q5 b - -|b4b3 c7c8q c1c8 d7c8|993|pr
5KLEs|3r2k1/8/4p1PQ/R2pB1K1/8/4P3/4q1P1/2r5 b - -|e2e3 e5f4 e3f4 g5f4|993|dm
8BgyF|8/5p2/4k3/3p2KP/8/5P2/8/8 b - -|f7f6 g5g6 d5d4 h5h6 d4d3 h6h7|993|dm eg
8DPx6|6k1/pp1b1ppp/2pK4/8/5P2/P5P1/6BP/8 b - -|d7e8 d6e7 c6c5 e7e8|994|tr eg
93g0U|3r1rk1/2q2ppp/p2pb3/1p2p1b1/4P3/N1PQ1B2/PP3PPP/R2R2K1 w - -|a3c2 e6c4 d3d2 g5d2|994|tr
15049|rnbqk2r/pp1pbppp/2p5/4P3/3PP1n1/2N2NP1/PPP1B2P/R1BQK2R w KQkq -|f3d2 g4e3 d2f3 e3d1|995|tr
1IyUa|8/3k1P2/6Kp/6b1/8/8/8/8 b - -|d7e7 g6g7 g5f6 g7g8 e7e6 f7f8q|995|dm eg pr
1XerK|4n3/1pp5/p2p3p/3Pkpp1/2P5/P2K2P1/1P2NP1P/8 b - -|e8f6 f2f4 g5f4 g3f4|995|eg m2
2gkyq|2R5/3P2pk/1q2p1p1/1p2P3/5P2/Pp4P1/4K2P/8 b - -|b6d4 d7d8q d4d8 c8d8 b3b2 d8d1|995|dm pr
5wx8r|8/2bk4/1p2pp2/5r2/8/P4Q2/1P3P2/3K4 w - -|f3d3 f5d5 d1c2 d5d3|995|dm pn
0KKVK|8/p7/1p6/2pk2pP/4Rn2/2P5/6P1/7K w - -|h5h6 d5e4 h6h7 f4g6|996|dm hg
0v2tA|4k3/1p2r1pp/p3q3/2r5/2Q5/8/PP3PPP/R4K2 w - -|c4c5 e6e2 f1g1 e2e1 a1e1 e7e1|996|br
1xeKz|1k1rr3/pp3pp1/7p/2QR4/5P2/7P/q5PK/2R5 b - -|d8d5 c5c7 b8a8 c7c8 e8c8 c1c8|996|br
3IsWW|1r5r/p1p1q1k1/6Pp/3p1P2/3P1Q2/7R/PPP2p2/2KR4 w - -|d1h1 e7e1 h1e1 f2e1q|996|pr m2
2P89Q|8/4nk2/P1p1p3/3q4/6p1/1P6/K4Q2/8 b - -|d5f5 f2f5 e6f5 a6a7 g4g3 a7a8q|997|pr
3xzke|6k1/8/2b1p1p1/p2pP3/p2P1n1p/N1P1KP2/1P6/5B2 b - -|h4h3 e3f4 h3h2 f1g2|997|dm hg
00Pw1|5r1k/2p3Rp/3p4/p2Pn3/1p2B3/1P6/PKP2r1P/6R1 b - -|f2e2 g7h7|998|m1
0KfAA|2r4k/6b1/2Q4p/p1P2q2/8/3R2P1/P1KB4/8 w - -|c6d5 c8c5 d5c5 f5c5|998|fk
0L9Cs|2b2r2/2r1kNpp/p3p3/1pqp4/7Q/P1P5/6PK/3R1R2 b - -|e7e8 h4d8|998|m1
0fau2|8/1p2r1pk/1q2P1np/p1p4Q/P1B5/6PP/1P6/4R1K1 w - -|c4d3 c5c4 g1f1 c4d3|998|da
10Wp1|8/5Qpk/p3p2p/1p6/4N3/1PP2PK1/q5PP/1r6 b - -|b1b2 e4f6 h7h8 f7e8|998|pn m2
1GlBh|6rk/8/5p1p/1Q2p3/R1Pq4/6r1/5P1P/5RK1 w - -|h2g3 g8g3 g1h2 d4h4|998|pn m2
2nI0X|8/3k3p/8/3p2p1/3pp3/3P1PP1/2p4P/2R3K1 w - -|d3e4 d4d3 g1f2 d3d2 c1c2 d2d1q|998|eg pr
01IFr|6Rk/pp6/1bpN3p/4P1p1/7q/3Q3P/PP4P1/7K b - -|h8g8 d3g6 g8h8 d6f7|999|m2
0AK1I|6k1/1pQbq1p1/3b1p1p/1r1P4/R2BP3/6P1/5P1P/1R4K1 w - -|c7c2 b5b1 c2b1 d7a4|999|da
0E2B9|3r2k1/ppp3pp/2n2P2/b7/8/P6P/1B2r1P1/1R3RK1 b - -|d8d2 f6f7 g8f8 b2g7|999|da
0Qpa2|8/p7/1p1b4/1PpP1k1p/2B3bB/1P6/5K2/8 b - -|d6e5 c4d3 f5f4 h4g3 f4g5 g3e5|999|sk df eg
1ebts|8/p3k1pp/4N3/3B1p1P/P7/b3P1P1/r1p1PK2/2R5 w - -|d5a2 a3c1 a2b3 c1e3 f2e3 c2c1q|999|df pr hg
33NsD|8/5P1p/8/8/7P/1p6/2k5/K7 w - -|f7f8q b3b2 a1a2 b2b1q a2a3 b1b3|999|eg pr
0ecGb|4k2r/1qrn1p1p/p2Q4/5P2/8/6P1/7P/4R1K1 b - -|e8d8 d6e7 d8c8 e7e8 h8e8 e1e8|1002|br
0Dao0|r6k/pp1nq1pp/2p2p2/8/2B1P2R/2P5/PP4PP/3Q2K1 b - -|d7e5 h4h7 h8h7 d1h5|1004|df m2
0MQCm|r4k2/1p3pRp/7P/p4b2/3B4/8/6P1/5K2 b - -|a5a4 d4c5 f8e8 g7g8 e8d7 g8a8|1004|sk
01akv|7r/p1Q2k1p/1p4p1/2pq1r2/3p4/2PP4/PP3P1P/4RRK1 b - -|f7f6 c7e7|1006|m1
039vE|rn2k3/pp3p2/2pp4/4p1r1/2P1P1b1/2NP2Pq/PP1Q1P1N/R4R1K w q -|d2g5 g4f3 h1g1 h3g2|1007|pn m2
0BlqB|3r1r1k/6b1/p2p4/2p1nN1Q/1p2n3/7P/PP4P1/R5K1 b - -|h8g8 f5e7|1009|m1
02k1g|6k1/2R4p/6p1/5p2/4nP2/4NK2/r5PP/8 w - -|g2g4 a2f2|1011|m1
084gV|6k1/p5p1/1n6/2Q5/2Pp2qp/3P1NN1/P5K1/8 w - -|c5d4 g4g3 g2h1 g3f3|1011|df
0aO0l|2r3k1/1Q3ppp/p3p2q/8/1P6/P5PP/2r5/4RRK1 b - -|h6h3 b7f7 g8h8 f7f8 c8f8 f1f8|1012|br
0A6xj|2kr3r/ppp5/7q/3pPp2/1b1n4/2NB2P1/PP2Q2P/2R1K2R w K -|e2f2 h6c1|1013|hg m1
0kmQb|2r3k1/3r2Bp/1bq5/8/p3P3/3QP3/PPP3PP/1K1R4 w - -|d3d7 c6c2 b1a1 c2c1 d1c1 c8c1|1016|br
06o50|5rk1/ppp3p1/8/2P1R1K1/2r3B1/P7/6bP/R7 b - -|g2c6 g4e6 g8h7 e6c4|1021|fk
0JFWi|2kr3r/2p5/3p3b/1Q2p2p/4P1qP/3R1nB1/PPP2P2/1K5R b - -|d8d7 b5a6 c8d8 a6a8 d8e7 a8h8|1021|sk
02QKd|2r3k1/1p1p1ppp/1P2p3/8/6n1/7q/1PPPPP1P/R1BQ1nK1 b - -|c8c5 a1a8 c5c8 a8c8|1022|br m2
05nfZ|N7/1p2b3/2np2kp/p1p1pqp1/8/P1Pr3P/1PQ2PP1/1R3RK1 w - -|g2g4 d3g3 f2g3 f5c2|1022|da
062su|8/8/4k3/2p3R1/3bBp2/4rP1P/2P1K1P1/8 w - -|e2d2 d4c3 d2c1 e3e1|1023|m2
0Cnkb|1r3r1k/4RPp1/4N3/3p4/2p3p1/6P1/5P1P/3n2K1 b - -|c4c3 e6f8 b8f8 e7e8 h8h7 e8f8|1023|df pn
07FmD|r1b1q2k/ppp1n3/3p1r1P/3BppQ1/2P5/3P2P1/PP2PP2/R3K2R b KQ -|e7d5 g5g7|1024|m1
02U15|3rkbnr/pp1b1ppp/2n5/2pBP3/4NP2/5N2/PP4PP/R1B1K2R b KQk -|g8e7 e4d6|1025|m1
04dLQ|r4r1k/6pp/8/8/1p2Q3/P2PB3/1Pq2PPP/RN4K1 w - -|e4b4 c2d1 b4e1 d1e1|1025|m2
05ykT|1k6/2pr1p2/6p1/p3P2p/P2PqP2/Q5P1/1PPR2P1/1K6 w - -|a3c5 e4e1 b1a2 e1d2 c5b5 b8c8|1025|dm fk
0Msbe|8/1P4k1/2K5/5p2/8/8/1r4p1/6R1 b - -|f5f4 g1g2 b2g2 b7b8q|1028|df eg pr
0HGzz|8/1PK5/8/4pk2/8/1r6/6p1/2R5 b - -|b3c3 c1c3 g2g1q b7b8q|1029|eg pr hg
0ajeb|r3k2r/pp1n1p1p/1qpb1p2/4pb2/3P4/P1B2N2/1PPQ1PPP/1R2KB1R b Kkq -|e8c8 c3a5 b6a5 d2a5|1029|tr
01IFU|r1b2rk1/pp3pp1/3b3p/3Bn3/P2N1q2/2P4P/1P3PP1/RN1Q1RK1 w - -|d4e2 e5f3 g2f3 f4h2|1030|m2
0nOAY|rnb1r1k1/pp3ppp/2pb4/3p4/3P2Pq/2N1B2P/PPPQNPR1/2K4R b - -|b8d7 e3g5 h4g5 d2g5|1030|tr
00nZE|r1b1r1k1/pp1p1p1Q/2n2Bp1/2p1qp2/2B1P3/3P1R2/PPP3PP/R5K1 b - -|g8h7 f3h3 h7g8 h3h8|1032|m2
001wr|r4rk1/p3ppbp/Pp1q1np1/3PpbB1/2B5/2N5/1PPQ1PPP/3RR1K1 w - -|f2f3 d6c5 g1h1 c5c4|1033|fk
049fm|r1b2rk1/1pq2ppp/p2b1n2/2p5/2B5/2N4P/PPPB1PP1/2KRQ2R w - -|d2g5 d6f4 g5f4 c7f4 e1d2 f4c4|1033|fk
04dnJ|3rkb1r/1p2npp1/p6p/n1p1Pb2/P4B1P/2P2N2/1P1N1PP1/R1K2B1R w k -|d2c4 a5b3|1033|m1
06PPM|1r3rk1/QPp2ppp/3p4/7q/2B1Pn2/2N2P2/PP3P1P/R5RK w - -|a7d4 h5f3 g1g2 f3g2|1034|m2
0QiDo|R7/8/8/2pk2r1/5p2/5P2/7K/8 b - -|c5c4 a8a5 d5d4 a5g5|1034|sk eg
03U5L|r1b1k2N/pppp2pp/2n5/3Qp3/2B5/8/PPP4P/RNB1q1Kn w q -|c4f1 e1f2 g1h1 f2f1|1035|df m2
0gUGh|5k2/1p6/p2r3b/5q2/8/3B1P2/PPP2RPP/3R2K1 w - -|d3f5 d6d1 f2f1 h6e3 g1h1 d1f1|1036|df br hg
06xMJ|4r1k1/ppp1nppp/8/8/2BP2n1/1PBQ1N1q/P4P2/R5K1 w - -|f3e5 h3h2 g1f1 h2f2|1038|m2
07QDy|4r1r1/pp3p1k/5p1p/6q1/8/P1P2R2/5PPQ/4R1K1 w - -|e1e8 g5c1 e8e1 c1e1|1038|m2
0CAjn|r6k/6p1/p4r1p/Pp4NQ/1q6/8/6PP/R4R1K w - -|f1f5 f6f5 g5f7 f5f7|1039|hg
0BVF5|rnb1kb1r/4pppp/p4n2/1p1q4/2pP4/4PQ2/1P2BPPP/RNB1K1NR b KQkq -|c8g4 f3d5 f6d5 e2g4|1040|da
008tL|8/7k/pR5p/3p4/5r2/2P1p2P/P5P1/6K1 w - -|b6a6 e3e2 a6e6 f4f1|1041|eg
05Ljb|3rk2r/p1QNnppp/2p5/4p3/4q3/8/PP3PPP/3R2K1 b k -|e4f5 d7f6 g7f6 c7d8|1041|m2
0815n|4r1k1/pp3p2/5PpR/3p1q2/3P4/6P1/P2Q2KP/8 b - -|e8c8 h6h8 g8h8 d2h6 h8g8 h6g7|1042|df
00hbV|8/pk1r1bR1/1p6/8/2P2N2/1P6/1K6/8 b - -|f7e6 f4e6 d7g7 e6g7|1043|hg
0r2vA|1R6/8/8/8/P3p3/1Pk5/1r6/3K4 b - -|b2b3 b8b3 c3b3 a4a5|1043|dm eg
00eB8|4rb2/2p1q2k/p1Pp2p1/1p1Q3p/7P/2P2R2/PP4P1/1K6 b - -|f8h6 f3f7 h6g7 f7e7|1044|fk
0416t|7k/1Q4bp/6p1/8/8/8/5RPP/q5K1 w - -|f2f1 g7d4 g1h1 a1f1|1044|df m2
02AKn|7k/p4Qqp/3b2p1/3B4/8/5R2/PP3PPK/2r5 w - -|g2g3 g7h6 h2g2 h6h1|1046|m2
03NHo|8/6p1/5p1p/4n3/6kP/1R4P1/2PK4/8 w - -|b3e3 e5c4 d2e2 c4e3 e2e3 g4g3|1047|fk
04e55|2krr3/1pp2p1p/p1b3p1/6qn/2BbP3/2N2P2/PP1BQ1PP/2RR2K1 w - -|g1h1 h5g3 h2g3 g5h5|1047|m2
0CB2t|8/p5pp/1q1p1pk1/3Q4/P1P3P1/1P5P/7K/8 b - -|b6b3 d5h5|1048|eg m1
0ZZdR|8/7R/8/3K4/4r3/5k2/8/8 b - -|f3e3 h7h3 e3f4 h3h4 f4g5 h4e4|1048|sk df eg
0ZxtS|3r3k/pp3Ppp/8/4QP2/4K3/P7/5P1q/8 b - -|h2f2 e5e8 d8e8 f7e8q|1048|pr br m2
04sGR|r1b4r/1p1p1pp1/p1n1kb1p/4pN2/2P1P3/5N2/PP3PPP/2KR1B1R b - -|g7g6 d1d6|1049|m1
05hpp|5q1k/7p/p5p1/1p1B4/3b1P2/7P/P2Q3K/8 b - -|d4c5 d2c3 f8g7 c3c5|1050|df
0GXxj|8/8/3k4/1KR5/8/P2p4/1PPr4/8 w - -|c2d3 d2b2 b5c4 b2c2 c4b4 c2c5|1050|eg
00LNB|kr6/1pR4p/p4R2/n2r4/P3p3/4B3/6PP/6K1 b - -|d5d3 f6a6 b7a6 c7a7|1051|m2
01oGn|N1b4r/pp2kppp/4p3/8/3P4/2q1P3/2pN1PPP/R1Q1KB1R w KQ -|c1a3 c3a3 a1a3 c2c1q|1051|pr
038La|5k1r/1p3ppp/1p4b1/nB1P2B1/1P4P1/P4P2/3r3P/1K1R3R w - -|b5d3 g6d3 b1a1 a5b3|1051|m2
09qL5|8/2p1rpk1/1pp3p1/4n3/2PN3P/1P4R1/P5PK/8 b - -|c6c5 d4f5 g7f6 f5e7|1054|pn
0ArM5|4r2k/2p2Bpb/3p3p/8/1P1Np3/p1P1Q3/P1K4q/5R2 w - -|f1f2 h2f2 e3f2 e4e3 f2f5 h7f5|1054|da
0jvzs|2rkr3/pp1n3p/8/3Qpq2/8/8/PPP2PPP/1K1R1BNR w - -|f1b5 f5c2 b1a1 c2c1 d1c1 c8c1|1054|br
03OqO|4Q3/6k1/8/p4Bp1/P2PQ3/4P3/5qK1/4b3 w - -|g2h3 f2g3|1056|m1
06q9g|r2b1rk1/2qn1ppp/2p5/1pPp1N2/1P1Pp1QP/4P3/5PPN/R4RK1 b - -|a8a1 g4g7|1056|m1
07Zoi|7k/7p/1p6/1P6/P4p2/4pP1P/3rR3/5K2 b - -|h7h5 e2d2 e3d2 f1e2 d2d1q e2d1|1056|eg
03sFl|r1b2rk1/1p3ppp/p3p3/3p4/3Q4/3B4/PPq2PPP/1R3RK1 b - -|c2d2 d3h7 g8h7 d4d2|1057|da
05bPj|r7/1p2b2k/pq4p1/4pr1n/2P2p2/PN1Q1P2/1P1B2PP/3R1R1K w - -|d2a5 h5g3 h2g3 f5h5|1057|m2
0CCFJ|r3r1k1/ppq1b1p1/4pn1p/3p4/7B/2PQ1P1P/PP1N2P1/R3R1K1 w - -|e1e6 e7c5 g1h1 e8e6|1057|da
0OElv|3r2k1/p4ppp/1bp2q2/8/1P3B2/PQ2P2P/3r1PP1/R2R2K1 w - -|d1d2 f6a1 g1h2 d8d2|1057|hg
03t41|r2r2k1/3n1ppp/p2QN3/6q1/4b3/8/PPP1N1PP/1K1R3R b - -|f7e6 d6e6 g8h8 e6e4|1058|fk
07Q5H|r1b1k2r/ppp2pp1/2pq4/2b1n2p/4P3/3P1N1P/PPP1BPP1/R1BQ1RK1 w kq -|c1f4 e5f3 e2f3 d6f4|1060|da
0FTQP|3k4/4P3/3P1K2/8/8/7b/8/8 b - -|d8d7 f6f7 h3e6 f7f8 d7d6 e7e8q|1060|dm eg pr
1CU65|4N2r/1p1P4/p7/4p3/1P2Pk2/3K1pp1/P7/3B4 b - -|g3g2 d7d8q g2g1q d8f6|1061|pr
04CtU|rn2k2r/pp1q1ppp/3bbn2/2pp2N1/8/6P1/PPPP1PBP/RNBQR1K1 w kq -|g2d5 f6d5 g5e6 f7e6|1062|hg
03XGl|r2q1rk1/1bpn2b1/pp4Q1/5p2/2BPp3/P6P/1PP2PPN/R4RK1 b - -|g8h8 g6h5 g7h6 h5h6|1064|m2
06v4c|2kr1b1r/1p3p2/pq1p1p2/3bp2p/2B1P3/1P3P2/1PPQ2PP/2KR2R1 w - -|c4d5 f8h6 d2h6 h8h6|1064|pn
0SGTC|3q4/7p/p7/5kPQ/4pP2/1P1p3K/P1r5/8 b - -|d8d7 h5g4 f5g6 g4d7|1064|sk
0a6Zh|8/5b2/8/p1k5/5P2/p1K5/8/1B6 b - -|f7g6 b1g6 a3a2 c3b2 a2a1q b2a1|1064|eg hg
05Pzc|rnb2rk1/pp4pp/2p5/3p1p2/3Pn2q/2NBPP2/PP4Pb/R1BQRNK1 w - -|f1h2 h4f2 g1h1 e4g3|1065|m2
07y73|8/4R3/1p3rp1/5k2/1P1p1r2/3R1PK1/7P/8 b - -|f6c6 e7f7 f5e5 f7f4|1066|eg
1Etlp|2kr4/ppp3bQ/5qp1/3p4/8/1P2P3/P1PN1PPP/5RK1 w - -|d2f3 d8h8 h7h8 g7h8|1066|tr
003jb|r3kb1r/p4ppp/b1p1p3/3q4/3Q4/4BN2/PPP2PPP/R3K2R b KQkq -|c6c5 d4a4 a6b5 a4b5|1067|fk
01pl8|3r4/pR1N2p1/2p2p1k/4p2p/2B1Pn1N/1P6/P1P2PPP/3R2K1 w - -|d7f6 d8d1 c4f1 f4e2 g1h1 d1f1|1069|df pn br hg
09REh|1r6/8/R6p/1p3ppk/8/5K1P/PP4P1/8 b - -|b5b4 g2g4 f5g4 h3g4 h5h4 a6h6|1069|eg
0HwGS|r3k1nr/p2b1ppp/2p4q/3pb3/4P3/P4B2/1PPBNKP1/R2Q1R2 b kq -|h6h2 f1h1 h2h1 d1h1|1069|tr
0XXHO|r1b1k2r/pp1p2pp/1qn5/8/6n1/2NBBN2/PPP2KPP/R2Q3R w kq -|f2g1 b6e3 g1f1 e3f2|1069|hg m2
0djQ2|6k1/pp4pp/8/8/3r4/P4Q1P/1q4P1/5RK1 b - -|d4d8 f3f7 g8h8 f7f8 d8f8 f1f8|1069|br
0hhta|r3k3/pppq1pb1/2p1b2p/6pQ/4P3/2NP4/PPP2PPP/2KR3R w q -|h1f1 e6g4 h5g4 d7g4|1070|tr fk
0m8gu|1r5k/3R3p/p5p1/8/2BPp3/r1n5/5PPP/R5K1 w - -|a1a3 b8b1 c4f1 c3e2 g1h1 b1f1|1070|df pn br
05Nbl|6k1/1p1n1pbp/1q1p1np1/4P1B1/p3P3/5B2/PP2NPPP/2Q3K1 b - -|d7e5 c1c8 g7f8 g5f6|1071|df
1Nq4w|2rq1rk1/1bn2ppp/p2p1b2/1p2n3/1P2PNQ1/1B1PB2P/2P3PN/1R3RK1 w - -|g4g3 f6h4 g3h4 d8h4|1071|tr
0H2EI|r5q1/pp4pk/2p3Np/5Q2/4r3/8/6PP/R6K b - -|g8e6 g6f8 h7g8 f8e6|1072|da fk
0W9WH|r1b2rk1/1p3p1p/1qn1p1pb/p2PP3/P2P4/1BN2N2/1P4PP/R2Q1RK1 b - -|c6e5 f3e5 h6e3 g1h1|1072|hg
04HsY|2r5/p4pk1/1p2pqp1/3b4/6Q1/1Pr3N1/P4PPP/1R3RK1 b - -|c3c2 g3h5 g7f8 h5f6|1073|pn
0rB6N|r5k1/2pq1pbp/3p2p1/rNpPp3/2P1P3/1Q5P/RnB2PP1/R6K b - -|a5a2 a1a2 a8a2 b3a2 b2c4 a2c4|1073|tr
0J3yV|r1bq1rk1/pp1nppbp/5np1/1Bp1N3/3P4/2N5/PPP2PPP/R1BQ1RK1 w - -|d4c5 d7e5 d1d8 f8d8|1074|hg
0ILLu|4r3/p5Rp/1p3p2/4k3/6P1/8/PPr4P/3R2K1 b - -|c2b2 d1e1 e5d5 e1e8|1075|sk eg
02HLs|8/5Bk1/8/3bq3/2p5/2P2Rp1/1P4P1/5R1K w - -|f7d5 e5h5 h1g1 h5h2|1078|fk m2
03Xkm|4rk2/4p3/4QPp1/2pP2N1/qp2P3/1p6/8/K2R3R w - -|a1b1 a4a2 b1c1 a2c2|1078|m2
05CdA|r1b2rk1/2p2pp1/p1n4p/2b5/2P1B3/PP2P1qP/1B1N4/R2QK1NR w KQ -|e1e2 g3e3 e2f1 e3f2|1079|m2
0bMpd|2k5/6R1/5K2/pr4p1/6P1/8/8/8 w - -|g7g5 b5g5 f6g5 a5a4|1079|dm eg
00xsd|r1bqkb1r/1p1npp1p/p2p1np1/6B1/3N4/3BP3/PPP2PPP/RN1QK2R w KQkq -|c2c4 d8a5 b1c3 a5g5|1080|fk
06X5t|5rk1/p4q1p/1p4p1/4Q3/8/P1P1P3/1P4PP/R5K1 w - -|e5e4 f7f2 g1h1 f2f1 a1f1 f8f1|1082|br
05hdy|4R3/kpp4p/8/1p6/4Pr2/1P3n1R/P2P4/3K4 w - -|d1e2 f3g1 e2e3 g1h3|1084|fk
0Y24m|1k6/ppp5/1q6/4Q3/5Pp1/3rP3/2K5/8 b - -|d3e3 e5h8 e3e8 h8e8|1084|br m2
0Z8AZ|8/4R2p/2p3pk/8/p1R5/P6b/1P2pP2/4K2r w - -|e1e2 h3f1 e2d2 f1c4|1084|sk
0HRHs|1r6/1p3p1p/1R2k3/3r4/6P1/4B3/5PKP/8 b - -|d5d6 b6d6 e6d6 e3f4 d6d5 f4b8|1085|sk df
0JCvT|3R1bk1/5pp1/7p/p4N2/8/1brB2PP/5P2/6K1 b - -|a5a4 f5e7 g8h8 d8f8|1085|df pn m2
0GRNc|5rk1/p5p1/1p5p/3p1q2/3P4/P1P5/6PP/R3Q1K1 w - -|e1e5 f5f2 g1h1 f2f1 a1f1 f8f1|1086|br
0Hxu5|r1bkr3/1p1p2pp/p7/5p2/2Q2b2/7P/PPPn2P1/1K1RR3 w - -|d1d2 e8e1 d2d1 e1d1|1087|br hg m2
1LDYI|8/5KPk/5P2/8/8/1p6/2p5/8 b - -|c2c1q g7g8q h7h6 g8g6|1087|eg pr m2
05t9P|r1b2rk1/pp1pqpp1/2n2n1p/4p3/2B1P3/2N5/PPP2PPP/R1BQ1RK1 w - -|f2f4 e7c5 g1h1 c5c4|1088|fk
03eh3|r5rk/1bq2pp1/p4n1p/2p2BQ1/1p3p2/3p3R/PPP3PP/R5K1 b - -|f6e4 h3h6 g7h6 g5h6|1089|m2
0FDfH|2r2rk1/pp3pp1/4p2N/3qP1P1/7P/1P3R2/P1p3Q1/7K b - -|g7h6 g5h6 g8h7 g2g7|1089|da m2
014gw|r2qkb1r/1p2pppp/p2p1n2/2p1N2b/P1B1P3/3P3P/1PPN1PP1/R1BQ1RK1 b kq -|h5d1 c4f7|1090|m1
069lM|r2qk2r/pb1p1pbp/2p2np1/4p3/N1B1P3/8/PPP1QPPP/R1B1K2R w KQkq -|a4c5 d8a5 b2b4 a5b4 c1d2 b4c5|1090|fk
030ui|2kr1b1r/pp1q1ppp/2pB1n2/3p4/6P1/2NB3P/PPPQ1P2/2KRR3 b - -|f8d6 d3f5 d7f5 g4f5|1091|pn
0BJPo|r2q1bnr/ppp2p1p/5kpN/1B1Pp3/4P3/8/PPP3PP/RNBb1RK1 b - -|f6g7 f1f7|1092|m1
07CmO|3q1rk1/pp2bppp/2rp1n2/1N2n3/2P2B2/1P3PP1/P5BP/R2Q1RK1 w - -|b5a7 d8b6 g1h1 b6a7|1094|fk
0FN32|8/7p/8/5p1k/3q1PP1/3p2P1/3Q2K1/8 b - -|h5g4 d2d1|1094|eg m1
00Tya|r4rk1/6pp/1p1Bp3/p7/P1PP4/4nqP1/2QR3P/4R1K1 w - -|c2a2 f3f1 e1f1 f8f1|1095|m2
03Hd9|8/8/4p3/8/1k1p4/2p5/2K2P2/1N6 w - -|b1c3 d4c3 f2f4 b4c4|1095|dm
0EWXQ|8/pp1P2p1/1k6/2pQ4/q4P2/2P5/2KN3r/5R2 w - -|d5b3 a4b3 c2b3 h2d2|1095|pn
0AOVc|2RQ4/5pkp/6p1/8/4P3/7n/4rr1P/3R2K1 w - -|g1h1 f2h2|1096|m1
0CX21|5rk1/4Qp2/p3p1p1/7p/P2q4/8/1P1K1P1P/R2R4 w - -|d2c2 f8c8 c2b1 d4d1|1096|df
0CzTe|4b3/4P3/3P4/1p2K3/1P6/k7/8/8 b - -|a3b4 e5e6 b4a3 d6d7 e8d7 e6d7|1096|eg
02UFP|r1b3k1/pp3rpp/8/2ppp1B1/3n3P/P1qB2Q1/2P2PP1/1R1K3R b - -|c5c4 d3h7 g8h7 g3c3|1097|da
02lbA|r5k1/pp1q1ppp/2n2b2/3N4/8/8/PPP2PPP/R2QN1K1 b - -|f6b2 d5f6 g7f6 d1d7|1097|da
05uZY|6k1/pp6/2p3pp/4Npq1/3Pp3/2P5/PP1bQP2/5K2 b - -|d2f4 e2c4 g8h8 e5f7 h8g7 f7g5|1097|fk
07I7d|r3kb1r/pppq1ppp/2n1b3/3np3/2B5/P1NP1N2/1PP2PPP/R1BQK2R w KQkq -|f3e5 c6e5 c4d5 e6d5 c3d5 d7d5|1097|hg
07UmD|8/8/6K1/4kP2/8/5r2/7R/8 b - -|f3f5 h2e2 e5f4 e2f2 f4e4 f2f5|1097|eg
0KUDH|r3k2r/1pp1qppp/p2p4/5P2/8/1KPn2Q1/PP1N2PP/R3R3 b kq -|d3e1 a1e1 e7e1 g3e1|1097|pn
05nFU|2k3rr/1pq2p2/p1pbpQ2/P4p1p/2P5/8/1PP2PP1/3RR2K b - -|g8g6 f6h8 c7d8 h8d8|1099|hg
0QS8v|1r6/p3k2Q/b3p3/3pq3/8/P1p1P1P1/5P2/1R4K1 b - -|e7f8 b1b8 e5b8 h7h8 f8e7 h8b8|1099|sk
02TQx|6k1/5pp1/7p/2N5/2R1N3/5nPK/5P1P/6r1 w - -|h3g4 f3e5 g4f4 e5c4|1100|fk
09yqH|r2q1rk1/1b1pnpbp/p3p1p1/1p6/3BPP2/2P2N2/PP1QB1PP/R4RK1 b - -|b7e4 d4g7 g8g7 d2d4 g7g8 d4e4|1100|df fk
0AIOd|2r3k1/2p3pp/1q1p4/8/2b2Q2/7P/1P3RP1/7K b - -|d6d5 f4f7 g8h8 f7f8 c8f8 f2f8|1101|br
0BbRw|r2k2r1/4R1p1/pnNB1nbp/8/8/2P5/PP3PPP/R2K4 b - -|d8c8 e7c7|1101|m1
0TmKE|3r2k1/5ppp/p7/8/4Q3/2P4P/PP2p1PK/1R1q4 b - -|d1b1 e4b1 d8e8 b1e1|1101|hg
09Hpb|3r1rk1/ppp3pp/2nq4/3P1p2/8/4BP2/P1B2P1P/Q3RK2 b - -|d6d5 c2b3 d5b3 a2b3|1102|pn
071Gu|r2qk2r/pp2nppp/2nbb3/1Bp1p3/3pP3/3P1NN1/PPP2PPP/R1BQK2R w KQkq -|f3g5 d8a5 c1d2 a5b5|1103|fk
0050w|5rk1/1p2p1rp/p2p4/2pPb2R/2P1P3/1P1BKP1R/8/8 b - -|g7g3 h3g3 e5g3 h5g5 g8f7 g5g3|1104|fk
080nh|r1b2kn1/pppp1p1p/1b6/3NQ3/2B1P1q1/7N/PPnP2PP/R1B1K2R w - -|e1f1 g4d1|1104|m1
0H9Lo|3r4/1P3kp1/8/4p3/6P1/6K1/3p3P/3R4 b - -|f7e6 d1d2 d8d2 b7b8q|1104|df eg pr
0J02L|5r1k/1p2QBqp/2b5/2P5/1P2p3/P3P3/5PPP/R2R2K1 w - -|d1d8 g7a1 d8d1 a1d1|1104|br hg m2
0KTxB|r3k1nr/ppp2pp1/1bp2q1p/4P3/3p1BQ1/7P/PPP2PP1/RN3RK1 b kq -|f6e6 g4g7 e8c8 g7h8|1104|tr
05dbs|8/8/2R3kp/6n1/3b3B/7P/3r1PP1/6K1 b - -|g6h5 g2g4 h5h4 c6h6|1105|df m2
0ClEz|RB3bk1/p2r1ppp/1p6/8/1P6/6P1/5P1P/6K1 b - -|f8b4 b8d6 d7d8 a8d8|1105|da br m2
0NTU9|6Q1/1k6/2pq4/1p6/8/1K5P/8/8 b - -|d6d5 g8d5 c6d5 h3h4 b7c6 h4h5|1105|dm eg
132Ke|1rb2rk1/3p1pp1/p3pq1p/2b4P/Nn2P3/3B1N2/1PPQ1PP1/1K1R3R b - -|c5e7 e4e5 f6f5 d3f5|1105|tr
09F6W|r5rk/pb3p2/1p2p3/4n3/3p4/4PN2/PP2B1P1/R4RK1 w - -|f3e5 g8g2 g1h1 g2e2|1106|da fk
0R0Sy|1r4k1/p2bbppp/r3p3/3pP3/qp1N1P2/1N2B3/1PPQ2PP/1K1R3R w - -|h2h4 a4a2 b1c1 a2a1 b3a1 a6a1|1106|br
0Wl77|5rk1/p2P2p1/2R1n2p/8/4pq2/2Q5/PPP3PP/3R2K1 w - -|c6e6 f4f2 g1h1 f2f1 d1f1 f8f1|1106|br
02P4S|r1bq1rk1/ppp3p1/7p/4pp1Q/2PPp3/P3P1P1/1PnNKPP1/3R1B1R w - -|d4e5 d8d3|1107|m1
06umr|rn1q1rk1/p3bppp/b1p1pn2/2Pp4/3P4/P2BPN2/5PPP/RNBQ1RK1 w - -|c1d2 a6d3 d2a5 d8a5|1107|hg
0Eorj|4r2k/1pQ2pp1/p3qn1p/8/8/1P5N/5PPP/2R2K1R w - -|c7b7 e6e2 f1g1 e2e1 c1e1 e8e1|1107|br
0VQ6X|2r1r3/6pk/p7/1p2N2P/3PK3/1P3P2/P7/4R3 w - -|d4d5 e8e5 e4e5 c8e8 e5f5 e8e1|1107|sk df
07V9Y|4r1k1/R7/2pp1pK1/1p4p1/8/2P2p2/1P6/8 b - -|e8e6 a7a8 e6e8 a8e8|1108|eg m2
0VRMN|6k1/4pp2/3p1b2/2pP4/p1P2PQ1/4P1P1/Pr1q2P1/6KR b - -|f6g5 g4g5 g8f8 h1h8|1108|hg m2
0Yd0X|5r2/4R2p/3p4/7P/1p1k4/1Pb5/P3p3/1K4R1 w - -|g1g4 d4d3 g4g3 d3d2 e7e2 d2e2|1108|dm
02hB2|r7/5p2/7p/3R2p1/6P1/2k1P2P/5r2/K2B3R w - -|a1b1 f2b2 b1c1 a8a1|1109|m2
06x7s|r3r1k1/3q1ppp/p2p4/1p1Q4/8/P7/1P3PPP/2RR2K1 w - -|d5d6 e8e1 d1e1 d7d6|1109|df
1DfZt|4k3/6p1/2qp3p/pQ1p2p1/2rP4/P1P2N1P/1P3PP1/6K1 w - -|b5a5 c4a4 a5b4 a4b4|1109|tr
03UTN|r1r3k1/p3pp1p/2q3p1/3RNn2/5P2/5Q2/5P1P/4R1K1 b - -|c6b7 d5d8 c8d8 f3b7|1110|da
03cJb|rn5r/ppp1kB1p/3p4/4P2Q/3q4/2N3p1/PPP4P/R4K1R w - -|e5e6 d4f2|1110|m1
0IRTj|1k1r4/1p6/1p6/4p3/4P2p/2R1KP2/PP1r3P/2R5 w - -|c3c2 d8d3|1110|eg m1
0XcmN|r5k1/p3Q1pp/1p2p2r/8/1P1P4/4B3/5RK1/1RN1q3 b - -|e1e3 e7f7 g8h8 f7f8 a8f8 f2f8|1110|br
0bfLL|8/p1pR2pp/5k2/8/2K2P2/1P6/P3r2P/8 w - -|d7c7 e2c2 c4d3 c2c7|1110|sk eg
02T47|r3k1nr/pp1qppbp/2p3p1/4B3/3P4/2N2Q2/PPP3PP/R3R1K1 b kq -|g8f6 e5f6 g7f6 f3f6|1111|pn
01fHH|r4rk1/pp3ppp/2p2q2/3p4/4n3/1P1BQN2/1K3PPP/3R3R w - -|b2c2 f6c3 c2b1 c3b3|1112|df
03jES|6r1/4k3/R3P3/p2p1R2/P2Pn2r/6P1/6K1/8 b - -|h4g4 f5f7 e7e8 a6a8|1112|m2
03vYY|4r2k/R3N2p/6p1/1p6/1Bbb1P2/5P1P/3K2P1/8 b - -|d4a7 b4c3 a7d4 c3d4|1112|m2
0570Z|5r1k/1Qb2qp1/7p/8/3p4/3N2PP/5PK1/4R3 b - -|c7d8 b7f7 f8f7 e1e8 h8h7 e8d8|1112|fk
09m1d|rn1r1k2/1p3ppp/p1pq1p2/3B4/3P4/2P3P1/PP2QP1P/1K2R1NR b - -|d6d5 e2e7 f8g8 e7e8 d8e8 e1e8|1112|br
0BX5m|2kr3r/pp4pp/8/2N1p1P1/3n4/3Q1P2/qPP2P2/2KR3R w - -|d3a3 d4e2|1112|m1
0P4bX|4r3/p2k1ppp/1pP5/8/5B2/3r2P1/P5KP/2R5 b - -|d7e6 c1e1 e6d5 e1e8|1112|sk
0UYcN|2k3rr/1bp5/1p2q2p/1PnpPp2/3Q1B2/R1N5/2P3PP/R5K1 b - -|g8g4 a3a8 b7a8 a1a8 c8b7 a8h8|1112|sk
04Q2g|1r6/1p2rppk/p2ppn1p/8/5P2/P1B1P2P/1P3P1K/R5R1 b - -|f6e4 g1g7 h7h8 g7f7 e4c3 f7e7|1113|da
06XZx|r1b1kb1r/ppp2ppp/4p3/4n3/2B3P1/2Q3P1/PPPPN1qP/RNB1K2R w KQkq -|h1g1 e5f3 c3f3 g2f3|1113|fk
07wpy|2rr2k1/5ppp/2P5/1p1Pp1q1/1N3n2/4QP2/P5PP/2RR2K1 w - -|g2g3 f4h3 g1g2 g5e3|1113|da
09lre|8/1pq2k1p/p1p3n1/3p4/P2P2P1/2P1R2P/8/R5K1 b - -|c7f4 a1f1 f4f1 g1f1|1113|pn
19wi9|4r3/1p3k1p/pb3p2/6p1/1P1p4/P2P3P/1RPBrPP1/4RK2 b - -|e2d2 e1e8 f7e8 f1e1 d2f2 e1f2|1113|tr
0E5dY|2r2k2/3q1ppp/8/5N2/1pb5/4Q3/1P3PPP/4R1K1 b - -|d7f5 e3e7 f8g8 e7e8 c8e8 e1e8|1114|br
0TL5l|6k1/1R5p/p1p3pB/1n2b3/PP6/6PK/5r1P/8 b - -|b5d6 b7b8 g8f7 b8f8 f7e6 f8f2|1114|sk
07eNj|2Q5/8/4pp2/1k1p1p1p/3P3P/pqP1P1P1/5P2/6K1 w - -|c8b7 b5c4 b7c8 c4d3|1115|dm eg
06DeN|6k1/R4pp1/3pq2p/6r1/1P6/P3PQ1r/3R1PP1/6K1 w - -|f3h3 e6h3 a7a8 g8h7|1116|pn
09doW|8/7p/6k1/5Rp1/1Pr3P1/8/5PKP/8 w - -|b4b5 c4g4 g2f3 g6f5|1116|eg
09kPv|r4rn1/1pp3kp/p5p1/3P4/1PP1n1q1/2N5/P6P/1RQ1NR1K w - -|f1g1 e4f2|1116|m1
0BWCC|2r1k2r/npqbb1p1/4ppp1/p2pP1N1/3P4/P1N1BQ2/1P3PPP/1R3RK1 w k -|e5f6 c7h2|1116|m1
1qE2O|r1b2rk1/pppp1pp1/7p/P2P4/8/1Q6/P2NBKPP/qNB5 b - -|b7b6 c1b2 a1b2 b3b2|1116|tr
0DMN2|6r1/pp3R2/4k2p/3pP1r1/5R2/2P1P3/PP5K/8 w - -|f4f2 g5h5|1117|eg m1
0PKTq|3Q4/6pp/8/1K6/3k4/8/6PP/4q3 b - -|d4c3 d8a5 c3d4 a5e1|1117|sk eg
0Ekvz|r3k1nr/1b3pp1/p1nqp3/1pp1P2p/8/2NP1NP1/PPP3BP/R2Q1RK1 b kq -|c6e5 f3e5 d6e5 g2b7|1119|da
01awh|3r3k/pQ2b1pp/8/8/2p2q1n/2B2p2/PP3P1P/1K4NN w - -|b7e7 d8d1 b1c2 f4c1|1120|fk m2
0H5IP|6r1/p1pk3p/2nppn2/4p3/1P2PP2/2PPQN1q/P5rP/R4R1K b - -|f6g4 f3e5 d6e5 e3h3|1120|da
0TCVu|8/pp6/6kN/1PP5/8/P2K1p1P/6p1/2R5 w - -|c1d1 f3f2 d3e2 g2g1q|1120|pr
02ejp|8/8/1kN3R1/6Bp/b3pp1P/2K2P2/6r1/8 b - -|a4c6 g5d8 b6b7 g6g2|1121|da
02uft|r1b1k1r1/ppp2p1p/2q2B2/2b1Pn2/1PP1K2N/8/P5PP/R2Q1B1R w q -|e4f4 c5e3|1121|m1
075kl|8/p6p/1p1k4/1P1pppP1/N6P/5N2/3K1Pn1/8 w - -|d2d3 e5e4 d3d4 e4f3|1121|eg fk
08cL0|4Q3/7k/P7/7N/8/1nb3P1/3r4/2K5 w - -|c1b1 d2b2|1121|m1
0BO33|7k/7p/5r1P/6R1/8/1P2p3/2P5/1K6 w - -|g5g1 e3e2 g1e1 f6f1 b1c1 f1e1|1122|pn eg
0GhM8|8/5p2/6p1/7p/1Q3P2/6PP/2pk1PK1/3q4 b - -|d2e2 b4e4 e2d2 e4e3|1122|eg m2
05T09|r1b2rk1/1pp1nppp/pq6/7Q/P3N3/2P5/1PB2PPP/R4RK1 b - -|b6g6 e4f6 g7f6 c2g6|1123|da
0XRts|8/6Qp/5Pk1/2p5/1p3b2/1P1q3p/1P2rP2/4BK2 b - -|g6f5 g7h7 f5f6 h7d3|1123|sk
12cS6|8/5ppk/4p2p/P3P3/4b3/2Q1P1P1/1p4r1/R4K2 w - -|a1b1 e4b1 f1g2 b1e4 g2f1 b2b1q|1123|pr
01LPz|8/p6k/2pr2p1/4Np1p/4n2P/2n1P1P1/P4PB1/2R3K1 w - -|g2e4 c3e2 g1g2 e2c1|1124|fk
03726|r3q2k/6b1/p5pp/1nQ1Nr2/5P2/2P5/PP4PP/R3R1K1 b - -|a8c8 e5g6 e8g6 c5c8|1124|df
09M1j|8/8/8/8/6Kp/8/5k1P/8 b - -|f2g2 h2h3 g2f2 g4h4 f2f3 h4g5|1124|eg
0CzTi|6rk/1Q3Rpp/p2p4/2pPpN2/2P1n3/P7/5PPP/4qBK1 w - -|f7g7 e1f2 g1h1 f2f1|1124|df fk m2
0EKJl|1rbqkbnr/pp2p3/3p1p2/1NpPnNBp/Q1P1P1p1/3B4/PP3PPP/R4RK1 b k -|a7a6 b5d6|1125|da m1
0Mmnz|1k1r4/4q1p1/1Q5p/3p4/8/6P1/P7/2KRr3 b - -|e7b7 b6d8 b7c8 d8c8 b8c8 d1e1|1125|hg
00zNz|r1bqk2r/pp1np1bp/2p3p1/3pNB2/3P1B2/4P3/PPP2PPP/R2QK2R b KQkq -|g6f5 d1h5 e8f8 h5f7|1126|m2
01Y2F|r3kb1r/pp1q1ppp/4p3/4Pn2/3pN3/2P4P/PP3RP1/R1BQ2K1 w kq -|f2f5 e6f5 e4d6 f8d6|1126|hg
0R2L1|4Q3/5p2/7p/4k3/8/6PK/pq3P2/8 b - -|e5f6 e8h8 f6e7 h8b2 a2a1q b2a1|1126|sk eg
0MkVe|r1b2rk1/pp3ppp/2nb1n2/2pqp3/8/1PP2N1P/P2PBPP1/RNBQR1K1 b - -|f8e8 e2c4 d5c4 b3c4|1127|tr
0nv4Y|2r2rk1/pp3ppp/8/2qpR3/8/5Q2/PP3PPP/1K1R4 w - -|e5d5 c5c2 b1a1 c2c1 d1c1 c8c1|1127|br
00Aas|3r1rk1/1p2q1pp/5p2/8/1P1n4/6Q1/PPbB1PPP/R2B1RK1 w - -|d1c2 d4e2 g1h1 e2g3 f2g3 d8d2|1128|fk
043Nu|2r1k2r/5q2/1ppQ2n1/4p3/4P1p1/2P2pP1/PP1N3P/R4R1K b k -|h8h2 h1h2 c8d8 d6c6|1128|hg
05Pkx|r2k3r/pp1n2p1/3bpnBp/2qp4/5BPP/P1N1P3/1PP2P2/R2Q1RK1 w - -|d1d4 c5d4 e3d4 d6f4|1128|df
06nQr|8/1R5p/6k1/2p2p2/2Pb2p1/R4KP1/7P/4r3 w - -|f3g2 e1g1|1128|m1
0BAKu|4r1k1/5ppp/p3rn2/1p3q2/1P1B1P2/P5Q1/6PP/1R2R2K w - -|e1e6 f5b1 g3e1 b1e1 e6e1 e8e1|1128|hg
0fLNG|6k1/1Qp2pp1/P4n1p/4p3/4P3/2N1qP2/1Pr3PP/R6K w - -|a6a7 c2c1 a1c1 e3c1 c3d1 c1d1|1128|br
00AB1|8/7Q/3p1kp1/1p6/2b5/2P4P/5PPK/4q3 b - -|e1c3 h7h8 f6e6 h8c3|1129|sk
078nJ|8/pb2kr2/1p2pNnb/3pPr1p/2pP1P1P/2P2RP1/PP1N4/K5R1 b - -|g6f8 f6g8 e7d7 g8h6|1129|fk
08SfA|6k1/pb3ppp/3qp3/2p5/2R1P3/4BP1P/PP3QPK/3r4 w - -|f2g3 d1h1 h2h1 d6g3|1129|df
0ESMd|r4rk1/1p3p2/p5P1/3q1p2/7Q/3B4/P1P5/5RK1 b - -|f7g6 d3c4 d5c4 h4c4|1129|pn
0I1RZ|2Br2k1/2R2p1p/P5p1/8/3r4/7P/2K5/8 b - -|d8c8 c7c8 g8g7 a6a7|1129|eg hg
00jPw|r3r1k1/ppp2p2/1b5Q/3PP2n/2B3bq/2N5/PP4PP/R4R1K w - -|f1f7 h5g3|1130|pn m1
04I5l|5k2/5bp1/7p/p2r4/2KB4/1PP1R1P1/P6P/8 w - -|e3f3 d5f5 c4d3 f5f3|1130|da
04dug|3r4/Rpkqb3/2pp1pp1/1p2p3/4P2r/2NP1PRP/1PP4K/Q7 b - -|d8h8 a1a5 c7c8 a7a8|1130|m2
0FeYA|8/8/8/1k3p2/pr6/2R2KPP/8/8 w - -|h3h4 b4b3 c3b3 a4b3 h4h5 b3b2|1130|eg
0WXhY|r5k1/pp5p/2prpbp1/2R5/4P3/5P2/PPP3PP/2K2B1R w - -|e4e5 f6g5 f3f4 g5f4 c1b1 d6d1|1130|br
0fQGn|r2q1rk1/pp3pbp/2npbNp1/2p1p3/4P3/2PP2Q1/PP2BPPP/RNB1K2R b KQ -|d8f6 c1g5 f6d8 g5d8|1130|tr
0C6Em|3r2k1/1pb2bp1/p6p/2P1p3/1P2n3/P3B1PP/2Q2P2/6K1 w - -|c2e4 d8d1 g1g2 f7d5 e4d5 d1d5|1131|pn
0GcoL|2r1r1k1/1p3ppp/p7/3p1pq1/3n4/P1P2QPP/1P2NP2/R3K2R w KQ -|c3d4 c8c1 a1c1 g5c1|1131|pn m2
0j52o|2Qb3R/5k2/4p3/1pN5/1P5p/3KP3/6p1/2r5 w - -|c8d8 c1d1 d3e2 d1d8 h8d8 g2g1q|1131|pr
1HizW|1r1q1rk1/1p3pp1/p1pp1nnp/2b1p3/4P3/P2P1Q1P/BPP2PPN/R1B2R1K w - -|f3f5 g6h4 f5g4 f6g4|1131|tr
00Af3|8/8/2B2p1p/P4Pp1/3p1kP1/1b1Pb2P/8/4K3 b - -|f4g3 a5a6 b3c4 a6a7|1132|eg
0Ez7t|4q1k1/p4ppp/3r4/8/2P5/NPPn1QPP/P7/R4K2 w - -|a3c2 d6f6 f3f6 g7f6|1132|pn
0Nt6L|1n3r2/2k5/p1P1bpp1/Ppn1p2p/1N2P2P/2P2P2/2K1B1P1/3R1N2 w - -|f1e3 e6b3 c2b2 b3d1 e3d5 c7d6|1132|sk
01q3y|rnb2r2/ppp2B1k/3p3p/2b4Q/4P3/3P4/PP1NKPPP/q7 b - -|a1b2 h5g6 h7h8 g6h6|1133|df m2
0LIKw|6k1/6pp/p1Np4/2p3Bn/4P1b1/7r/PPP2qPP/R1Q4K w - -|c1f1 h5g3|1133|pn m1
02YZr|1bK5/pP3p2/B7/1P4p1/6k1/7p/8/8 b - -|h3h2 c8b8 h2h1q b8a7 h1d1 b7b8q|1134|eg pr
04ntl|5q2/3Q2kp/3p4/p3b1N1/1p2P3/3K4/6rP/8 b - -|g7f6 g5h7 f6g6 h7f8|1134|fk
07lMV|2R5/5kpp/2K5/8/1P6/p1p4P/8/8 w - -|c6b5 a3a2 c8c3 a2a1q|1134|eg pr
0BRsf|8/1k3pb1/3p4/Pb1p3p/1N1P1P2/4B1P1/6K1/8 w - -|b4d5 b5c6 g2h3 c6d5|1134|pn
05Htz|4n1k1/2r2p1p/b2p2p1/3Pp3/1P2P3/1p3NNP/1P3PP1/2R4K w - -|g3e2 a6e2 c1c7 e8c7|1135|hg
0NqwM|2k3rr/ppp2p2/3q4/4N1pp/5Bn1/P1QP4/1P3PPP/3R1RK1 w - -|e5f7 d6f4 g2g3 f4f7|1135|hg
0UkMz|3r1rk1/pp3ppp/2bbp3/8/4PP2/P1NBR3/1PQ3Pq/3R1K2 b - -|d6f4 e3h3 h2h3 g2h3|1135|tr
041KE|r4r1k/2q3pp/p1p5/1p2b3/3NP2n/PQ3p1P/1P3PP1/2BR1RK1 w - -|d4e6 e5h2 g1h1 f3g2|1136|m2
0plgD|8/8/5n1P/6K1/5B2/3p4/2k5/8 b - -|f6h7 g5g6 d3d2 f4d2|1136|dm
01WoU|6k1/1p4pp/p3r3/2b1r3/5N2/2P5/PP2n1PP/2B1RR1K w - -|f4e6 e2g3 h2g3 e5h5|1137|m2
0DG5n|4rr2/ppk3p1/4bqQ1/4R1N1/8/8/P4PPP/3R2K1 w - -|e5e6 f6f2 g1h1 f2f1 d1f1 f8f1|1137|br
0GGcX|5r2/1R3pR1/1p2rP2/p2K1kP1/2P5/P7/8/8 w - -|a3a4 f8d8 b7d7 d8d7|1137|eg m2
035m4|4r3/5k2/6R1/5PP1/8/r4K2/4p3/4R3 w - -|f3g4 e8e4 g4h5 a3h3|1138|eg m2
0AfAr|6rk/1p2q1p1/4p1Rp/3p4/p2P1PQ1/4P2P/5PRK/r7 b - -|a4a3 g6h6 g7h6 g4g8|1138|da m2
0ae5r|8/8/8/8/2k2p1p/p2p1P1P/N2K4/8 w - -|d2c1 c4b3 c1d2 b3a2|1138|tr eg
01p5M|1r6/p1p2n2/1pk2Pp1/6r1/8/2N5/PPP4K/3R1R2 w - -|f1g1 b8h8|1139|m1
038TX|3r2k1/5ppp/brn1p3/2Q5/8/Rp1q1NB1/3N1PPP/1R4K1 w - -|c5b6 d3b1 d2b1 d8d1 f3e1 d1e1|1140|br fk
04jax|8/4k3/1p4K1/2p1pr2/2P3p1/pP4P1/P2R3P/8 b - -|e7e6 d2d6 e6d6 g6f5 e5e4 f5e4|1140|df eg
0FO97|rn2qk1r/p3b3/2ppBnQB/5p2/Np6/3P4/PPP3PP/R5K1 b - -|h8h6 g6h6|1140|hg m1
0MT0S|3rr2k/p6p/6RR/1ppp4/4P3/3K4/PPP4P/8 w - -|e4d5 d8d5 d3c3 e8e3|1140|eg m2
0k58d|5r1k/pp4pp/8/3p1q2/P2P4/1PP1Q3/6PP/4R1K1 w - -|e3e5 f5f2 g1h1 f2f1 e1f1 f8f1|1140|br
01GXf|r3k2r/pR2bppp/4p3/3N4/8/8/P4PPP/4R1K1 b kq -|e7f6 d5c7 e8f8 c7a8|1141|fk
04Z1t|r4rk1/5pp1/8/1pp1P2p/5Q1P/qN4P1/2P5/1K1R3R w - -|f4c1 a3a2|1141|m1
05Q61|5rk1/R1Q2pp1/p3p2p/1p6/r3P3/2PR1P2/PKP3qP/8 w - -|c7e7 a4a2 b2a2 g2c2|1141|df
02Nya|3k3r/ppp2Bb1/2nRQ2p/q5p1/5p2/8/PPP2BPP/3N2K1 b - -|c7d6 e6d6 d8c8 f7e6|1142|m2
0EsZA|r1b1k2r/1pqp1ppp/p3pn2/4n3/2PNP3/2PBB3/P1Q2PPP/R3K2R w KQkq -|e3f4 e5d3 c2d3 c7f4|1142|da
0IE5U|8/2RPk3/6p1/5p1p/1p1K3P/1P4r1/6P1/8 w - -|d4c4 g3c3 c4b4 c3c7 d7d8q e7d8|1142|sk eg
09aCO|r7/p1RR4/1p2r2p/2p3p1/5k2/5P2/PP3PKP/8 b - -|e6e2 d7f7 f4e5 c7e7 e5d4 e7e2|1143|sk eg
0AN5p|7k/7p/1n4p1/1P1rN3/1K3P2/8/8/1R6 b - -|d5d4 b4c5 d4f4 c5b6|1143|dm fk
0KmfW|8/1p4pp/1pk1Qp2/5P2/6P1/1P5q/1K6/8 b - -|c6b5 e6c4 b5a5 c4a4|1143|eg m2
0LVoD|7k/p4Q2/8/1p2p2P/1P4K1/5PP1/P3q3/8 w - -|h5h6 e2c4 f7c4 b5c4 g4f5 c4c3|1143|eg
04wRt|r5kr/pppb4/1P2pQ1p/6p1/1n6/q3P1B1/3KNPPP/3R1B1R w - -|g3e5 a3d3 d2c1 d3c2|1144|m2
05ROq|2rr2k1/5p2/pp2q1pp/2p5/P1pP4/2PQP1P1/R4PKP/1R6 w - -|d3e2 e6e4 f2f3 e4b1|1144|fk
07Syw|6k1/p4pp1/4p2p/8/P3Pq2/7B/3Q1P1n/4RK2 w - -|f1e2 f4f3|1144|m1
0AQCC|8/6R1/2p3kp/P1Pp1q2/3P4/3Q1P2/5K2/7q b - -|g6f6 g7f7 f6f7 d3f5|1144|df
0TwxL|rn2k2r/pp3ppp/4B3/q2np3/1b6/1Q3N2/PB3PPP/2R2K1R b kq -|f7e6 c1c8 e8e7 c8h8 a5b5 f1g1|1144|sk dm
17DwO|4Q2r/1bk5/5N2/p7/P2p4/B1P3R1/7p/7K w - -|g3g2 b7g2 h1g2 h2h1q|1144|df pr
0iXeQ|r5k1/pp2Rr1p/3p2p1/2p2q2/2PQ4/2N5/PP3PPP/4R1K1 w - -|d4d6 f5f2 g1h1 f2f1 e1f1 f7f1|1145|br
0GtEE|8/8/2p5/p3Bk2/1pP2Pb1/1P2PP1p/P1K3rR/8 w - -|c2d3 g2h2 e3e4 f5e6|1146|hg
0T5wh|r3kb1r/ppp2ppp/2p1b3/6q1/3PQ3/2P5/PP3PPP/RN2KB1R w KQkq -|f1c4 g5c1 e1e2 c1h1|1146|sk
0YWB4|7k/ppQ3pp/8/6P1/1P4K1/P1P2P2/7P/6q1 w - -|g4f4 g1h2 f4e3 h2c7|1146|sk eg
0rNqZ|6k1/6p1/PN2p2p/3p4/3n2P1/b6P/5PK1/8 b - -|a3c5 a6a7 c5b6 a7a8q|1146|pr
11o6D|r1bq1r2/1pp1bppk/p2p3p/4P3/2P2B2/1PN2RQ1/P1P3PP/R5K1 w - -|a1f1 e7h4 g3h4 d8h4|1146|tr
04qZR|8/p4q1k/1p1b4/1P3rpp/3P4/6P1/1B2Q2P/4R1K1 w - -|e2e6 f5f1 e1f1 f7e6|1147|df
08Am3|8/2p5/1p1bk3/3r4/6Q1/4K3/8/8 b - -|e6e5 g4e4 e5f6 e4d5|1147|df
08Zja|6rk/1b3p1Q/p1q2Pp1/1p1r4/3p1R2/P2B4/1PPR2PP/7K b - -|h8h7 f4h4 d5h5 h4h5|1147|pn m2
0Dem9|8/P6R/6p1/4P3/2PK1p2/r4Pk1/7p/8 b - -|g3f3 h7h3 f3g4 h3a3 h2h1q a7a8q|1147|sk eg pr
0JFtK|2qr4/5kpp/pp2pp2/8/1n2P3/1P4Q1/PB3PPP/5RK1 w - -|f1c1 c8c1 b2c1 d8d1|1147|br m2
0md9A|3r3k/p2P1Qpp/1p6/2p3P1/8/P4P1q/5b1P/3R3K b - -|f2g3 f7e8 d8e8 d7e8q|1147|pr br m2
0ntJ4|r1b2rk1/ppp2ppp/2n1p3/7n/1PBP3q/P1Q1PP2/6PP/R1B1K1NR w KQ -|g2g3 h5g3 h2g3 h4h1|1147|tr pn
16MUV|4r3/6k1/prq3pp/2p1p3/1pP1n3/1P4P1/P2Q1P1P/3RR1K1 w - -|e1e4 c6e4 d2d7 g7f8|1147|dm hg
198HP|3r4/P4p1k/3n2p1/7p/3R1P2/1P5P/7K/8 b - -|f7f6 d4d6 d8d6 a7a8q|1147|df pr
03KUd|1qr1k3/1p4rp/p1n1Q3/8/8/P5P1/1P3PP1/2RR2K1 b - -|g7e7 e6g8|1148|m1
05aa7|1rq1n1k1/2P1rpp1/1P4p1/8/8/4PQ2/5PPP/1RR3K1 b - -|b8b7 f3b7 c8b7 c7c8q|1148|pr
05bIJ|3r4/p2P3p/8/6Q1/2k1B2P/P7/1qp3PK/8 b - -|c2c1q g5d5 c4c3 d5d3|1148|m2
0AYeM|3k4/3b4/p2ppp2/Q7/1p2P3/5P2/PPq1r3/K2N2R1 b - -|c2c7 g1g8 d7e8 g8e8 d8e8 a5c7|1148|df
0oxex|r1bqk1nr/2ppb1pp/p1n2p2/1p2p2Q/B3P2N/8/PPPP1PPP/RNB2RK1 b kq -|g7g6 h4g6 h7g6 h5h8|1148|tr pn
1S0Rp|r2r2k1/p1n1ppbp/2pq2p1/8/1p3Pn1/1P2P1P1/P2PN2P/1RBQRBK1 w - -|h2h3 g4e3 d2e3 d6d1 e1d1 d8d1|1148|tr
03o4R|8/P2P4/4R3/3r2p1/r2k3p/4pB1P/8/4K3 b - -|d5d7 e6e4 d4c5 e4a4|1149|sk
10zlp|8/8/p5p1/1pk5/3R4/2p1n1P1/P6P/3R2K1 w - -|d1d3 c3c2 g1f2 c2c1q|1149|pr
01yqP|2k5/5p2/p1B2p2/8/2P1N1K1/3p2P1/PP6/5r2 w - -|c6a4 f6f5 g4h3 f5e4|1150|fk
06Unf|r2q1rk1/3bbpp1/p1p3n1/3Pp1p1/2p1Q3/2N2P2/PP2B2R/2K4R b - -|g5g4 h2h8 g6h8 e4h7|1150|m2
0BTSu|rn2kb1r/1b3ppp/p1p1pn2/qp2N3/3P4/1P2PN2/PB3PPP/R2QKB1R w KQkq -|d1d2 f8b4 a2a3 b4d2|1150|pn
0LeZV|3Q1r1k/2P3p1/b6p/P1p5/1p6/4NrPq/7P/4R1K1 b - -|f3e3 d8f8 h8h7 e1e3|1150|hg
0bhaa|4r2k/p6P/8/8/2R5/5bp1/P2p1N2/1R4K1 w - -|c4d4 e8e1 b1e1 d2e1q|1150|pr m2
00n3G|1k4r1/7p/1p4r1/pPp1qp2/P1Pp1R2/3Q2NP/2P4K/5R2 w - -|f1f3 g6g3 f3g3 e5f4|1151|df pn
05UHr|5rbk/p5b1/1p3NQp/4p3/2PnP3/3P4/PP4PP/5RK1 w - -|f6g8 d4e2 g1h1 f8f1|1151|df br m2
0IGp2|r4rk1/5Rpp/p7/1p6/8/5Q2/q5PP/5R1K b - -|f8f7 f3a8 f7f8 a8f8|1152|hg m2
0Y1ul|r2q1r1k/pp5p/1n3p2/2p3p1/3bN1R1/3Q3P/PP3PP1/R1B3K1 b - -|d4f2 e4f2 d8d3 f2d3|1152|hg
06sek|3rr1k1/pppb1ppp/8/8/4p2N/2BP3P/PPP2PP1/R4KR1 w - -|d3e4 d7b5 f1e1 e8e4|1153|m2
09Sj8|4r1k1/R1Q5/5pK1/P2p4/4p2p/P3P2P/6q1/8 w - -|g6h6 g2g5|1153|m1
09a7a|r2q1rk1/pp2ppb1/3pb1pB/8/2B1P3/2N5/PP1Q2PP/R4RK1 b - -|e6c4 h6g7 g8g7 d2d4 e7e5 d4c4|1153|df fk
0ImbL|8/5p2/2kP3p/p1P5/1r3p2/2K5/7P/R7 b - -|c6c5 a1a5 c5d6 c3b4|1153|df eg
0KCrx|5rk1/4Qpbp/4p1p1/3bP3/3P1PPn/4B1rN/7P/1R1N1R1K w - -|f1f3 d5f3|1153|hg m1
02IJi|3r2k1/p6p/1p1q2p1/3P1p2/8/3Q2PP/P4P2/4R1K1 b - -|d6d5 e1e8 d8e8 d3d5|1154|df
02WQZ|5rk1/3P1pbp/q3p1p1/r2p4/1Q3P2/N1P1B3/PP4PP/R5K1 b - -|a5a4 b4f8 g7f8 d7d8q|1154|pr
02lQd|8/p1B5/1pn3k1/2p4p/3b3K/5P2/P7/3R4 w - -|d1e1 d4f2 c7g3 f2e1|1154|fk
0Pma7|4r1k1/pp5p/6pB/2P5/1P6/4nRKP/P1p3P1/8 w - -|h6e3 e8e3 f3e3 c2c1q|1155|pr
03pfK|1r3rk1/5ppp/p1bp4/q2Np1b1/4P3/6Q1/PPP2PPP/R5KR b - -|g5h6 d5e7 g8h8 e7c6 a5a4 c6b8|1156|fk
04Xuc|5k2/2p2p2/1p6/1P3pQ1/3Np1n1/2P1P1P1/3q1PK1/8 w - -|g5f5 g4e3 g2h3 e3f5|1156|pn
09bLP|4r1k1/1p4p1/p6p/3p4/3Pq2P/4P3/PP3QP1/4R1K1 w - -|f2f4 e4f4 e3f4 e8e1|1156|da
0AP8C|2r3k1/5p1p/6p1/ppP5/8/q3P1P1/P1Q2P1P/3R2K1 b - -|a3c5 d1d8 c8d8 c2c5|1156|df
0TcUR|8/2kP4/5KR1/5b2/8/8/8/8 b - -|f5g6 f6e7 c7c6 d7d8q|1156|eg pr
0WoKt|6kR/p1r1p3/1p4p1/4n3/4P3/3P4/PP2Br2/1K5R b - -|g8g7 h1h7 g7f6 h8f8 f6g5 f8f2|1156|sk
0eRgL|7k/6pp/1P1B4/8/3r1p2/6bP/P3p1P1/1R5K w - -|b6b7 d4d1 b1d1 e2d1q|1156|pr fk m2
01NfS|r3k2r/pp2bppp/2pQ4/2Bn4/6P1/3P4/PPP4P/1K2R1Nq b kq -|a8d8 e1e7 d5e7 d6e7|1157|m2
07ohA|1rbqk1nr/1p1p1ppp/p1n1p3/8/1b1NPB2/2N3P1/PPP2PBP/R2QK2R b KQk -|e6e5 d4c6 b7c6 f4e5|1157|df
0A4K2|r5k1/1p6/p1p1p1bq/1PPp1p2/P2P3r/2N1PB2/4K1P1/2RQ1R2 w - -|e2d2 h4d4 d2e2 d4d1|1157|sk pn
02vTI|2k3r1/2p2pq1/p3p3/3p4/1PnP1P2/P1N1P3/4QKP1/R4R2 w - -|f1g1 g7g3 f2f1 c4e3 e2e3 g3e3|1158|df
06UPO|rnb1k2r/ppp2ppp/7n/2b1N2Q/2BqpP2/8/PPPP2PP/RNB1K2R w KQkq -|e5f7 d4f2 e1d1 c8g4 h5g4 h6g4|1158|fk
0Cyrz|6k1/p6p/bp2q1p1/2p1Pp2/2P2P2/P1Q5/6PP/3B2K1 b - -|e6c4 d1b3 c4f7 b3f7|1158|pn
0F2Ck|2bkr3/1p1p1ppp/pN6/8/3nn3/8/PPP1BPPP/R3K2R w - -|e1f1 e4d2 f1e1 e8e2|1159|da
0vbJS|8/8/8/1p6/1P6/PNK5/2p5/3k4 w - -|a3a4 b5a4 b3d4 c2c1q|1159|eg pr
1K1Fv|8/8/3R3p/p5p1/4R1P1/8/3rp1KP/3k4 w - -|e4d4 e2e1q d4d2 e1d2 d6d2 d1d2|1159|da pr
02W8D|7R/8/8/p7/PpK4p/1P6/5bk1/8 w - -|h8h4 f2h4 c4b5 h4d8|1160|dm hg
02wWR|rn2r3/pbppk1pp/1p6/2b1N3/3p1B2/5N2/PPP2PPP/4RRK1 b - -|e7d8 e5f7 d8c8 e1e8|1160|df da m2
02zar|r1bk1r2/pppp2pp/8/2PNnq2/5Q2/8/PPP3PP/R1B1R1K1 w - -|f4e5 f5f2 g1h1 f2f1 e1f1 f8f1|1160|br
04MdN|r1b1r1k1/pp2qp1p/2n1p1pQ/3p3N/3P4/2PB4/P4PPP/R4RK1 b - -|e7f8 h5f6 g8h8 h6h7|1160|fk m2
051P5|1r6/4Qp1k/6pp/8/3b4/Pb1q1NP1/5PBP/5RK1 w - -|e7d6 d4f2 f1f2 d3d6|1160|da
0DZiK|3r2k1/ppR2pp1/3q3p/3pr3/3N4/4P3/P1Q2P2/3K3R w - -|d4f5 e5f5 c2f5 d6c7|1160|df
0PCUg|rR3bk1/5p1p/4p1pB/4p3/5n2/8/q4PPP/1R2QK2 b - -|a8b8 b1b8 a2a6 f1g1|1160|dm pn
0XNHx|1k4r1/pp2b1q1/3p4/2pb4/6n1/1P5Q/PBPP1RBP/R6K w - -|b2g7 g4f2 h1g1 f2h3|1160|hg fk
1llOL|rnbq1rk1/pp2ppbp/4n1p1/2P5/2P5/3B1N1P/PP3PP1/RNBQ1RK1 w - -|c1e3 g7b2 d1c2 b2a1|1160|tr
014vH|4k3/pp3p1Q/1q2pP2/3p4/3P4/bP3NN1/r1n3PP/5RK1 w - -|f3e5 b6d4 g1h1 d4e5|1161|fk
03vEG|8/6p1/1q2p2p/3kP3/1nR4Q/7P/r4PP1/6K1 b - -|b4c6 h4e4|1161|m1
0AdIN|2k5/2p4p/1p6/p5b1/2P5/2Bb1NP1/PP4r1/3K1R2 w - -|f1e1 d3c2|1161|m1
0KG2p|r3r1k1/p4ppp/1qp2n2/3p4/6b1/PBNP4/1PPQ1bPP/R1B1R1K1 w - -|d2f2 e8e1|1161|pn m1
16qkV|8/P2k1p2/4p1p1/4P2p/2p2P2/8/2p3PP/Q2q3K w - -|a1d1 c2d1q|1161|eg pr br m1
03xmY|1RQ2bk1/7p/3p1rp1/2p5/P1P1p3/8/q4PPP/1R4K1 w - -|c8c6 a2f2 g1h1 f2f1 b1f1 f6f1|1162|br
0Cvn8|r2q1rk1/pp1n2pp/2pbp3/3pNp2/2PPn3/1P2P1P1/PB3P1P/R2QKB1R b KQ -|d8f6 e5d7 d6b4 e1e2|1162|dm hg fk
0K3EL|4R3/1pk1P1p1/2p3p1/4n3/1PB2b2/p4r1P/P1P5/1K2B3 b - -|e5c4 e8c8 c7c8 e7e8q|1162|df pr
0bw7C|8/ppp4P/4kb2/4p3/4P3/6PK/PPr5/5R2 b - -|c2b2 f1f6 e6f6 h7h8q|1162|df pr
0i84F|r3b1kN/p5pp/2n1R3/q2pP3/8/5Q2/P2bB1PP/2B2K2 b - -|d2c1 e6e8 a8e8 f3f7 g8h8 f7e8|1162|df br fk
001xl|8/4R1k1/p5pp/3B4/5q2/8/5P1P/6K1 b - -|g7f6 e7f7 f6e5 f7f4|1163|sk
00Ta0|4k3/1R6/6p1/4Np1p/7P/2r3PK/5b2/8 w - -|e5g6 c3g3 h3h2 g3g6|1163|fk
02m0s|8/p3kpp1/8/3R1r2/8/4P1Q1/PPr4n/5K1R w - -|f1g1 f5f1|1163|m1
06grE|6r1/1r1pkp1p/p1N1p1qp/4P3/8/6PP/P2Q1P2/3R2K1 b - -|d7c6 d2d6 e7e8 d6d8|1163|m2
0Fot7|3r2k1/pq4pp/1p3pn1/8/6Q1/BP3PP1/P6P/4R1K1 b - -|b7a6 g4e6 g8h8 e6e8 g6f8 e8d8|1163|pn
0MqY4|Rr5r/1pp1k3/4n1p1/2P3Pp/4q3/4B3/3Q2PP/1R4K1 w - -|a8b8 e4b1 d2c1 b1c1 e3c1 h8b8|1163|hg
0mQTt|1k5r/ppp5/3p4/6n1/3P4/2P3K1/PP3P2/6R1 b - -|g5h3 g1h1 h8g8 g3h3 g8h8 h3g2|1163|dm
01xk5|r3k2r/pp1n1pp1/4p3/3pPnPp/2pP1Q1P/2B2N2/qPPK1P2/3R3R b kq -|g7g6 d1a1 a2a1 h1a1|1164|tr
0INnm|8/8/4P1p1/4P2k/7p/4Q2P/4p1PK/4q3 w - -|e6e7 e1g3 e3g3 h4g3 h2g3 e2e1q|1164|df eg pr
0TQTy|r1bq3r/1p1k1p2/8/p3pP1p/4B1n1/2PPB1Q1/P1P3P1/R3K2R w KQ -|h1h5 h8h5 g3g4 h5h1 e1d2 h1a1|1164|sk
279ot|8/1p1k1p1p/1r2p3/pP1p4/P1P5/8/3R1PPP/6K1 b - -|b6d6 c4c5 d6c6 b5c6|1164|tr eg
02Zr8|2k5/p1p2ppp/2R5/8/8/6Pb/PPQ1qb1P/R5K1 w - -|g1h1 e2f3|1165|m1
0CqZj|4Q1k1/6pp/p3p1B1/1p1b4/2pN2q1/6P1/P4r1P/4R1K1 b - -|f2f8 g6f7 g8h8 e8f8|1165|df m2
0F6Kd|8/7p/6p1/5b2/BR6/6Kr/PP1k4/8 w - -|g3f4 h3h4 f4g5 h4b4|1165|sk
0PT3g|7k/5Qpp/8/2p5/8/4q3/PPKr3P/5R2 w - -|c2b1 e3d3 b1a1 d2d1 f1d1 d3d1|1165|br
02qUN|7r/ppp1k1p1/7p/4N3/8/2P5/P1P2PbP/2KR4 b - -|g2h3 e5g6 e7f6 g6h8|1166|fk
04yLX|6k1/5pp1/5q1p/2p2P2/1p1r4/1P3Q1P/2P1RKP1/8 b - -|d4d1 e2e8 g8h7 f3d1|1166|da
07CoK|5k1r/1p1n1pp1/p2q1n1p/2pp4/P2P4/5N2/1PPB1PPP/R3Q1K1 b - -|c5c4 d2b4 d6b4 e1b4|1166|pn
0YGAI|8/4Qbk1/2p3r1/2Pp2P1/5K2/8/8/8 w - -|f4e5 g6e6 e7e6 f7e6 e5e6 d5d4|1166|dm fk
0v1KL|r2qkbnr/1b3ppp/p1p1p3/3pN3/2pP4/2N1PQ2/PPP2PPP/R1B2RK1 b kq -|f7f6 f3h5 g7g6 e5g6 h7g6 h5h8|1166|tr
03XdS|4rk2/ppp2p1p/2qp4/8/8/3K4/PPPP1Q1P/R1B3N1 w - -|c2c3 c6e4|1167|m1
05Zwg|2rqr1k1/1b1nbp2/pp1ppn1Q/6N1/2PP4/2NB3P/PP3PP1/R3R1K1 b - -|e7f8 d3h7 f6h7 h6h7|1167|m2
07iic|8/1pk2p2/2p1p3/8/4P1q1/Q4N1p/PPP3r1/5R1K w - -|f1g1 g2g1 f3g1 g4g2|1167|m2
0KrR4|8/8/p1Q5/P1P1p1k1/4P3/6p1/6PK/2q5 w - -|h2g3 c1f4 g3h3 f4h4|1167|eg m2
0VklY|2r1b2q/1p3p2/p1p1pkN1/8/3P4/P5Q1/1P3P1P/2R4K b - -|f7g6 g3e5 f6f7 e5h8|1167|sk
0VoW4|3r3k/p5p1/Pp2qr2/4p3/2N1B3/1p1PbPPp/1Pn1P2K/1R3Q1R w - -|f1h3 f6h6 h2g2 h6h3|1167|dm pn
00sw5|3r2k1/1p3pp1/pq1b3p/3P4/P7/3Q1N2/1r3PPP/R2R2K1 w - -|a1b1 b6f2 g1h1 f2g2|1168|m2
02GkM|1r1qkb1r/1p3ppp/4b3/p2pP3/P7/1Q6/1P3PPP/RNB2RK1 w k -|b1c3 d5d4 b3b5 e6d7 b5d3 d4c3|1168|dm
03U7I|5r1k/r2n1p1p/p2pb1p1/1p6/3qP1N1/P2B1Q2/1P4PP/R4R1K b - -|d7e5 f3f6 h8g8 g4h6|1168|m2
04GBX|1qkr3r/1p4Rp/4p3/Q2p4/1P2P3/P7/5nK1/8 b - -|h8g8 a5c5 b8c7 c5c7|1168|fk m2
04jF9|8/p3r3/3kp1Q1/3PN3/8/4q3/1P1R2P1/7K b - -|e3d2 e5c4 d6d5 c4d2|1168|pn fk
07c5j|5r1k/p7/2pp2Q1/2p5/P2qP3/1P1P4/2P2r1P/6RK b - -|f2f7 g6h6 f7h7 h6f8|1168|df m2
08y3P|8/1p2kpp1/p5r1/2p1P2p/P1B2K2/2P5/1P1R2P1/8 w - -|g2g3 g6g4 f4e3 g4c4|1168|sk
0OvME|8/4B2p/1Pb4K/5p2/p1k1p2P/R2r2P1/8/8 w - -|a3a4 c6a4 b6b7 d3b3 b7b8q b3b8|1168|hg
0YZpE|6r1/3n3k/1prp1R2/p3B3/2PpP2p/P2P3P/8/3R3K w - -|f6d6 d7e5 d6c6 e5c6|1168|hg
0bHNs|r5kr/pp3ppp/2p5/3q4/8/4Q3/PPK2PPP/4R2R b - -|g8f8 e3e7 f8g8 e7e8 a8e8 e1e8|1168|br
01nyk|8/1k6/1P2p1p1/2KpP3/7P/8/8/8 w - -|c5d6 d5d4 d6e6 d4d3|1169|eg
03xsk|3r1rk1/pp1q4/6Q1/3p1R2/2p1p3/P1P5/KP6/8 b - -|g8h8 f5h5 d7h7 h5h7|1169|m2
07YH3|7k/p4p1p/4rp2/4q3/2Q5/1P6/P4PPP/3R1K2 w - -|c4d4 e5e2 f1g1 e2e1 d1e1 e6e1|1169|br
08FPd|Qn6/p5b1/3pp1k1/7p/3PN3/4B3/PPPNK1p1/q7 w - -|d2f3 a1f1 e2d2 f1f3|1169|df
0JUbQ|8/4RPp1/5r1k/7p/8/6K1/8/8 b - -|g7g5 e7e6 f6e6 f7f8q|1169|df pn eg pr
0RDAZ|8/2b4p/2Pk4/PK6/8/7P/8/8 b - -|h7h5 a5a6 c7b8 b5b6|1169|dm eg
0240A|3b4/3P1k2/2pB4/1p1b2p1/2pK2B1/2P5/P4P2/8 w - -|d4e5 d8f6 e5f5 d5e6 f5e4 e6g4|1170|sk df eg
0DdGz|8/p4ppk/1p6/3R2P1/1P2n3/3R4/P3Nq2/3K4 b - -|e4g5 d5g5 f2f1 d1d2|1170|hg
0JDDi|2kr2nr/ppn2pp1/2pb1P2/3p3p/3P4/3BBQPq/PPP4P/RN2R1K1 b - -|c7e6 d3f5 h3f5 f3f5|1170|tr
0Wwvr|4r2k/P4pp1/1Qp4p/8/1P6/4B3/1q3PPP/R5K1 w - -|e3d4 b2a1 d4a1 e8e1|1170|br m2
1PGoM|r3kb1r/ppqn3p/2p1p1P1/3pN2Q/3P1P2/2N1P2P/PP1B4/n2K3R b kq -|d7f6 g6g7 f6h5 g7h8q|1170|da pr
1kpAo|r2qk2r/pp2bpp1/4b2p/3p4/3Q1B2/6P1/PP2PPBP/2R2RK1 w kq -|d4g7 e7f6 g7h8 f6h8|1170|tr
01w3s|r4r1k/ppp1q1pp/6N1/5Q2/2B5/2P5/P1P2PPP/2KR4 b - -|h7g6 f5h3 e7h4 h3h4|1171|m2
0aMIF|5k2/pppbrp2/3p3Q/3P4/8/P2B2R1/1q4P1/6K1 b - -|f8e8 g3g8|1171|br m1
2441s|5k1r/pp1b4/q3p2p/3p1ppQ/2pP4/P3PP2/2P3PP/R4RK1 w - -|h2h4 d7e8 h5e8 f8e8|1171|tr
054x7|r2n4/pbp1N2k/1p2p2p/8/4P3/3B2R1/PPP5/1K6 b - -|h7h8 g3g8 h8h7 e4e5 b7e4 d3e4|1172|da
09vCl|2r5/4k3/1R6/4p1R1/1p4n1/2p5/P6P/6K1 w - -|g5g4 c3c2 g4g7 e7f8 g7c7 c8c7|1172|dm eg
0AhkX|4R3/pp3Qpk/2p4p/4q3/8/6r1/PPP3P1/7K b - -|e5f6 f7g8 h7g6 e8e6|1172|pn
0Fchb|3r2k1/5ppp/1N2p3/8/3n4/1P5P/2R2PP1/6K1 w - -|c2d2 d4f3 g2f3 d8d2|1172|da
1mKXG|r4rk1/1pp2pp1/p2p1n1p/P2Pp3/1PQ3Pq/2P4P/3N1PK1/R4R2 b - -|a8c8 d2f3 h4h3 g2h3|1172|tr
01mxD|rn3rk1/p1b2ppp/1p1qp3/3p2n1/1P1P4/PN1QPN2/5PPP/R3BRK1 w - -|b4b5 g5f3 g2f3 d6h2|1173|m2
01uSL|q7/5pkp/1n2pnp1/2p1p3/1p6/1P1PNN1P/2PQ1PP1/6K1 w - -|f3e5 a8a1 e3f1 a1e5|1173|fk
05nsE|r4rk1/ppn3p1/1np1p1B1/4p3/2PP1q2/1P4R1/PB4PP/R2Q2K1 w - -|d1h5 f4f2 g1h1 f2f1 a1f1 f8f1|1173|br fk
08qo3|2k2r1r/pppqnQ1p/3p4/8/4PN2/7P/PPP2PP1/2KR3R w - -|f7e6 f8f4 e6d7 c8d7|1173|hg
0XIUw|r4bk1/ppp3pp/3pp3/4n3/3PP1P1/4B1Nq/PPP2Q2/5RK1 b - -|e5g4 f2f7 g8h8 f7f8 a8f8 f1f8|1173|df br
0ZUns|r5k1/1p4bp/p2p1q2/2p2p2/3p1Q2/3P2B1/PPP3PP/R5K1 b - -|a8d8 g3h4 f6f8 h4d8|1173|sk
0fpdd|8/8/7P/2P2pk1/1P6/6PK/r5B1/5n2 b - -|f1e3 h6h7 a2g2 h7h8q|1173|pr
0lwzF|1R6/8/8/5p2/8/pp2R3/1kb4K/8 w - -|h2g3 a3a2 g3f4 a2a1q|1173|pr
065js|r4rk1/1Q1ppp2/p5pp/qp6/6PP/2b1BP2/P1P5/2KR1B1R w - -|b7d5 a5a3 c1b1 a3b2|1174|m2
06Srr|8/R3Np2/p5p1/7p/1P5P/5k2/r7/5K2 w - -|e7d5 a2a1|1174|m1
0CbHs|2rq2k1/p4pp1/5n1p/2R5/P2P4/5Q2/3N1PPP/6K1 w - -|h2h3 c8c5 d4c5 d8d2 f3a8 g8h7|1174|dm
01M89|8/2p5/1p2B3/p7/5r2/P4pN1/1PP4k/1K4R1 w - -|g3e2 f3e2 g1e1 f4f1 b1c1 f1e1|1175|pn hg
07djI|r2q1rk1/pp4p1/1bp4p/3pPPn1/3P4/3Q1NBP/PP3P2/R3R1K1 w - -|g3h4 g5f3 d3f3 d8h4|1176|da
0Ax6K|rn1qk2r/6p1/2pbp2p/4Np1Q/3Pn3/4B3/PP3PPP/R4RK1 b kq -|e8e7 h5f7|1176|m1
0OqGQ|1Q2b1k1/5ppp/2p1p3/2b1N3/P1PNPP2/2qPn3/6PP/6K1 b - -|c3d4 b8e8 c5f8 e8f7 g8h8 f7f8|1176|df hg
1pMp3|5rk1/p4pp1/4p2p/1p1p4/2rP4/P1P3P1/qPQ2P1P/1RR3K1 b - -|f8c8 b1a1 a2a1 c1a1|1176|tr
07lZC|6k1/5p2/8/1B4P1/P5q1/8/5R2/5K2 b - -|g4g5 f2g2 g5g2 f1g2|1177|pn
0AUSe|1b3rk1/pp3ppp/8/6r1/2R3N1/1P3P2/P4P1P/6RK b - -|g5f5 g4h6 g8h8 h6f5|1177|pn
0iKTE|1k1r1b2/pp3pp1/5qp1/QP1p3r/3pP2P/3P2P1/P4PB1/2R1KR2 b - -|h5e5 a5c7 b8a8 c7c8 d8c8 c1c8|1177|br
00fwM|Qn1qk2r/p4ppp/2p5/2bn4/4pPb1/2N5/PPPP2PP/R1B1KBNR w KQk -|h2h3 d8h4 g2g3 h4g3|1178|m2
00u3h|8/2p2rkp/1p4p1/p2PQ3/2P3P1/1P1q1B1P/P1n3K1/8 b - -|g7h6 g4g5|1178|m1
04fJP|r5k1/4bppp/ppN1b3/2pr4/4N3/P3R3/1P3PPP/4R1K1 b - -|e7f6 e4f6 g7f6 c6e7 g8f8 e7d5|1178|fk
05HkP|8/p7/1p6/3K4/8/P1P5/1P1k4/8 w - -|b2b4 d2c3 d5c6 c3b3 b4b5 b3a3|1178|eg
0GmhA|4r3/4P1pk/1p4bp/p1p2p2/5K2/1BP5/PP4r1/4RRB1 w - -|b3a4 g2g4 f4f3 g4a4|1178|sk
0I1IS|r5k1/1pp3pp/p2p4/5N2/4p3/P1P4P/1P1q2P1/5QK1 b - -|a8f8 f5e7 g8h8 f1f8|1178|df da m2
0JSY8|8/6R1/8/3K4/rp3k1p/7P/8/8 b - -|b4b3 g7g4 f4e3 g4a4|1178|sk eg
0NDFz|1k5r/pp2pp2/6p1/3Pp1q1/4Pb1r/2N2Q1B/PP3PP1/R4RK1 w - -|c3e2 h4h3 f3h3 h8h3|1178|tr pn
0s3zG|8/p2k4/4R3/2pP4/2P5/1P4K1/1r2p1P1/8 w - -|e6e3 b2b3 e3b3 e2e1q|1178|df pn eg pr
00Hut|r4rk1/4p1bp/3p2p1/q1pP1P2/4QP2/4B3/1p5P/1BKR3R w - -|c1c2 a5c3|1179|m1
0BYqL|r2k1r2/1p4pQ/4R2p/p1p1b3/P4q2/BBp4P/6P1/R6K w - -|a3c5 f4h2|1179|m1
0Vl8M|r1r3k1/1Q1nq1pp/4p3/p2p1p2/3PpP2/4B3/PP4PP/2R2RK1 b - -|c8c1 b7a8 c1c8 a8c8|1179|hg
0WfZF|2r2rk1/1p4pp/p4q2/4p3/3n4/P7/1P2QPPP/RB1R2K1 w - -|e2e4 f6f2 g1h1 f2f1 d1f1 f8f1|1179|br
0YL3w|r1k4r/ppp1Q1pp/8/4P3/2B1p3/2N5/PPP2P1q/2KR1b2 b - -|f1c4 e7d7 c8b8 d7d8 h8d8 d1d8|1179|br
0YuFr|r7/3P1ppp/4k3/p3N3/1pR5/1n6/1P4P1/6K1 b - -|e6e5 c4c8 a8c8 d7c8q|1179|pr
0fmp8|1k5r/p1p5/8/6q1/1PP5/P2P1Br1/5Q1p/1R3R1K w - -|f2d4 g3g1 f1g1 h2g1q|1179|da pr m2
1ODru|4r2k/q1p1P1pp/8/3Q4/1r1p1P2/1P2b3/2P4P/1K1R1R2 b - -|e8a8 d5d8 a8d8 e7d8q|1179|pr br m2
083g4|R7/8/8/3n1Bp1/3k2P1/1p2p3/pK6/8 w - -|b2b3 e3e2 a8a2 e2e1q|1180|pr
0BqfF|5k2/3pp3/p5p1/qp3p2/3PbQ2/P7/1KrB2PP/3R1R2 w - -|b2b3 a5a4|1180|m1
0WRIs|4r1k1/1Qp2ppp/8/8/8/P7/2q2PPP/1R2K2R w - -|e1f1 c2e2 f1g1 e2e1 b1e1 e8e1|1180|br
0aD4F|2k2br1/2p2p1p/4p3/1p3p2/1P2n3/P2rBB2/5PPP/R3R1K1 b - -|f5f4 f3e4 f4e3 e4d3 e3f2 g1f2|1180|hg
00ICz|2k2rr1/1p1q3p/1p2p3/1NbpQ3/P1p2P2/6P1/6KP/R4R2 b - -|f8f5 b5a7 c8d8 e5b8 d8e7 b8g8|1181|sk
01bwq|r1b2k1r/pppq1ppp/1n6/1B1PQ1B1/8/2P5/P4PPP/R3K2R b KQ -|d7d6 e5e8|1181|m1
04rOq|8/6pp/2Rbkp2/8/4pP2/4r2P/3N2P1/6K1 b - -|e6d5 c6d6 d5d6 d2c4 d6e6 c4e3|1181|df fk
08Ip2|7r/3P1p1p/q1N2p2/4pk2/8/7Q/Pr4PP/3K3R b - -|f5e4 h3f3|1181|m1
0I6QI|1r3k1r/2p2ppp/p1Qb1qn1/8/2P5/1P2B3/P2P1PPP/RN3RK1 w - -|b1c3 d6h2 g1h2 f6c6|1181|da
0MoMa|2k3r1/ppp5/1q2pp2/8/P2Q4/1P3P2/2P1N1rp/3R1R1K b - -|g2e2 d4d7 c8b8 d7d8 g8d8 d1d8|1181|br
0OylA|5r2/p2k3p/6p1/8/3Pb1Q1/2P1P3/q1PK3P/4R3 b - -|f8f5 g4e4 f5f2 e1e2 f2e2 d2e2|1181|hg
00SyL|1rb2rk1/4bppp/p1n1p3/1p1qP3/7N/P5P1/1PQ2PBP/R1B2RK1 b - -|d5c5 c2c5 e7c5 g2c6|1182|df
02BZl|2k5/2p2B2/pp3Q1p/1K2p3/1B2P3/3r1Pr1/P1q5/R2R4 w - -|b5a6 c2a4 b4a5 a4a5|1183|fk m2
033rG|5r1k/1p3qbp/6p1/2P5/1P1Q4/8/6PP/3R1NK1 w - -|d4d6 f7f2 g1h1 f2f1 d1f1 f8f1|1183|df br
06Moh|r1b2rk1/pp3p1p/4p1p1/2q4n/2P3N1/2Q5/P1B3PP/R4R1K b - -|b7b5 g4h6|1183|m1
06skk|4k3/r1p5/5Kpp/2N2b2/2BR4/1Pr4P/8/8 b - -|c3f3 c4f7 e8f8 d4d8|1183|m2
0I1wj|R3bk2/5n1R/6K1/8/5r1P/8/8/8 b - -|f4b4 h7f7 f8g8 a8e8|1183|df pn m2
0J6EC|2k4r/1pp3q1/p3R1p1/2pP4/2P1P1P1/4QP2/PP4K1/8 w - -|b2b3 g7b2 e3f2 h8h2 g2h2 b2f2|1183|df pn
0OMus|4r1k1/1p4p1/p3np1p/5P2/P2B4/2P3Q1/1q4P1/4R1K1 b - -|e6d4 e1e8 g8f7 g3g6|1183|hg m2
0TCAd|2r1r1k1/3Q1p1p/p2p2p1/3P2B1/1p3P2/3N4/Pbq3PP/K3R2R w - -|d3b2 e8e1 h1e1 c2c1 e1c1 c8c1|1183|br
0s7X3|8/3P1p2/8/7R/7n/4P1k1/7p/5K2 w - -|d7d8q h2h1q f1e2 h1f3 e2d2 f3h5|1183|pr fk
022Dh|5r2/p3p1kp/1p4p1/4rp2/2P5/3P1Q1P/R3K1P1/2q2BNR w - -|e2f2 c1e1|1184|m1
03jLN|3r4/1pR1pk1p/p5p1/3bQ3/P3B3/1P5P/5PPK/4q3 b - -|e1e4 c7e7 f7g8 e5g7|1184|m2
0BrHk|8/8/2R5/8/5Kpk/5N2/5rP1/8 b - -|g4f3 c6h6|1184|eg m1
0ChLC|8/p2r1pk1/4bq2/2p1N2p/4Q1p1/2P5/PP3PP1/4R1K1 b - -|e6d5 e5d7 d5e4 d7f6|1184|hg
0BYn1|r2q1b1r/1b1p1kpp/p4n2/np2P3/2p2Q2/1B6/PPPP1PPP/RNB2RK1 b - -|d8c7 e5e6 d7e6 f4c7|1185|da
0GnOR|1k6/1p3p2/4p3/4nr2/3B4/3P4/6KP/5R2 b - -|f5f1 d4e5 b8c8 g2f1|1185|hg
0Gq9j|3rr1k1/2p3pp/p1p5/1q6/2Nb4/P3PR1P/1P2Q1P1/3R2K1 w - -|g1h2 d4e5 h2g1 d8d1 e2d1 b5c4|1185|da
0B9eZ|2r2Rk1/pbq1r1p1/1p2p2p/4P1N1/3P4/3BQ3/PP4PP/5R1K b - -|c8f8 d3h7 g8h8 f1f8|1186|df m2
0QhFQ|r3r1k1/ppq2p1p/6p1/2PpBb2/3P2n1/3B4/PPQ2PPP/RN2R1K1 w - -|e5c7 e8e1 d3f1 f5c2 b1a3 e1a1|1186|hg
0YKTb|8/8/5k1Q/3p2p1/3P4/6P1/4pq2/7K b - -|f6f5 h6f8 f5e4 f8f2|1186|sk eg
0lVwZ|5bk1/5p1p/Q1P3p1/P3p3/3pPq2/7P/5PP1/6K1 b - -|f4e4 c6c7 e4e1 g1h2 f8h6 c7c8q|1186|pr
02weX|r1b2rk1/pp1pqpbp/6p1/3nP3/2p2P2/P5Q1/1PP1B1PP/RNB2RK1 w - -|e2c4 e7c5 g3f2 c5c4|1187|fk
078uD|r1b2rk1/ppp3p1/2nb3p/3Bp1Nq/2P5/P3B2P/1PQ2PP1/R3R1K1 b - -|g8h8 c2h7|1187|m1
0JCfS|r4r1k/4nq1p/bp4p1/p1ppR3/3P4/2P4Q/PPB2PPP/4R1K1 w - -|e5e7 f7f2 g1h1 f2f1 e1f1 f8f1|1187|br fk
0JDnk|4Rr1k/1p4p1/1pp5/3p1P2/5r1q/1P4Q1/PP5P/1K2R3 b - -|h4g3 e8f8 h8h7 h2g3|1187|hg
03E3Y|2rr2k1/p6p/1p4p1/5p2/4pP2/PN4P1/1P4NP/1K5R w - -|g2e3 d8d3 h1e1 d3b3|1188|fk
0JBf1|r3qrk1/pp4pn/2n1p1b1/3p4/3b1P2/2NBB3/PPP4Q/2KR2NR w - -|d3g6 d4e3 c1b1 e8g6|1188|hg
0lU08|4r1nr/p1pkq1pp/1pbp4/8/4P3/Q4P2/P2N2PP/1RB2RK1 w - -|a3a7 e8a8 a7a8 c6a8|1189|tr
1NX0j|8/r2P1k2/p1K5/5n2/8/8/6p1/6R1 b - -|f7e7 g1e1 e7f7 d7d8q|1189|df pr
06j4W|6k1/1b1p1rp1/1p2p2P/q1p3Q1/1n2P3/1P1P4/1BP2r2/1K1R1B1R w - -|h6g7 a5a2 b1c1 f2c2|1190|m2
07AwJ|2q5/pp3pk1/6pr/bP2P3/P2P4/4QPP1/6BP/R5K1 w - -|d4d5 a5b6 e3b6 a7b6|1190|pn
09mu0|r1bqr1k1/1pp2p2/2np4/p5B1/1bBPn3/P1N4P/1P3PP1/R2QK2R w KQ -|g5d8 e4c3 e1f1 c3d1|1190|da
0HavM|5k2/8/7p/8/1P2Kpp1/2P5/7P/8 b - -|g4g3 h2g3 f4g3 e4f3|1190|eg
0JGVg|8/8/4k2p/4p2P/p3K1P1/P2R1P2/8/1r6 w - -|d3d8 b1e1 e4d3 e1d1 d3c3 d1d8|1190|sk eg
1xGZ7|r1bqk1nr/ppn1bppp/2p1p3/3pN3/3PP3/P1N5/1PP1QPPP/R1B1KB1R b KQkq -|f7f6 e2h5 g7g6 e5g6 h7g6 h5h8|1190|tr pn
00Bul|rnbqk2r/pp3ppp/5n2/3pN3/2B5/2P5/P1PPQPPP/R1B1K2R b KQkq -|d5c4 e5c6 c8e6 c6d8|1191|da
0AhrQ|r2qk2r/pb2bppp/1p1p1n2/4p1B1/2P1P3/2NB4/PP3PPP/R2QK2R w KQkq -|c3d5 f6d5 c4d5 e7g5|1191|da
0DC0x|r4b1r/pp1Nkp2/4bp1p/1np5/8/6N1/PPP2PPP/2KRR3 b - -|a8d8 g3f5 e7e8 d7f6|1191|df pn m2
07zSM|5r1k/6pp/6p1/3Q2P1/2B4q/pP6/Pb6/1K5R b - -|h4f4 h1h7 h8h7 d5h1 f4h2 h1h2|1192|df
0R3dh|1k1r4/1P6/2Bp4/R7/2b2p1p/P5rP/7K/5R2 b - -|c4f1 a5a8 b8c7 a8d8 c7d8 b7b8q|1192|df pr
1JzBP|8/8/4P3/8/7p/8/p1K5/k7 b - -|h4h3 e6e7 h3h2 e7e8q h2h1q e8e5|1192|eg pr
03JlF|5rk1/2p3p1/p1q1pn1p/1p2p3/4P2P/1QP2N1P/PP4P1/3R2K1 w - -|f3e5 c6c5 d1d4 c5e5|1193|fk
0DEw2|q1r2rk1/1b1nbppp/pp2p3/2pn4/5PN1/PP2P1RP/1BQPB1P1/RN4K1 b - -|f7f5 g4h6 g8h8 b2g7|1193|pn m2
0WFkl|6k1/p4r1p/1p2pqp1/2p1p3/8/1P1PQ3/P1P3PP/4R1K1 w - -|e3e5 f6f2 g1h1 f2f1 e1f1 f7f1|1193|br
02cdm|r2qk1nr/p2b1ppp/2pbp3/2ppN3/5P2/1P2P2P/PBPP2P1/RN1QK2R b KQkq -|f7f6 d1h5 g7g6 e5g6 h7g6 h5h8|1194|tr pn
034YX|4r2k/pp3R1p/2np2p1/2n1q3/8/1BP2Q1P/PP4P1/7K b - -|c5b3 f7f8 h8g7 f3f7 g7h6 f8e8|1194|fk
034rS|2r1k2r/5pbp/1Q4p1/Bp2p3/2q5/8/PP3PPP/1K1RR3 b k -|e5e4 d1d8 c8d8 b6d8|1194|m2
0AL3z|5B2/ppR4p/3Pk1p1/4pp2/4P3/7P/Pr2b1P1/7K b - -|f5f4 c7e7 e6d6 e7b7 d6c6 b7b2|1194|da
0B87M|r5kr/pb5p/1p3nBB/2pPq3/6Q1/2N5/PP6/2K2R1R b - -|f6g4 g6f7|1194|m1
0C4NA|rnbq1b1r/ppp2Qpp/3kpp2/1B1pN3/3P1P2/8/PPP2PPP/RN2K2R b KQ -|f6e5 f4e5|1194|m1
0IdSy|2kr3r/ppp2pp1/1b2b3/7p/NP1qP3/P2B4/2Q3PP/2R2R1K b - -|d4d3 a4b6 a7b6 c2c7|1194|pn m2
0ggbe|1B5k/2p3p1/1p3n1p/8/P7/1Q3B2/1P1rp1PP/6qK w - -|h1g1 e2e1q|1194|pr m1
0LmpF|3r2k1/p4pp1/1p5p/4p3/1P1q4/P4QP1/3r2BP/R2R3K w - -|d1d2 d4a1 g2f1 d8d2 f3a8 g8h7|1195|da pn hg
0ge7X|r6r/p1p1qpk1/1p1p4/3P1pPn/2P2P1R/4PP2/PP3K1Q/2R5 w - -|h4h5 h8h5 h2h5 a8h8 h5h8 g7h8|1195|tr
01Xg6|B2Qnk1r/p1p2pp1/6q1/2b5/5B2/2P2Np1/PP2P2P/R4R1K w - -|b2b4 g3g2|1196|m1
0FqPd|rnb5/pp2rQpk/3q3p/2pPN3/5P2/8/PPP3PP/R3KB1R w KQ -|f7f8 e7e5 f4e5 d6f8|1197|da
0VlSO|8/1p3kpp/p1p2p2/7r/1PPB4/6P1/2R2K1P/8 w - -|d4e3 h5h2 f2e1 h2c2|1197|sk
0WSgB|1n3b1r/1bN4p/pB1p1k2/4p1p1/3N4/2P3P1/P1P2P1P/2KR4 b - -|e5d4 b6d4 f6f7 d4h8|1197|sk
0WzKz|8/8/1p1kp3/3p1p2/8/2QK2P1/PP4r1/8 w - -|d3d4 e6e5 d4d3 g2g3 d3d2 g3c3|1197|sk
07eR9|3r2k1/5pp1/pp2p2p/1qr5/4N1R1/1P2PQ2/P3nPPP/R6K b - -|c5d5 e4f6 g8f8 f6d5|1198|pn
0BBVq|r3k2r/pbp2ppp/1pq1pn2/5n2/P1B2P2/3P3P/1PP1NRPK/R1BQ4 b kq -|h7h6 c4b5 c6b5 a4b5|1198|pn
0BDmT|8/8/5R2/2kpK1P1/1pp5/8/8/5r2 b - -|f1f6 g5f6 c4c3 f6f7 c5c4 f7f8q|1198|pr
0BcIk|8/4k3/4PpK1/p4Pp1/4B3/P1p5/8/8 w - -|a3a4 g5g4 g6h5 g4g3|1198|eg
0Ji57|5r2/P1k4p/3Np1p1/3bP1P1/R2K3P/8/8/8 w - -|h4h5 f8f4 d4c5 f4a4 h5g6 h7g6|1198|sk
0NN19|rnbqk1nr/pp3ppp/3bp3/3pN3/2pP1B2/2N1P3/PPP2PPP/R2QKB1R b KQkq -|f7f6 d1h5 g7g6 e5g6 h7g6 h5h8|1198|tr pn
0gCGY|r1bqkbr1/pp5p/2n1p1p1/3p4/2p5/2Q1PN2/PPP2PPP/RNB1K2R w KQq -|e1g1 f8b4 b2b3 b4c3|1198|tr
07Qdz|r1b1k1nr/1pp1qppp/1p6/4n3/1P1p4/P4N2/1B1NPPPP/R2QKB1R w KQkq -|b2d4 e5d3|1199|pn m1
08G86|8/p5p1/4p3/3pP2p/5PkP/K1P3P1/8/8 b - -|g4g3 f4f5 e6f5 e5e6 f5f4 e6e7|1199|eg
0Hid7|1r4k1/3q3p/6p1/p6r/P2P1p2/1P2P3/2Q2PR1/2R3K1 w - -|g2g6 h7g6 c2g6 d7g7|1199|pn
03ytg|5k2/ppp2qp1/8/3p2B1/3P4/2P3nP/PPQ3P1/6K1 w - -|c2f2 f7f2 g1f2 g3e4 f2f3 e4g5|1200|df fk
0XtbO|8/2R5/r1p4p/2Pk2p1/6P1/4K2P/8/8 w - -|c7h7 a6a3 e3f2 a3h3|1200|sk eg
07eiH|5rk1/6p1/7p/3pN3/3Qb1B1/1P5n/P4q1P/4RK2 w - -|d4f2 f8f2|1201|m1
01U4x|r3k2r/ppp2ppp/n3b3/1N1p1q2/3P4/1BP5/PP4PP/R1BQ3K b kq -|c7c6 b5d6 e8d7 d6f5|1202|fk
050qo|r4rk1/2pq1ppp/pbn3b1/1p1NP3/6P1/5N1P/PP3P2/R1BQR1K1 b - -|f8e8 d5f6 g7f6 d1d7|1202|da
0igtq|5rk1/1p4pp/p1np1q2/2pP4/P7/3P4/1PP3PP/R1BQ2K1 w - -|d5c6 f6f2 g1h1 f2f1 d1f1 f8f1|1202|br
04xyV|8/p1r4p/1p4p1/8/1P5P/5QPK/P1r5/2k5 b - -|c2a2 f3f4 c1b2 f4c7|1203|fk
0zBBg|5r1k/p2n2pp/1p1NQq2/2pp4/3P4/2P5/PP4PP/R5K1 w - -|e6d7 f6f2 g1h1 f2f1 a1f1 f8f1|1203|br
05HUb|r3k2r/1bqpnp2/1p3b1p/5B2/8/2P2N2/PP4PP/RN1QR1K1 w kq -|b1d2 c7c5 g1h1 c5f5|1204|fk
0HrRC|2rq2k1/3P1ppp/p7/1pB2b2/5P2/1B6/1b4PP/2R1Q1K1 b - -|c8c5 e1e8 d8e8 d7e8q|1204|pr m2
0VTAN|r3k1nr/3n1ppp/2p1p3/q1Pp4/3Q4/4P3/P2N1PPP/R3K1NR b KQkq -|a5c5 d4g7 e8e7 g7h8|1204|tr
08DRY|r1bq1rk1/ppp2ppp/3p1n2/2b1p3/2PnP3/P2P1N1P/1P2BPP1/RNBQ1RK1 b - -|f6h5 f3d4 c5d4 e2h5|1205|da
03Xd6|r1b1r3/ppp2p2/3pk3/4n1B1/8/2N4Q/Pq4PK/5R2 b - -|f7f5 h3f5|1207|m1
0184P|1r6/3R2p1/p5kp/1p2p2N/2Pn2K1/1P6/P5PP/8 b - -|b5c4 d7g7|1208|m1
04Az3|4r1k1/1p3pp1/p5r1/2P4p/4P3/P2PQNq1/8/R3RK2 w - -|e3f2 g3h3 f1e2 g6g2 e2e3 g2f2|1208|pn
05HoS|r3k1nr/pp2npp1/2p4p/4q2P/6b1/2N1B3/PPPQB1P1/3R2KR b kq -|g4e2 d2d7 e8f8 d7d8 a8d8 d1d8|1208|br
0uS5h|3r2k1/4bppp/8/Q2b4/6q1/P3B3/B4PPP/3R2K1 w - -|d1d5 g4d1 d5d1 d8d1 a5e1 d1e1|1208|br
01GBu|5r1k/3p2bp/p4pp1/qp1br3/4P3/1Q4B1/PP2RPPP/4R1K1 w - -|e4d5 a5e1 e2e1 e5e1|1209|br m2
04zRh|3Q4/5pkp/4p1p1/p3b3/N3b3/1B4PP/PP3P1K/4q3 w - -|d8d1 e1f2|1210|m1
03jNq|r1b2rk1/5p2/p2pp1p1/1pq1n1bP/4P3/1NNB2Q1/PPP5/2K2R1R w - -|g3g5 e5d3 c2d3 c5g5|1211|da
061vt|2br2k1/4Rpp1/1p1P2qp/p1bB4/2Pp1BP1/1P3Q1P/P6K/8 b - -|c5d6 d5f7 g6f7 e7f7|1211|fk
0YRjN|6k1/pp4pp/q1p2pb1/2Pp4/7P/6B1/PP3PP1/4Q1K1 b - -|a6a2 e1e6 g8h8 e6c8 g6e8 c8e8|1211|br
02BXL|8/8/4QK2/8/3k1p2/5Pp1/6P1/1q6 w - -|e6f5 b1f5 f6f5 d4e3|1212|eg
0WSc9|2r3k1/4Q1pp/pq2p3/1p6/2rPp3/2P5/P5PP/R4RK1 b - -|c4c3 e7f7 g8h8 f7f8 c8f8 f1f8|1212|br
0attP|3r3k/1p1b1Qbp/p5p1/3R4/8/8/PP2q1PP/3R3K w - -|d5d7 e2d1 d7d1 d8d1 f7f1 d1f1|1212|br
06GeV|6rk/pp3prp/5p2/3B4/1P3P2/PQ2n2q/6N1/R4NK1 w - -|b3e3 g7g2 d5g2 h3g2|1213|m2
071OY|r3k2r/pbpp1Q2/1pn5/2b1q1N1/8/2N5/PPP2PPP/3R1RK1 b - -|e8d8 f7d7|1213|m1
0XCeZ|4Q3/p4p1p/4k3/3p1p2/3q4/6PP/P4P2/6K1 b - -|e6f6 e8h8 f6e6 h8d4|1213|sk eg
03mE3|r6r/1ppbk3/1b1p4/pP1Ppnq1/P1P1N3/3P2p1/4N1PP/R2Q1R1K w - -|e4g5 h8h2|1214|m1
053Uv|8/p5pp/1p1R4/1P1P4/1P3k2/2K5/3r4/8 b - -|f4e3 d6e6 e3f4 c3d2|1214|df eg
004LZ|8/7R/5p2/p7/7P/2p5/3k2r1/1K2N3 w - -|e1g2 c3c2 b1a2 c2c1q h7d7 d2e2|1215|df dm pr
07LV1|r4rk1/pp1n1ppp/2pbpn2/q2p1b2/2PP4/1P2PN2/PB2BPPP/R2QKN1R w KQ -|d1d2 d6b4 a2a3 b4d2|1215|pn
0V2Hm|8/5pk1/4r1pp/2K5/R3P3/5P2/3R2Pb/8 w - -|c5d5 e6d6 d5c4 d6d2|1215|sk
01gkL|r1b2bkr/ppp2Np1/3pPq1p/4n3/3Q4/8/PPP2PPP/RNB1K2R w KQ -|f7h8 e5f3 g2f3 f6d4|1216|da
0FAGI|r1r3k1/pQ3p2/2N1pq1p/3p1np1/3P4/7P/P4PP1/R3R1K1 b - -|f5d4 c6e7 g8g7 e7c8 a8c8 b7c8|1216|tr fk
0beVn|8/1R1k4/6P1/1p1n3K/1r6/5P2/8/8 b - -|d7e8 g6g7 d5e7 b7e7 e8e7 g7g8q|1216|pr
0bg6I|3R4/3k2P1/1p2p3/p1p3K1/8/8/8/r7 b - -|d7d8 g7g8q d8d7 g8g7 d7c6 g7a1|1216|pr fk
0BiXY|1r4k1/2pq1pp1/3p3p/8/4Q1P1/1pP2P1P/1P6/2K1R3 b - -|g8f8 e4h7 f7f6 h7h8 f8f7 h8b8|1217|sk
0bLIS|8/4k3/6p1/5p2/3R4/5PKP/2rp2P1/8 w - -|g3f4 c2c4 d4c4 d2d1q|1219|df pn eg pr
16ex9|2rk3r/6pp/p4p2/2q1pP1Q/1p1b4/2P5/PP5P/1K1R1B1R w - -|c3d4 c5c2 b1a1 c2c1 d1c1 c8c1|1220|br
01dU7|6k1/5p1p/Q3p3/1p3q2/3r3P/P5P1/5P2/4R1K1 b - -|d4d2 a6c8 g8g7 c8c3 f5f6 c3d2|1221|fk
0IrKG|r2q1rk1/1pbn1pp1/2p1pn1p/4N3/2NP1P2/3QP3/PB4PP/R4RK1 b - -|d7c5 d4c5 d8d3 e5d3|1221|hg
0otf1|r3nrk1/pbpp1ppp/1p4q1/4P3/1P1Q1P2/P3BPN1/2P4P/R4RK1 b - -|b7c6 f4f5 g6g3 h2g3|1221|tr
07Olj|6k1/pp1n2b1/4N3/4P2p/3Pr2P/1P6/P7/2R3K1 b - -|g7e5 c1c8 g8f7 e6g5 f7e7 g5e4|1222|fk
0HCJb|6R1/p4k2/4p2p/2PrBb1P/5K2/8/P7/8 w - -|c5c6 f7g8 c6c7 d5c5|1224|hg
0gtBl|4r1k1/p4pbp/2p3p1/8/3p4/6Q1/1qbB1PPP/R1R3K1 w - -|a1a7 b2c1 d2c1 e8e1|1224|br m2
03BAr|2rq2k1/1p3p1p/p3p1pP/3pP1Q1/1P1P4/5N2/2R2PP1/6K1 b - -|d8g5 c2c8 g5d8 c8d8|1226|hg m2
0HTsP|B2k4/p1pn1q1p/3p1n2/8/6b1/3P4/PPP2KPP/RNB1R3 w - -|b1c3 f6e4 f2g1 f7f2 g1h1 f2e1|1227|da br fk
06yez|r2k1b1r/pp1b1Bpp/2n5/3Qp1q1/8/3P4/PP2PP1P/RN2K1NR w KQ -|g1f3 g5c1|1228|m1
074ux|5rk1/6p1/p2Np1Qp/8/5Pn1/P5Pq/1P3P1P/2R3K1 w - -|d6e4 h3h2 g1f1 h2h1 f1e2 h1c1|1228|sk
12JBQ|4r1k1/Q4ppp/2p5/4q3/3n4/8/PB3PPP/R4K2 w - -|b2d4 e5e2 f1g1 e2e1 a1e1 e8e1|1228|br
0Ar8z|r4rk1/2q2pp1/2nbpn1p/pp1p4/3P4/P1P1NB1P/1PQB1PP1/R4RK1 b - -|c6d4 c3d4 c7c2 e3c2|1229|hg
00Bp0|1r2kr2/pp3p1p/2b1pn2/4N3/2P5/1N1B4/P3KP1P/6R1 b - -|f6e4 e5c6 b7c6 d3e4|1230|df
00TQf|4r1k1/p1R1n2p/4N3/5rK1/8/6PP/P3R3/8 w - -|g5g4 h7h5 g4h4 e7g6|1230|m2
052Ai|5r2/p5p1/2Rpk2p/3n4/1P1PN3/1b5P/3B1P1K/8 b - -|f8d8 e4c5 e6f5 c5b3|1231|pn
05uzb|r5k1/pp2N2p/3p2p1/2pPn3/2P1P3/5Q2/PP1q4/1K4R1 b - -|g8h8 f3f6|1231|m1
09FV3|4r3/7p/6p1/1p1k1p2/1PpP1P2/7P/3K1P2/3R4 b - -|d5d4 d2c2 d4e4 d1e1 e4f4 e1e8|1231|sk da eg
0IR10|3r1rk1/pp1b1qp1/2p3Rp/3p3Q/8/1P2P3/PBPP2PP/R5K1 w - -|h5h6 f7f2 g1h1 f2f1 a1f1 f8f1|1231|br
07Pg2|rn1q1rk1/ppp3pp/4P3/8/4p1n1/3P2N1/PPP2KPP/R1BQ1B1R w - -|f2g1 d8d4 c1e3 d4e3|1232|m2
02PPX|6k1/1p2npp1/p4bqp/8/P7/4BN1P/1P3PP1/3Q2K1 b - -|f6b2 d1d8 g8h7 d8e7 g6b1 g1h2|1233|dm fk
03haq|r2q1r2/4b1pk/2p3p1/pp4Pp/5Pn1/PB1PB3/1PP1Q3/2KR3R b - -|g4e3 h1h5 g6h5 e2h5|1233|m2
04AXr|rn1qkbnr/ppp2ppp/8/8/2Bp2b1/1Q2PN2/PP3PPP/RNB1K2R b KQkq -|g4f3 c4f7 e8d7 b3e6|1233|m2
07WGq|r2k3r/ppp3p1/3b1p2/3qnNP1/3pR3/3P4/PP3PQ1/R1B3K1 b - -|e5d3 e4e8 h8e8 g2d5|1233|da
06J8B|r1b2k2/5ppp/3q1n2/4NP2/1p2P3/3B2QP/6P1/1R4K1 b - -|c8b7 e5g6 h7g6 g3d6|1234|da
06LI3|7r/p1p3k1/Pp2Pppr/4n1q1/R7/2PBR2P/2Q2PP1/7K w - -|e3e5 h6h3 g2h3 h8h3|1234|m2
0ICJl|r5k1/6p1/2p2pb1/1pNp2p1/1P6/1B3P2/1B3KPP/8 b - -|g6c2 b3c2 a8a2 c5d3|1234|dm hg
0KubU|8/4r1pp/5pkn/p1B5/8/1Q6/PP1q1PPP/2R2K2 w - -|c1d1 d2e2 f1g1 e2e1 d1e1 e7e1|1234|br
08mt3|N1bk3r/1p1p1ppp/p1n5/3Q4/2q5/2P1B3/P1P2PPP/R3R1K1 b - -|c4d5 e3b6|1235|m1
0nvSr|r1b2rk1/pp1n1ppp/2p1p3/q7/2P1P3/2R1PN2/PPQ3PP/4KB1R b K -|a5a2 c3a3 a2a3 b2a3|1235|tr
06scz|r1r3k1/1b3Rp1/1p1N3p/4P3/pPp3nq/P1QB3P/6P1/4R1K1 w - -|d3f5 h4f2 g1h1 f2g2|1236|m2
0CmCn|r4rk1/ppp2ppp/2np1q2/2b1p3/2B1P1b1/2NP2Q1/PPP2PPP/R3K1NR w KQ -|g3g4 f6f2 e1d1 f2f1 d1d2 f1a1|1236|sk
0DeDy|1rrq2k1/p4p1p/1p4pB/2npP3/5Q2/6P1/PP3P1P/R2R2K1 w - -|d1d5 d8d5 f4f6 c5e6|1236|dm hg
00eGd|7R/8/p2kp3/2r4p/p4K2/6PP/P7/8 b - -|d6d5 h8h5 e6e5 h5e5|1237|eg
08b0e|r7/pppq1kQp/2nb1B2/3np3/8/3P4/PPP2PPP/2K2B1R b - -|f7e6 g7g4 e6f6 g4d7|1237|sk df
0AAwI|5k2/2R5/p4K1P/2p5/8/8/8/6r1 b - -|g1h1 c7c8|1237|eg m1
00Ybq|2rr4/4kp2/p3p2q/1p3nNP/3PQP2/P1N5/1P3K2/6R1 b - -|d8d4 e4b7 d4d7 b7c8|1238|fk
01J3q|r3r1k1/ppq1ppb1/2p3nN/2Pp3p/3Pn2N/1P2P2P/PB3QP1/R4RK1 b - -|g7h6 f2f7 g8h8 h4g6|1238|fk m2
05sbK|r3r1k1/ppp2ppp/3p4/3Nn3/8/5PP1/PPP1R2P/4R2K b - -|c7c6 d5c7 e8f8 c7a8|1238|fk
14m7l|r5k1/p5pp/1ppp2q1/8/2P1Q3/3P2P1/P1P3P1/4R1K1 b - -|g6g3 e4e6 g8h8 e6e8 a8e8 e1e8|1238|br
02Vx1|r2r1bk1/1b5p/pq3Pp1/1p2N1P1/4P2Q/1PPp3P/6K1/R4R2 b - -|b6e3 f6f7 g8h8 e5g6 h8g7 h4h6|1239|pn
05HEv|5rk1/ppR5/6p1/2p1p3/2P1P3/3P1rK1/PP6/3R4 w - -|g3g4 f8f4 g4g5 f3g3 g5h6 f4h4|1239|eg
02n1N|4r1k1/6p1/2pqpnQp/p2n4/1p1P4/6P1/PP2RB1P/4R1K1 w - -|g3g4 d5f4 g6e8 f6e8|1240|fk
00QZ3|r1bq3r/ppppnkpp/2n5/b5N1/4P3/B1P5/P4PPP/RN1QK2R b KQ -|f7f8 d1f3 f8e8 f3f7|1241|m2
07Pke|7r/pR6/4p1k1/5pp1/3p3r/1B1P1PKb/PPP5/7R w - -|b3e6 f5f4 g3f2 h3e6|1241|da
0ADAX|r7/4k1R1/3b3N/p3pP2/1pppn2P/8/NPP5/1K6 b - -|e7f6 g7f7|1242|m1
0Dz8O|2r1k2r/1q2bp2/p2p4/1p1P2p1/3Q4/PN2n1B1/1PP4P/R4R1K b k -|e3c2 d4h8 e8d7 h8h3|1242|hg
02fdp|4r2k/p1p3p1/Q6p/8/3q4/3B4/P1P2PPP/3K3R w - -|h1e1 d4a1 d1d2 a1e1|1243|m2
00NUS|4rk2/pbp2pp1/1p1b4/3P1q2/QPBPN3/1KP2P2/P5r1/R3R3 w - -|e4d6 f5c2 b3a3 c2b2|1244|m2
08jJr|1r1r2k1/2p3pp/2P2p2/p1n2P2/P1PNb3/2K5/4B2P/R5R1 w - -|d4e6 b8b3|1244|m1
0OujE|4r1k1/2p2ppp/3pq3/3b4/Q7/4bP1P/1P3BP1/4R2K b - -|e3f2 a4e8 e6e8 e1e8|1244|br m2
06HVd|4r1k1/ppp2ppp/1bp5/1q6/1N2r3/2P2Q2/PP1P1PPP/R1B2RK1 w - -|a2a4 b5f1 g1f1 e4e1|1245|df m2
0ZGgR|2r2rk1/pp2bppp/2n1p3/q7/3P4/2P2B2/P1QB1PPP/R3R1K1 b - -|c6d4 c3d4 c8c2 d2a5|1245|da hg
04VNP|8/8/5pkp/6p1/8/7P/2Q3PK/q7 b - -|g6h5 g2g4 h5h4 c2f2|1246|eg m2
086MC|3K4/2PR4/8/6k1/8/6p1/8/2r5 w - -|d7d6 g3g2 c7c8q c1c8 d8c8 g2g1q|1246|eg pr
0CZsI|8/8/1KQ5/8/1p2k3/8/8/1q6 b - -|e4d3 c6g6 d3d4 g6b1|1246|sk eg
0WC3o|5r1k/pppq4/6R1/4p1NP/2P1P1p1/P2P2K1/1P6/8 b - -|f8g8 g6h6 h8g7 h6h7 g7f6 h7d7|1246|sk
0Z3Zg|1k1rr3/ppp2p2/5q2/3P2pp/2P5/1P4QP/P4PP1/R3R1K1 w - -|e1e8 f6a1 g1h2 d8e8|1246|hg
0zGDV|2k4r/ppp1Qp1p/6b1/4P3/8/2P2N1P/P4qP1/K2R4 b - -|f2c2 e7d7 c8b8 d7d8 h8d8 d1d8|1246|br
05sUs|1r3k2/pp4r1/2n3pR/2p1b1B1/2B1P3/1PP5/PK3P2/8 b - -|b7b5 h6h8 g7g8 h8g8|1247|m2
09CfA|r2q1r1k/pppnn1p1/3p3p/1P1Qp3/8/P1N2N1P/5PP1/R1B1R1K1 w - -|d5b7 d7c5 b7a8 d8a8|1247|tr
0A4iH|8/7k/1p4p1/p1p2p1p/P7/1P1r1P1P/4K1P1/1R6 b - -|d3c3 e2d2 c3f3 g2f3|1247|tr eg
0Aj3m|8/7p/6nk/2pQ4/P1Pr4/5p2/8/5K2 w - -|d5f3 d4f4 f3f4 g6f4|1248|pn
0O9a2|2bq1r2/p2p1nkp/4p1p1/r1p1Pp2/1Q3P2/1BP4P/PP2N1P1/R4R1K w - -|b4c4 c8a6 c4a6 a5a6|1248|tr
01Yqt|8/2p5/3b2kp/3p2p1/P3p1K1/1P2R2P/1B4P1/8 w - -|h3h4 h6h5 g4h3 g5g4|1249|m2
05Wyj|r5k1/1b4pp/p4n2/1p2p3/1P3nP1/P1N5/2P1B2P/3R1RK1 w - -|g4g5 f4h3|1249|m1
00ZSd|2R5/5pk1/pb4p1/1p1q4/3P1P1p/P3r2P/1PQ3P1/3R2K1 w - -|g1h1 e3h3 h1g1 b6d4 d1d4 d5d4|1250|pn
0T9Gx|4k3/p4p2/1p1b2n1/2pBq1BQ/2PpP3/PP5P/8/6K1 w - -|d5f7 e8f7 h5h7 e5g7|1250|hg
02TFJ|8/p5p1/4p2p/3p1k2/1n3P2/1B3KP1/P6P/8 b - -|b4d3 b3c2 f5f6 c2d3|1251|pn
06tZw|5r1k/6pb/2p3np/pp6/3Qn3/P1NPP2P/BPP3Pq/R3RK2 w - -|f1e2 h2g2 e2d1 g2d2|1251|m2
023qj|r1b1Q1kr/pp1p1p2/5Bnp/1q4p1/5p2/8/PPP3PP/2KR3R b - -|g8h7 e8f7|1252|m1
03DTp|8/2B2pk1/5q1p/1p1r2p1/pQ6/P6P/5PP1/6K1 b - -|f6d4 b4d4 d5d4 c7e5 g7g6 e5d4|1252|df fk
0Aoti|r3kb1r/p4p2/2n5/2p1pQ1p/3pP2q/3P3P/PPPB1P1P/R3K2R b KQkq -|f8g7 d2g5 c6e7 g5h4 e7f5 e4f5|1252|tr
0EzQx|2rr2k1/1q2n1bp/p4pp1/Q2pp3/8/NP3N1P/5PP1/2RR2K1 b - -|c8c1 a5d8 g7f8 d1c1|1252|hg
00MFe|3r3k/p5pp/2r2q2/2p4Q/8/8/P5PP/3R1R1K b - -|d8d1 h5e8 f6f8 e8f8|1253|m2
02ncI|2k4r/pp3p2/2qP2p1/5p2/1P6/PQ4Kn/2p2R1P/R7 w - -|f2c2 f5f4 g3g4 f7f5|1253|m2
07IW0|r1bq1b1r/ppp2Q1p/2n1kn2/4N3/3Pp3/8/PPP2PPP/R1B1K2R b KQ -|e6f5 g2g4|1253|m1
0ZExg|8/1p2k1KP/2b1p3/5PN1/3R4/8/p7/7r b - -|a2a1q f5f6 e7e8 f6f7 e8e7 f7f8q|1253|pr
03LO0|r2qkbnr/pp2pppp/2np4/2p5/Q1b5/4P1P1/PP1PNPBP/RNB1K2R b KQkq -|c4e2 g2c6 b7c6 a4c6 d8d7 c6a8|1254|df
00mFI|4r2k/2q1r3/2p4Q/p5P1/1p1Pp1P1/2P1N2P/PP6/4bRK1 b - -|e7h7 f1f8 e8f8 h6f8|1255|m2
04G9v|8/p1r3pk/8/3R4/2pp4/3r1P2/P1R1K1PP/8 w - -|c2c4 d3e3 e2d2 c7c4|1255|eg
09tJM|3r2k1/p4pp1/7p/7n/7B/P4P2/1PQpq1PP/3R2K1 w - -|h4d8 e2e1 d1e1 d2e1q|1255|pr m2
0Clgm|1r2q1k1/pb4pp/1p6/5Q2/3P2P1/2P5/P5P1/5RK1 b - -|e8c6 f5f7 g8h8 f7f8 b8f8 f1f8|1255|br
0MEh2|8/K7/P5p1/6k1/8/5pp1/2B3P1/8 w - -|a7b8 f3g2 a6a7 g2g1q a7a8q g1b6|1255|eg pr
0T1Jg|5r2/2k4p/1pp1Rp2/4p3/4P3/8/PP3PPP/6K1 w - -|g2g3 c7d7 e6c6 d7c6|1255|tr eg
0JrCg|5r1k/1b3ppp/8/p1p1q1Q1/PpBr3P/1P6/4NnP1/2R1R1K1 b - -|f2h3 g2h3 e5g5 h4g5|1256|hg
0QSPQ|6k1/Q1R4p/1p1p4/1P1P2p1/3q4/P5Pb/5pKP/8 w - -|g2h3 f2f1q|1256|pr m1
00H1C|r3r3/1kpRnqpp/p4p2/Qp2P2P/1N6/4Pb2/PPP3P1/2K2R2 b - -|e7c6 a5c7|1258|m1
015mX|r3k2r/1ppqb2p/p1b1N1p1/3pPR2/3P2Q1/2P5/PP4PP/RNB3K1 b kq -|g6f5 g4h5|1258|m1
0CWTj|3R3k/6pp/p1q3r1/4rp2/1Q2bR2/P3P3/6PP/6K1 b - -|e5e8 b4f8 e8f8 d8f8|1258|br m2
0FsQV|8/8/1PR5/8/1kP1r3/8/1KB1r3/8 b - -|e4d4 b6b7 e2e8 c6c8 e8c8 b7c8q|1258|pr
01NPD|8/5p2/6pk/3PQp2/8/p3PP2/6PK/4q3 b - -|a3a2 e5h8 h6g5 f3f4 g5g4 h8h3|1259|eg
04knM|5nr1/1p3k1p/pr2pp2/3p1P2/3P3P/2P2N1K/1P2R3/4R3 b - -|e6f5 e2e7 f7g6 e1g1 g6h6 g1g8|1259|sk
0YXPq|7r/pk2pQ2/1pp2bN1/3p1P2/3P4/2P4p/PP4r1/2K3R1 w - -|g1g2 h3g2 g6h8 g2g1q|1260|pr
07aIb|r2q1k2/pp3ppb/2p4p/3pQ2P/1P6/P1N1R3/5PP1/6K1 b - -|d8e8 e5d6 f8g8 e3e8|1261|da
08BhX|2r3k1/pbB1R2p/5bp1/2p2p2/B1P5/5P1P/P5PK/8 w - -|e7d7 c8c7 d7c7 f6e5 g2g3 e5c7|1261|df fk
0BZvN|3r1rk1/ppp1b1pp/2n1b3/5p2/3P4/2PBB3/PP3PPP/RN3RK1 w - -|b1d2 f5f4 e3f4 f8f4|1261|tr
0cUZJ|r5k1/1pp3pp/p7/3Ppbqr/8/2NB1Q1P/PP4P1/5R1K b - -|f5d3 f3f7 g8h8 f7f8 a8f8 f1f8|1261|br
04LbM|r4rk1/2R3pp/p3pp2/1p1q2n1/3P4/3NP1P1/PP3P1P/3Q1RK1 w - -|c7c5 g5h3|1262|m1
0KCeN|1r4k1/pB3r2/1p2QBp1/2p1P2P/3P4/2P1q3/PP4KP/8 b - -|b8b7 e6e8 f7f8 e8g6 b7g7 g6g7|1262|sk
0W28A|4rnk1/3q1p2/1pp5/6Bp/4P3/1Q3N1r/5P2/R3R1K1 w - -|e1e3 d7g4 g1f1 h3h1 f1e2 h1a1|1262|sk
03NlW|r2q2k1/p1p1b1pn/2pp3p/5r1P/8/2N5/PPPBQPP1/R3K2R b KQ -|e7f6 e2e6 g8h8 e6f5|1264|fk
04vvt|8/8/2p1RN2/4P1k1/3PK1P1/r7/4b3/8 w - -|e6c6 e2f3|1264|m1
018Iz|8/3P4/8/1kP2pbP/8/5K2/8/8 b - -|b5c5 h5h6 c5c6 h6h7 c6d7 h7h8q|1265|eg pr
02IiD|r4bkr/5N1p/p1q3p1/3np3/4R3/Q1P5/1P4PP/2B2R1K b - -|f8a3 f7h6 g8g7 f1f7|1265|m2
033ej|5k2/6pp/p5p1/1r2N3/1P5n/2P2P2/P4P1P/4R1K1 w - -|a2a3 b5e5 e1e5 h4f3 g1f1 f3e5|1265|df fk
0BMIV|r4rk1/pp3ppp/2n5/q7/1bpPp3/P4Q2/1PPBNPPP/R3K2R w KQ -|d2b4 c6b4 f3c3 b4c2|1265|pn
02Ojk|r1bq2k1/pp1nbrpp/2p1pn1B/2Pp1pN1/3P4/2N4P/PPQ1PP2/R3KBR1 b Q -|g7h6 g5e6 g8h8 e6d8|1266|da
03BPz|8/2Q2kpp/p4q2/1p1P4/1P6/7P/6PK/8 b - -|f6e7 d5d6 e7c7 d6c7|1266|eg
0EsxJ|8/1P6/Pk3p2/6pP/5b2/8/4K3/8 b - -|b6a6 h5h6 a6b7 h6h7 f6f5 h7h8q|1266|eg pr
0UVfO|8/pk6/3r3p/4Q1p1/1P2p3/P5PP/3r1KP1/8 w - -|f2e3 d6d3 e3e4 d2e2 e4d3 e2e5|1266|sk
12xzS|3r1r1k/1R2N1pp/p3p3/8/3BQ3/8/P2q1PPP/4R1K1 w - -|d4a1 d2f2 g1h1 f2f1 e1f1 f8f1|1266|br
013hi|2k5/bpp2B2/p1np4/4pR2/PP2P1q1/1NPP2P1/5RK1/8 b - -|a7f2 f7e6 c8d8 f5f8 d8e7 e6g4|1267|da fk
01uDg|1q2nr1k/5p1p/4NP2/p7/5p1Q/4R3/1PP3PP/1K6 b - -|f4e3 e6f8 e8f6 h4f6|1267|hg
04kz9|r1b3k1/2p3pp/1p1b3r/p2pN3/1n1PP3/1P4qP/PB2BRP1/R4QK1 b - -|h6h3 f2f8 d6f8 f1f7 g8h8 f7f8|1268|df
0557I|7B/1p1k1p1p/3pp3/4b2N/2P4q/1QP5/PP3PPn/R6K w - -|h8e5 h2f3 e5h2 h4h2|1268|da m2
05ToE|8/8/4k3/R5Bp/4n2P/1r6/4K3/8 w - -|a5a4 e4c3 e2d3 c3a4|1268|da fk
08fwr|8/1p3p1k/6p1/2P5/1P5p/5P2/3KQP2/1q6 w - -|e2e4 b1e4 f3e4 h4h3 d2e3 h3h2|1268|eg
0BkDA|6k1/5pp1/7p/8/n2Pp3/R2pP2P/1r3PP1/1R4K1 w - -|b1b2 a4b2 a3a2 d3d2 a2b2 d2d1q|1268|pr
08931|1q6/6pk/p6p/3Q4/P5PK/2P2q1P/5P2/8 w - -|d5f3 g7g5 h4h5 b8e8 f3f7 e8f7|1269|eg
04aK0|rBb1qrk1/pp2bppp/4p3/8/2B5/1QP5/PP3PPP/3RK1NR b K -|a8b8 c4b5 e8d8 d1d8|1270|tr
0Kalq|2R5/pp3ppk/7p/5q2/8/4PBP1/PP2nP1P/4R2K w - -|c8c2 f5f3|1270|hg m1
0TEIq|2rr4/pp3kp1/2q1p2p/8/1Q6/6P1/PP3PP1/1K1RR3 w - -|d1d8 c6c2 b1a1 c2c1 e1c1 c8c1|1271|br
02CQe|r5k1/1b4b1/2p1p2p/pp4pQ/8/P5BP/1Pq3PN/5R1K b - -|c6c5 h5f7 g8h8 f7b7|1272|fk
0NgNm|5rk1/1qrn1ppp/p2pbb2/1p6/1P1BPP2/P6P/3N2P1/1BRQ1RK1 w - -|c1c7 f6d4 g1h1 b7c7|1272|hg
0XpCB|4r1k1/BR3pp1/2p2n1p/8/8/P1P2P2/2PQ1K1P/7r w - -|b7b8 h1h2 f2g3 h2d2 b8e8 f6e8|1272|sk
15bJJ|3r4/p3bk1p/5pp1/4n3/2p2Q2/4B3/PPp2PPP/R5K1 w - -|a1c1 d8d1 c1d1 c2d1q|1272|pr br m2
01eyQ|r2qk2r/3pppb1/p5pp/1p1n4/3p3B/3P1Q2/PPP2PPP/R3RBK1 b kq -|d5f6 h4f6 g7f6 f3f6|1273|pn
01jao|2kr3r/ppp2ppp/2nbp3/6B1/P2P2n1/2N2N1q/1PP1BP2/R2QR1K1 w - -|e2f1 d6h2 g1h1 g4f2|1273|df m2
036BY|3rB1k1/p2P4/1pp1p2p/2n2pb1/2P5/P2n1R2/6PB/5R1K b - -|c5d7 f3d3 d8e8 d3d7|1273|hg
051Lk|1r6/2R2k1p/1p2rnp1/3p1pq1/PN1Pp3/6P1/6B1/4QK1R b - -|e6e7 c7e7 f7e7 b4c6|1273|df
0Fj2s|8/pp4Q1/8/3p1pk1/8/1KP5/PP5q/6r1 b - -|g5f4 g7c7 f4g5 c7h2|1273|sk
0KU4f|r4r2/p3nk2/5p1Q/4pPp1/1p1pP3/P2P1R2/P5PP/6K1 w - -|a3b4 f8h8 h6h8 a8h8|1273|tr
0xErh|3rk2r/1p1q1p2/pQ2b2p/4R3/5N2/2N5/PPP2PPP/2K5 w k -|f4e6 d7d2 c1b1 d2d1 c3d1 d8d1|1274|br
02luq|6r1/2pk1p2/p7/1p1PQP2/8/2P4q/P1B1R3/4R2K w - -|e2h2 h3f3 h2g2 f3g2|1275|m2
06zIZ|r1b2rk1/p2pbpp1/2p4B/2q1P3/8/2nB2Q1/PPP3PP/2KR3R b - -|c3a2 c1b1 a2c3 b2c3 a8b8 b1c1|1275|dm pn
083ET|1k5r/1p3p2/2b2r2/n3N2p/7P/1PPB4/P1K5/4R3 b - -|h8e8 e5c6 b8c7 e1e8|1275|da
044fo|8/2k5/2b1P3/8/P1B2r2/1KP5/1P6/3R4 w - -|c4d5 c6a4 b3a3 a4d1|1276|sk
0PvJQ|3Qn1k1/pp3rpp/8/3p4/P7/1P1q1P2/1B2r1PP/R3R1K1 w - -|b2a3 d3e3 g1h1 e2e1 a1e1 e3e1|1276|br
00qoE|1n1q2rk/p3b1p1/1pr1p1RB/2p1P3/4N3/2PP1N1P/P3B2K/6R1 b - -|g7h6 g6h6|1277|m1
00tB9|1k1r3r/1bq1b1p1/p2p4/2nBp1P1/4P3/4BP2/1PPQN3/2KR3R w - -|d5b7 c5b3 c1b1 b3d2|1277|pn
03Qdr|r6r/1p1kbpp1/6p1/p1pp4/6P1/P2P3P/1PP2PK1/R1B1R3 b - -|h8h4 e1e7 d7e7 c1g5 e7d7 g5h4|1277|df fk
05Pdl|8/k7/2PKp3/4P3/2P5/5bp1/6B1/8 w - -|d6d7 f3g2 c6c7 g2b7 c7c8q b7c8|1277|eg hg
09djv|8/pq1p2rk/6p1/3n1R1p/2rPQ3/B1P1P3/P4PPP/6K1 b - -|c4c3 f5h5 h7g8 e4e8|1277|pn m2
01EUl|r2qk2r/ppp2pp1/2p2n2/7p/3bP1b1/2N3Q1/PPP2PPP/R1B1KB1R w KQkq -|h2h3 d4c3 g3c3 d8d1|1278|m2
07gkD|3rr1k1/p3qppp/5n2/b1p3B1/8/2PP1Q2/PP1N1PPP/R4K1R w - -|d2e4 f6e4 g5e7 e4d2 f1e2 d2f3|1278|pn fk
0X5lx|8/8/2k3KP/6R1/8/p7/7r/8 w - -|g5h5 h2h5 g6h5 a3a2 h6h7 a2a1q|1278|eg pr
0pn0H|2r2rk1/pp3p1p/3Q2p1/2RP4/3q4/8/P4PPP/R5K1 w - -|c5c8 d4a1 c8c1 a1c1|1279|br hg m2
00ZeT|1Q1k4/4r3/2q4p/2p1pp1P/2Bb4/1P6/P6K/4R3 b - -|d8d7 c4b5 c6b5 b8b5|1280|pn
02LLO|6k1/3q1p1p/6p1/3nN3/3Q4/P7/2RK1PPP/3r4 w - -|d2d1 d5c3 c2c3 d7d4|1280|da pn
08wiN|8/8/3p1k2/1p1K2p1/3P2P1/7P/8/8 b - -|b5b4 d5c4 f6e6 c4b4 e6d5 b4c3|1280|dm eg
042LP|rk6/p1R2Q2/2ppN2B/3q4/4K3/6rP/6P1/8 w - -|e4f4 d5e5|1281|m1
0516t|1k2r3/ppn3p1/2n1p3/5p1P/q1PP1P2/5QNP/PR4B1/K7 b - -|a4c4 f3c6 c4c6 g2c6|1281|pn
06GKA|8/5pk1/1q3np1/p3Q3/6p1/4R2P/7K/8 w - -|h3g4 b6e3 e5e3 f6g4 h2g1 g4e3|1281|df fk
06dvw|5rk1/ppb2p1p/2p3p1/6q1/3Q1p2/P1PP3P/1P3PP1/R3R1K1 w - -|e1e2 f4f3 d4g4 g5g4 h3g4 f3e2|1282|pn
0GD5j|k1rnn3/6qp/p2pp3/2p2P2/1p2P3/1P1P1N2/PNP1Q3/2K4R w - -|b2c4 g7a1 c1d2 a1h1|1282|sk
05Apb|4r3/pp1Q1pk1/2p3p1/8/2pP4/2N1qP2/P1K4R/8 w - -|h2e2 e3d3 c2b2 e8e2|1283|da
06hFC|4rr1k/pp3pb1/3p1N1P/2p1nRQ1/3qP3/3P2P1/P1P3BK/8 b - -|g7f6 g5f6 h8h7 f6g7|1283|m2
005Bm|4rk2/p1q5/1p3Q1b/8/1p5N/2P1p3/P3P3/2K5 b - -|c7f7 h4g6 f8g8 f6h8|1284|pn m2
03RXa|2kr3r/Qpp2p2/p1p5/q2b3p/8/B2P3P/1PP5/2K1R2R b - -|d5h1 a7a8 c8d7 e1e7|1284|m2
03Bwi|2k4r/p1p3b1/Pp1p4/1P1P1b1p/2B1rBp1/6P1/5P1P/2R2RK1 w - -|c4d3 e4f4 g3f4 f5d3|1285|da
06gjN|5r1k/r1p4p/p1Pp2pq/4p1N1/1PB1pn2/8/P2Q1P1N/6RK b - -|f4h3 g5f7 f8f7 d2h6|1285|da fk
0SzV4|1R6/1P2k3/4p1p1/7p/5P1P/1r1p1PK1/8/8 w - -|b8g8 d3d2 b7b8q b3b8 g8b8 d2d1q|1285|eg pr
03VbK|r1bqkb1r/pp3pp1/5p1p/3p4/3N4/2NQ4/PPP2PPP/R3K2R b KQkq -|f8b4 d3b5 c8d7 b5b4 d8e7 b4e7|1286|fk
053dH|rn2kb1r/pQp1pppp/8/4q3/2b5/8/PP1PBPPP/R1B1K1NR b KQkq -|c4d5 b7c8|1287|m1
0816p|r2q1rk1/pp3pbp/6p1/2p1p3/2PnP3/2NQB2P/P4PP1/1R3RK1 w - -|b1b7 d4f3 g2f3 d8d3|1287|da
0y7zZ|4q1k1/3p1ppp/rpbQ4/p7/5B2/P5P1/1P3K2/4R3 b - -|e8f8 d6f8 g8f8 f4d6 f8g8 e1e8|1288|df br
00AdI|3r4/4kp1p/1PQ1p1p1/p3b3/1p2P2P/1P6/6PK/8 w - -|h2h3 d8d3 g2g3 d3g3 h3h2 g3c3|1289|da
00KYU|3r4/p2n2kp/1p2Bpp1/2r2N2/4q3/6QP/P5P1/5R1K b - -|g7f8 g3d6 f8e8 d6e7|1289|m2
04WfL|r1b1k2r/1p3pp1/p7/2p1b3/2BPP2q/P2P2PP/4N2K/R2Q1R2 w kq -|d4e5 h4h3 h2g1 h3h2|1289|m2
06BuX|3rr3/5ppp/1pQ1kn1q/3p4/3PP3/2K2P2/PPP4P/4R2R b - -|d8d6 e4d5 e6f5 c6d6 e8e1 h1e1|1289|da
07cZh|6k1/1q3ppp/pp2pb2/4Nn2/P4PP1/2N4K/1P1Q3P/8 b - -|f5h6 g4g5 f6e7 g5h6|1289|fk
021GH|6Q1/pp4p1/3R3p/7k/2P4n/4P2P/5qPK/8 w - -|g8g7 h4f3 h2h1 f2e1|1290|pn m2
07DLB|6k1/p3pp1p/3p2p1/Q1pPb3/4q2P/6P1/Pr1B1P2/3R1K2 b - -|e4d5 a5d8 g8g7 d2h6 g7h6 d1d5|1290|da
09FtK|r3k2r/1pQ2p2/p1b1pPp1/Bq3nNp/3p1P2/1P1P4/P5PP/R4RK1 b kq -|b5d5 c7f7|1290|m1
0VTpy|2kr3r/2p2Qpp/1b6/4p3/8/1KPq4/1P5P/R1B4R b - -|d3d5 f7d5 d8d5 a1a8 c8b7 a8h8|1290|sk
02O8w|2r2rk1/5pp1/p5np/b2p4/3P4/Pq1BPN2/1PR2QPP/3R2K1 w - -|c2c8 b3d1 f2f1 d1f1 g1f1 f8c8|1292|hg fk
03i36|r4rk1/pQp3p1/3p1q1p/2b1pb2/8/2PP1N2/PP1N1PPP/R4RK1 b - -|f5d3 b7d5 g8h8 d5d3|1292|fk
02SWp|Q7/6pk/7p/6PP/8/pq6/5PK1/8 b - -|a3a2 g5g6|1293|eg m1
04Ju3|r3n2k/p5bp/1p1p2p1/2p3qP/2Q1Nr2/5P2/PPP3B1/2KR3R w - -|h5g6 f4e4 f3f4 g5f4 c1b1 e4c4|1293|da
092FX|8/6p1/1K6/P2p4/8/4Bkp1/5P2/8 w - -|b6c5 g3g2 a5a6 g2g1q|1293|eg pr
0KXWt|r4rk1/1p2ppbp/p1np1np1/q7/N3PP2/1P3B2/1P1B2PP/R2QK2R b KQ -|a5b5 f3e2 f6e4 e2b5|1293|tr
02hO3|8/1b6/pk2p3/1p1pb3/1P2P3/P1PBK1P1/3R1Prr/1N1R4 w - -|f2f4 g2g3|1294|m1
07ZS4|r1bqk2r/1p3ppp/p1n1p3/2bpP3/5Pn1/2NB1N2/PPP1Q1PP/R1B1K2R b KQkq -|c6d4 f3d4 c5d4 e2g4|1294|da
0GjTZ|8/5Rp1/1p5p/p1pBk3/2P5/4P1PP/1r3bK1/8 w - -|f7f2 b2f2 g2f2 a5a4|1294|dm
0nnNb|8/8/4k3/p2r1ppp/PpKB4/1P2PPPP/8/8 b - -|e6d6 e3e4 f5e4 f3e4 d6e6 e4d5|1295|tr
06LGK|2r3k1/6p1/R4p1p/1p3P2/3p1bP1/P2P1N1P/1P6/6K1 w - -|f3d4 f4e3 g1g2 e3d4|1296|fk
02VaY|r4r2/pp1n2bk/1q1pp1R1/7p/3PP2P/6R1/PPPQB3/2K5 b - -|g7d4 d2h6|1297|m1
0BH89|8/2p5/3p4/3r4/7P/6P1/1pBK1R2/k7 w - -|d2c3 d5c5 c3d3 c5c2 d3c2 b2b1q|1297|df pr
0LvII|8/2kB4/2P5/8/1p6/PKb5/8/8 b - -|b4a3 b3c3 a3a2 c3b2 a2a1q b2a1|1297|eg hg
05NAJ|r3k2r/ppp2pp1/2np2n1/4p2p/2P3qP/P1BP1NP1/1P1QPPK1/R4R2 w kq -|d2g5 g6f4 g5f4 e5f4|1298|pn
098zl|4k3/pp3pr1/5p2/8/4B1q1/2P1B3/PP3PP1/3R1RK1 w - -|e4f3 g4f3 e3g5 g7g5 f1e1 e8f8|1299|dm pn
05M2H|1R6/5pk1/3P4/1P1K1B1p/4Pp2/2r2n2/4R3/1r6 w - -|d6d7 b1d1 e2d2 d1d2|1300|m2
0rxWN|r6k/1p4pp/pqpr1n2/6p1/2B5/8/PPP1Q1PP/3R1R1K b - -|a8e8 e2e8 f6e8 f1f8|1301|br m2
02XyH|r2q1rk1/pp2bppp/2b1pn2/4N3/3PN3/3B4/PP3PPP/R2QR1K1 b - -|d8d4 e4f6 e7f6 d3h7 g8h7 d1d4|1302|da
04dFj|2r2rk1/1b1n1pp1/p3p2p/qp1pP3/8/3BPNP1/PP1KQPP1/3R3R w - -|b2b4 a5b4|1302|m1
0C7cw|8/1P6/K1n4r/2k5/P7/2R5/8/8 b - -|c5d6 c3c6 d6c6 b7b8q|1303|pr
0XRwK|8/3k1p2/6rp/3K4/8/2Q5/8/8 w - -|c3b4 g6g5 d5c4 g5g4 c4b3 g4b4|1303|sk
0aIwq|r4rk1/pp3pb1/2np1qp1/4pP1p/4P3/2PB2QP/PP4P1/RNB3K1 b - -|c6e7 c1g5 f6g5 g3g5|1303|tr
000lC|3r3r/pQNk1ppp/1qnb1n2/1B6/8/8/PPP3PP/3R1R1K w - -|d1d6 d7d6 b7b6 a7b6|1304|hg
05PUN|5rkr/1p2RB1p/p2p3Q/2n5/2Pq1PP1/8/PP6/2K4R b - -|f8f7 e7e8 f7f8 h6f8|1304|m2
06mkd|8/8/8/R7/1p6/1kpp4/8/2K5 w - -|a5a1 d3d2 c1d1 b3b2 a1a5 c3c2|1304|eg
08qTY|r1b1kb1r/2q2p1p/p2p1n2/1pp1p1p1/3nP1PN/PP1P3P/1BP1NP2/R2QKB1R w KQkq -|h4g2 d4f3|1304|m1
0EjG0|3r2k1/5p1p/p2qb1p1/1p6/3P4/1PR5/P2Q1PPP/1B4K1 w - -|c3d3 e6f5 d3e3 f5b1|1304|sk
04jgc|1r4k1/p3bppp/2rpb3/q1nnp3/2N1P3/P3BP2/1PB1Q1PP/1R1R2K1 b - -|a5c7 e4d5 e6d5 d1d5|1305|fk
06Tp7|2k3nr/1p3Bp1/6p1/1Np5/8/8/PP1R1P1b/4K3 b - -|h2f4 f7e6 c8b8 d2d8|1305|m2
0HTLv|r1b1k2r/1p3pp1/p2p1q1p/4p3/1P1bP3/P1N2Q1P/2P2PP1/3RKB1R w Kkq -|f3f6 d4c3 e1e2 g7f6|1305|hg
004JD|3r4/R7/2p5/p1P2p2/1p4k1/nP6/P2KNP2/8 w - -|d2e3 a3c2|1306|m1
05eJI|2kr1b1r/1pp1q1pp/p1n2pb1/3N4/P3P3/1Q5P/1P3PPN/2RR2K1 b - -|e7e6 d5b6 c8b8 b3e6 d8d1 c1d1|1306|da
05uii|r7/1p2q1k1/2p1rppp/2P1p3/pQ2P1P1/Pn2NN1P/1P3P2/4R1K1 b - -|e7c5 b4b7 e6e7 b7a8|1306|fk
0Aceb|8/2p2Qbk/pp2P3/5p2/P5b1/3q4/5R2/6K1 b - -|d3h3 f2h2 h3h2 g1h2|1306|pn
08xqh|4rrk1/pppbQp1p/5npB/3P4/8/2N3R1/P1q2PPP/1R4K1 w - -|e7f6 c2b1 c3b1 e8e1|1307|br m2
0T5s5|R7/P5k1/8/6K1/r5p1/6P1/5P2/8 w - -|a8f8 g7f8 a7a8q a4a8|1307|eg hg
0ncJM|r1b1k2r/pp1nppbp/1qp2np1/3p4/3P1B2/P1N1PN1P/1PP1BPP1/R2QK2R b KQkq -|b6b2 c3a4 b2a1 d1a1|1307|tr
08zLJ|r5k1/3bQ1pp/3pp3/p1p5/4P3/2NP3P/1q4P1/5R1K b - -|b2c3 e7f7 g8h8 f7f8 a8f8 f1f8|1308|br fk
0PzC8|1r6/1bQ1n1kp/p2p1rpq/1p1P4/8/P7/1P2B2R/3R3K b - -|h6g5 c7e7 g7g8 e7h7|1308|hg
0aA5l|r4k1r/2p1b3/p2p1n2/1P2p3/4P3/1QP2qN1/1P3Pp1/R1B1R1K1 w - -|e1e3 h8h1 g3h1 g2h1q|1308|pr m2
06UJo|1r1q2k1/p1p1rpp1/1pB4p/2B3n1/8/6Q1/PPP3PP/R3R1K1 b - -|e7e1 a1e1 b6c5 e1e8 d8e8 c6e8|1309|fk
08IFn|5k2/1b4p1/pp4p1/2p2pN1/2Pp1Pqr/3P2P1/PP1Q1K2/4R3 w - -|g3h4 g4g2|1310|m1
0LybU|Rr4k1/5ppp/4p3/3p4/2qPn2Q/4P1PP/R4P1K/2r5 b - -|c1b1 h4d8 b8d8 a8d8|1310|br m2
09KaH|r2k3r/pp1b1Qpp/1b5q/2pNP3/3P2n1/3BP3/PP4PP/R1B2RK1 w - -|e5e6 h6h2|1311|m1
06ugD|r2q2nr/ppBk1Bpp/8/2pN4/2NpP3/8/PPb2PPP/R3K2R b KQ -|d8h4 c4e5 d7c8 f7e6|1312|m2
009FP|r1b1k1nr/ppp2pbp/3ppqp1/8/2BnP3/N2P2QP/PPP2PP1/R1B1K2R b KQkq -|e6e5 c1g5 f6g5 g3g5|1313|tr
0252h|r2qkb1r/p5pp/2p1p3/3p1n2/3P4/2P2Q1P/PP4P1/RNB2RK1 b kq -|f5h4 f3f7|1313|m1
0rXO4|r4rk1/p3n1bp/1pn3p1/2p1pqN1/B2pQ3/3P4/PPP2PPP/R1B1R1K1 w - -|a4c6 f5f2 g1h1 f2f1 e1f1 f8f1|1313|br
0D3Pa|r1b1k2r/pppp1ppp/1qn2n2/2b5/1PB1P3/2PPBQ2/P4PPP/RN2K1R1 w Qkq -|b4c5 b6b2 f3e2 b2a1|1314|tr pn
03bHo|r1bqk2r/ppppnppp/8/3P4/1bB5/5N2/PP1N1PPP/R2Q1RK1 b kq -|d7d6 d1a4 c8d7 a4b4|1315|fk
02jvs|6k1/1p2ppbp/3p4/p4p2/1q1P1B1P/4PN2/P4PP1/K1R5 b - -|a5a4 c1c8 g7f8 f4h6 b4c3 c8c3|1316|pn
0BRE6|5Rk1/6r1/3Np3/ppP1P1qQ/3n2P1/P7/7P/6K1 b - -|g8f8 h5e8|1316|m1
0YyLX|8/1p1r4/p3Q3/P5kq/5p2/1P4p1/3p2P1/3R2K1 w - -|e6d7 h5d1|1316|hg m1
0Yefp|8/1pRr1ppk/4p2p/p2q3P/Pb1P1Q2/4B3/1P3PP1/6K1 b - -|b4d6 c7d7 d6f4 d7d5 e6d5 e3f4|1317|hg
0Aj5Z|8/6R1/8/4P3/6kp/6r1/7K/8 b - -|g4f3 g7g3 h4g3 h2g1 g3g2 e5e6|1318|eg
003S3|r4k1r/pNqnppb1/6pn/2p3Np/7P/2P2Q2/PP3PP1/R1B1K2R b KQ -|a8b8 g5e6 f8g8 e6c7|1319|pn
05Ake|1k4r1/ppp2q2/2n5/7p/3PR3/2PB4/PP1Q2KP/RN6 w - -|g2h1 f7f3 d2g2 f3g2|1319|m2
00pVS|r1b1kbnN/ppp3pp/3p4/8/8/2NP4/PPP4P/R2QKBq1 b Qq -|c8h3 d1h5 g7g6 h5h3|1320|fk
0Bz7e|7k/7p/3R4/p4p2/P3pP2/2b1N3/1r3KPP/8 w - -|f2g3 c3e1 g3h3 b2b3 g2g3 b3e3|1320|pn
030I0|5r2/4r1k1/3p1pbp/1Pp5/2P5/P2PqR1B/4P2p/1R2QK2 w - -|h3g2 e3g1|1321|m1
01eLD|8/p5qk/1pP5/5Q1p/8/P5P1/6KP/3r4 b - -|h7h8 f5h5 h8g8 h5d1|1323|fk
06TYh|1br2r2/p3R1kp/1p6/2p2q2/2Q5/8/PP3PPP/R5K1 b - -|f8f7 e7f7 f5f7 c4g4|1323|fk
08TCO|2brr1k1/p3bp1Q/1qp3p1/5R2/4B3/P1B5/1PP3PP/R6K b - -|g8h7 f5h5 h7g8 h5h8|1323|pn m2
0FlSr|2kr3r/ppq2pQ1/3p4/4pP2/1P2P3/2P3R1/P5P1/R5K1 w - -|a2a4 c7b6 g1f1 h8h1 f1e2 h1a1|1324|sk
00kZF|r3r3/1p1n2pk/2p1pq1p/2P5/1p2R3/P2Q1N1P/5PP1/R5K1 b - -|f6a1 e4e1 h7h8 e1a1|1325|da
05YyZ|8/8/8/7p/2k1Q2P/P2r4/1PK2P2/3r1b2 b - -|d3d4 e4c6|1325|m1
0VGu5|2R2b2/5p1k/4pB2/4P2P/8/8/1rp5/5K2 w - -|c8f8 c2c1q|1325|pr m1
0mnGS|b2r2k1/5p2/4n2p/6p1/1p1B1n2/3B1P2/q1P3PP/2RQR2K w - -|d4f6 d8d3 d1d3 f4d3|1325|tr
04SwP|6k1/pp6/8/5bN1/1pP2P2/1P5p/Pr1p4/R2K3R w - -|g5h3 f5g4|1326|m1
03mG5|6k1/4p2p/p2pN1p1/1p1P3r/2P5/1P2Bq2/P2Q1P2/5KRr w - -|d2d4 h1g1 f1g1 f3h1|1327|df m2
0JZHG|r5k1/pp3pp1/3p4/4p3/2PnP3/4K2R/nP4P1/3R4 b - -|a8c8 d1h1 f7f5 h3h8 g8f7 h8c8|1327|sk
03tWQ|2k3r1/p4R1p/2p1p3/8/4Q3/q5P1/P6r/5R1K w - -|h1h2 a3g3 h2h1 g3h3|1328|m2
01VQD|r1b2rk1/ppp2p1p/6p1/1N1P2q1/1PPbBp2/6n1/1P2Q1PP/R1B2R1K w - -|h2g3 g5h6 e2h5 h6h5|1330|m2
02zuS|2r3rk/3R2pp/6b1/4B2P/2q1p1Q1/8/6PK/8 b - -|g6h5 e5g7 g8g7 g4g7|1330|m2
070Gp|4B3/P4p1p/6p1/2pb4/2p5/2K2k1P/8/8 b - -|f3g3 e8f7 d5f7 a7a8q|1330|df eg pr
0EU7T|q7/3P1pk1/5bpp/8/8/2p2QPP/2B2PK1/8 b - -|a8a2 f3f6 g7f6 d7d8q|1330|df pr
0bX47|r1bqk2r/ppp2p2/3p1n1p/2b1p1p1/2B1P2B/2NP1Q2/PPP2PPP/R3K2R w KQkq -|h4g3 c8g4 f3f6 d8f6|1330|tr
0fs1x|3r2k1/p1p3pp/8/2p1R2Q/3p1q2/5R2/P1n2KPP/1r6 b - -|f4e5 h5f7 g8h8 f7f8 d8f8 f3f8|1330|br
00jCD|r4r1k/ppp1b1pp/3qQn2/6B1/8/2N5/PPP2PPP/R4RK1 w - -|e6b3 f6g4 g2g3 e7g5|1331|da
01o3H|r4rk1/BRp2pp1/3b3p/8/2P2P2/6P1/P6P/3R2K1 w - -|c4c5 a8a7 b7a7 d6c5 g1f1 c5a7|1331|df fk
07lMF|4rnrk/pp3p1p/2pq1PpQ/3p2P1/3P1R2/2N4P/PPP5/3R2K1 b - -|f8e6 h6h7 h8h7 f4h4|1331|df m2
0M6ZK|1k6/p2r2pp/1p1p4/2pNnqP1/Q1P4P/4P3/PP6/2KR4 b - -|e5d3 d1d3 f5d3 a4d7 d3c4 d5c3|1331|df dm
06loL|r1b2rk1/4bppp/p2ppq2/1p6/4PP2/P2BB2P/1PPQN1P1/R6K b - -|f6b2 e3d4 b2a1 d4a1|1332|tr
081pk|8/1PK5/2R1pk2/1r3p1p/8/8/8/8 b - -|h5h4 c6b6 b5b6 c7b6|1332|eg
02WmK|8/8/2p5/P7/kP6/3K1p2/8/8 b - -|a4b4 a5a6 f3f2 d3e2 b4c5 a6a7|1333|eg
07tIn|1r3r2/5n2/p1k1bQB1/2N5/7P/2P3P1/q4P2/2KR4 w - -|c5e6 a2b2|1333|m1
0ARjd|r2q1rk1/1b1nbpBp/2p2n2/p2p4/1pQP4/1B3P1P/PPP1NP2/2KR2R1 b - -|d5c4 g7f6|1333|da m1
0DMLv|8/4B2N/p1p3p1/5p2/5k2/P2K1P2/6rP/8 b - -|g2h2 e7d6 f4f3 d6h2|1333|sk
01m5k|4r1k1/pp2rp1p/5Rp1/1q6/8/1P4Q1/P4PPP/5RK1 w - -|a2a4 b5f1 g1f1 e7e1|1334|df m2
04Hd0|8/1p4k1/p1q2p2/2b5/7p/6rP/PP1BQ1P1/R3R2K w - -|d2c3 g3h3|1334|pn m1
02GOf|8/8/5kp1/1p3p2/p1p2P1p/P1P1KP1P/1P6/8 b - -|g6g5 f4g5 f6g5 f3f4 g5g6 e3d4|1335|df eg
0598v|r1r3k1/1q1n1ppp/p2bpnb1/8/P1pN3P/2N1P3/3PBPP1/B1RQK2R b K -|b7g2 e2f3 g2h1 f3h1|1335|tr fk
0AX8r|rn2qr2/pp1bbkpn/2p1P2p/3p1P2/6PB/2NP4/PPP1Q2P/R3KB1R b KQ -|d7e6 e2e6|1335|m1
05HRv|r2qkb1r/pp3ppp/4bn2/2p1Q3/3pPP2/3P4/PPP1N1PP/RNB2RK1 w kq -|f4f5 f8d6 e5d6 d8d6|1336|tr
0kBcT|5rk1/1pr4p/4R1pQ/6N1/p2p4/P1N1p3/1P1q2PP/1R4K1 w - -|b1d1 d2f2 g1h1 f2f1 d1f1 f8f1|1336|br
02kCY|8/8/8/7p/p1b5/P5kP/2p3P1/2B3K1 b - -|g3h4 g1h2 c4f1 g2g3|1337|eg m2
0339q|8/2pbb2p/8/2p1kpP1/2PpB3/1P1N1K2/r6P/2B5 b - -|e5d6 c1f4 d6e6 e4d5|1337|m2
08Hmx|6k1/5b1p/1R4p1/5p2/PP1b4/4rB2/6PP/5RK1 w - -|b6b8 e3e8 g1h1 e8b8|1337|da
01KFo|5rk1/ppq2ppp/3bp3/3p1nP1/3P3P/2P1B3/PP2Q1P1/R4RK1 w - -|h4h5 d6h2 g1h1 f5g3 h1h2 g3e2|1338|da fk
05KVJ|8/2R2Bpp/5p1k/2b3r1/8/5r2/P4P1P/3R1K2 w - -|d1d5 f3f2 f1e1 g5g1|1338|m2
05l29|2r1r1k1/4qppp/p3p3/1p1bP3/2nQ4/2N2N2/PP3PPP/3RR1K1 b - -|c4b2 c3d5 e6d5 d4b2|1338|da
01OfD|8/1p6/k1q5/7P/p7/6P1/4Q2K/8 b - -|c6b5 e2b5 a6b5 h5h6 a4a3 h6h7|1339|eg
03XLo|4r3/1p2kpp1/p1n3b1/8/7Q/P6P/1P1b2P1/3rNR1K b - -|e7d7 h4g4 d7c7 g4d1|1339|fk
04Ih2|2Q5/1p3kp1/3p2p1/1Q1Pp3/2N1n3/P7/K1q5/8 w - -|b5b2 e4c3 a2a1 c2d1 b2c1 d1c1|1339|pn
04oyE|r1r3k1/5pbp/1np1q1p1/1p2p3/8/2B3P1/P2Q1PBP/R2R2K1 b - -|e5e4 c3g7 g8g7 d2d4 e6f6 d4b6|1340|df fk
0YLZ2|8/6k1/5p2/5QP1/3PK2q/4PP2/8/8 w - -|f3f4 h4h1 e4d3 h1b1 d3d2 b1f5|1340|sk eg
04Utd|8/6p1/2p4p/3pNk2/5P1K/P4RP1/7P/5q2 b - -|g7g5 f4g5 f1f3 e5f3|1341|da
09b6c|rn1qk2r/ppp1p1bp/3p2p1/5b2/2PPQ3/5N2/PP3PPP/R1B1KB1R w KQkq -|e4d5 c7c6 d5f5 g6f5|1341|tr
0Fnsl|4k3/pR4Qp/4p3/7P/1p2b3/b7/5PK1/2r5 w - -|g2h2 c1h1 h2g3 h1g1 g3f4 g1g7|1341|sk
00761|3r2k1/1b3pbR/p2P2P1/3p2N1/2p5/2P2N2/PP6/2K5 b - -|f7g6 h7g7 g8g7 g5e6 g7g8 e6d8|1343|df fk
0QF52|r1r3k1/1p4pp/1p2Qp2/8/2PR4/P1q5/5PPP/3R2K1 b - -|g8h8 e6c8 a8c8 d4d8 c8d8 d1d8|1343|br
03YTT|r3k2r/ppp1qpp1/1bnp4/4pN1b/2B1P1n1/1QPP3P/PP1N2P1/R1B1RK2 w kq -|f5e7 g4h2|1344|m1
04NEC|1k5r/1pp4p/p7/3r4/3n2Q1/1P6/P4PP1/2R2RK1 w - -|g4g7 d4e2 g1h1 d5h5|1345|fk m2
04SC7|2r2rk1/1p3pp1/p1nq3p/2Rpp3/3P4/P2QPN1P/1P3PP1/5RK1 w - -|f1c1 e5e4 d3b3 e4f3|1345|fk
04aWV|5rk1/5ppp/R7/3N4/1P1bP3/3P2KP/1r4P1/3R4 w - -|a6d6 d4e5 g3f3 e5d6|1345|fk
00fXd|8/Q5b1/p2kp3/1p2qpN1/1P6/P7/4nPP1/5K2 b - -|d6d5 a7c5|1346|m1
04ri9|6k1/p3B3/2b2bPQ/q1P5/4p3/P2r4/8/5R1K b - -|e4e3 h1g1 e3e2 h6h7|1346|dm m2
06dfb|8/p6k/1p3Qpp/6P1/2P3P1/1P4K1/P7/6q1 w - -|g3h4 g1h2|1346|eg m1
00dnp|8/Q7/7r/8/6K1/1r2k1p1/6P1/8 b - -|e3e2 a7a2 e2e3 a2b3|1347|fk
03DB8|6k1/4R3/2r2K1p/8/5P1N/3p4/P5P1/8 w - -|e7e6 c6e6 f6e6 d3d2 h4f5 d2d1q|1347|pr
03mo2|3r1rk1/pbp2pqp/2p3p1/4R3/3P4/P1PB3P/3Q1PP1/4R1K1 w - -|d2g5 f7f6 g5g3 f6e5|1347|fk
06fJG|6rk/5R2/8/5BKP/3b2P1/8/8/8 w - -|g5h6 d4e3 g4g5 e3g5|1347|m2
0VCY2|8/p7/2p4P/8/1k3N2/4K3/b7/8 b - -|a2b1 f4d3 b4c4 h6h7 b1d3 h7h8q|1347|pr
01PBg|5r2/2p2pbk/4p1p1/5n1p/1q3P1P/pP3Q2/P5P1/1BBR3K b - -|f5h4 f3h5 h7g8 h5h4|1348|pn
03rSW|2br3k/p3R1pp/1bp5/8/2BnP3/2N3B1/P2K2PP/8 w - -|g3e5 d4f5 d2c2 f5e7|1348|da
08Bb2|4r1k1/1p4b1/p1p1b1Pp/8/3P4/3B1P2/Pr2N1P1/R3RK2 b - -|e6a2 a1a2 b2a2 d3c4 g8f8 c4a2|1348|df fk
0Ik0B|4r1k1/1bp2p2/3p4/p1p5/3bB3/1PN3qP/PBP3Q1/3R3K b - -|e8e4 g2g3 e4g4 h1h2 g4g3 h2g3|1348|hg
0Lfbg|8/5pkp/2N3p1/2Pp4/3b4/1B2qPP1/2R3KP/8 b - -|e3b3 c6d4 b3e3 c5c6 e3d4 c6c7|1348|hg
10S5C|1Qbq2k1/1B1p1ppp/p1p5/1p6/8/5R2/PPP3PP/RN2r1K1 w - -|f3f1 d8b6 g1h1 e1f1|1348|df br m2
02YTz|1k5b/pp2n1q1/n1pN4/4Pb2/5B2/1BN2Q2/PPP3P1/3rK3 w - -|e1d1 f5g4 d1c1 g4f3|1349|pn
09bsX|1r4k1/4bppp/2B1p3/2P5/RnPPp3/3bB3/3N1PPP/6K1 w - -|a4a8 b4c6 a8b8 c6b8|1349|hg
0Ddoc|3r1r1k/p1QP2pp/1p4b1/3R4/1P2p2q/P1N1Rp1P/5P2/5B1K w - -|c7a7 h4f2 d5d1 f2e3|1349|tr fk
12rIE|4rk2/pp6/7R/3Qq1p1/2p5/2Pb4/PP4PP/R5K1 w - -|d5b7 e5e3 g1h1 e3e1 a1e1 e8e1|1349|br
01EMd|r6k/4q1pp/1n1pBp2/2p1nP2/1p2R2Q/1P5P/r5P1/2B1R1K1 b - -|b6d7 h4h7 h8h7 e4h4|1350|df m2
04DEQ|5rk1/1bq1bppp/2p1pn2/4N3/3P4/3B3P/1BP2PP1/QR4K1 w - -|a1a7 f8a8 a7a8 b7a8|1350|tr
05us0|8/6pp/5qk1/1Q6/1Pp2pP1/7P/2P5/5K2 b - -|f6d4 b5f5 g6h6 f5h5|1350|eg m2
01CKc|2rq1rk1/1b3ppp/p2pp3/bp1n4/3PQ1N1/PP1B4/1BP2PPP/R4RK1 b - -|d8h4 g4f6 d5f6 e4h4|1351|da
06CXU|r7/1b1qR3/pp3kr1/2p2p1Q/2p5/1P6/P4PP1/5RK1 w - -|e7d7 g6g2 g1h1 g2g5 d7b7 g5h5|1351|da
01JzG|8/2k5/8/1r2p2R/6p1/3K4/1p4PP/1N6 w - -|h5g5 e5e4 d3c2 b5g5|1352|da
0Enqy|3r1rk1/ppp2ppn/3qb2p/8/2P5/1Pb4P/PBQ2PP1/3RR1K1 w - -|d1d6 c3e1 d6d8 f8d8|1352|hg
0Idg0|4rk1r/1p3pp1/p1pR4/4PqN1/2P5/1P4Q1/P4P2/4RbK1 w - -|g1f1 h8h1 f1g2 h1e1|1352|sk df
04rt9|3k3r/pp4p1/2P5/1B1bp3/6P1/BPR2P2/P5K1/3r4 b - -|h8h1 c6c7 d8c8 b5d7 c8d7 c7c8q|1353|df pr
0NFMY|8/2R4R/6p1/5pk1/8/7P/4rrPK/8 w - -|h3h4 g5g4 c7c4 f5f4|1353|dm eg
0OspD|8/7P/6R1/4bP2/4krP1/8/6K1/8 b - -|e4e3 g6e6 f4g4 g2h3|1353|dm pn
004mT|5Q2/8/1b1kp1p1/5p2/3p4/5qPK/7P/8 b - -|d6c6 f8a8 c6d6 a8f3|1354|sk
0IMOX|3k4/4R3/5P2/2p1p3/p3B1K1/4r2P/1p6/8 w - -|e7e5 e3e4 e5e4 b2b1q|1354|pr
03VYl|r3rn1k/p3qp1P/bp4pQ/3pP1N1/3p1P2/1P6/P7/2R3KR b - -|a6c8 h6g7 h8g7 h7h8q|1355|df pr m2
045Yc|6k1/6b1/p2p2p1/2pPPppn/8/2N1Q3/1q4PP/5RK1 w - -|e5d6 g7d4 e3d4 c5d4|1355|pn
09BhL|1k2r2r/1pp4p/8/2b5/p1q1p2Q/P1P3P1/1P5P/RKB5 b - -|e4e3 h4c4 e3e2 c1d2|1355|dm hg
0BckS|r2Q1knr/pp2qpp1/7p/8/2P5/B4N2/P4PPP/b2R2K1 b - -|a8d8 d1d8|1355|pn m1
0QWs2|6k1/6pp/6n1/pQ5n/4r3/qP4P1/3R2BP/6K1 w - -|g2e4 a3c1 b5f1 c1d2 f1c4 g8f8|1355|dm fk
0WLsN|2kr3r/ppp1nppp/4p3/3pPq2/5P2/2P1P3/PP4PP/R2QKB1R b KQ -|g7g5 f1d3 g5f4 d3f5|1355|tr
028i6|r4rk1/p4ppp/b4b2/3q4/8/P3P2P/R1PNNPP1/3Q1RK1 w - -|d2b3 d5d1 f1d1 a6e2|1356|df
03xkS|8/1p3p1p/8/1R1P1p2/2P2k2/1P5P/1P1r2P1/7K w - -|b5b7 f4g3 b7e7 d2d1 e7e1 d1e1|1356|eg
0688q|8/7p/8/1r2p3/4k3/6P1/1pK2P1P/1R6 w - -|b1b2 b5b2 c2b2 e4f3 b2c3 f3f2|1356|eg
0L5Zc|5k2/1pr5/pR4K1/P7/1P6/8/8/8 b - -|c7c6 b6c6 b7c6 g6f6|1356|dm eg
028B5|7r/kpQ2p2/r2R3p/4pb2/2N1q3/8/PP3P1P/K1R5 b - -|h8c8 d6a6 a7a6 c7a5|1357|df pn m2
072P4|2k1r2r/5pp1/2p1p3/Q3N2p/P3bP2/1q5P/6P1/2R2R1K w - -|e5c6 b3h3 h1g1 h3g2|1357|pn m2
02YCM|4rrk1/2p2pbp/1p6/4PbNp/3q1P2/pP1P2NP/P2Q4/2KR3R w - -|g3f5 d4a1 c1c2 a1b2|1358|m2
046Gh|4R3/r4p2/p2r4/3k2p1/3R4/3K4/8/8 b - -|d5c5 e8c8 d6c6 d4c4|1358|eg
07WtY|6k1/6pp/p7/1pb5/2pp4/P6P/1PP2PPK/RB2r3 b - -|c4c3 b1a2 g8f8 a1e1|1358|da
0BKzA|8/1pp3p1/p4k2/P6K/1PPr3P/8/8/2R5 w - -|b4b5 g7g6 h5h6 d4h4|1358|df eg m2
00aDl|r5k1/1p3p2/2p1ppp1/3p4/2nP4/1QB2B1P/rPP2PP1/qNKR3R w - -|f3e2 a1b1 c1b1 a2a1|1359|df m2
04mwo|6k1/1ppn2p1/3p3p/3Np3/1PP5/6r1/3N3q/1R1QRK2 w - -|d2f3 h2g2|1359|m1
04bBi|7b/p3Np2/3p1Ppk/2p1p3/2P1Pn2/5R2/Pr5K/R6N w - -|h2g3 b2g2 g3h4 h8f6|1360|m2
04beQ|rnbqk2r/ppp2ppp/3b4/3np3/2B5/3P1N1P/PPP2PP1/RNBQK2R b KQkq -|b8c6 c4d5 d6b4 c2c3 d8d5 c3b4|1360|hg
0BnFX|1k6/rp2bp2/pN1p4/P1p1p3/4P1r1/2PP2nR/1P3KP1/R7 w - -|h3g3 e7h4 a1h1 h4g3|1360|pn
0VPEA|8/3p3k/pp2p2p/2p3p1/6QP/1P1P1r1K/P1P3RR/5q2 w - -|g4f3 f1f3 g2g3 g5g4|1360|hg m2
0ZZ43|5r1k/pp5p/4P1p1/6R1/6Q1/8/P5PK/2q5 b - -|f8f4 e6e7 f4g4 e7e8q|1360|pr
022JP|1r3b2/8/4R3/2p3pp/3k1p2/P1N5/2K2PPP/8 b - -|f8g7 e6e4|1361|m1
0ABBc|4r1k1/pp2qppp/8/8/1nPr2Q1/N7/PP3PPP/R4K1R w - -|g4d4 e7e2 f1g1 e2e1 a1e1 e8e1|1361|br
0ERLS|3r2k1/pp3rpp/2pR4/3bP3/1Bp1pPQq/4P3/PP5P/2K3R1 b - -|h4g4 d6d8 f7f8 d8f8|1361|hg m2
01qI9|1r6/1n4p1/1P1p1kp1/4p3/4P3/3K1P1P/5BP1/2R5 w - -|d3c4 b8c8 c4b5 c8c1|1362|sk
03ffj|r1bqk2r/p2n1ppp/1p1bpn2/3pN3/3P4/2P3B1/PP1N1PPP/R2QKB1R b KQkq -|d7e5 d4e5 d6e5 g3e5|1362|fk
04LFh|8/5pp1/7p/1p1R4/6Pk/1P2RPr1/2r5/5K2 b - -|g3h3 d5h5 h4g3 f3f4|1362|da eg
05MHJ|1r2r1k1/1pp2n1p/p3ppp1/P2P4/1q1P2N1/7P/4QPP1/4RRK1 b - -|e6d5 g4f6 g8h8 f6e8|1362|fk
07ZAn|8/8/p5P1/P2k4/2np1K2/3N4/8/8 w - -|d3e5 c4e5 g6g7 e5g6 f4f3 g6e7|1362|dm eg
0ZLzT|1k1r4/2p3p1/qp1pBb2/pN1P3p/2P1P1n1/P2Q2P1/1P3r1P/R1B3K1 b - -|f2h2 e6g4 h5g4 g1h2|1362|tr
04Fmz|r6k/p5p1/1p1q1r1p/3P1p2/7R/P4P2/1B1Q1KP1/8 b - -|f6f7 h4h6 d6h6 d2h6|1363|pn
0KFd4|r3r3/1p4pp/p7/R7/3n4/kP6/P4PPP/2R3K1 b - -|a3b4 a5a4 b4b5 a4d4|1363|sk
0orK6|2kr1bnr/ppp1pppp/8/6N1/2Pn4/8/PP2NPPP/R1B1K2R w KQ -|g5f7 d4c2 e1f1 d8d1|1364|br fk m2
11nMB|5rk1/2p3p1/3qp2n/1p2N1Q1/4Pn2/2P3N1/6PP/5R1K w - -|f1f4 d6d1 g3f1 d1f1 f4f1 f8f1|1364|br
0DyzF|8/p5kp/6p1/6b1/N5P1/1P2p1qP/P3Q3/5R1K w - -|e2f3 g3f3 f1f3 e3e2 h1g2 e2e1q|1365|pr
0VtBl|r1b2r1k/p1q2Npp/1p6/4bR2/2B5/2PQ3K/PP6/3R4 b - -|f8f7 d3d8 c7d8 d1d8 f7f8 d8f8|1365|br
011J1|4R3/5ppk/7p/2p2q2/1n6/2Br2P1/5P1P/1Q4K1 w - -|c3b4 d3g3 f2g3 f5b1|1366|da
038W6|1r3rk1/pp1nqppp/4bn2/2p1N3/5PP1/P1N1Q2P/1P4B1/R4RK1 b - -|e6c4 e5c4 e7e3 c4e3|1366|hg
05kIY|8/8/p4k2/6p1/8/1P3B2/6RK/4q3 b - -|f6e5 g2e2 e1e2 f3e2|1366|fk
09xgz|8/8/R5kp/3r3r/1pK4R/8/5P2/8 b - -|g6g5 h4h5 g5h5 c4d5|1366|eg
0F3Qk|1r6/RP6/4p3/P7/5p2/8/4K1k1/8 w - -|a5a6 f4f3 e2e3 f3f2 a7a8 f2f1q|1366|eg pr
0MP31|r4b1Q/1pqb1k2/p1pp1pp1/4p1p1/4P3/P1NP4/1PP2PPP/R3K2R w KQ -|h8h7 f8g7 h2h4 a8h8 h7h8 g7h8|1366|tr dm
0XYHY|7k/8/3p4/3Pb2P/p1r5/Pp6/1P1K2R1/5R2 w - -|f1f7 c4c2 d2d3 c2g2|1366|sk
0gOGN|rnbqkb1r/pp4pp/2p1p3/2Pp1p2/3Pn3/2NBP3/PP3PPP/R1BQK1NR w KQkq -|f2f3 d8h4 g2g3 e4g3 h2g3 h4h1|1366|tr pn
00jPH|1k1r3r/1b1p1p2/p3p3/1p2Pn2/3n2Np/P1Q5/1P3PPP/1B2NRK1 w - -|b1f5 d4e2 g1h1 e2c3|1367|fk
0PvJA|5r1k/p2Bn1pp/1p1QP3/8/5r1q/2P5/PP4PP/R3R2K w - -|d7c6 h4e1 a1e1 f4f1 e1f1 f8f1|1367|br
0VwT4|4brk1/7p/p2Qp1p1/3p4/3q4/7R/PPP1B1PP/6K1 w - -|g1h1 d4d1 e2d1 f8f1|1367|br m2
0CPLS|2kr1b1r/ppp2pp1/2n1b3/3qp1Np/3P4/2P1B2P/PP2BPP1/R2QK2R b KQ -|d5g2 e2f3 g2g5 e3g5|1368|tr
01N7F|6k1/Q7/6p1/2p4p/P6P/1P3qPK/2P5/8 w - -|a7c5 f3h1|1369|eg m1
07fcs|6k1/p1q2pb1/4p1p1/4P2p/2bPB2P/2P2Q2/Pr1B1PP1/3R2K1 w - -|d2g5 c4e2 f3f4 e2d1|1369|fk
08Lna|2k5/p7/1p1P4/5p2/1P6/6pP/P1r2qP1/1Q4RK w - -|b1b3 f2g1 h1g1 c2c1 b3d1 c1d1|1369|df
0aZzt|8/6P1/2Pkr3/5K2/8/8/4p3/R7 b - -|e2e1q a1e1 e6e1 g7g8q e1f1 f5e4|1369|dm pr
01CxB|4k3/R5R1/5pKp/1Pp3r1/8/6P1/4p2P/8 w - -|g6f6 g5g7 f6g7 e2e1q|1370|eg pr
05SxS|8/p1pb4/3p1p2/3P2p1/3NPpP1/kBP2P2/P7/b1K5 b - -|a1c3 d4c2|1370|m1
00rx9|3k2q1/pp3pN1/2b5/2pp2Q1/6n1/3P1N2/PbP2PPP/5K2 b - -|b2f6 g7e6 d8e7 g5g8|1371|da
02Lx4|4r3/p2k1ppp/bn6/3pr3/8/BP3P2/P2N1KPP/R3R3 w - -|a3b2 e5e2 e1e2 e8e2|1371|fk
05YDe|8/pr2Q2p/2k5/4p3/8/2q4P/5PP1/R5K1 w - -|e7a3 b7b1 a1b1 c3a3|1371|df
0YbCj|1k1r1b1r/R1p3pp/Qpq5/8/8/1P6/1P1P1PPP/2B1R1K1 w - -|e1e6 c6c1 a6f1 c1f1|1371|hg
00BCa|1r6/p2kp1P1/3p4/2pP4/2P2B2/pN6/5PK1/8 b - -|a3a2 b3c5 d6c5 f4b8 a2a1q g7g8q|1372|pr
05OmH|2kN4/2p3p1/1p6/pP1PPQ2/4n3/8/4K1P1/2q2B1r b - -|c8d8 f5f8 d8d7 e5e6|1372|m2
0EVYN|1n1r2k1/1pp2ppp/8/1P4P1/3B4/r3Pq1P/5PB1/2KR2R1 b - -|a3a1 d4a1 f3d1 g1d1 d8d1 c1d1|1372|hg
02Jb3|5k2/ppp3p1/3pR3/4b3/6Q1/3q2P1/P4PK1/8 w - -|g4h5 d3d5 g2g1 d5e6|1373|fk
04gjJ|rnbqr1k1/ppp2pp1/3p4/b2nP1NQ/3P4/P7/1P1N1PPP/R1B1K2R b KQ -|g8f8 h5f7|1373|m1
060cV|r1bk3r/1p3R1p/pR1Bp1p1/3p4/B1nP4/2K1P3/P4PPP/8 b - -|c4b6 d6c7|1373|m1
0AXzt|8/8/6p1/4rk2/3Rp2p/3b3P/2pK2P1/2N5 b - -|f5f4 c1d3 f4f5 d3e5 c2c1q d2c1|1373|pn
0NyDh|6k1/1p3ppp/2n5/p2N1b2/2B1p3/PN2b3/1P4PP/5K2 b - -|f5e6 d5e3 e6c4 e3c4|1373|hg
0US1k|r1bB2k1/1p3ppp/p7/8/8/5P2/PP4PP/RN2n1K1 w - -|d8h4 e1c2 b1c3 c2a1|1373|tr
0blNW|8/8/p1bp4/4k3/1p3p2/1P1R1P2/1P6/4K3 w - -|e1d2 c6b5 d2c2 b5d3|1373|tr
04B6d|8/8/8/7R/3P4/pP1kP1K1/1r6/8 w - -|d4d5 a3a2 h5h1 b2b1|1374|eg
07CHw|4rrk1/1p2q3/2p1P2p/2b3p1/8/2B5/2Q1p1PP/3RR2K b - -|e2d1q c2g6 e7g7 g6g7|1374|m2
0iwGt|1k1r4/ppp2Q2/7p/2Pn4/q1P3p1/P5B1/5PPP/3R2K1 w - -|d1d5 a4d1 d5d1 d8d1|1374|br m2
03Tki|7B/5P2/2p1p1k1/8/2PP3q/1p1K1R2/n5P1/8 b - -|h4h8 f7f8q h8f8 f3f8|1375|pr
0TV3X|8/5p1p/1R6/P3P1k1/3r2b1/1p6/1P3p2/2K2R2 w - -|b6b3 d4d1 f1d1 g4d1 c1d1 f2f1q|1375|df pr
075Q6|r5k1/pbp3pp/3p1r1q/2p2p2/2P1p3/4P1P1/P4P1P/1R1QRBK1 b - -|a8b8 b1b7 b8b7 d1d5 f6f7 d5b7|1376|df fk
08Fo5|8/5bp1/6kp/5P2/6PK/4B3/8/8 b - -|g6f6 e3d4 f6e7 d4g7|1376|sk df eg
0ITom|2b5/2k2p2/1qN1p1p1/Q3P1Pp/n1P4P/1p6/5PB1/7K w - -|a5a4 b3b2 h1h2 b2b1q|1376|pr
033Gi|7k/4b3/3p3p/1p2prpn/6R1/PP2BP1q/4QP1P/3R3K w - -|e2b5 h3f3 g4g2 f3d1|1377|fk
0Hd99|8/8/3b2NP/8/2p1kp2/2K5/6P1/8 b - -|f4f3 g2f3 e4f5 h6h7 f5g6 h7h8q|1377|pr
00YbZ|b6k/8/6p1/4q2p/1Q3r1P/P1N3R1/1PP3PK/8 w - -|b4b6 f4h4 h2g1 e5e1|1380|pn m2
023E4|1r5N/1p1kR1bp/p7/2pN3B/2Pn1P2/8/b5PP/6K1 b - -|d7d6 h8f7 d6c6 e7c7|1380|m2
07J24|8/5pp1/7p/2kpPP2/8/4K1P1/7P/8 w - -|e5e6 f7e6 f5e6 c5d6 e6e7 d6e7|1380|eg
07uA1|8/p7/7r/PPk5/8/1K5p/7R/8 w - -|b3a4 h6h4 a4b3 c5b5|1380|df eg
0anaW|1r4k1/qP1p1r1p/4p3/1R1bP1p1/p1pP1pP1/b1B2P2/3N3P/1R3QK1 b - -|a3f8 b5a5 a7a5 c3a5|1380|tr
02NfB|5r2/1pQ3k1/3p3R/1P3pq1/Pn1P4/1r2P1P1/5PK1/8 b - -|f8f7 h6h7 g7h7 c7f7 g5g7 f7b3|1381|df fk
03QUv|7r/3k1ppp/R3p3/3pP3/N4n2/1P6/P5PP/6K1 b - -|h8c8 a4b6 d7c7 b6c8|1381|fk
06Y4d|6rk/3Q2pp/pB6/1p2p3/1P2P3/3P1p1P/4qPP1/2R4K w - -|c1c8 e2f1 h1h2 f1g2|1381|m2
0Fdrd|5rk1/pQ3p1p/6p1/8/8/N1q1p2P/P5P1/5R1K w - -|b7b3 e3e2 b3c3 e2f1q|1381|pr
05Hk5|1k2r1nr/1p4pp/p4p2/5B2/3q2b1/8/PPPQN1PP/R3KR2 w Q -|d2d4 e8e2 e1d1 e2e4 d1d2 e4d4|1382|da
07VUw|8/6pp/2p5/p4kPK/1p5P/1PP5/8/8 w - -|c3b4 a5b4 g5g6 h7g6|1382|eg m2
09015|8/q6p/5Q2/5p1k/5P1p/8/6PK/8 b - -|h7h6 f6f5|1382|eg m1
09ebs|2r2r2/3q1pkp/3p2p1/pp1Pp1Q1/2P3P1/1P3PNP/P1b5/R4RK1 b - -|b5c4 g3h5 g7g8 h5f6|1382|pn
0Qc30|Rr4k1/5ppp/1q2pn2/8/1pb5/6P1/5PBP/1Q1R2K1 w - -|b1b4 b6b4 d1d8 b8d8 a8d8 b4f8|1382|hg
028W0|1k6/1p4p1/1pp1p3/8/5q1p/Q4P2/PPP3r1/1K1R4 b - -|h4h3 d1d8 b8c7 a3e7|1383|m2
0KLSa|4Q3/2k5/8/8/8/P4pP1/1r1K4/8 w - -|d2e3 b2e2 e3f3 e2e8|1383|sk
0NzB9|5Q1r/p1p1Pkpp/4Nnq1/8/b2n4/7P/PP3PP1/2K1R2R b - -|h8f8 e7f8q|1383|pr m1
0PsFn|8/6bk/3p2p1/3Qp3/2PpP3/5q2/8/Q4K2 w - -|f1e1 f3h1 e1f2 h1a1|1383|sk
0ghxb|1r1qk2r/1p1bbpp1/p2p3p/2pBp3/3nP3/P2PBN1P/1PPQ1PP1/R4RK1 w k -|f3d4 c5d4 e3d4 e5d4|1383|tr
0lrWI|r4rk1/ppp3bp/2np4/5qp1/3PN3/2P3P1/PPB2nNP/R1BQR1K1 w - -|e1f1 f2h3 g1h1 f5f1 d1f1 f8f1|1383|df da br
065ae|5rk1/4n2p/3p2pq/p1pP1nN1/1pP1BQ2/1P4PP/P5K1/5R2 w - -|g3g4 f5h4 g2g3 f8f4|1384|da
0SkUy|3r2k1/2pNrpp1/1pP1p2b/p6p/3PR1PP/8/PP6/5R1K b - -|d8d7 c6d7 e7d7 g4g5 h6g5 h4g5|1384|tr
0WWIw|8/8/2R2K2/7r/5P2/Pk4P1/2b4P/8 w - -|h2h4 h5h6 f6e5 h6c6|1384|sk
04ccX|6k1/pb3p2/6pQ/3q4/8/3Br3/PPP3PP/5R1K w - -|f1g1 d5g2 g1g2 e3e1 d3f1 e1f1|1385|pn
0Mf9G|r1bqkb1r/ppp1pn1p/2n3p1/3p1P1Q/7N/2P5/PP1P1PPP/RNB1KB1R w KQkq -|f5g6 h7g6 h5g6 h8h4|1385|sk da
06W3x|1b6/2p5/P1B5/1P6/1K1P1Q1k/4P3/3n4/2q5 b - -|h4h5 c6e8|1386|m1
0BNFa|2r1r1k1/p3pqb1/3p1pN1/1ppP1PPQ/4P3/3P3P/PP2n3/1K1R3R b - -|e2f4 g6f4 f7h5 f4h5|1386|hg
0Wg2M|8/3k4/1P2p3/8/2K1N3/2B4r/8/8 b - -|h3c3 e4c3 d7c6 c3a4|1386|dm hg
00wft|3r2k1/pp3pp1/7p/b7/2b3Q1/P2qPN1P/3N1PP1/3RK2R w K -|f3e5 a5d2 d1d2 d3d2|1390|m2
07Z26|8/3pQ1kp/2b3p1/8/p4pK1/3q1P2/7P/8 b - -|g7h6 e7f8|1390|m1
02YGv|1r3rk1/p7/2Q3pp/3p4/4q2P/8/2PR4/2K3R1 b - -|e4e3 c6g6 g8h8 g6g7|1391|m2
07Qdg|r4r1k/3nNBpp/p7/q3b1B1/8/5Q2/PP3PP1/2R4K b - -|e5f6 e7g6 h7g6 f3h3|1391|m2
07fNP|4rk2/p1p2pQ1/2p5/2p5/3qP3/3PN3/P4RP1/5RK1 b - -|f8g7 e3f5 g7g8 f5d4|1391|fk
0NK3D|r7/pp3kpQ/2b1pr1p/8/2p1B3/2PpR1Pq/PP3P1P/R5K1 b - -|a8h8 h7h8 c6e4 e3e4|1391|hg
0TUL6|8/6PQ/4p3/3b1k2/8/4q3/8/3K4 b - -|f5f4 h7h6 f4e4 h6e3 e4e3 g7g8q|1391|pr
04pqI|8/2p3pp/N1p3p1/3k4/8/nP5P/2P2PP1/3K4 b - -|a3b5 c2c4 d5d6 c4b5|1392|eg fk
0RWt2|r6k/1r4p1/3pBb1p/p2Pn3/2P5/RPB3P1/6KP/R7 b - -|e5c4 b3c4 f6c3 a3c3|1392|hg
01Gqt|4Q3/6bk/6pp/pp6/8/3qBP1P/PP6/K1R5 w - -|a2a3 d3a3 a1b1 a3b2|1393|pn m2
01mgz|2rq1rk1/1b3ppp/p2p1Nn1/1p3N2/4P3/3Qp3/PPP3PP/R4R1K b - -|d8f6 f5h6 g7h6 f1f6|1393|da
05Kbg|1Rb1r1k1/5p2/3p2p1/4b2p/2Pp3P/3P1BPq/3BPP2/3Q2K1 w - -|d1f1 h3f1 g1f1 c8h3|1393|df
0MZSQ|r1bq1rk1/ppp3pp/2nb4/5p2/3Pp3/P3P1P1/1P2NPBP/R1BQK2R b KQ -|c8e6 d4d5 c6e5 d5e6 e5d3 e1f1|1393|dm fk
0S50B|1K6/8/8/r2b2R1/5k2/8/3R2p1/8 w - -|g5g7 a5a8 b8c7 a8a7 c7d6 a7g7|1393|sk
03shw|rnb2rk1/pp2ppbp/3p2p1/q1pP4/4nB2/1PN1P3/P1PQNPPP/2KR1B1R w - -|c3e4 a5a3 c1b1 a3b2|1394|m2
06Ehn|5r1k/6p1/3Q4/3p1rqp/3B3R/P7/1P3PP1/3R2K1 b - -|g5h4 d6h6 h8g8 h6g7|1394|pn m2
09Aly|8/5k1p/8/p2K4/5PR1/3r2P1/2r4P/R7 w - -|d5e5 c2e2 e5f5 d3d5|1395|eg m2
0BwIq|r2r2k1/1pbq1pp1/p3p2p/P2pPn1Q/1P3P2/2N1P2R/3B2PP/R5K1 w - -|g2g4 g7g6 h5g6 f7g6|1395|tr
05Fs3|3qk2r/3nbppp/p3p3/1p1r4/3BNP2/8/PPP3PP/R2Q1RK1 w k -|e4c3 d5d4 d1d4 e7c5 d4c5 d7c5|1396|pn
065ey|2r3k1/1p3p2/p2Q1P1p/6p1/6P1/4q2P/r1P1RR1K/8 b - -|e3c5 e2e8 c8e8 d6c5|1396|df
00ZWf|r1b2bnr/ppQp3p/2n2q1k/6pP/2B1P3/3P4/PPP2PP1/RNB1K2R w KQ -|c2c3 f8d6 c7d6 f6d6|1397|tr
02tfs|8/3Q4/6p1/3p1kP1/3qpp1p/1P5P/P4PK1/8 b - -|f5e5 d7g7 e5f5 g7d4|1397|sk df eg
09FaG|r3kb1r/p2n2pp/2p5/q3Pp2/P4B2/2p3P1/4PPBP/R2QK2R w KQkq -|g2c6 c3c2 d1d2 f8b4|1397|da pn
01Jpm|3R4/8/p5pp/2B5/5b1P/P3p3/8/3K1k2 w - -|d8f8 e3e2 d1c2 e2e1q f8f4 f1g2|1398|df dm pr
0AkeU|rnb2rk1/pp5p/1qpb1pp1/3p1p2/3P1P2/P1NBP1N1/1PP3PP/R2QK2R b KQ -|b6b2 c3a4 b2a1 d1a1|1398|tr
0VMVy|4Q3/1kp5/pP1pprNp/4p3/2P1q1p1/8/6PP/R5K1 w - -|b6c7 e4d4 g1h1 d4a1|1398|br fk m2
00voi|1r6/2r2p1R/7R/4pPk1/2B2n2/1P3P1P/P4K2/8 b - -|c7c4 h3h4 g5f5 h7f7|1399|m2
0257T|r2qnr1k/pppb2pp/2n2b1B/3NN3/8/P5QP/1PP1B1P1/R4RK1 b - -|f6e5 f1f8|1399|hg m1
02KwH|r5k1/4r1pR/3pNPP1/8/1pp1P3/p7/2P5/1K6 b - -|e7e6 f6f7 g8f8 h7h8 f8e7 h8a8|1399|sk eg
0Bybe|2r2k2/4rpb1/1Q2p3/2n1q3/1B1pB3/5P2/PP3P2/2R1K2R b K -|c5e4 c1c8|1399|pn hg m1
0DOuB|7r/6P1/7P/4p3/2b4R/p1k2PK1/1r6/8 b - -|h8h7 h4c4 c3c4 g7g8q|1399|df pr
0OU68|5rk1/1p1r2p1/p2p3p/2p2pB1/2PbP3/3P1P2/PPK3PP/1R2R3 w - -|g5h4 g7g5 h4g3 f5f4 e1h1 f4g3|1399|tr
0aOPI|4k3/4P2p/6p1/1K4P1/4R2P/2pr4/8/8 w - -|b5b4 c3c2 e4c4 d3d4 c4d4 c2c1q|1399|df pn eg pr
009BH|3r2k1/6p1/4Q3/4B3/1p3P2/4PKP1/3q4/8 b - -|g8h8 e6h6 h8g8 h6g7|1400|pn m2
08l0s|1rb1kbnr/p2qpppp/3p4/1ppQ4/6P1/4P2P/PP1P1PB1/RNB1K1NR w KQk -|b1c3 c8b7 d5d3 b7g2|1400|sk
0BHOd|5r2/1k6/p7/1p2RB2/8/PP1P1KP1/2p5/8 w - -|e5c5 f8f5 c5f5 c2c1q|1400|df pr
04Ciw|8/pp1R2pp/2n2p2/2k5/5P2/1B5P/Pr4P1/6K1 b - -|c6d4 d7d5 c5c6 d5d4|1402|df
1IMtz|r5k1/pppQ1ppp/2pn4/8/8/3P1N2/PqP2PPP/4R1K1 b - -|a8c8 d7c8 d6c8 e1e8|1402|br m2
00ouE|2r5/2r3k1/1p2pp1p/p2pQ1p1/3P4/4P1P1/PPq2P1R/KR6 w - -|e5e6 c2b1 a1b1 c7c1|1403|df m2
04ZIs|4r3/ppR5/3P2pk/3N2p1/2Bb2n1/1P5P/P5P1/1R4K1 w - -|g1f1 g4h2|1403|m1
04r0B|1r1q1rk1/b3n1pp/b1p2p2/p2pp3/N5Q1/PP2P1P1/1BP2PBP/R3R1K1 b - -|c6c5 g4e6 g8h8 e6a6|1403|fk
0Usxz|4r1k1/1bp1q1pp/1p6/p1nPB2Q/2P5/P5P1/6BP/5RK1 b - -|e7e5 h5f7 g8h8 f7f8 e8f8 f1f8|1403|br
1aDC6|1r3r1k/p5b1/4Qqp1/2pp2N1/8/2n5/PP4PP/R1B1R1K1 w - -|b2c3 f6f2 g1h1 f2f1 e1f1 f8f1|1403|br
01X4v|r2q1rk1/pppb1pp1/2n4p/3nP3/8/B1P2N2/P3QPPP/R2R2K1 w - -|a3f8 d5c3 e2c2 c3d1|1404|fk
00Myw|r1b3r1/2q2p1k/1n2p2n/p2pP1NP/P1pP1QP1/1pP5/1P3PB1/R3R1K1 b - -|h7h8 f4f6 g8g7 f6h6|1405|fk
02dIS|rn2kb1r/ppp2p1p/4pp2/8/2qP2P1/7P/PPP2PB1/R1BQK2R w KQkq -|g2b7 c4b4 c2c3 b4b7|1405|fk
02qLW|5rk1/5p2/4q1pK/4P1Qp/6P1/7P/8/8 b - -|e6d7 g5f6 d7d2 g4g5|1405|dm
0U89j|8/2kP4/2P5/3K4/5p1p/8/8/8 b - -|h4h3 d5e6 f4f3 e6e7 f3f2 d7d8q|1405|eg pr
0UmjN|r7/p4pPk/1p2pP2/3pP3/8/3R4/2n4P/6K1 b - -|d5d4 d3h3 h7g6 h3h8 a8h8 g7h8q|1406|pr
0N8mz|r4rk1/pp2pp1p/1qn1b1pb/3pP3/3P4/P1N2N1P/1P2BPP1/R2Q1RK1 b - -|b6b2 c3a4 b2a1 d1a1|1407|tr
0oMSW|N7/5k2/R7/1p1rp3/5n2/6R1/PPPK1P2/8 w - -|d2c1 f4e2 c1b1 d5d1|1407|br fk m2
18HJT|rn2k1r1/1bqpn3/pp2pQ2/6B1/3NP2b/2NB4/PPP4P/R4RK1 b q -|h4g5 f6f7 e8d8 f7f8 g8f8 f1f8|1407|br
03mUY|rn1qkbnr/p1pp3p/1p2p1P1/7Q/3P4/6P1/PPP2PbP/RNB1K1NR b KQkq -|h7g6 h5g6 e8e7 c1g5 e7d6 g5d8|1408|sk
03tzC|r3kb1r/pp2pppp/1q3nn1/3P4/2p1P1b1/2P2NB1/PPB1Q1PP/RN2K2R b KQkq -|b6b2 c2a4 b7b5 e2b2|1408|da
04QLv|6rk/p4ppp/8/4pPR1/7Q/3P4/Pqr3PP/5RK1 b - -|f7f6 h4h7 h8h7 g5h5|1408|df m2
04e5c|8/1R1k2pp/3P4/8/8/3q1N1P/6PK/8 b - -|d7d6 b7d7 d6d7 f3e5 d7c8 e5d3|1408|df fk
05K1G|2kr4/p1p4p/2N5/5b2/2Pb4/8/PP3PPP/R2K4 w - -|c6e7 c8b7 e7f5 d4b2|1408|dm da
0Atvh|4Q3/pp5r/2p2pk1/5Nq1/8/8/PPP3p1/1K2R3 b - -|g6f5 e8e4|1408|m1
03HuZ|r4rk1/4bp2/2pqpnpN/p7/3P4/2N1P3/2Q2PPP/1B3RK1 b - -|g8h7 h6f7 f8f7 c2g6 h7h8 g6f7|1409|df fk
03rfy|4r1k1/p4pp1/8/2RKb2Q/q2P4/2R1P3/8/8 w - -|d4e5 e8d8|1409|m1
05NVJ|6n1/1p3pkp/n1p3p1/p3NNQ1/P3P3/7P/1q3PPK/8 b - -|g7f8 g5d8|1409|m1
05Cbv|rn2k2r/pp2q1pp/2p5/5QB1/4n3/2P2p2/P1PK1PPP/3R1B1R w kq -|d2c1 e7a3 c1b1 e4c3 b1a1 a3a2|1410|fk
06SuH|3R4/5pk1/1p2pNp1/2b1P2p/5P2/1P5P/1r3P2/6K1 b - -|g6g5 d8g8 g7h6 f4g5|1411|m2
06viV|8/4Qppk/2p4p/3pn3/P3q2P/1P2P1P1/4BPK1/8 w - -|g2g1 e5f3 e2f3 e4e7|1412|da
0lT6d|3r2k1/ppR4p/4p1p1/4b3/1n2P3/4B3/P3NPPP/4K3 w - -|c7b7 b4c2 e1f1 d8d1|1412|br m2
099TU|2r1k3/p5R1/1p3N2/3B4/2P5/6PK/r6P/6b1 b - -|e8d8 g7d7|1413|m1
0IixQ|rn2k2r/p4ppp/2p1p3/qp1nP3/2bP4/P1N1BP2/1PQ3PP/2R1KB1R w Kkq -|f1c4 d5e3 c2f2 e3c4|1413|hg fk
0U5QL|5rk1/pr3ppp/3Q4/8/6n1/P3BqP1/1P3P1P/R3R1K1 b - -|b7b2 d6f8 g8f8 e3c5 f8g8 e1e8|1414|df br
00Rmm|2rr2k1/5ppp/p7/1p1nP3/1B1P1PP1/PK5P/4R3/3R4 w - -|e2c2 c8c2 b3c2 d5e3 c2d3 e3d1|1415|df fk
0Bj04|r1b1kbnr/ppN1pppp/1qn5/3p4/5B2/4pN2/PPP2PPP/R2QKB1R b KQkq -|e8d7 d1d5|1415|m1
063T7|2kr4/pp1q4/8/4Q3/8/4B1p1/PPP5/2R2RKr w - -|g1h1 d7h3 h1g1 h3h2|1417|m2
08HaP|4Rb2/5pkp/1B4p1/1N4n1/1PR5/5nPP/4KP2/r7 w - -|b5d4 a1e1 e2d3 e1e8 d4f3 g5f3|1417|sk
0Aj2N|8/6b1/5p1k/5QpP/3N4/3P1PK1/1P5P/4q3 w - -|g3g4 e1h4|1417|m1
0MW0b|6k1/6p1/1qp5/4N3/4Q3/2p5/6PP/5K2 w - -|e4c6 b6c6 e5c6 c3c2 f1e2 c2c1q|1417|pr
017zX|5rqk/1p4p1/B1n3Qp/3p4/8/2P2P2/P6P/6RK b - -|f8f6 g6f6 g7f6 g1g8 h8g8 a6b7|1418|da
07Q1l|5rk1/q3nppp/1b6/3p1NP1/1pppnPQ1/7P/1PP3K1/2B2RN1 b - -|a7d7 f5h6 g7h6 g4d7|1418|da
09YBz|2kr3r/ppp1qp1p/4n1p1/3P4/2p5/bPN1Q2B/P6P/R3R1K1 w - -|d5e6 a3c5 e6f7 c8b8 e3c5 e7c5|1418|dm pn
02fzY|7r/6RP/2p5/8/2k4K/1p6/5P2/8 w - -|h4h5 b3b2 g7b7 h8h7 b7h7 b2b1q|1419|df eg pr
03Lsq|2R5/7k/6pp/4NB2/3p1P2/3P1KPq/7r/8 b - -|h3h5 f5g4 h2f2 f3f2|1419|dm
01EEp|5r1k/2p3p1/7p/p4N2/Pb1B1n2/3B1b2/1PP4P/R5K1 b - -|f4d3 d4g7 h8h7 g7f8 b4f8 c2d3|1420|fk
04xFI|1k5r/pp3p2/4pR2/3pP1p1/1Q1P4/PP2q1K1/3N4/8 w - -|f6f3 e3g1|1420|m1
06man|r1bq1r1k/1n4pp/2p5/1p2N2Q/1P6/PB1n3P/3N1bP1/R3R2K b - -|d3e1 e5g6|1420|pn m1
09CcV|3rk3/1p3R2/p1p3N1/2P5/2B5/1K1p4/PPr5/8 b - -|c2c4 f7e7|1420|m1
0InPz|rnbqkb1r/pp4pp/4p3/2ppP3/4n3/3B4/PPP2PPP/RNBQK1NR w KQkq -|f2f3 d8h4 g2g3 e4g3 h2g3 h4h1|1420|tr pn
00Kbj|8/8/6p1/PR3p2/1P3k2/7P/r5P1/7K w - -|h3h4 f4g3 b5d5 a2a1 d5d1 a1d1|1421|eg
0KVw4|r5k1/ppp2rp1/3b2p1/2p1p2p/2PnP1Pq/3PBP1P/PP1Q2KN/R4R2 b - -|a8f8 e3g5 h4g5 d2g5|1421|tr
0PJMt|r1b2rk1/7p/1qn1pbp1/p2p4/Pp1P4/1P1QPN2/2B3PP/2RN1RK1 w - -|d1f2 c8a6 d3d2 a6f1|1421|sk
04XCB|5r2/1pp2pkp/3p1np1/8/4PP2/1bpQ1N1P/qPB3P1/rNKRR3 w - -|c2b3 a2b2|1422|m1
04p2W|3r1k2/1p3p1p/p4Nnp/8/3pR3/1P6/1PP4P/6K1 b - -|d8d6 e4e8 f8g7 f6h5|1423|m2
05A4L|3r2k1/2p1bpp1/4p2p/p1nbP3/1pBn1P2/2P1B2N/PP4PP/2KN2R1 w - -|c4d5 d4e2 c1c2 e2g1|1423|fk
05jY1|8/8/KPk5/8/8/5P2/1r1p3P/3R4 w - -|b6b7 b2a2|1423|eg m1
0HSGj|8/3P4/R5p1/4p3/4Pk1p/5P1P/p2K4/1r6 b - -|a2a1q a6a1 b1a1 d7d8q|1423|pr
0KvH5|6Q1/1kp2p2/p2p4/1p1B4/8/8/PPK3P1/5nq1 b - -|b7b6 g8b8 b6c5 b8a7 c5d5 a7g1|1423|sk
0GOZi|8/1Pk5/4n1K1/4P2P/2P2p2/8/8/8 w - -|g6f5 f4f3 f5e6 f3f2 h5h6 f2f1q|1424|eg pr
0PCA3|8/p4pk1/6p1/3Bp3/6n1/8/PQb1Kp2/8 w - -|b2c2 f2f1q e2f1 g4e3 f1e2 e3c2|1424|df pr fk
01rGW|6B1/p2R4/5p1p/r5k1/4b3/6P1/P5PK/8 b - -|a5c5 d7g7 g5f5 g8h7 f5e6 h7e4|1425|sk df
06Asm|5rk1/4b1pp/p1N1p3/2n5/r7/4B1PK/7P/3R1R2 b - -|f8f1 c6e7 g8f7 d1f1 f7e7 e3c5|1425|hg
08GpS|r2qk2r/ppp2pQp/3p4/2b5/2BnPB2/2NP1b2/PPP5/R3K2R b KQkq -|f3h1 g7f7|1425|m1
08NQ2|3r2k1/p4ppp/2QPp3/8/1P6/P7/3q1P1P/2R3K1 b - -|d8d6 c6e8|1425|m1
0Cvrl|4rr1k/2p3p1/Q4p1p/5q2/8/1P6/PB4PP/1R2R1K1 w - -|e1e8 f5b1 a6f1 b1f1 g1f1 f8e8|1426|hg fk
02Wga|5r1k/2r3p1/pp1N3p/2p4n/5p2/1B3P1P/PPP4B/R5K1 w - -|d6e4 c5c4 b3a4 b6b5 a4b5 a6b5|1428|tr
00g5H|2r3k1/p4pp1/1p5p/1Q6/8/5P2/qP4PP/3R2K1 b - -|a2c4 d1d8 c8d8 b5c4 d8d1 g1f2|1429|df
0068B|r1q3k1/4bppp/pp2pn2/4B3/8/2N2Q2/PPPR1PPP/6K1 b - -|f6d7 d2d7 c8d7 f3a8|1430|df
00SCA|8/2Q5/2p2nk1/8/2r2K2/8/8/8 w - -|f4e5 c4e4 e5d6 f6e8 d6d7 e8c7|1430|fk
05FhO|3r4/ppR5/6kp/8/5P1P/1N6/PP1pr2K/3R4 w - -|h2g3 d8d3 g3g4 h6h5|1430|m2
05J0M|r3k1r1/pppq1p2/2np1B2/4p2Q/2B1P3/3P4/PPP1RbbK/RN6 b q -|c6d4 e2f2 d4f3 f2f3 g2f3 h5f3|1430|hg
07Iec|2r5/1b5k/4q1pp/1p5N/1P6/P1p5/2Q3PP/6RK b - -|b7e4 c2e4 e6e4 h5f6 h7g7 f6e4|1431|df pn fk
0M9Wm|8/5ppk/7p/P2Q4/4r3/5qP1/2p1NP1P/4R1K1 w - -|a5a6 e4e2 d5f3 e2e1 g1g2 c2c1q|1431|pr
02HG7|5rr1/pk2q2p/2p1p3/4Qn2/1P6/8/P4PPP/2R2RK1 b - -|g8g2 g1g2 f5h4 g2h1|1432|dm hg
03W5g|4r1k1/pp1n1r1Q/6p1/2p5/2B2P2/1P2P1R1/PB1q3P/2R2K2 b - -|g8h7 g3h3 h7g8 h3h8|1432|pn m2
04E4E|r1b1k1nr/ppp2ppp/8/2bPp3/3n3q/2N2P2/PPP2BPP/R2QKBNR b KQkq -|d4f3 d1f3 c5f2 f3f2 h4f2 e1f2|1432|hg
074EB|8/1kp4P/1pp5/p7/6Q1/P1P3KR/1P4P1/4q2r w - -|g3f3 h1f1|1432|m1
0vdHV|5Q2/P1k4p/2p3p1/8/8/q7/3b1PPP/5K2 w - -|a7a8q a3d3 f1g1 d3b1|1432|br m2
02xCt|2R5/8/p7/3n3R/4p2P/1k6/r1p2P2/2K5 w - -|h5d5 a2a1 c1d2 a1d1 d2e3 d1d5|1434|sk eg
0ByJ6|8/7p/2P5/1P1k3K/1P3b2/8/8/8 b - -|d5c4 b5b6 c4b5 c6c7 b5b6 c7c8q|1434|eg pr
1PZBR|2k5/ppp4p/8/5p2/3P4/1QP5/PP4rq/1K2R3 b - -|g2g1 b3e6 c8b8 e6e8|1434|br m2
038q1|8/8/3k4/p1b1p2p/P1R3pP/2P5/6K1/8 w - -|g2g3 d6d5 c4g4 h5g4|1435|tr
06Xmo|8/8/8/5p2/p1PK4/P5k1/1P6/8 w - -|d4e3 f5f4 e3e2 g3g2 e2d2 f4f3|1436|eg
0BFxj|2r4r/4kB2/p3Q2p/1p4p1/1P6/8/P1q5/2b2R1K b - -|e7d8 e6d6|1436|m1
01ehq|2kr3r/1bpp1ppp/1b4q1/p3Pn2/PpN5/1BpP1P2/1P1BQ1PP/R4R1K w - -|b2c3 f5g3 h2g3 g6h5|1437|m2
0AqXs|1Q4R1/5pkp/6p1/p2b2q1/2p5/2P2B1P/5rPK/8 b - -|g7h6 b8f8|1437|m1
0DtJk|8/1p2P1kp/p2p1qp1/5r2/2P5/1P2Q2P/P3B1P1/7K b - -|f5e5 e7e8q e5e3 e8e3|1437|pr
0YfVa|2kr4/p2r2pp/8/4pb2/1b1nN3/1B3PP1/PPPB2P1/2KR3R w - -|d2b4 d4e2 c1b1 d7d1 h1d1 d8d1|1437|df da br
0iojr|rb3rk1/1pp1RQpp/p7/2P5/1P5q/P4B1P/5PP1/R5K1 b - -|f8f7 e7e8 f7f8 f3d5 g8h8 e8f8|1437|df br
0APkE|2RQ4/4pk2/5pp1/4r3/3pq3/7P/6P1/7K b - -|d4d3 d8g8|1438|m1
0A577|8/3PR1p1/5pkp/8/4P3/1p4P1/3r3P/4K3 b - -|b3b2 e1d2 b2b1q d7d8q|1439|eg pr hg
02FSn|r2qk2r/1pp3p1/p1nbbn1p/3p1p2/3P4/PQN1PN1P/1PPB1P2/R3KB1R w KQkq -|b3b7 c6a5 b7a8 d8a8|1440|tr
02vbv|r2qk2r/1Np3p1/4p2p/3pn3/P3n3/2P5/1P3RPP/R1BQ2K1 b kq -|e4f2 d1h5 e5f7 b7d8|1440|pn fk
06aAU|8/3rk1p1/4p3/6Q1/1P3K2/r7/8/8 b - -|e7d6 g5c5|1440|m1
06yJA|8/8/2p1pk2/p1K2p1P/P4P2/2P2b2/2B5/8 b - -|e6e5 f4e5 f6e5 h5h6|1440|eg
08KDw|2r4k/6p1/3p3p/p2qpQ2/8/P1P3PK/1r3R1P/5R2 b - -|b2f2 f5c8 d5g8 c8g8 h8g8 f1f2|1440|hg
0AK7p|1r5k/5p2/1r3p2/3Pp3/8/4P2P/Qpq2PP1/1R4K1 b - -|c2d1 b1d1 b2b1q d1b1 b6b1 g1h2|1440|hg
0TlxC|6rk/pp3Q1p/5P2/3p2P1/3b1P1P/2p5/PPP5/7K w - -|h4h5 c3b2 f7b7 d4b6 b7e7 b2b1q|1441|pr
01dGR|6k1/1p3p2/2p1bQP1/p3Pp2/2P5/1P6/3q1PK1/8 b - -|d2h6 g6f7 e6f7 f6h6|1442|da
03cLm|8/6R1/6p1/4P3/5PkP/8/p3r3/K7 b - -|g4h4 g7g6 e2e1 a1a2|1442|eg
00X0Q|6R1/8/8/8/1KP5/3r4/PP3kp1/8 w - -|c4c5 d3g3 g8g3 f2g3 c5c6 g2g1q|1443|eg pr
0IWYY|r3r2k/1Q6/7p/p2R2n1/Pp2P3/1Bq5/5PP1/4R1K1 w - -|d5g5 c3e1 g1h2 h6g5|1443|hg
01eqy|6r1/p1qk4/QbN5/3p1p2/8/4P1r1/P6P/1R2R1K1 w - -|h2g3 c7g3 g1f1 g3g2|1444|m2
01iWy|r1b5/ppp3pp/3k4/4p2Q/1q5P/3B4/P2KR3/4R3 w - -|d2e3 b4f4|1444|m1
01vsS|8/2p5/1p1p1Pk1/p1nP2N1/P1P2K2/8/8/8 w - -|g5e6 c5e6 d5e6 g6f6|1444|eg
02nXf|2r1k2r/1p1Nppb1/1q3n1p/p2p2p1/6P1/1P2P2P/PBQP1P2/2R1KB1R b Kk -|c8c2 d7b6 c2c1 b2c1|1444|hg
03jgY|r5k1/1pR4N/3p2n1/p2Ppr2/8/7P/qP1Q1P2/4K1R1 b - -|a2a1 c7c1 a1c1 d2c1|1445|dm pn
0GgIf|r2qk1nr/1pp2p2/p2p2pp/4b3/2B1P1b1/2P2N2/PP1N1PPP/R2Q1RK1 w kq -|c4f7 e8f7 f3e5 d6e5 d1g4 d8d2|1445|hg
07YUL|r4rk1/pbq1bpp1/1pp1pn1p/8/2P2B2/P1NB4/1P1Q1PPP/4RRK1 b - -|e7d6 f4d6 c7d6 d3h7 g8h7 d2d6|1446|da
00KHR|8/6pk/1Q1p2n1/4p3/2P3P1/P2PP2P/1B4K1/4q3 w - -|g2f3 g6h4 f3e4 e1h1|1447|m2
07wZw|8/8/p5p1/1pkp1P2/3p3P/P5p1/2P1K3/8 b - -|a6a5 f5g6 g3g2 e2f2|1447|eg
19Wei|2r3k1/pp3ppb/8/3p1PPp/3P1b2/1P2N2r/P4B2/2R1R1K1 b - -|f4e3 c1c8|1449|br hg m1
01kWV|6r1/Rb4r1/pPp1p3/2Pp1pk1/3P3p/4P1P1/5K1P/6R1 b - -|h4g3 g1g3 g5f6 a7b7 g7b7 g3g8|1450|df
03tOG|3r2k1/1p5p/1b2P1pq/pP1P1r2/P7/3Q2P1/6PN/R3R2K w - -|e6e7 h6h2 h1h2 f5h5|1450|df m2
01gro|r3k2r/ppp4p/3qpQp1/5n2/4R3/2P1P2P/P4PP1/5RK1 b kq -|h8f8 e4e6 f5e7 e6d6 f8f6 d6f6|1451|fk
01hRk|3k3r/ppNb4/3B1p2/6pp/2B1P1n1/3P2K1/PPn3PP/7R w - -|h2h3 h5h4 g3f3 c2d4|1451|m2
022HT|r3k2r/ppp1qppp/2np4/2b1p3/2P1P1b1/3P1N2/PP2BPPP/R1BQK2R b KQkq -|c6d4 f3d4 c5d4 e2g4|1451|da
03HtZ|8/8/3k1p2/p1pBpKp1/1pP3P1/1P3P2/Pb6/8 w - -|f5f6 e5e4 f6f7 e4e3|1451|da eg
03ylE|5r1k/5BRp/1n1p1P2/2p5/p1P5/Pp1PqR2/1P4K1/8 b - -|e3e1 g7h7 h8h7 f3h3 e1h4 h3h4|1451|df
047bE|3q2k1/R3r1pp/2p1p3/1pPp1p2/1P1Pb1P1/Q3P1BP/5P2/6K1 b - -|f5g4 a7a8 d8a8 a3a8|1451|pn
06ca0|8/1p4pk/p1p1Q2p/2Pn3P/1Pq5/P7/1B1R4/2K5 w - -|c1b1 d5c3 b2c3 c4e6|1451|da
0Fuut|7r/1q3bk1/3R1Qp1/5p2/5P1P/1P2p1K1/P3r3/3R4 b - -|g7h6 f6h8|1451|hg m1
0KS87|r1b2rk1/pp3pbp/4p1p1/3pPn2/3P1P2/2P3Pq/P1B1N2P/R1BQK2R w KQ -|e2g1 h3g2 d1d2 g2h1|1451|tr pn
02CX1|6k1/p3b1p1/1p6/7R/2P5/KP4B1/P3rPPP/8 w - -|a3a4 e2a2 a4b5 a2a5 b5c6 a5h5|1452|sk
03hQh|8/1pp4p/8/P1P2k2/8/2P5/4K3/8 b - -|f5e6 c5c6 b7c6 a5a6|1452|eg
0HktO|r1b2rk1/ppp2ppp/2n2n2/1N6/1q6/8/PPPBBPPP/R2Q1RK1 b - -|b4b2 d2c3 b2c3 b5c3|1452|tr
040x1|5k2/ppr1npp1/1q2p3/3pP3/3P3Q/5N2/PP3P1P/1R4K1 b - -|e7f5 h4d8|1453|m1
0265C|6k1/2p1r3/1p1p2p1/p2P1bN1/P1P3PQ/4q2P/5R1K/8 b - -|f5d3 f2f8 g8f8 h4h8|1454|df m2
04lQ7|3rr1kb/5p1p/2R3pB/3b4/6P1/3n2N1/1PP3BP/3R3K w - -|d1d3 e8e1 g3f1 e1f1|1454|pn m2
0P4uZ|r1b1k2r/pp1nppbp/1qp2np1/3pN3/3P1B2/P1N1P3/1PP1BPPP/R2QK2R b KQkq -|b6b2 c3a4 b2a1 d1a1|1454|tr
0PLx1|r2r2k1/1b1p1pp1/2p1pq1p/p1P5/5P2/P2Q1R2/4B1PP/5R1K b - -|f6b2 f1b1 b2a2 b1b7|1454|sk
1756r|5r1k/1pq3pp/1p2Qn2/3B4/2p5/2P4P/r5P1/3R1RK1 b - -|f8e8 e6e8 f6e8 f1f8|1454|br m2
01q52|4r3/pp3ppk/7p/1qpQ3b/5B2/8/PPP2PP1/2K1R3 w - -|e1e8 b5f1 c1d2 f1d1 d2c3 d1d5|1456|sk
05AVd|r6k/p3RQbp/2pq2pB/1p5n/8/2N4P/PP3PP1/6K1 b - -|a8f8 h6g7 h5g7 f7f8|1456|fk m2
08Glh|r7/2R5/Pp1r1p2/1q1kp3/8/6P1/5PQP/6K1 b - -|d5d4 g2a8 b5b1 g1g2 b1e4 a8e4|1456|hg
009zS|r3r1k1/1p3p1p/p1p3p1/8/6bP/Q3b3/PP2B1P1/R3K2R w KQ -|g2g3 g4e2 e1e2 e3c5 e2f3 c5a3|1457|da
02Yfe|2r5/1p4pp/p3p1k1/n1N5/P7/4P3/1P2K1PP/2R5 w - -|e2d2 c8c5 c1c5 a5b3 d2c3 b3c5|1457|df fk
04QN1|8/7n/p5Rp/3R4/4pq1k/7P/PP4P1/6K1 b - -|f4e3 g1h2 e3f4 g2g3 f4g3 g6g3|1457|dm fk
04qkq|1nr2b1k/2q2p2/4pNp1/3pP3/1p1P3P/2B3R1/1P2QPP1/6K1 b - -|b4c3 e2h5 g6h5 g3g8|1457|m2
0LmWt|5n2/r4kp1/4p3/p2p4/3P1N2/2P2PR1/Pr6/6RK b - -|f7f6 f4h5 f6e7 g3g7 e7d6 g7a7|1457|sk df
01Btz|2r1k2r/1p2bppp/1q1p4/p2Pp1P1/5n1P/1N3P2/PPPQ4/2KR1B1R w k -|a2a4 b6b3 f1b5 e8f8|1458|dm pn
033xz|rn2k2r/pp2qppp/2p2n2/2b2p2/2BP4/5N2/PPPK1PPP/R1BQ3R w kq -|d4c5 f6e4 d2e1 e4c3|1458|da
04MM6|2K5/5r2/2kbR3/7p/3B2p1/6P1/3P1P1P/8 w - -|d4e5 f7f8 e6e8 f8e8|1458|m2
00coU|6k1/R7/5K2/1r6/5r2/p4N2/8/5R2 w - -|f6e7 f4f7 e7d6 f7a7|1459|sk
02E3j|1k5r/1p1Q4/pP1p4/P1pP3p/3qP3/2N3p1/2P5/R2KR3 w - -|d1c1 d4c3 d7d6 b8a8 e1d1 c3a1|1459|fk
03Lp2|8/5pkp/4p3/3p4/4n1P1/1r5P/1P3RK1/1R6 w - -|f2f3 b3f3 g2f3 e4d2 f3e3 d2b1|1459|df fk
06CUg|3rr1k1/1p3pp1/p6p/8/Q1p1nq2/2P2N1P/PP3PP1/3RR1K1 b - -|d8d1 a4e8 g8h7 e1d1|1459|hg
00PUc|3r3k/pp4bp/3Bn1p1/7n/8/8/PP3P1K/R4RN1 w - -|a1d1 d8d6 d1d6 g7e5 h2h1 e5d6|1460|df fk
02DwR|k7/P7/1K6/1N6/8/4p1p1/3n4/8 b - -|d2c4 b6a6 e3e2 b5c7|1460|dm eg m2
04waG|2r1Q2k/6p1/p6q/1p4N1/1P1P1p2/P1r4P/5PP1/4R1K1 b - -|c8e8 e1e8|1460|m1
06awF|2r3k1/1R3Rpp/p3p3/3pP3/P2P4/8/5KPP/2r5 b - -|c8c2 f2g3 c1g1 f7g7|1461|dm eg
09xRv|6k1/6pp/Q3pp2/3p3q/2pP1P2/2P2NP1/Pr6/4R1K1 b - -|h5f3 a6e6 g8h8 e6c8|1462|br m2
0BWMu|5r2/4k1p1/p3p3/2P3pR/8/6P1/r4PK1/7R w - -|h5g5 a2f2 g2h3 f8h8 h3g4 h8h1|1462|sk eg
0R2QG|r1b2rk1/pp3ppp/5q2/4n2Q/2B1p3/1NP5/P1P2PPP/R4RK1 w - -|c4d5 c8g4 h5e5 f6e5|1462|tr
00Mbv|2k2b1r/pp3ppp/1n6/BN2p1P1/2Q1Nn1P/8/PP3P2/2KR4 b - -|b6c4 d1d8|1463|m1
00isY|rnbqkb1r/ppp3pp/5n2/3P1p2/4pB2/2N5/PP3PPP/R2QKBNR b KQkq -|f8b4 d1a4 c7c6 a4b4|1463|fk
00rNc|1q5r/p3kpp1/2Q1p2p/3pP2P/2n3P1/2N2P2/PrP5/K3R1NR w - -|g1e2 b2a2 c3a2 b8b2|1463|m2
04bHj|r2q1rk1/ppp1bppp/4p3/n2pPb2/2nP1B2/P1N4P/BPPNQPP1/R3K2R b KQ -|f5c2 d2c4 d5c4 e2c2|1463|da
06YU2|6k1/7p/4r1p1/p7/2pBp2b/P1P2b1P/N1BK4/5R2 w - -|a2c1 h4g5 d2e1 g5c1|1463|sk df
039ga|r2q2rk/4p2Q/3p1bpB/p7/1P6/2N2P2/1PP3P1/2KR3R b - -|h8h7 h6f8 f6h4 h1h4|1464|da m2
0fn0y|1r5k/1P4pp/2p1Q1b1/2qp4/6P1/P7/7K/5R2 b - -|b8b7 e6c8 g6e8 c8e8 c5f8 f1f8|1464|br fk
0jHnZ|4r1k1/1Q3ppp/5q2/1P6/8/5B2/5bPP/5RK1 w - -|f1f2 e8e1 f2f1 f6d4 g1h1 e1f1|1464|df br
00HXr|2k4r/Q1p2pp1/5n2/3rNq2/4p2p/6Pb/PPP1BP1P/R3R1K1 b - -|h4g3 a7a8|1465|m1
04BBn|r5r1/1p1k1p2/p3b2q/3Bb3/8/P2Q3P/1P3PP1/R4RK1 b - -|h6h3 d5e6 d7e6 d3h3|1465|df
04Tjo|8/pp3p2/2p2n1k/3p1QNq/3P1P2/2P3P1/PP1br3/R4K2 b - -|f6e4 f5h7|1465|m1
053O1|8/6pp/8/P7/1P6/3kp1P1/6K1/8 w - -|g2f1 d3d2 f1g2 e3e2|1466|eg
03Yux|1R6/4bkpp/5q2/2p5/2Q4P/2P1P1P1/P4P1K/3r4 b - -|f7g6 c4g4 g6h6 g4d1|1467|fk
04q5c|6r1/4kB2/3p1p2/2q1pP2/1p2b3/pQ4P1/PPP5/1K1R4 b - -|g8g3 b3e6 e7d8 d1d6 c5d6 e6d6|1468|df
0BMtf|5r2/6bp/p1p1k1p1/1p2P1B1/3PR1KP/PPP2r2/4R3/8 w - -|e2e3 h7h5|1468|m1
0FEhk|8/5nk1/3q4/p3p1pr/1p4R1/1P2QP2/P5P1/2R3K1 w - -|e3e4 d6b6 g1f1 h5h1 f1e2 h1c1|1469|sk
066PI|2r2rk1/p2b1ppp/4pb2/q7/1p6/1QN3P1/PP2PPBP/R2R2K1 w - -|c3e4 d7a4 e4f6 g7f6 b3f3 a4d1|1470|sk
08V6S|4r1Qk/p1q4P/8/2p5/3p1b2/1P6/1PP2P2/1n1K2R1 b - -|e8g8 h7g8q|1470|pr m1
0UsyP|8/6pk/R1PN2p1/7p/8/8/p4K2/r7 b - -|a1d1 c6c7 a2a1q a6a1 d1a1 c7c8q|1470|pr
03Drl|r4rk1/1p1n2pp/5p2/p7/5N2/P3PBqb/1P1Q2P1/R4RK1 b - -|h3f5 d2d5 g8h8 d5f5|1471|fk
07TIc|r5r1/1k2Q1p1/Rn1P3p/1P3p2/1qpb4/8/5PPP/R5K1 b - -|b7b8 e7c7|1471|m1
00yP0|2r1r1k1/7p/1q2pp1Q/p2p3R/3P4/2P4P/P4PP1/6K1 b - -|b6c7 h6f6 c7g7 h5g5 g7g5 f6g5|1472|pn
0CL2Z|4r3/ppq3kp/3b1pp1/3Q4/3P1P2/2P1R3/PP3KPP/R1r5 w - -|a1c1 e8e3 f2e3 d6f4 e3d3 f4c1|1472|sk df
0LS9j|2k1r2r/ppp2qp1/2nb4/5pBp/3P2b1/2P2NP1/P1P2QBP/R4RK1 w - -|f3h4 e8e2 h4f5 e2f2 f5d6 c7d6|1472|tr
01cKS|k1r4r/3bbppp/1Qn1qn2/1N6/5B2/5N2/PPP2PPP/R4RK1 b - -|f6d5 b6a6 c6a7 a6a7|1473|m2
05StG|r2q1r1k/pp2b1pp/8/2p1Np2/2BpP1b1/P2P4/2P2PK1/R1BQ3R b - -|g4d1 e5g6|1473|pn m1
0OBZU|8/2P5/5k1p/1Nr2ppP/3Kp3/8/8/8 b - -|c5c1 b5c3 c1c3 d4c3|1473|pr
0V5kF|3r3k/1Q3p1p/pb2p3/2p2p2/b4N2/1Nq1P3/5PPP/2R3K1 w - -|b7b6 c3c1 b3c1 d8d1|1473|br m2
0Ne1X|5rk1/5pp1/2R1p2p/q2n4/3PQ3/4PN1P/5PPB/r1R3K1 w - -|f3e5 a5e1 c1e1 a1e1|1474|br m2
04AF5|3r4/pp2bpk1/7p/P1p5/4q3/6P1/QP3P1P/R1R3K1 w - -|a2c4 d8d1 c1d1 e4c4|1475|df
074AR|6k1/p1Q2p1p/bp2pbp1/4N2P/1q3P2/1B6/PK4P1/8 b - -|b4f4 c7f7 g8h8 f7f8|1476|m2
02uJi|2k2n2/1p4r1/p2p3p/2pPp3/2PnR3/2N5/PP2N1PP/6K1 w - -|e4h4 d4f3 g1h1 f3h4|1478|pn
05NFa|r2Nk2r/2p5/p2p1n2/1pb1p3/3nP1b1/1B1P2p1/PPPQ1PPP/RN3RK1 w kq -|d2g5 d4e2 g1h1 h8h2|1478|m2
0Nciy|3r2k1/ppq2pp1/2pb2p1/3p4/3P2N1/2P1rQ1P/PP3PP1/2R3K1 w - -|f3e3 d6f4 e3e1 f4c1|1478|sk
0NOjh|5R2/8/6k1/5p2/5K2/6p1/7P/8 w - -|f8f5 g3h2 f5g5 g6h6 f4f5 h2h1q|1479|eg pr
00IPp|4Q3/6pk/p3p2p/5p2/1p1P2P1/4q2P/2B1n2B/7K w - -|g4f5 e3f3|1480|m1
05Nmq|r1bq3r/ppp1kB1p/5pp1/2b1p1N1/3n3Q/3P4/PPP2PPP/RNB1K2R b KQ -|f6g5 c1g5 e7f7 g5d8|1480|sk
06G5n|2r3k1/p6p/1p1pbppB/4b3/2P1P2K/3B1R1P/6q1/1R1Q4 w - -|d1f1 g6g5 h6g5 g2g5|1480|m2
09DN6|2k2r2/pp6/8/1b1p4/3P2P1/2B3bP/PPP1p3/2K1R2R w - -|c1d2 g3f4|1480|m1
0GJia|2r1kr2/4n2Q/6p1/pp2p3/4P3/4N1P1/Pp1R1P2/1KqR4 w - -|d1c1 b2c1q|1480|pr m1
0wYDb|5rk1/5Bpp/p7/8/3b2Q1/4RP2/2Pq1P1P/6K1 b - -|f8f7 e3e8 f7f8 g4e6 g8h8 e8f8|1480|df pn br
01RWL|8/1B1K4/p4k2/8/1P4p1/5p2/P7/8 w - -|b7a6 g4g3 b4b5 g3g2 b5b6 g2g1q|1481|eg pr
036O1|r4rk1/p1p1b1p1/2pq1n2/3p3p/3P4/2P5/PPN1QPPP/R1B2RK1 w - -|c1g5 f6g4 g2g3 e7g5|1481|da
09vxG|2r5/8/8/P7/1K1P2NP/4Bq2/1R6/6k1 b - -|g1h1 b2h2|1481|m1
00ySR|2r1rk2/pp1R3p/1b4p1/6B1/4p2P/1B6/PP3PP1/6K1 b - -|c8c7 g5h6|1482|m1
06tOY|r1b2rk1/pp4pp/n1p1ppn1/8/2P1q3/2B2NPP/PP2BP2/R2Q1RK1 b - -|e6e5 e2d3 e4d3 d1d3|1482|tr
097vF|8/1pQ2qk1/5Bp1/4p3/p4P2/7P/6PK/8 b - -|g7f6 c7e5|1482|eg m1
058hC|8/pk1R4/1pr2p1p/8/q6P/8/4QPP1/6K1 b - -|b7b8 e2e8 c6c8 d7b7 b8b7 e8a4|1484|da
0Oui0|r4k1r/pp3pp1/5n2/2pPR3/2P3p1/2NB2K1/PP6/R7 w - -|a1e1 h8h3 g3f2 h3d3|1484|sk
06udd|R7/5pbk/4p2p/3pP1p1/4R3/3B2P1/1r3P1P/6K1 b - -|d5e4 d3e4 f7f5 e5f6|1485|da m2
05nKb|r3r2k/6pp/p1n2p2/1pp2b2/2B2P2/2P2N1P/PP3PP1/3R1K1R w - -|c4b3 c5c4 b3c4 b5c4|1488|tr
0A2QL|8/7p/2K3p1/6P1/1Q5P/5q2/k7/8 w - -|c6d6 f3f8 d6d5 f8b4|1488|sk eg
0BF7M|2kr2r1/Qbpq1pp1/Bp1bp2p/8/6n1/1PN3P1/PBPP1P1P/2KR2R1 b - -|b7a6 a7a8|1488|m1
01TRg|4k3/6R1/4B1K1/1r4p1/6P1/8/3b4/8 b - -|d2c3 e6d7 e8d8 d7b5 c3g7 g6g7|1489|fk
03vki|8/2R2pk1/7p/p1R3p1/Pq1P4/4P2P/5PP1/6K1 w - -|c5f5 b4b1 g1h2 b1f5|1489|fk
04qqj|4r2k/2p4q/pp5Q/6p1/2P2p2/PP2p2P/5PP1/4R1K1 w - -|h6g5 e3f2 g1f2 h7c2 f2g1 e8e1|1489|df
05010|r1b1r1k1/pp3ppp/1bq5/8/3n1Q2/1PN2P2/P1P1N1PP/R1B2R1K w - -|e2d4 c6c3 c1d2 c3d4|1489|hg
06PGy|r3rk2/1p3pp1/pPp1pq1n/R1PpQ3/1P1P1P2/3B3R/6PP/6K1 b - -|h6g4 h3h8 f8e7 e5c7|1489|m2
08Wno|1rbq1rk1/p3b3/2p1pp1Q/3p4/5P1P/2N3R1/PPP3P1/2KR4 b - -|g8f7 h6g6|1489|m1
05FzB|r2q1rk1/1pp2p2/p1n1Bp1B/8/Pb1N4/1Q6/5PPP/R5K1 b - -|c6d4 b3g3 g8h7 g3g7|1490|m2
0GbnU|2r3k1/4bppn/4p3/n2pP3/5B1P/1qrPN1P1/2N2PB1/Q3R1K1 b - -|a5c6 e1b1 b3c2 e3c2|1490|tr
0NYWd|2r3k1/1p1Q1ppp/p5n1/8/P2Pq3/1P5P/1B4P1/5R1K b - -|c8c2 d7f7 g8h8 f7f8 g6f8 f1f8|1490|br
07Qhl|8/6p1/7k/5KP1/R7/p3r3/8/8 b - -|h6h7 g5g6 h7h8 a4a8 e3e8 a8e8|1492|eg
0VDaC|3r3k/p4rpP/1b3p1B/1p2qP2/3p4/P7/1PP3QP/R5RK b - -|g7h6 g2g8 d8g8 h7g8q|1492|pr m2
00M1q|2r3k1/2r1q1p1/p3p1Q1/1p1p4/nP1P4/2P4R/P4PPP/2R3K1 b - -|e7f6 g6h7 g8f7 h3f3 f6f3 g2f3|1493|pn
02cv1|r1q1kb1r/5pp1/3p3p/3Ppb2/2N4P/1nP2N2/1P2QPP1/R1B1K2R w KQkq -|c4b6 a8a1 e2b5 f5d7|1493|pn hg
0MobZ|r7/2Qnb1kp/3p2p1/4p1P1/4P2P/5N2/1pP2P2/1q3RK1 w - -|c7d7 b1f1 g1f1 b2b1q|1494|df pr
03JmU|r3k1nr/1bq2ppp/p2bp3/1B2R3/5B2/P1N5/1P3PPP/R2Q2K1 b kq -|a6b5 c3b5 d6e5 b5c7 e5c7 f4c7|1495|fk
00CWE|3r4/1p4p1/2pBkbBp/p1P5/3rp3/P7/1PK2P2/4R3 b - -|e6d5 g6f7|1496|m1
08is1|8/p5p1/1p2p3/1P2P2p/P4PkP/3K2P1/8/8 b - -|g4g3 f4f5 e6f5 e5e6|1496|eg
06wlo|r1bq2k1/pp3rp1/2p2nQ1/7p/2BpP3/P1P4P/5P2/R1B1K1R1 b Q -|d8e7 g6g7|1497|pn m1
0Jk2d|3r2k1/1b3pp1/5bp1/1p1qN3/2pB1P2/2P5/3Q2PP/1N2R1K1 w - -|d2f2 f6h4 f2e2 h4e1|1497|sk
03cWT|8/8/p7/8/4K3/1P6/k7/8 w - -|e4d4 a2b3 d4d3 a6a5 d3d2 b3b2|1498|dm eg
05f8h|4r1k1/pb2q3/1p5p/2p1B1P1/6R1/2P3Q1/P1P2PP1/6K1 b - -|e7e5 g5h6 g8h8 g4g8 e8g8 g3e5|1498|df da
069CB|r3kbr1/pp2pp1p/5n2/3pN3/1P1Pn3/1N1QP3/P4q2/2RKR3 b q -|f2a2 d3b5 e8d8 e5f7|1498|df m2
06PHz|8/8/P1p5/2P5/2P1Pk1p/7p/6p1/6K1 w - -|a6a7 f4g3 e4e5 h3h2|1498|eg m2
01xVK|2b2rk1/3pbppp/3r4/q7/2p5/6P1/PPQ1PPBP/R1B1K2R w KQ -|c1d2 d6d2 c2d2 e7b4 d2b4 a5b4|1499|pn
04cI1|5rk1/6pp/4R3/3R4/4Pq2/1pP2P1P/1P1KQ1P1/r7 w - -|e2e3 a1d1 d2e2 d1e1 e2e1 f4e3|1499|df
07a2d|5Q2/8/2p1k1p1/8/qP6/2PKP3/8/8 w - -|f8f4 a4d1 d3e4 d1d5|1499|eg m2
0AgBS|1r5k/pq2P2p/p2Q4/5p2/5P2/3N1K1P/1P4r1/RB6 w - -|f3e3 b7e4|1499|m1
06RCv|2k3r1/R5p1/2pn3p/2N5/P4bPP/1PB2P2/1KP1q3/8 b - -|g8e8 a7a8 c8c7 c3a5|1500|m2
06kDw|r6k/p1pp2R1/1p5P/3PPb2/3q1P2/8/PP4Q1/4K3 b - -|d4f4 g7h7 f5h7 g2g7|1500|m2
02WmY|r2qk2r/1p3pbp/p1npbnp1/3Np3/4P3/2NB4/PPP2PPP/R1BQK2R b KQkq -|f6d5 e4d5 e6d5 c3d5 d8a5 d5c3|1501|dm fk
1TYaY|2k5/ppp3pp/5p2/3R4/2P2N2/r5P1/1r5P/5BK1 b - -|a3a2 f1h3 f6f5 h3f5 c8b8 d5d8|1501|br
04qzg|1k1r3b/pp3N2/1np5/5p2/1B1Ppq2/8/PPQ5/1K1R4 b - -|d8d4 d1d4 h8d4 b4d6 f4d6 f7d6|1502|fk
07Khq|r1b1rnk1/pp2q1pp/2pb1p2/4p3/4Q2N/2PB2B1/P1P2PPP/R3R1K1 b - -|e7e6 d3c4 e6c4 e4c4|1502|pn
01i0G|6k1/8/p2b1q2/1p1p4/1P1P3p/P2Q2P1/5PK1/4R3 w - -|d3f3 h4h3 g2h3 f6f3|1503|df
0F2ke|r4r1k/1p1b3P/1q1p4/1Npnn1QP/2P5/pP1p4/P3B3/2K3R1 b - -|f8f7 g5g8 a8g8 h7g8q|1503|pr m2
0HMBI|8/8/1P1npk2/8/8/6K1/3p1N2/8 b - -|d6e4 f2e4 f6e7 e4d2|1503|eg hg
0z3lT|6k1/1b3ppp/2p1r3/8/3Pp3/2r1P3/2B3PP/RR4K1 b - -|c3c2 a1a8 b7a8 b1b8 e6e8 b8e8|1506|br fk
056MT|1rr3k1/2qN1p2/b3pbpQ/n1p5/P1P2P2/P3P2R/1B4PP/R5K1 b - -|f6b2 h6h7|1507|m1
05mQm|7k/6p1/p6p/3Q4/8/5rqP/P4rP1/R5RK w - -|d5b7 g3h3 g2h3 f3h3|1508|m2
01lqX|8/8/1R5P/8/1p6/1kr5/r7/1K5R b - -|c3c2 h1h3 b3c4 b6c6 c4d5 c6c2|1509|eg
0FHlB|8/6p1/8/6k1/2B2N2/1p4PP/2pK1P2/1r6 w - -|f4d3 b1d1 d2c3 d1d3 c4d3 c2c1q|1509|pr
0Imis|8/8/8/1pRp4/1P1P2p1/2Pkp1P1/6K1/8 w - -|g2f1 d3d2 f1g2 e3e2 c5d5 e2e1q|1509|eg pr
00IUT|1r2r1k1/ppp1q1pp/4b3/4P3/1Q1p1P2/8/P5PP/R1BR2K1 w - -|d1d4 c7c5 b4a3 c5d4 a3e7 e8e7|1510|fk
06wTL|8/p4pk1/8/3P3p/2p1bP1P/P3N3/1P1R4/K1r5 w - -|a1a2 e4b1 a2a1 b1c2 a1a2 c2b3|1510|da
08Lcw|4b3/1pb3p1/p1p1p2p/2PpP1k1/PP1Pp3/4P3/4B1PP/4B1K1 b - -|e8h5 h2h4 g5g6 g2g4 h5g4 e2g4|1510|tr eg
03iZt|r2q1rk1/ppp3pR/2np2Q1/8/8/2P2NB1/PP3KP1/1Bb5 b - -|d8f6 h7h8 g8h8 g6h7|1511|df m2
05pgH|5rk1/3P4/6p1/3Pp3/4P3/6bb/2Q2PBq/1R2RK2 w - -|g2h3 f8f2 c2f2 h2f2|1511|fk m2
00oQO|5rk1/1p4pp/p7/3R1N2/4rn2/6KP/PPR2PP1/8 w - -|d5d4 f4e2 c2e2 e4e2|1512|fk
05t9I|4bk2/p1p2p2/1pP5/5N1p/n2B1n2/5P2/2B3PP/7K b - -|f4e6 c2a4 e6d4 f5d4|1513|hg
1XV1c|7k/1b3R2/p5B1/2qPp3/2rp4/8/P5PP/1Q4K1 w - -|b1b7 d4d3 g1h1 c4c1 f7f1 c1f1|1513|da br
00X2j|8/5KP1/R1k5/8/2pp4/8/8/6r1 b - -|c6c5 a6g6 g1g6 f7g6 d4d3 g7g8q|1514|eg pr
02Bcd|5rk1/p4pp1/4p1p1/3p4/7Q/1NP1P3/PP1K1Pqn/R4R2 w - -|h4g3 h2f1 a1f1 g2f1|1514|fk
0EGUR|2rq1rk1/pp3ppp/1bn1p3/8/4N3/2P5/PP2QPPP/R1B2RK1 b - -|d8h4 c1g5 h4e4 e2e4|1514|tr
17LkO|r5k1/5r1p/p3b3/3p2p1/1p4P1/1B5R/PPP2q1Q/1K5R w - -|h3h7 f2f1 h1f1 f7f1|1514|br m2
0AByB|rn2k2r/pQ3ppp/3qpn2/1p6/1P6/P2B3P/2P2PP1/R4RK1 b kq -|e8g8 b7a8 b8c6 a8b7|1515|hg
04Q6b|r7/5k1R/2p2P2/3p4/pp6/qP1Br3/P1P1N1R1/1K6 b - -|f7f6 g2g6 f6e5 h7h5|1516|m2
05BHN|r1n1kQ1r/pbpq2p1/1pn1p2p/3pP3/3P4/B1PB4/P1P3PP/R4RK1 b kq -|h8f8 f1f8|1516|m1
036WH|6k1/p4ppp/2p5/2Qp4/PP1P4/4r1qP/4r1P1/R5RK w - -|c5c6 g3h3 g2h3 e3h3|1517|m2
06IxM|4r2k/1R4P1/8/3p4/2nq3P/p7/PP6/K3R3 b - -|h8h7 g7g8q h7g8 e1e8|1517|df da pr m2
0FgN7|1k2r3/2p5/pp3R2/3P1P2/2P3p1/P7/KP2p3/4R1rB w - -|f6e6 e8e6 e1g1 e2e1q d5e6 e1g1|1517|pr
0Hfon|rn1q1k1r/p1pbp3/1p1p1n1p/3P2pQ/2PP1p2/2NB2B1/PP3PPP/R4RK1 w - -|h5f3 d7g4 f3g4 f6g4|1517|tr
02SGK|4k3/2P2p2/b2K1P2/P6p/5P1P/8/8/8 b - -|a6c8 d6c6 c8a6 c6b6 e8d7 b6a6|1518|eg
04nGz|4r2r/p1pk1p2/Q2b2qp/2p3p1/P1PPp3/8/1P1B1PPP/R3R1K1 w - -|d4c5 d6h2 g1h2 g6a6|1518|da
19PgX|r1b2Qk1/pp3ppp/8/1N6/2p1P3/4Bq2/PPP1R2P/3R2K1 b - -|g8f8 e3c5 f8g8 d1d8|1518|br m2
01CQ7|1n3r1k/p5pp/8/7Q/4P3/2NP4/PPPB2qP/R2KRr2 w - -|d2e3 f1e1 d1e1 f8f1|1520|df m2
02qOC|3r1rk1/4bpp1/p3pn1p/8/1p1B1N2/3R2Q1/PPq2PPP/R5K1 b - -|e7c5 d4f6 c5f2 g3f2 c2f2 g1f2|1520|pn
04iY6|4r3/2p5/2p5/2Pk4/KP1P1R2/P4P2/8/8 w - -|f4f7 d5c4 f7c7 e8a8 c7a7 a8a7|1520|eg
03TIU|8/3q1pkp/p5p1/2rP1B2/4R3/6P1/3Q3P/6K1 b - -|d7f5 d2d4 g7h6 e4h4|1522|fk
04c6u|4rr1k/6pp/Q7/1pp5/3p3q/P2P4/1PP1RPPP/R5K1 w - -|a1e1 h4f2 e2f2 e8e1 f2f1 e1f1|1522|df
0GifH|5k2/5P2/1r2P1P1/5K2/8/8/8/8 b - -|f8g7 e6e7 b6f6 f5e5 f6f7 e7e8q|1522|dm eg pr
0GwUY|4r3/pp4bk/2r3pp/1q2p3/2R1P3/1N5P/PP2Q1P1/2R4K w - -|a2a4 b5b3 c4c6 b7c6|1523|hg
1Izj5|1k1r4/ppp1b3/8/1q1b1p2/1P1p3r/P2P2Q1/5PBP/2R2RK1 b - -|d8g8 g3c7 b8a8 c7c8 g8c8 c1c8|1523|br fk
00tgU|r4rk1/pbpp2p1/1pn3Qp/3N4/3q1N2/3B4/PP3PPP/5RK1 b - -|c6e5 d5e7 g8h8 g6h7|1524|m2
07faR|r2qkb1Q/pp1npp1p/1np3pB/3P4/2b1N3/8/PP3PPP/R3R1K1 b q -|b6d5 e4d6|1524|pn m1
0EIwo|r3k2r/1b4pp/p3q3/4n3/1b1Q4/1PN2PPn/PB5P/2KRR3 b kq -|e5d3 d4d3 e8g8 e1e6|1524|pn hg
0VLNl|4r1k1/ppp4p/2b2pp1/6q1/8/1PQ2P2/PB4PP/R5K1 w - -|c3f6 g5e3 g1h1 e3e1 a1e1 e8e1|1524|br
0Cz4W|1k3b1r/1qr4p/5Qp1/3P4/8/R4P2/1PP3PP/3R2K1 b - -|f8a3 f6h8 b7c8 h8c8 b8c8 b2a3|1525|hg
0Q5fJ|2r3k1/7p/p5p1/5p2/P4P2/1P2P1P1/7r/1R1R1K2 w - -|b1c1 c8c1 d1c1 h2h1 f1e2 h1c1|1525|sk eg
02ljf|2kr2n1/pppnqp2/3p2p1/4P2r/3BNP1p/3P1Q1P/P1P3B1/R5K1 b - -|d6e5 e4d6 c7d6 f3b7|1526|da m2
0BNak|r1b1k1nr/bpp2ppp/3p1q2/p2Pn3/2P5/P1N2N1P/1P3PP1/R1BQKB1R w KQkq -|f3e5 f6f2|1526|m1
0D62O|r1r3k1/1p3p1p/4pBp1/pq6/1bR4Q/4P2P/P4PP1/5RK1 w - -|h4h7 g8h7 c4h4 b5h5 h4h5 g6h5|1528|hg
0KZw0|8/8/2r4p/4k1p1/6P1/r1p1KP1P/P1R5/4B3 b - -|c6c7 e1g3 e5d5 g3c7|1528|sk
00huW|8/3k4/p6p/1p2Q1pP/3P2b1/1PP2qP1/P3p3/1K2R3 w - -|d4d5 f3d3 b1b2 d3d2 b2a3 d2e1|1529|fk
01hEk|4r2r/p1p2kp1/2p2p2/2Qb4/8/2B3Nq/PPP2R1P/R5K1 w - -|a1f1 h3g3 h2g3 h8h1|1529|m2
09XB5|r1b2rk1/ppp3pp/2n5/2bn4/4p2q/P1P1B2P/1P2BPPN/RN1Q1RK1 b - -|c5e3 d1d5 g8h8 f2e3|1529|hg
08uis|8/8/4p1p1/3kP1P1/1p3P2/3K2b1/4N3/8 b - -|b4b3 e2g3 b3b2 d3c2 b2b1q c2b1|1530|hg
0CF33|2r2rk1/1p1bqppp/2p1p3/1p1pN1n1/3P3Q/3BPP2/PPP3PP/R4RK1 b - -|g5f3 e5f3 e7h4 f3h4|1530|hg
0Facz|r1b1r1k1/pppp1p1p/5Np1/4b1BP/8/P7/1PP1Q2P/1R2KBq1 b - -|e5f6 e2e8 g8g7 h5h6|1530|hg m2
01kWj|1k6/1q6/1p3Q1p/2r1p1p1/6P1/8/5PPK/1R6 b - -|b7c6 b1b6 b8c7 b6c6|1533|fk
05kuI|4q3/6pk/8/1p1Qp2p/p4pbP/2P1B1P1/PP4P1/6K1 w - -|d5d3 e5e4 d3d2 f4e3|1533|dm
0Ksv8|4r3/6P1/p2B4/8/P1p1p3/1k2K3/8/8 b - -|c4c3 d6f8 b3b2 g7g8q|1533|pr
02gM8|4k1r1/8/p7/2pP2b1/P5p1/7p/2BNr1PP/R4R1K w - -|f1e1 h3g2 h1g1 g5e3|1535|m2
1Jcx7|1rr3k1/Q2R1ppp/n7/2p5/2b2q2/1P6/P1P2PPP/1K5R b - -|c8c7 a7b8 a6b8 d7d8|1535|br m2
05rib|1k1r3r/2p2pp1/Qp2p1n1/7p/Pq1b2nP/5NP1/5PB1/R1B1R1K1 w - -|f3d4 b4e1 a6f1 e1f1|1536|hg
03Myn|4r1k1/5pp1/p2p3p/2bN4/2p1PP2/P6K/1P1Q2R1/5q2 b - -|e8e4 d5f6 g8f8 f6e4 f1f3 e4g3|1541|dm pn
0EB9f|6k1/pp2pp1p/6pB/3p4/7P/P2Q1P1R/1K4q1/5n2 w - -|b2b3 g2h3 d3d4 h3f3|1541|hg
0FPPK|1r5k/3R3n/1p1Q2p1/1Pp1p1n1/2P1P3/3P2qp/8/5B1K b - -|g5f3 d6b8 h7f8 b8f8|1541|hg m2
01sqg|4rr1k/pp4pp/2p1Bn2/2b1pP1q/8/2NP1R2/PPPB2QP/4K3 b - -|f6d5 f3h3 c5f2 e1f2 h5h3 g2h3|1543|tr
03tS5|2R5/4kpp1/p6p/3KP1q1/6r1/5B2/PP2RP2/8 b - -|g4d4 d5d4 g5f4 f3e4|1543|dm hg
02z15|r6k/qb3Q1p/p4p2/2p5/1P6/2P2N2/P4PrP/R3R1K1 w - -|g1g2 b7f3 g2f3 a7f7|1544|da
03BHm|r2q1rk1/pp3ppp/2p1b3/2R5/2P5/3P3P/P1P2PP1/R1BQ2K1 w - -|d1f3 d8d4 a1b1 d4c5|1544|fk
03L37|r4rn1/2pbq1k1/p1n1pN1p/1p1pP1Q1/3P2P1/2N5/PPP2P2/R3KB1R b KQ -|h6g5 h1h7 g7g6 f1d3|1544|m2
02XhI|2kr3r/1pp2p2/2qp2p1/1N6/PP6/8/2P2QnP/R5K1 b - -|h8h2 b5a7 c8b8 a7c6 b7c6 g1h2|1545|fk
077SB|r1b1R3/5p1k/6p1/2NP3p/2P5/P2Q2PP/5P2/2q3K1 w - -|g1g2 c8h3 g2h2 a8e8|1547|da
08j9i|2r5/5P1k/p3p3/1p1n3K/4r1P1/1P6/PB3P1P/8 b - -|c8c2 f7f8q d5f4 h5g5|1547|dm pr
1DCNb|5rk1/pR3Rpp/8/8/4p1Q1/3nq2P/6PK/8 b - -|f8f7 b7b8 f7f8 g4e6 g8h8 b8f8|1547|df br
04vot|2rk1bnr/Q1q1pppp/1n6/8/2BP4/4PP2/3N1P1P/R1B1K2R w KQ -|c4f7 c7a7 a1a7 c8c1 e1e2 c1h1|1549|sk da
0IIdR|3r1rk1/Nb1qnppp/1p6/p3PN2/P3p3/1PP1Q1P1/7P/3R1RK1 b - -|d7d1 f5e7 g8h8 f1d1|1549|hg
0Nyzz|1r1q1rk1/1bn1b2p/pN3ppP/P3p3/1p1p3Q/3P2P1/1PPB1PB1/R3R1K1 w - -|g2h3 f6f5 h4e7 d8e7|1549|tr
00uKb|6k1/p4rp1/8/2p1Bq1p/2P1b3/2P3QP/P5P1/4R1K1 w - -|g1h2 h5h4 g3h4 f5e5|1550|df
01BUa|2kr4/pp3Rp1/2p1p1P1/4P3/4p3/2P5/PP6/1K6 w - -|f7g7 e4e3 g7h7 e3e2 h7h1 d8d1|1550|eg
047Iw|3r2k1/1bq2p1p/p1p2Bn1/1p3NP1/5n2/1BP4P/PP1Q2P1/4R1K1 b - -|d8d2 e1e8 g6f8 f5h6|1550|m2
0Bwxu|r2qr1k1/pp1n1ppp/3p1b2/2pN1P2/8/3P1RQ1/PPP3PP/R1B4K b - -|d7e5 d5f6 d8f6 c1g5 f6g5 g3g5|1550|tr pn
03COV|r4rk1/p2b1ppp/3bp3/3pq3/2pN4/P1P1B1P1/1P1Q1P1P/R4RK1 b - -|h7h6 e3f4 e5f6 f4d6|1553|sk
04S2V|rn4k1/p1p3pp/1p1pp2r/5p1q/2PP4/B1PBPK2/P2Q1P1P/6RR w - -|f3g2 h5h3|1553|m1
0N6FJ|1k4n1/p3q1r1/3r3p/pR2P1p1/4Qp2/P6P/1PP3P1/2K5 b - -|b8c8 e4a8 c8d7 b5b7 d7e6 b7e7|1553|sk
02LXB|1br1r1k1/p1qb1ppp/5n2/1p1p4/1P1P3n/2NQPN1P/3BBPP1/2R2RK1 w - -|c3d5 h4f3 g2f3 c7h2|1555|m2
03r58|r4r1k/pQ4pp/8/P3N3/1P5n/2P3Nb/4Bq1P/R3R2K w - -|e5g4 h3g2 b7g2 f2g2|1555|fk m2
0Uy7E|6k1/3Q1R1p/6p1/2p5/3b1P2/3P2PP/pr5K/8 w - -|h2h1 a2a1q|1555|pr m1
01243|r7/pp1Qp1B1/8/3kb3/4q3/8/PP3PP1/5K2 b - -|e5d6 d7b7 d5e6 b7e4|1556|sk df fk
0156a|2k4r/ppp1q1p1/3b2p1/3Q4/1P2NPn1/P1P3N1/6P1/R1B2RKr w - -|g3h1 h8h1 g1h1 e7h4 h1g1 h4h2|1556|df
03WTw|r3kb1r/ppq2pp1/2p1pn2/6N1/1P2Q3/P7/2PP1PPP/R1B1K2R w KQkq -|e4f3 c7e5 f3e3 e5a1|1556|pn fk
02MvQ|2kr3r/pppn1ppp/8/8/3PN1n1/5N1q/PPP1Bb2/R1BQR1K1 w - -|e4f2 h3g3 g1f1 g3f2|1557|m2
04x2b|3r1rk1/p1p2ppp/1pn2n2/8/3P4/3B1N2/PP3PPP/R2R2K1 b - -|c6d4 f3d4 d8d4 d3h7 g8h7 d1d4|1557|da
07kMw|4r3/4q1k1/1p2p1p1/3pP1NP/3n2Q1/1P6/5P2/5RK1 w - -|h5g6 e7g5 g4g5 d4f3 g1g2 f3g5|1557|df pn fk
08bBH|8/4K3/8/4k2p/5p1P/8/6P1/8 w - -|e7f7 e5f5 f7g7 f5g4 g7f6 g4h4|1558|eg
0DhFF|2b1k2r/1p1p1ppp/rq2pn2/p3B3/8/R3P3/2PP1PPP/3QK1NR b Kk -|b6c5 a3c3 c5e5 c3c8|1558|sk
1LkSJ|3r3k/1pQ3pp/5b2/p1P5/4N3/P7/KP3RPP/4q3 b - -|e1e4 c7d8 f6d8 f2f8|1558|br m2
001cr|8/3B2pp/p5k1/2p3P1/1p1p1K2/8/1P6/8 b - -|c5c4 d7e8|1559|eg m1
00UyQ|4r1k1/p1p2pp1/1p5p/2Q1P3/5r1q/5R2/P3B1PP/R5K1 w - -|c5c7 f4f3 g2f3 h4d4 g1g2 d4a1|1559|fk
02nYL|r2qk2r/1p2bp1p/p1n1b3/3pPpp1/3P4/PQN2N2/1P3PPP/R1B2RK1 w kq -|b3b7 c6a5 b7a8 d8a8|1559|tr
047uP|6k1/6pp/4pp2/3b4/1P6/1P6/6PP/rBR3K1 b - -|d5b3 b1h7 g8h7 c1a1|1559|da
06NK7|r6r/1p1nk2b/p1p2p2/7q/3PP1p1/1P6/P1Q1NPPB/R4RK1 w - -|e2g3 h5h2 g1h2 h7e4 h2g1 e4c2|1559|da
00AFG|r4rk1/2q2ppp/p3bp2/2P2N1Q/Ppp5/8/1PP2PPP/R2R2K1 b - -|c7c5 f5h6 g7h6 h5c5|1560|da
0DuxQ|1k4rr/1pp5/p3P3/3P4/5R1p/2P3p1/PP6/2K4Q w - -|f4h4 h8h4 h1h4 g3g2 h4d4 g2g1q|1560|pr
17qzN|8/1Q5p/p2p2pk/4rp2/1Pq5/P5N1/4nPPP/2R3K1 w - -|g3e2 c4c1 e2c1 e5e1|1560|br m2
01XlK|r3qr2/2pn2bk/p2p1P2/1p4pp/3PN3/P2Q4/1PP2P2/2K4R b - -|g7h6 e4g5 h7h8 d3h7|1561|da m2
06Pap|5r1k/5p1p/2p2p2/4pN2/4P1Q1/1P5P/2q2rP1/3R3K b - -|f8g8 g4g8 h8g8 d1d8|1561|df m2
08q8s|8/p3b1kp/1p6/1Q3p2/2R1P2K/1N1P2P1/P3q2P/8 w - -|h4h3 e2f1|1561|m1
00y2j|3r4/1pB3kp/2b1Pp2/1pN2RpK/1P6/7P/6r1/8 w - -|c7d8 c6e8|1562|m1
021Dc|r2q1rk1/pbp2pbn/1p1pp1p1/n5P1/3BP3/P1NP3Q/BPP2PP1/R3K2R b KQ -|h7g5 h3h8 g7h8 h1h8|1562|m2
02o0C|1r1q1rk1/5pp1/p2bpn1p/3p4/8/P1N1BQ1P/1PP1RPP1/1R4K1 b - -|d6a3 b2a3 b8b1 c3b1|1562|hg
053zh|3rr1k1/ppp3b1/7p/2BN2pP/2P2pb1/P2R1P2/1P4P1/2K4R b - -|g4f5 d5e7 g8f7 d3d8|1562|da fk
05U8y|6bk/p1R3q1/1p5p/8/P4Q2/1r6/5PP1/6K1 b - -|g7a1 g1h2 a1g7 c7g7|1562|dm
085Ke|2kr2r1/ppp2p2/2npq2p/2bNp3/2P1P3/5N1P/PPP2PP1/R2Q1RK1 w - -|f3h4 e6h3 d1f3 h3h4|1564|pn
07bQB|1kr4r/pp6/B1b4p/4p1q1/3pP3/1Q6/PP1N1PP1/2R3K1 b - -|g5d2 c1c6 d2c1 c6c1|1565|pn
08kPm|5rR1/1p3p1k/7p/2p1b3/2Pp3Q/PP1q4/3B2P1/5RK1 b - -|f8g8 h4h6|1565|m1
09hlU|3r2k1/4bpp1/p1Pq3p/8/4B3/Pp2n2P/1P2QPP1/2R3K1 w - -|e2e3 e7g5 e3b3 g5c1|1565|sk
09l4X|8/8/P1N4p/6p1/1K2k1r1/8/8/8 b - -|e4d5 b4b5 g4f4 a6a7 f4f8 c6b8|1566|dm
05r44|r1bq1rk1/pp1n1pbp/4p1p1/4Pn2/8/2N1BN2/PPPQB1PP/2KR3R w - -|e3f2 g7h6 g2g4 h6d2|1567|pn
0BTgM|r1bqr1k1/p2nbpp1/4p2p/3p3n/P1PPP3/1Np2NB1/2B1QPPP/R3K2R b KQ -|d5e4 e2e4 d7f6 e4a8|1567|tr
0x7WQ|5k2/3nn1p1/8/1Pbp1P1Q/8/4p3/4B1PP/3q2K1 w - -|e2d1 e3e2 g1h1 e2e1q|1568|da pr br m2
06ATO|1r3r1k/1p4p1/p3Q2p/8/NP5P/P5q1/8/2R1R2K w - -|e1g1 g3h4 e6h3 h4h3|1569|m2
03ctM|6r1/pp2bk1p/4bp2/2p5/5p2/2P2N2/PPB2P1P/1K2R3 b - -|h7h6 e1e6 f7e6 c2b3 c5c4 b3c4|1570|df
03nXf|1r4k1/6p1/n2p4/p1pP2rp/2P1Q3/P4q1P/3P1P2/1BR2RK1 w - -|g1h2 g5g2 h2h1 f3h3|1570|df m2
05CJZ|8/2k2p1r/1p2p2P/p2pPnP1/P2P1PKB/2P1n3/5R2/4R3 w - -|g4h5 f5g7|1570|pn m1
1ddaq|8/ppQ4p/3p1k2/4p1bP/4P3/3P1P2/PPPr4/3K4 w - -|d1c1 d2d3 f3f4 g5f4 c1b1 d3d1|1570|da br
0C82b|7r/2R4P/8/8/6P1/2p5/1k1p4/3K4 w - -|g4g5 h8h7 c7h7 c3c2 d1d2 c2c1q|1571|eg pr
01hHF|8/3bkpp1/7p/2PB4/1K6/p5P1/5PP1/8 b - -|d7e6 d5e6 e7e6 b4a3|1572|eg
06SZH|2kr2r1/2p5/p2qR1N1/np1p2pP/8/7Q/PPP2PP1/6K1 b - -|d6b4 e6e4 c8b7 e4b4|1572|da
071ju|r2qkbnr/1pp3pp/p1n5/3pp3/5B2/1QP1PP2/PP3P1P/RN2KB1R w KQkq -|b3b7 c6a5 b7a8 d8a8|1572|tr
0G3dE|3r1k2/1p3pp1/p6p/3N1Q2/2r1nP2/P5qP/1P4P1/3RR1K1 b - -|c4c2 f5e4 c2g2 e4g2|1572|hg
04NEq|rnb1kbr1/pppp1Npp/5q2/2n5/2B5/5P2/PPPP2PP/RNBQK2R w KQq -|b1c3 f6h4 g2g3 h4c4|1573|fk
074gd|2k2q2/1pp5/p1p5/4p1Rp/4N2n/3P3P/PPP2P1K/R7 w - -|h2g3 f8f4|1573|m1
0Lt2U|8/6bk/p2p4/1p1N2pp/1P2P3/3B3K/6Q1/4q3 w - -|g2g5 e1h1 h3g3 h1g1 g3f3 g1g5|1573|sk
00BM8|r4rk1/pp2bppp/2ppnn2/8/N1P1P3/q1P4P/P2N2PB/R2Q1R1K b - -|a8d8 d2b1 a3a4 d1a4|1574|tr
022ib|2kr4/2p2pp1/8/1R2PP1p/6n1/8/4Q1PP/3q2BK w - -|e2b2 d1g1 h1g1 d8d1|1574|df m2
037GX|5Q2/7p/6p1/7k/6P1/P3q2P/1P5K/3q4 b - -|h5h4 f8f6 e3g5 f6f2|1574|eg m2
094ZY|rn3rk1/ppq2ppb/2pbpn1p/8/7N/1BNP2PP/PPPB1P2/R2QR1K1 b - -|d6g3 f2g3 c7g3 h4g2|1574|dm
002KJ|r3kb1r/ppq2ppp/4pn2/2Ppn3/1P4bP/2P2N2/P3BPP1/RNBQ1RK1 b kq -|f8e7 f3e5 c7e5 e2g4|1575|da
02Dnf|rnbq1rk1/p3b1pp/4pP2/1Pp3B1/8/2p2N2/PP3PPP/R2QKB1R b KQ -|c3b2 f6e7 d8d1 a1d1|1575|fk
04ovF|8/p5k1/1p6/1Rb3P1/2P5/1P4K1/b6P/8 w - -|h2h4 a7a6 b5c5 b6c5|1575|tr
0KDnT|8/6R1/3k2P1/8/3KB2r/3P4/7p/8 w - -|g7h7 h2h1q h7h4 h1h4|1578|pn pr
02obx|rnbqk2r/p1p1ppbp/1p1p1np1/8/3P1B2/2P1PN2/PP1N1PPP/R2QKB1R b KQkq -|c8a6 f1a6 b8a6 d1a4 d8d7 a4a6|1579|fk
09pOa|5r2/pp2nr1k/6pp/8/3pBP2/P2Pq3/2Q1N2P/5R1K b - -|e7f5 f1f3 e3f3 e4f3|1579|tr
1NkVf|3r2k1/pp1N2pp/2p4q/5n2/3PQ1P1/P1P2P1b/7P/4R1K1 b - -|h6d2 e4e6 g8h8 e6e8 d8e8 e1e8|1580|br fk
00Nf5|r1bq1rk1/pp2bppp/2pp1n2/8/5P2/5N2/PBPPB1PP/RN1Q1RK1 w - -|b1c3 d8b6 g1h1 b6b2 a1b1 b2a3|1581|fk
02btz|r6k/1pq3pp/p1n5/4Np1b/7Q/1B6/PP3PPP/3R2K1 b - -|h5d1 e5g6|1581|pn m1
1OnoK|5r1k/6bp/p5p1/2pQ4/4p3/2P1P1B1/PP2q1PP/R5K1 w - -|g3d6 e2f2 g1h1 f2f1 a1f1 f8f1|1582|br
01Qdr|6k1/pp4p1/7p/1PPp4/P2b2rq/5rN1/6PP/3QR2K w - -|d1f3 h4h2 h1h2 g4h4|1583|df m2
037lM|r4r1k/5p1p/2p2b1N/P7/4P3/2n5/6RP/6RK b - -|c3e4 g2g8 f8g8 h6f7|1583|df m2
00SU7|2rqr1k1/B2b1ppp/5n2/8/3Q4/3B4/P1P2PPP/R3R1K1 w - -|d4h4 e8e1 a1e1 d8a5 e1a1 a5a7|1584|fk
033TG|2kr4/1rp1Q3/5p1p/4bN2/2b1p1P1/4P2P/1q3P2/R1R3K1 b - -|b2e2 a1a8 b7b8 a8b8 c8b8 e7d8|1585|df
0C0ve|8/8/4P3/8/1kp1RP2/1p4P1/1K1r2P1/8 w - -|b2c1 b3b2 c1d2 b2b1q|1585|df eg pr
03gNg|r4rk1/pp2b1pp/2n2p2/4p3/8/2PB1QB1/Pq3P1P/R3R1K1 b - -|b2c3 d3h7 g8h7 f3c3|1586|da
06CpY|8/R5pk/4bp1p/P6N/8/7P/r5PK/8 b - -|e6d5 h5f6 h7g6 f6d5|1586|pn
0MeQL|3r4/5kp1/1p5p/p2q4/5R2/1Q2P2P/P5P1/6K1 b - -|f7g8 f4d4 d5b3 d4d8 g8f7 a2b3|1586|sk
0R09h|8/7R/5kp1/8/1r5P/6PK/8/8 w - -|h7h6 f6g7 h6g6 g7g6|1586|tr eg
01pkQ|8/R5pk/p1b4p/4pp2/7P/1B4P1/PP1r1P2/5K2 w - -|a7a6 c6b5 f1e1 d2e2 e1d1 b5a6|1588|fk
07b0J|3r2k1/pp5p/6p1/3P2q1/2Q1p3/1P5P/PR3P1K/8 b - -|g5d5 b2d2 d5c4 d2d8 g8f7 b3c4|1588|sk pn
09IR3|r1b1k1nr/pppp1ppp/8/4P3/8/2Q5/P1P1KPPP/RNq2B1R b kq -|g8h6 b1d2 c1a1 c3a1|1588|tr
0Kdxm|R4bk1/6pp/8/6P1/7P/1PPB2q1/2P4r/1K3R2 b - -|h2f2 d3c4 g8h8 a8f8 f2f8 f1f8|1589|df br
02GG8|4r3/K1B4R/2kP2p1/P7/8/r5P1/7P/8 w - -|a5a6 a3a6 a7a6 e8a8|1590|df m2
02dUE|2k1r2r/ppq2p2/2pb4/2p2P1p/4P2P/1PQ1RpP1/P1P2P2/R1B3K1 w - -|e3f3 d6e5 c3e1 e5a1|1590|sk
02zWb|r6r/ppp3pp/2b2k2/5pN1/5P2/4R3/PPP4P/2K1R3 b - -|a8e8 e3e6 e8e6 e1e6|1592|m2
05pk8|6k1/5rp1/5nQp/1q1p1p2/pp1P1N2/3b1P2/PP1B2PP/K3R3 w - -|f4e6 f5f4 g6f7 g8f7|1592|tr
17Oig|4r1k1/5bp1/7p/1P3p2/3Q4/3P1N2/P4NPP/2r4K w - -|f3g1 c1g1 h1g1 e8e1|1592|df br m2
02lbK|2k5/5p2/Q1p1p1p1/2P5/1r6/1P2q3/K1R5/8 b - -|c8d8 a6a5 d8e7 a5b4|1594|fk
04HmJ|8/p1p2k1p/5Np1/5p2/q1b5/8/6QP/3R2K1 w - -|d1d7 f7f6 g2b2 f6e6|1594|hg
0DYTq|R7/8/3p4/8/P2kp3/8/1rpK4/5R2 w - -|a8c8 e4e3 d2c1 b2b1 c1c2 b1f1|1594|sk eg
0KiZf|8/6pk/QN2p2p/P4p2/7r/5P2/1q3P1P/4RK2 w - -|a6c8 h4h2 c8c5 h2h1 f1g2 h1e1|1595|sk df
05egf|2q3k1/p2brppp/1p2p3/3pP3/3P4/Q4N2/P4PPP/4K2R w K -|a3e7 c8c1 e1e2 d7b5|1596|m2
00oXF|3r1rk1/1p3p1p/p1q1b1p1/4P2P/2p2P2/P5R1/2Q1B1P1/3R2K1 b - -|e6f5 c2f5 d8d1 e2d1|1597|pn
0ECIN|1R4nk/8/5p1B/1p1p4/4q1PQ/5K1P/8/8 w - -|f3g3 e4e1 g3g2 e1h4|1597|sk df
02Pu3|5r2/3R4/6k1/1p6/p1pB3P/3n2K1/5P2/8 b - -|f8f7 h4h5 g6h5 d7f7|1599|df
0K4QN|3r2r1/2pk1p1p/8/3Q4/2Pp4/P2PbP2/1PK3RP/qN6 b - -|d7c8 g2g8 d8g8 d5a8 c8d7 a8g8|1600|sk pn
1DT46|4Rrk1/3r1ppp/2bN4/1p4B1/p7/P2n4/BP4PP/5R1K b - -|d7d6 a2f7 g8h8 e8f8|1600|df br m2
021U1|r7/bp6/4kNQ1/1b2Pp1p/p2R1P1N/P1q2K2/6PP/7R w - -|f3f2 a7d4|1601|hg m1
06l5X|5r2/1k3p1p/4qQ2/R7/3p4/P7/1P3PPP/6K1 w - -|f6f3 b7b6 g2g3 b6a5|1601|dm
1ADWs|2r1k2r/pp2n1pp/5p2/1b6/q2nP3/3Q1N2/PP3PPP/1K1R1B1R w k -|d3d4 a4c2 b1a1 c2c1 d1c1 c8c1|1601|br
00qk4|3r4/ppN1kppp/5n2/8/1n3Nb1/4P3/1B3PPP/R3KB1R w KQ -|a1c1 b4c2 c1c2 d8d1|1602|m2
019Oa|3q4/5kpp/p1p5/1p1n4/2p1Q1P1/P6P/1PPB4/1K6 w - -|e4h7 d5f6 h7f5 d8d2|1604|da
0NqBc|8/2k2p2/2PP1p2/1K3N2/6p1/p7/6r1/8 b - -|c7c8 f5e7 c8d8 c6c7 d8d7 c7c8q|1604|pr
06ABV|N1bk3r/pp1p1ppp/8/4P3/1b6/q1B2Q2/P4PPP/R3KB1R w KQ -|e1d2 a3b2 d2d1 b4c3|1605|df pn
07zgd|r3kb1r/1p3ppp/8/p7/1nP1n1b1/1K2BN2/PP3PPP/RN3B1R w kq -|a2a3 a5a4|1605|m1
1C2YF|5r2/6pk/7p/1Q2N3/3qn3/8/PP3PPP/4R1K1 w - -|e1e4 d4f2 g1h1 f2f1 b5f1 f8f1|1606|br
03CzP|3K4/3Q4/6pk/1Pq5/8/8/8/8 b - -|g6g5 d7c6 c5c6 b5c6|1607|eg
04eE6|r2qr3/pp1n1kpp/2nB4/3pp3/P2P4/2PQ3P/1P1N1PP1/R4RK1 w - -|d3h7 d7f6 h7c2 d8d6|1607|da
0Pgue|r4rk1/3bppbp/pq1p1np1/1p6/3NPP2/P1NB4/1PP3PP/R1BQR2K b - -|b6d4 c1e3 d4c3 b2c3|1609|tr
00n76|8/8/7p/1P1R3P/8/2k5/3p3r/3K4 w - -|b5b6 h2h1 d1e2 h1e1|1610|eg
097wk|2r3k1/p3Qp1p/1p2p1p1/4P3/q4P2/6P1/PP5P/1K1R4 w - -|e7d7 a4c2 b1a1 c2c1 d1c1 c8c1|1610|br
0KQ9r|4r1k1/8/p3NR2/np1pQK2/3P4/1P2B2q/7P/4b3 w - -|f5g6 h3h7 g6g5 e1h4 g5g4 h4f6|1611|sk
1SsBG|r5k1/5p2/7p/3R1p2/3P1P2/PqQ5/5PPP/1rR3K1 w - -|d5c5 b3d1 c1d1 b1d1 c3e1 d1e1|1611|br
006pe|r4r2/2q1NN2/4bQpk/2n4p/pp5P/8/1PP2PP1/2KR3R b - -|e6f7 e7f5 h6h7 f6g7|1612|pn m2
08vXy|8/5p2/4pP2/4P3/R5Pk/5K2/pr6/8 w - -|f3f4 b2b4 a4b4 a2a1q|1613|df eg pr
01UyQ|4r3/3NP1kp/2p2Rp1/5p2/8/2rp3P/5PP1/4R1K1 w - -|f6f8 d3d2 e1d1 c3c1 g1h2 c1d1|1614|pn
0Eic0|2nr3r/ppk1b1pp/2p2p2/8/2P2P2/BP1R2N1/P5PP/2KR4 w - -|d3d8 e7a3 c1c2 h8d8 d1d8 c7d8|1615|hg
04pLQ|r2q1k1r/ppp1b1p1/6Bp/3N2N1/2Q2Pb1/8/PP4PP/R1n2K1R b - -|g4e2 c4e2 c1e2 g5e6 f8g8 e6d8|1616|fk
0RdvN|1nr2bk1/Qbq2p1p/p3p1p1/1P1pN3/5P2/2PB2P1/1P4P1/2R1R1K1 w - -|b5b6 f8c5 g1h1 c5b6 a7b6 c7b6|1616|tr
03P5r|8/5Pk1/p2q4/1p2pQ1P/2p5/7K/1P3P2/8 w - -|f5g6 d6g6 h5g6 b5b4 f7f8q g7f8|1617|eg
04hhS|2r2rk1/B1pn2pp/3p2n1/1NP1p1q1/P4p2/3P2PP/3QPPK1/R4R2 w - -|c5d6 f4f3 g2h2 g5d2|1617|da
00k2Z|5rk1/8/8/p1pR4/P1Pb4/1P1p2P1/6P1/1R3K2 w - -|f1e1 d4c3 e1d1 f8f1|1618|m2
04h4k|rn2nrk1/pp2q1bp/2pp2p1/5bP1/2P1BP2/2NP4/PP1BQ3/R3K1NR b KQ -|g7c3 e4d5 c6d5 e2e7|1618|da
05nh4|1r3rk1/1ppq1pbp/3p1np1/1P2p3/2P5/2NPPQPb/3B1PBP/1R3RK1 w - -|f1e1 h3g4 f3b7 b8b7|1618|tr
0421L|r7/p7/bp2NQpk/2p5/3p4/3P4/PPP1K2P/q7 b - -|a1c1 f6h4|1619|m1
02n4I|r5k1/pp1bqrpp/5p1B/3Q4/8/4PP2/P5RP/R3K3 b Q -|d7c6 g2g7 g8h8 d5f7 e7f7 g7f7|1620|df
0KEyK|r4rk1/pp2bpp1/1qn1pn1p/1N1p1b2/P2P1B2/5NP1/1P2PPBP/R2Q1RK1 b - -|a7a6 f4c7 b6c7 b5c7|1620|tr
0yCkK|3q2k1/p4ppp/4b3/2Q5/1P6/6PP/r4PB1/4R1K1 b - -|d8d2 c5c8 e6c8 e1e8|1620|br m2
04779|r1b2rk1/pp3pp1/1qn1pn1p/1N1p4/3P1B2/8/PPP1BPPP/R2Q1RK1 b - -|a7a6 f4c7 b6b5 e2b5|1621|tr
0DvcD|r4rk1/pp3ppp/2b1p3/2Q5/4pP2/2P3Pq/PP5P/RNB1K2R w KQ -|c1e3 h3g2 h1g1 g2b2 c5a3 b2a1|1621|tr pn
064iW|r7/6k1/p3pp2/1p1b2qr/3Q3N/5P1R/P4KP1/3R4 b - -|d5c6 h3g3 g5g3 f2g3|1622|pn
0Pwx6|2r3Rk/7P/3q1p2/3p4/8/1PpP4/r1P2P2/2K3R1 b - -|c8g8 h7g8q|1622|pr m1
07dgL|2r1r1k1/6pp/p4p2/3p4/1q1N4/1P1b3P/1QB2PP1/R1K4R w - -|a1a4 e8e1 h1e1 b4e1|1623|pn m2
02t6P|6k1/4r1P1/8/4BP2/5K2/8/8/8 b - -|e7e5 f4e5 g8g7 e5e6 g7f8 e6f6|1624|dm
01YlD|8/8/P6p/1N1b4/5k2/7K/3r4/R7 w - -|a6a7 d5e6 h3h4 d2h2|1626|m2
02nli|r2q2rk/pp1n1pnp/2p5/3pP3/3P1Q1N/8/PPP2PPP/R4RK1 b - -|f7f5 h4g6 h7g6 f4h6|1626|m2
05nOx|8/8/6B1/4kp2/4b1P1/4K3/7P/8 w - -|h2h4 f5f4 e3e2 e4g6|1626|da eg
0IdZ1|r5k1/7p/4p1p1/3p4/6P1/p1B4P/BPP5/5K2 w - -|b2b4 a8c8 c3d4 c8c2|1627|sk
0gS1Q|r3r1k1/ppQ2p1p/3P2p1/8/5P2/2N2R2/PPqb2PP/3R3K w - -|d6d7 c2d1 c3d1 e8e1 f3f1 e1f1|1627|br fk
04mRD|6k1/Qppb2p1/6p1/6B1/4PR2/6q1/P1P5/6K1 w - -|g1f1 d7b5 c2c4 b5c4|1628|m2
05xMB|8/4p2k/3p4/4b3/8/2pq4/5PR1/2Q4K w - -|c1g5 d3f1 g2g1 f1h3|1628|m2
0YDEO|k3rR2/pp2r3/3Q4/8/2pP4/2P5/1q4P1/5RK1 b - -|b2e2 d6d8 e8d8 f8d8|1628|br m2
015Di|r2k1bnr/p1pp1Bpp/1p3q2/4N1B1/3p4/2P5/PP2QPbP/RN2K2R b KQ -|f6g5 e5c6 g2c6 e2e8|1629|m2
06Owt|r2q1rk1/1pp2pp1/3p3p/p1b1p3/2b1n2B/P1N4P/1PP2PPN/R2QR1K1 w - -|h4d8 c5f2 g1h1 e4g3|1629|fk m2
0HUvZ|r1bq1rk1/pppp1ppp/8/8/2B1n3/2B5/PPP2PPP/R2Q1RK1 w - -|c3g7 g8g7 d1g4 e4g5|1629|dm hg
06Ees|rb2Q3/p5pk/1p2p2B/2pq1r2/3pN3/P2P3P/1Pn3P1/1R3RK1 w - -|h6g7 b8h2 g1h2 a8e8|1630|da
08xX1|1k5r/ppqbbpp1/2p2n1r/4p1Q1/4P3/2N3PP/PPP2PB1/3R1RNK b - -|f6e4 g5e7 d7h3 e7c7|1630|hg
04OYD|r1b1k2r/pppn3p/3bpqp1/3p1p2/3P3N/P3P1P1/1PPNBPP1/R2QK2R w KQkq -|h4g6 h7g6 h1h8 f6h8|1631|hg
01zuf|3r1rk1/pb3p1p/1pn2Ppb/3pP1n1/7q/1P4N1/PB2N1PP/RB1Q1RK1 w - -|f1f4 g5h3 g2h3 h6f4 e2f4 h4f4|1633|da
037nc|8/5p2/p3r1kp/1p4p1/2p5/2P2KP1/PP1R1P1P/8 w - -|d2e2 g5g4 f3g4 e6e2|1633|df eg
036i1|4B3/8/1p5p/2pk1bp1/PP1p1p2/2P2P1P/3K2P1/8 b - -|d5c4 e8f7 f5e6 f7e6|1634|eg m2
052IQ|5k2/4pp2/8/1P1P4/4P2n/6p1/4Nr2/3R1K2 w - -|f1e1 h4f3|1635|m1
06cAQ|r7/4R3/1pkp4/p1pn4/5B2/2Nb4/P5PP/2R3K1 w - -|f4g3 d5e7 c1d1 c5c4|1635|dm hg
05Ajc|r3k3/ppp2p1p/3p4/3N3Q/4P2b/3P4/PPP2qrP/R1BK3R w q -|c1e3 f2c2|1636|m1
01iLZ|2r3k1/6pp/2b5/3R4/3P4/R3P1BP/5P1K/1r6 w - -|a3c3 b1h1 h2h1 c6d5 h1h2 c8c3|1637|df da
02fsg|6r1/1p1k3p/8/1p4p1/3b4/1P2N1B1/b1P3PP/4R1K1 b - -|a2b1 e1d1 d7e6 d1d4|1640|pn fk
042G3|6rk/5prp/p4Q2/1p1bP1q1/5R2/3B4/2P3PP/6RK w - -|f4h4 d5g2 g1g2 g5g2|1640|m2
0I0zn|8/p7/P7/2k4p/1p2Kp1r/5P1P/8/7R b - -|c5b5 e4f5 b4b3 f5g5 h4h3 h1h3|1642|tr eg
05NtB|8/8/3R4/6k1/8/4P2p/r4P2/5K2 w - -|d6d8 a2a1 f1e2 h3h2|1643|eg
066Vi|4r1k1/pQ1R1p1p/6p1/5q2/PPPb4/8/5PPP/5RK1 w - -|c4c5 f5f2 f1f2 e8e1|1644|pn m2
03VxU|7Q/pp3k2/8/3pn1p1/3P4/6PK/PP2q2P/8 w - -|d4e5 g5g4 h3h4 e2h2 h4g4 h2h8|1645|sk df eg
0xim3|r4r1k/pQ3Npp/1np3q1/8/8/1B3P1P/PP2n1P1/3R3K b - -|f8f7 b7a8 b6a8 d1d8 f7f8 d8f8|1645|br fk
02Cq3|r1k4r/pp1nQ1p1/5p2/1N3P1p/3P4/2P5/q5PP/4R2K b - -|a7a6 e7e8 h8e8 e1e8|1646|m2
036Ga|7r/1p2Rpk1/pP1p2p1/P2P4/2rP4/2p5/2P5/2K2R2 b - -|c4d4 e7f7 g7h6 f1h1 h6g5 h1h8|1646|sk eg
0DujF|3B1b2/5qkp/1p1p2p1/pP1Ppb2/P1PpB2Q/3P2PP/6K1/8 w - -|d8b6 f8e7 h4g4 f5g4|1646|tr
0PCG2|5rk1/pp3ppp/1qp5/8/2PrP3/P1Q2P2/1P4PP/3R2K1 w - -|c3d4 f8d8 d4b6 d8d1 g1f2 a7b6|1646|sk
01acW|2kr4/ppp4p/6p1/5p2/1bPrp3/1P1P3P/P1B1KPP1/3R3R w - -|d3e4 d4d2 d1d2 d8d2 e2f3 d2c2|1647|fk
08rqP|8/pbP5/3k4/3Pp3/PP2K3/6P1/8/8 w - -|g3g4 b7d5 e4f5 d5e6|1647|eg
0Iw4n|3r2k1/3r1ppp/8/1Q1n4/R2Bq3/4P2P/5PP1/1R4K1 w - -|b5d7 e4b1 g1h2 b1b8 d4e5 b8e5|1648|hg
05fac|rn3rk1/ppp2pp1/5n1p/4P3/2B3q1/1QN1B2b/PP3PP1/3R1RK1 w - -|b3b7 c7c6 b7f7 f8f7|1649|pn
`;
