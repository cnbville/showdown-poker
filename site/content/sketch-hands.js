/* The hands of The Sketchbook that count, 4 for every sheet. Written by tools/sketch.js, not by hand: in each of them the best move depends on what somebody's hands have just said.
   [button, the cards of everybody, the shared cards, the moves until it is your turn, [[log entry, drawing, seen: 1 or not: 0], ...], what goes on in the room, log entries until then] (js/sketch.js, before) */
(function (root) {
"use strict";
const S = typeof module !== "undefined" && module.exports ? require("../js/sketch.js") : root.Sketch;
S.spots({
  1: [
    [0,"Ad5d8hTs3sQc5s5h","7s9d7c4dAs","r6 c c f b20 f",[[4,0,0],[7,0,1]],{},9],
    [0,"AsJdJh8c7cJcTc4c","Qs3hAc8d5d","f r5 c c x x b9 r39 f c b55",[[4,0,1],[10,0,1],[14,0,1]],{},15],
    [0,"QhTd8hTs7h6s3h9d","2dAsTh4h6c","f r5 c f x b5 c b24",[[4,0,0],[9,0,0],[11,0,0]],{},12],
    [2,"2dJdKsAs6cQs9d6s","3c6d7dAcTc","c f f x x b3 c b7 c",[[2,0,0],[8,0,1],[12,0,0]],{},14]],
  2: [
    [3,"QcKdAhAs9c6sJc8h","5hKs2d3dJd","f f r6 r17 c x b30",[[5,0,1],[9,0,1]],{},10],
    [0,"7s6sKhKc3dQd8d4h","7hAh2d9d5d","f r5 r19 f c x b15 c b45",[[4,0,1],[10,0,0],[12,0,0]],{},13],
    [2,"8c8hQsKc9d5h2s6d","4c2hTd5d7c","r8 f f c x b17",[[2,0,1],[8,0,1]],{},9],
    [0,"2dAhQcJhQd6c4h8d","Td8sKcJd9c","f r5 c f x x x x b8",[[4,0,0],[13,0,0]],{},14]],
  3: [
    [3,"QdJsKs5dTh9c7s8h","5h5s2dQhAh","f c r9 c c x x x b14 c c x b50 f",[[5,0,0],[13,0,0],[17,0,1]],{},19],
    [2,"8c9c4s2s3cTs9d6c","As9sAh3dTd","r7 f f c x b15 c x b26",[[2,0,0],[8,0,0],[12,0,1]],{},13],
    [2,"7cAc8d6hTs2s2c5s","5cTdKd6d3s","r8 f f c x b12",[[2,0,1],[8,0,1]],{},9],
    [0,"Kc4cAc8d4h6c6sTs","Ah3c4d7s9h","f r5 c f x x b8 c b30",[[4,0,0],[10,0,0],[13,0,1]],{},14]],
  4: [
    [0,"Kh2h9c8c6d3dJs2s","3cKc7sTc6h","f r5 c f x b9 c b29",[[4,0,0],[9,0,1],[11,0,0]],{},12],
    [3,"9cJc6dKd5s7s2h4s","7h5h8c9d2d","f c c x x b2 f r10 c x b13 c x b34",[[8,0,1],[14,0,0],[18,0,1]],{},19],
    [2,"JsTd9h9dAh8dJh6s","5hQh5s7d9s","r8 f f c x b15",[[2,0,0],[8,0,1]],{},9],
    [1,"QsAcTdKs5d9hQc6s","8sJh3cKh7c","r5 c f f b4 c b7 c",[[3,0,0],[8,0,1],[11,0,0]],{},13]],
  5: [
    [2,"6c7c5s3sQs7s3dAd","Jd5cKs8s7d","r6 c f c x b22 f",[[2,0,0],[8,0,1]],{},10],
    [1,"TdKh8hQh2sJd5s8c","6h9dQd3c3h","r5 c f f x x x b14",[[3,0,1],[11,0,1]],{},12],
    [2,"ThKdTdKhKc6d2sQh","9sAcTsJhAh","r6 c f c x x x x b10 c c x b18 f",[[2,0,1],[12,0,1],[17,0,1]],{},19],
    [2,"7s7c6h5h5s2h9hQc","2sQs4cJdAh","r6 f f c x b15 c x x x b25",[[2,0,0],[8,0,1],[15,0,1]],{},16]],
  6: [
    [2,"QdKh9h9dAc6s5cJh","8d6cAsKsTh","c f f r9 c b12 c x b16",[[2,0,0],[9,0,1],[12,0,1]],{},13],
    [0,"TdAs8hKd5d2hQd3h","AdQh7hKc3c","f r5 c f x b5 c b7 c b27",[[4,0,0],[9,0,0],[11,0,1],[14,0,0]],{},15],
    [1,"7h7d6h8hQsTc4c4d","3hAdAc3s6d","r6 c f c b12 c c x x b18 c",[[3,0,1],[9,0,0],[13,0,1]],{},15],
    [0,"AdKc5sKs9dQs5dAs","Qh7cKh3sJd","f r5 c c x x b8 c f x b12 c b21",[[4,0,1],[10,0,0],[15,0,0],[17,0,0]],{},18]],
  7: [
    [2,"TdQhKc7s6sTsQs9h","6h3s4s7c6d","r6 f f c x x x b13",[[2,0,0],[2,1,1],[11,0,0],[11,1,0]],{},12],
    [2,"Ad2d7c5cKdTc9c2c","8d3sJdKh7h","r6 c f c x b6 f c x b35",[[2,0,1],[2,1,0],[8,0,0],[8,1,1],[13,0,1],[13,1,1]],{},14],
    [0,"Ks8dTcQs4sJd2h8s","9sKcJh7sAd","f r5 c f b13",[[4,0,1],[4,1,0],[7,0,0],[7,1,0]],{},8],
    [2,"QhJd2hAh5s2cJc9c","Kc4s3cAd3d","r6 f f c x b5",[[2,0,1],[2,1,0],[8,0,1],[8,1,1]],{},9]],
  8: [
    [0,"Ah4cKs7sKc2s2h9s","QsQh9c4d7h","f r5 c f x b4 c b14 c b19",[[4,0,0],[9,0,1],[11,0,1],[14,0,0]],{},15],
    [1,"JcQc6c7d5s6h5h8s","6s2s6d2h2c","r5 c f f b5 r28",[[3,0,1],[8,0,1]],{},9],
    [1,"4s4d2dAdJhKc5sJd","5cTdJcQdKd","r6 c f f b5 r27 c x b65",[[3,0,0],[8,0,1],[12,0,1]],{},13],
    [0,"QsJsQcQd7dJhKd4c","7c7h3hTdJd","f r5 r18 f c x x b26",[[4,0,0],[11,0,0]],{},12]],
  9: [
    [0,"QcAh4dAc2s6dJd2c","Qd6cKs8d9s","f r6 c f b10 c x x b23",[[4,0,1],[7,0,1],[13,0,1]],{"last":{"0":0,"1":-12,"2":-12,"3":0}},14],
    [2,"8hThKd4d6s6c9s7d","9h3dAd3s2d","r6 c c c x x b24 f f",[[2,0,1],[9,0,1]],{"last":{"0":0,"1":-12,"2":14,"3":14}},12],
    [2,"JcKc3dAd4dKd9dTc","5d6sAh6c9h","r6 c c c x x b21 f f",[[2,0,1],[9,0,1]],{"last":{"0":14,"1":-12,"2":14,"3":0}},12],
    [2,"JcAs4h4d8sKc4cTc","9c2s2d4s7c","r6 f f c x x x b7",[[2,0,1],[11,0,1]],{"last":{"0":0,"1":-12,"2":14,"3":0}},12]],
  10: [
    [3,"Kd9cTsAc2s7c4hTh","Ad7sAhQh4d","f f r5 c b10 c x x x b21",[[5,0,0],[8,0,0],[14,0,1]],{},15],
    [1,"QcAhTd9h7cJs3c7h","Jh8sAsKs3d","r5 c f f b8 c x b20",[[3,0,0],[8,0,0],[11,0,1]],{},12],
    [1,"JhQs4d4c9dKc2h8h","Ad4s6s9sKs","r5 c f f b8 r27",[[3,0,1],[8,0,1]],{},9],
    [0,"TcQd4hAs3d8hJh5d","2s6h5h7d5c","f r6 c f x x x b5 c x",[[4,0,0],[12,0,1]],{},15]],
  11: [
    [0,"9cAs9s6s7c3hTh3d","5s4sTs6d8d","f r5 c f x x b12 c b38",[[4,0,0],[10,0,1],[13,0,1]],{},14],
    [2,"Tc9c6d5cAh7d2s8d","JdTd3s6cKs","r7 f f c b5 r25",[[2,0,1],[8,0,1]],{},9],
    [1,"KdAhAd8sJhQh5c9h","5d3cTh6sAs","r5 c f f x b7",[[3,0,0],[8,0,1]],{},9],
    [1,"9dAhAc7c2s3dJh5s","8d7s4d2hQc","r5 c f f x x x b15",[[3,0,0],[11,0,1]],{},12]],
  12: [
    [2,"8c7d6c5c3s2hTdAd","7s5s8h5d8s","c f c x x b6 c c x b14 r45 f",[[2,0,0],[9,0,1],[14,0,0]],{},16],
    [1,"QcTs5sAs9cJd9d5d","3sQh6s7hQs","r5 c f c x b9 c f b12 c",[[3,0,0],[9,0,1],[13,0,1]],{},15],
    [1,"AsKd7s8d2d7d2h3s","Ah9hTc6d9c","r6 c f c x b18 c c x b55 c f",[[3,0,0],[9,0,1],[14,0,0]],{},17],
    [2,"4dQc9sJsTsJdKc8d","Th2cQsJc5d","c f c x x x b2 f c x b7",[[2,0,0],[9,0,1],[14,0,1]],{},15]],
  13: [
    [3,"JdJhKc7c2cAsTh9c","Td7h3sKs7s","f c r9 c c b19 c c x x x x b32 f",[[5,0,0],[9,0,0],[17,0,1]],{},19],
    [2,"Ks9sKcJd4d5d6c2s","8sAh2c3cJc","r7 f f c b5 r28",[[2,0,0],[8,0,0]],{},9],
    [1,"9hAh9cAd5d3sJh5h","QdAs7h4d8d","r5 c f f b12 r40 c x b32",[[3,0,0],[8,0,1],[12,0,1]],{},13],
    [0,"9s9cAd7h4dJs2hTd","JhJcAcJdTs","f r6 c f x b5 c b23",[[4,0,0],[9,0,1],[11,0,0]],{},12]],
  14: [
    [1,"6s6c8c9s2h4c5s2d","QsKcQh3hQc","r5 c f f x x x b7",[[3,0,1],[11,0,1]],{"last":{"0":-12,"1":14,"2":-12,"3":-12}},12],
    [3,"KsQs6s8hKh5d7d9c","Ac4c4s5c9s","f c r9 c c x b28 f",[[5,0,1],[9,0,1]],{"last":{"0":-12,"1":14,"2":0,"3":-12}},11],
    [1,"KsAd6c7s9d5s6hKh","3c4sJsQd8s","r5 c f c x b6 c c x x x x x b30 f",[[3,0,1],[9,0,1],[18,0,1]],{"last":{"0":-12,"1":14,"2":14,"3":0}},20],
    [1,"TcTd7c6dAhJcJs9d","Kd4s7sAs5d","r5 c f c x x b10 f",[[3,0,0],[9,0,1]],{"last":{"0":-12,"1":14,"2":-12,"3":14}},11]],
  15: [
    [0,"5c5d4hAhKd8hJs4c","Ad6s3dQcQh","f r5 r17 f c b12 c x x b24",[[4,0,0],[8,0,0],[14,0,0]],{},15],
    [2,"KsTc8cQc3dKc7cAh","5d6s4sJc5c","r6 f f c x x x b14",[[2,0,0],[11,0,1]],{},12],
    [0,"8hAh2s8cTs8s3h4s","7dKd2h2d9h","f r5 f c x b4 c b8",[[5,1,0],[9,1,0],[11,1,0]],{},12],
    [3,"QsQh7sKhThAc8h3c","Ad4d3d2hKd","r6 f r25 f c x b28",[[2,1,0],[9,1,1]],{},10]],
  16: [
    [2,"5dAd6h4h6cTs5s9d","3hQdTh2c5c","c f f x b3 c b4 c x b21",[[2,0,0],[8,0,1],[11,0,1],[14,0,1]],{},15],
    [3,"JsTd9cQh9d2hJh7d","8h3c6cTc7h","f f r5 c b3 r16",[[5,0,0],[8,0,1]],{},9],
    [1,"JcJdThQh3d4d4hKh","2dKs2s8d9c","r5 c f c x x x x b5 c r31",[[3,0,1],[13,0,1]],{},15],
    [1,"JcTs8s9hAs2dKh3h","4h5s7sJs7c","r6 c f c x x x x b6 c c x",[[3,0,0],[13,0,1]],{},17]],
  17: [
    [0,"QsJd7cKc5h2cKs7h","8hQcKh9dAs","f r5 c f x b4 r20 c b55",[[4,0,0],[4,1,0],[9,0,0],[9,1,1],[12,0,1],[12,1,1]],{},13],
    [2,"6dAdTdQsJc9cTh2s","8s9d4c2h6s","r7 f f c x b16",[[2,0,0],[2,1,0],[8,0,1],[8,1,0]],{},9],
    [0,"4sAhTdJc3h6s5hQd","Ks5s7h5cKd","f r5 c f x b4 c x x b14",[[4,0,0],[4,1,0],[9,0,1],[9,1,1],[14,0,1],[14,1,0]],{},15],
    [3,"AsAdQcKc4sTd6cJc","ThQdKd4hTc","f f r5 c b7 c",[[5,0,0],[5,1,1],[8,0,0],[8,1,1]],{},10]],
  18: [
    [0,"Jh9d5d5h6s7hTd4c","KsJs5s8c8d","f r5 c f b7 c b17",[[4,0,1],[7,0,1],[10,0,1]],{"tr":1},11],
    [0,"Kc9h3s3h2hJs5sQh","Ks5dTd3dAh","f r5 c f x b6 r26 c b45",[[4,0,1],[9,0,1],[12,0,1]],{"tr":1},13],
    [3,"JsQcTd9h3c5s7sJd","3s3dTh9s4d","f f r6 c b4 r22",[[5,0,1],[8,0,1]],{"tr":1},9],
    [3,"KdTdAsTs2sAc2dQd","Ad3h9d2hJh","f f r5 c b6 c x x x b19",[[5,0,1],[8,0,1],[14,0,1]],{"tr":1},15]],
  19: [
    [1,"9d9h7sQc7d9c2sTs","Jh3c4c7h9s","r6 f c f x x b5 c b23",[[4,0,0],[10,0,0],[13,0,1]],{},14],
    [0,"2sAc5hKcAd3d9dQs","5dAs7dQd9h","f r6 f c x b8 c b30",[[5,0,0],[9,0,1],[11,0,1]],{},12],
    [2,"3sAdJcJhQs9c7h5c","Ks6s3hKhQh","c r9 f c c x x x x x b19",[[3,0,0],[14,0,0]],{},15],
    [2,"Qs9s2h8d8cJdTh7d","TdAh6dQhKd","f r6 f c x b14",[[3,0,0],[8,0,0]],{},9]],
  20: [
    [3,"KhThAhAs4c2d3c7dKs6s","8d9dTc2cTs","r6 f f f c x b11",[[2,0,1],[9,0,1]],{},10],
    [0,"KhKc6c7cJc9dJd2s8h4s","9s8s3hTcTd","f f r5 c c x b11 r35 c c b36 c",[[5,0,1],[11,0,1],[14,0,1]],{},16],
    [0,"8dKs9s7hTh9c7s5d8c2s","Ad2h5s4h6s","f f r5 c c b16 f",[[5,0,0],[8,0,1]],{},10],
    [0,"6cQc2sAd7cKc6sQsJh3s","5sJd9sAh7s","f f r5 c c x x x x x x b10 f",[[5,0,1],[16,0,1]],{},18]],
  21: [
    [0,"AdJs7s8d3s7c6s5c","QdKh9d6d8s","r6 c c f x x x x b8 c c b29 f",[[4,0,1],[14,0,1],[16,0,1]],{},18],
    [1,"AdTs6c8cAs9s7c3d","Tc9d9cKdKc","r5 c f f b7 c x b19",[[3,0,1],[8,0,1],[11,0,1]],{},12],
    [1,"JhTsJd9sQsTd8d6h","Ad4c8c3hKd","r6 c f c x x b18 f",[[3,0,1],[9,0,1]],{},11],
    [2,"QdJdAh8dTh5d8s3c","9h3s9dAsQc","r8 f f c x b11",[[2,0,1],[8,0,1]],{},9]],
  22: [
    [1,"3c3h2hTsTd5c7cAd","6c6h6d4d5s","r5 f f c x b4 r22 c b65",[[5,2,0],[9,2,0],[12,2,1]],{},13],
    [0,"AhJd8dQd6s6d8s2s","8hQcJs2h6c","f r5 c c b11 f c x x b36",[[4,0,0],[5,1,0],[7,0,0],[14,0,0]],{},15],
    [1,"7dAd5c9d3sKs8s6s","Qc6c3h9s8d","r5 f c c b16 f",[[4,1,0],[5,2,1],[7,1,0]],{},9],
    [1,"AhTh4h9c4sQs3hJc","4d2cJhJsJd","r6 f c f x x b16",[[4,1,0],[10,1,1]],{},11]],
  23: [
    [2,"9cJd8h8cQd3sAc7d","3c9s3dTdJc","c c f x b4 c r23",[[2,0,0],[2,1,1],[8,0,0],[8,1,0]],{},10],
    [0,"Kc9hThAc5c4dAh2s","JsKdQd6sJh","f r5 c c b9 f c b19 c b55",[[4,0,0],[4,1,0],[7,0,0],[7,1,1],[11,0,0],[11,1,0],[14,0,0],[14,1,1]],{},15],
    [1,"9hAh8cAcAd4dJh4c","6cTc6sAsQd","r5 c c f x x b17 f",[[3,0,1],[3,1,0],[9,0,1],[9,1,0]],{},11],
    [2,"JhQhQd5d2c7s6c4c","3h5c2d6s2s","r7 f f c b11 c",[[2,0,1],[2,1,0],[8,0,0],[8,1,1]],{},10]],
  24: [
    [0,"9s8cTdKs6c2d4cJd","Ad7s3cAsAh","f r5 c f b13",[[4,1,0],[4,0,0],[7,1,1]],{},8],
    [0,"KhAs4d4c6dQc3s4s","3cTd3d2cQd","f r5 c f x b4 c x x b14",[[4,1,0],[4,0,1],[9,1,0],[9,0,1],[14,1,0],[14,0,1]],{},15],
    [2,"7sKs4s5c9c8s9sKc","7d3sAc6d4h","r6 f f c x b9 c x b23",[[2,1,1],[8,1,1],[12,1,0],[12,0,1]],{},13],
    [2,"Qs8hJs9s7c3h8cTd","9d8s9h4s2s","c f c x b4 c c x x b18 c",[[2,1,0],[2,0,0],[9,1,0],[9,0,0],[13,1,0],[13,0,1]],{},15]],
  25: [
    [3,"Ad5c9h7hJc5d2hQh","6c4hKhKd9d","f f r5 c b4 c x b21",[[5,0,0],[8,0,0],[11,0,0]],{},12],
    [3,"AcKcQdQh4s4h2dQc","Ks9cQsJd7h","c f r9 r27 f c x b55",[[5,0,1],[10,0,1]],{},11],
    [1,"KhJh8c8sTdKs9d6c","AcQs7c5sJs","r5 c c f x x x x x x x x b10 c",[[3,0,0],[17,0,0]],{},19],
    [0,"AdAcAhJdQd8c4s2h","JsTh5s3h7h","f r5 c c x x b9 c f b30",[[4,0,1],[10,0,0],[13,0,1]],{},14]],
  26: [
    [2,"Ad3cKdJc2d2s2h8h","5h7d8dTdQs","c c f x x x x x b4 f c x b13",[[2,0,0],[12,0,1],[17,0,1]],{},18],
    [3,"5s5h8dJh2s4s9d2h","AcThQs3d9s","f f r6 c b9 r35",[[5,0,1],[8,0,1]],{},9],
    [0,"2s2hQsAc8s4d9h5h","TcQd4s6dAh","f r6 c f x x b15",[[4,0,0],[10,0,0]],{},11],
    [0,"KcTsQsJh6s5sTd2h","9s8sKhAh2c","f r5 c c x x b8 c c x x b15 c c x x",[[4,0,0],[10,0,1],[16,0,0]],{},21]],
  27: [
    [2,"TsKs9d9c2s9sAc4h","Kc2c4d4c9h","r6 f c c b12 c c b34",[[2,0,1],[2,1,0],[2,2,1],[9,0,1],[9,1,0],[9,2,0]],{},12],
    [0,"TdQsJsAd5d3s7s4c","8hKc5hKs8s","f r5 c f x x b5",[[4,0,0],[4,1,1],[4,2,0],[10,0,0],[10,1,1],[10,2,0]],{},11],
    [0,"3h3cAcAd9s6hTc7d","6d2s8c3s2d","f r5 r18 f c b26",[[4,0,0],[4,1,1],[4,2,1],[8,0,1],[8,1,1],[8,2,1]],{},9],
    [0,"7cAd9d8h3d7sJs5s","7hTh9c8cJd","f r5 c f x x x x b10",[[4,0,1],[4,1,1],[4,2,1],[13,0,0],[13,1,1],[13,2,0]],{},14]],
  28: [
    [3,"Ks9dJd9sQd5c8h5d","7h9hJh4sQc","f f r6 c x b7 c x b25",[[5,0,0],[5,1,0],[8,0,0],[8,1,1],[12,0,0],[12,1,1]],{},13],
    [0,"Kh8sKd9d2s7s3d5c","JdAs9cKc4c","f r5 c f x x x x b12",[[4,0,0],[4,1,0],[13,0,0],[13,1,0]],{},14],
    [2,"TcQs7s6d3h7cJd5d","8c8d5s4s6h","r6 f f c x b12",[[2,0,1],[2,1,0],[8,0,1],[8,1,0]],{},9],
    [3,"8h7d5sTd6cAs9s4s","Ad8dQd3d7s","c f c x b2 r11 f c b9 c",[[8,0,1],[8,1,0],[13,0,0],[13,1,1]],{},15]],
  29: [
    [2,"9c8c3c3dJdJs9dJh","4sQsAdTh2s","r6 c f c x b21 f",[[2,0,1],[8,0,1]],{},10],
    [1,"JcJhQsAh4s6c5cJs","3dAc2sKs3c","r6 r20 f f c x b22",[[3,0,1],[9,0,1]],{},10],
    [1,"AdTc9cAh5h3c7d3s","6s8h5c8c6c","r6 c f f x x x x x b16",[[3,0,1],[14,0,1]],{},15],
    [1,"As6sTdJcTsJs3h9c","KhJh5d3c6h","r5 c f f x x x b9",[[3,0,1],[11,0,1]],{},12]],
  30: [
    [1,"9sKsQc3d4d6h2h2d","Td8sQh6sKc","r6 f f c x b9 c b11 c b20",[[5,2,1],[9,2,1],[11,2,1],[14,2,1]],{},15],
    [2,"8s8cQd8d3cAd9d5h","2dQsKsQh2c","r7 c f c x x x x b20 f",[[2,0,1],[3,1,1],[12,0,1]],{},14],
    [0,"8c8dKh3s4h6dJc2h","9s9hAsAc3d","f r5 f c b10 c b10",[[5,1,1],[7,1,1],[10,1,0]],{},11],
    [1,"KsTc6d2c8c8hJh7c","5h3dJs2d6s","r5 f c f b11",[[4,1,0],[7,1,0]],{},8]],
  33: [
    [3,"QdJs9c9s8s6h8c4c","Jc9hTs4hAh","f f r5 c b6 c b12 r45",[[5,0,0],[8,0,0],[11,0,1]],{"he":1},12],
    [1,"JsKsAc6cKh9s8c4c","Ad4d5h7s2h","r5 c f c x b10 r34 f",[[3,0,1],[9,0,1]],{"he":0},11],
    [1,"2hAhQhTd4h7c5c2d","7dQc8dKdKc","r5 c f f b7 c x x x b18",[[3,0,0],[8,0,1],[14,0,1]],{"he":0},15],
    [1,"8cJcKs9sQd4dJs3d","6hKh5s8sTd","r6 c f c x x x x x b7 f",[[3,0,1],[13,0,1]],{"he":0},15]],
  34: [
    [0,"8h8s5c4hKd3c9dQs","2c5sKh4s5h","r6 c f c b7 f c b33",[[2,2,0],[5,1,0],[7,1,0],[11,1,1]],{},12],
    [1,"QsKc6hJhTs5c2cAd","7c3sJsQh7d","r5 f f c x x b4 c b19",[[5,2,0],[10,2,0],[13,2,1]],{},14],
    [2,"JdAsAh6hJh3dKd8c","2cTh2d9s8s","r8 f f c x b10",[[2,0,0],[8,0,1]],{},9],
    [2,"8d9dAdTd3d5c3s7s","Ac4d3h8cKc","r6 f f c b4 r22",[[2,0,1],[8,0,1]],{},9]],
  35: [
    [1,"7s7hKs2s5cJc6dTh8h3d","5s8d2hKh6s","f r5 c f f x x x b11",[[4,0,1],[12,0,1]],{},13],
    [4,"TcAc5h4s2cTs3d6hJd6d","Kh7s4h8s6c","f f f r5 c x x x x x b7",[[6,0,0],[15,0,1]],{},16],
    [0,"8sKd7hThAd8c5cJs3d4h","Ts4d4s2cTc","f f r5 c c b10 f",[[5,0,1],[8,0,1]],{},10],
    [1,"KcKhQs6s4cThQh3hAd3s","6h8s7d5dAs","f r5 c f f b7 c x b9",[[4,0,1],[9,0,0],[12,0,1]],{},13]]
});
})(typeof window !== "undefined" ? window : globalThis);
