"""
Fases: abertura, meio-jogo e finais.

As táticas de cada fase usam o banco de problemas, como a trilha. O que o banco
não tem fica aqui: as linhas de abertura (teoria, em SAN) e os finais que se
jogam contra a IA até o mate.
"""

from dataclasses import dataclass
from functools import lru_cache

import chess

OPENING = "abertura"
MIDDLEGAME = "meio-jogo"
ENDGAME = "finais"

# Soma do valor das peças (sem reis e peões) dos dois lados.
ENDGAME_MATERIAL = 26
OPENING_MOVES = 12


def phase_of(fen):
    board = chess.Board(fen)
    values = {chess.KNIGHT: 3, chess.BISHOP: 3, chess.ROOK: 5, chess.QUEEN: 9}
    material = sum(values.get(p.piece_type, 0) for p in board.piece_map().values())
    if material <= ENDGAME_MATERIAL:
        return ENDGAME
    return OPENING if board.fullmove_number <= OPENING_MOVES else MIDDLEGAME


@dataclass(frozen=True)
class Line:
    name: str
    idea: str
    # Lances já feitos no tabuleiro.
    setup: str
    # Começa e termina com um lance do jogador.
    moves: str


# Um conjunto de linhas por abertura; a primeira apresenta os lances iniciais.
OPENINGS = {
    "italiana": (
        Line(
            "Primeiros lances",
            "Peão no centro, cavalo atacando e5 e bispo mirando f7.",
            "",
            "e4 e5 Nf3 Nc6 Bc4",
        ),
        Line(
            "Giuoco Piano",
            "Prepare o avanço no centro com o peão da coluna c.",
            "e4 e5 Nf3 Nc6 Bc4 Bc5",
            "c3 Nf6 d4 exd4 cxd4",
        ),
        Line(
            "Giuoco Pianissimo",
            "Agora o plano tranquilo: c3, d3 e roque, sem abrir o centro.",
            "e4 e5 Nf3 Nc6 Bc4 Bc5",
            "c3 Nf6 d3 d6 O-O",
        ),
        Line(
            "Dois Cavalos",
            "Leve o cavalo a g5: dois atacantes sobre f7.",
            "e4 e5 Nf3 Nc6 Bc4 Nf6",
            "Ng5 d5 exd5 Na5 Bb5+",
        ),
        Line(
            "Gambito Evans",
            "Ofereça o peão b para ganhar tempo e dominar o centro.",
            "e4 e5 Nf3 Nc6 Bc4 Bc5",
            "b4 Bxb4 c3 Ba5 d4",
        ),
    ),
    "espanhola": (
        Line(
            "Primeiros lances",
            "O bispo vai a b5 e pressiona o cavalo que defende e5.",
            "",
            "e4 e5 Nf3 Nc6 Bb5",
        ),
        Line(
            "Defesa Morphy",
            "Recue o bispo sem trocar, faça o roque e apoie e4 com a torre.",
            "e4 e5 Nf3 Nc6 Bb5 a6",
            "Ba4 Nf6 O-O Be7 Re1",
        ),
        Line(
            "Espanhola Fechada",
            "Guarde o bispo em b3, prepare d4 com c3 e evite a cravada com h3.",
            "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5",
            "Bb3 d6 c3 O-O h3",
        ),
        Line(
            "Variante das Trocas",
            "Troque o bispo pelo cavalo, faça o roque e abra o centro.",
            "e4 e5 Nf3 Nc6 Bb5 a6",
            "Bxc6 dxc6 O-O f6 d4",
        ),
        Line(
            "Defesa Berlinesa",
            "Deixe o peão e4: depois do roque, d4 abre o jogo e você o recupera.",
            "e4 e5 Nf3 Nc6 Bb5 Nf6",
            "O-O Nxe4 d4 Nd6 Bxc6",
        ),
    ),
    "gambito-dama": (
        Line(
            "Primeiros lances",
            "Dispute o centro com os peões das colunas d e c.",
            "",
            "d4 d5 c4",
        ),
        Line(
            "Gambito aceito",
            "Desenvolva com calma: o bispo recupera o peão de c4.",
            "d4 d5 c4 dxc4",
            "Nf3 Nf6 e3 e6 Bxc4",
        ),
        Line(
            "Gambito recusado",
            "Pressione d5 com o cavalo e crave o cavalo de f6 com o bispo.",
            "d4 d5 c4 e6",
            "Nc3 Nf6 Bg5 Be7 e3",
        ),
        Line(
            "Defesa Eslava",
            "Desenvolva os dois cavalos e segure o avanço b5 com o peão a.",
            "d4 d5 c4 c6",
            "Nf3 Nf6 Nc3 dxc4 a4",
        ),
        Line(
            "Variante das Trocas",
            "Troque em d5, crave o cavalo e solte o outro bispo com e3.",
            "d4 d5 c4 e6 Nc3 Nf6",
            "cxd5 exd5 Bg5 Be7 e3",
        ),
    ),
    "siciliana": (
        Line(
            "Primeiros lances",
            "Dispute d4 com o peão c e troque quando as brancas avançarem.",
            "e4",
            "c5 Nf3 d6 d4 cxd4",
        ),
        Line(
            "Variante Najdorf",
            "Ataque e4 e depois tire a casa b5 das peças brancas.",
            "e4 c5 Nf3 d6 d4 cxd4 Nxd4",
            "Nf6 Nc3 a6",
        ),
        Line(
            "Variante do Dragão",
            "Ataque e4 e ponha o bispo na grande diagonal, em g7.",
            "e4 c5 Nf3 d6 d4 cxd4 Nxd4",
            "Nf6 Nc3 g6 Be3 Bg7",
        ),
        Line(
            "Variante Clássica",
            "Desenvolva os dois cavalos: primeiro o do rei, depois o da dama.",
            "e4 c5 Nf3 d6 d4 cxd4 Nxd4",
            "Nf6 Nc3 Nc6",
        ),
        Line(
            "Variante Alapin",
            "Ataque e4 com o cavalo, instale-o em d5 e troque no centro.",
            "e4 c5 c3",
            "Nf6 e5 Nd5 d4 cxd4",
        ),
    ),
    "caro-kann": (
        Line(
            "Primeiros lances",
            "Prepare d5 com o peão c e dispute o centro no lance seguinte.",
            "e4",
            "c6 d4 d5",
        ),
        Line(
            "Variante do Avanço",
            "Solte o bispo antes de fechar com e6 e ataque o centro com c5.",
            "e4 c6 d4 d5 e5",
            "Bf5 Nf3 e6 Be2 c5",
        ),
        Line(
            "Variante Clássica",
            "Troque em e4 e desenvolva o bispo atacando o cavalo.",
            "e4 c6 d4 d5 Nc3",
            "dxe4 Nxe4 Bf5 Ng3 Bg6",
        ),
        Line(
            "Variante das Trocas",
            "Recapture com o peão c e desenvolva os dois cavalos.",
            "e4 c6 d4 d5 exd5",
            "cxd5 Bd3 Nc6 c3 Nf6",
        ),
        Line(
            "Ataque Panov",
            "Defenda d5 com o cavalo e o peão e, e prepare o roque.",
            "e4 c6 d4 d5 exd5 cxd5 c4",
            "Nf6 Nc3 e6 Nf3 Be7",
        ),
    ),
}

