/* global Chessboard, Chess, Peer, Stockfish, STOCKFISH, stockfish */
console.log("[Chess] app.js loaded");

window.addEventListener("DOMContentLoaded", () => {
  const ui = {
    mode: document.getElementById("mode"),
    difficulty: document.getElementById("difficulty"),
    difficultyWrap: document.getElementById("difficultyWrap"),
    newGame: document.getElementById("newGame"),
    flip: document.getElementById("flip"),
    status: document.getElementById("status"),
    pgn: document.getElementById("pgn"),
    fen: document.getElementById("fen"),
    copyPgn: document.getElementById("copyPgn"),
    copyFen: document.getElementById("copyFen"),
    diag: document.getElementById("diag"),
    createRoom: document.getElementById("createRoom"),
    endRoom: document.getElementById("endRoom"),
    roomCode: document.getElementById("roomCode"),
    copyRoom: document.getElementById("copyRoom"),
    joinCode: document.getElementById("joinCode"),
    joinRoom: document.getElementById("joinRoom"),
  };

  function setStatus(msg){ ui.status.textContent = msg; }

  function diag() {
    const lines = [];
    lines.push(`jQuery: ${typeof window.jQuery}`);
    lines.push(`Chessboard: ${typeof window.Chessboard}`);
    lines.push(`Chess: ${typeof window.Chess}`);
    lines.push(`Peer: ${typeof window.Peer}`);
    const sf = (typeof window.Stockfish !== "undefined") || (typeof window.STOCKFISH !== "undefined") || (typeof window.stockfish !== "undefined");
    lines.push(`Stockfish global: ${sf ? "found" : "missing"}`);
    ui.diag.textContent = lines.join("\n");
    return (typeof window.Chessboard !== "undefined" && typeof window.Chess !== "undefined");
  }

  // If core libs missing, show it clearly (and don’t crash)
  if (!diag()) {
    setStatus("Missing Chessboard or Chess library. Check Diagnostics.");
    // still wire buttons to prove clicks work
  } else {
    setStatus("Ready.");
  }

  // --- Button click proof (so you KNOW buttons are wired) ---
  ui.newGame.addEventListener("click", () => {
    console.log("[Chess] New game clicked");
    setStatus("New game clicked.");
  });

  ui.flip.addEventListener("click", () => {
    console.log("[Chess] Flip clicked");
    setStatus("Flip clicked.");
  });

  // If core libs are present, initialize full chess logic
  if (!diag()) return;

  let game = new Chess();
  // IMPORTANT: load piece PNGs from CDN (prevents "thumbnail" pieces)
const PIECE_THEME =
  "https://cdn.jsdelivr.net/npm/@chrisoakman/chessboardjs@1.0.0/dist/img/chesspieces/wikipedia/{piece}.png";

let board = Chessboard("board", {
  draggable: true,
  position: "start",
  pieceTheme: PIECE_THEME,   // <<< THIS FIXES THE PIECES
  onDrop: onDrop,
  onSnapEnd: onSnapEnd
});

  // Now overwrite the New game / Flip actions with real ones
  ui.newGame.addEventListener("click", () => {
    game = new Chess();
    board.start();
    ui.fen.textContent = game.fen();
    ui.pgn.textContent = "";
    setStatus("New game started.");
  }, { once: true });

  ui.flip.addEventListener("click", () => {
    board.flip();
    setStatus("Board flipped.");
  }, { once: true });

  ui.copyFen.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(game.fen()); setStatus("FEN copied."); }
    catch { setStatus("Copy blocked by browser."); }
  });

  ui.copyPgn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(game.pgn()); setStatus("PGN copied."); }
    catch { setStatus("Copy blocked by browser."); }
  });
});