# Posições ganhas para as brancas, que são o jogador.
ENDGAMES = {
    "duas-torres": "8/8/8/4k3/8/8/8/R3K2R w - - 0 1",
    "dama": "8/8/8/4k3/8/8/8/3QK3 w - - 0 1",
    "torre": "8/8/8/4k3/8/8/8/R3K3 w - - 0 1",
    "rei-e-peao": "4k3/8/4K3/4P3/8/8/8/8 w - - 0 1",
    "lucena": "1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1",
}


@lru_cache(maxsize=None)
def opening_exercises(slug):
    """As linhas no formato dos problemas. A solução vai junto: é teoria."""
    exercises = []
    for number, line in enumerate(OPENINGS[slug], start=1):
        board = chess.Board()
        for san in line.setup.split():
            board.push_san(san)
        fen = board.fen()
        exercises.append(
            {
                "id": number,
                "title": line.name,
                "description": line.idea,
                "fen": fen,
                "category": "opening",
                "solution": [board.push_san(san).uci() for san in line.moves.split()],
                "already_solved": False,
            }
        )
    return exercises


def won_endgame(slug, moves):
    """Os lances (SAN), a partir da posição do final, terminam em mate do
    jogador?"""
    if not isinstance(moves, list) or len(moves) > 400:
        return False
    board = chess.Board(ENDGAMES[slug])
    try:
        for san in moves:
            board.push_san(san)
    except (ValueError, TypeError, AttributeError):
        return False
    return board.is_checkmate() and board.turn == chess.BLACK
