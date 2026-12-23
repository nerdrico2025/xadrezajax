from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from .views import (
    AiGameResultView,
    CampaignProgressView,
    ChangePasswordView,
    ChessTokenObtainPairView,
    CorrespondenceChallengeRespondView,
    CorrespondenceChallengeView,
    CorrespondenceDetailView,
    CorrespondenceListView,
    CorrespondenceMatchmakingView,
    CorrespondenceMoveView,
    CorrespondenceResignView,
    DeleteAccountView,
    DeviceTokenView,
    FriendListView,
    FriendRequestActionView,
    GameAnalysisView,
    GameDetailView,
    GameHistoryView,
    GameResultView,
    GoogleLoginView,
    ArenaView,
    ArenasView,
    AchievementListView,
    AchievementSeenView,
    GameLLMFeedbackView,
    InternalAnalysisNextView,
    InternalAnalysisResultView,
    InternalArenaAccessView,
    InternalColorBalanceView,
    LeaderboardView,
    LeagueView,
    MeView,
    MistakeCheckView,
    MistakeFinishView,
    MistakeHintView,
    MistakeQueueView,
    OnboardingView,
    PasswordResetVerifyCodeView,
    PasswordResetConfirmView,
    PasswordResetRequestView,
    PendingRequestsView,
    ProfileView,
    RegisterView,
    SendFriendRequestView,
    RatingHistoryView,
    TeamView,
    TeamsView,
    TrainingTournamentView,
    XpView,
)

app_name = "users"

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path("login/", ChessTokenObtainPairView.as_view(), name="login"),
    path("token/refresh/", TokenRefreshView.as_view(), name="token-refresh"),
    path("password-reset/", PasswordResetRequestView.as_view(), name="password-reset"),
    path(
        "password-reset/verify-code/",
        PasswordResetVerifyCodeView.as_view(),
        name="password-reset-verify-code",
    ),
    path(
        "password-reset/confirm/",
        PasswordResetConfirmView.as_view(),
        name="password-reset-confirm",
    ),
    path("me/", MeView.as_view(), name="me"),
    path("google/", GoogleLoginView.as_view(), name="google-login"),
    path("profile/", ProfileView.as_view(), name="profile"),
    path("onboarding/", OnboardingView.as_view(), name="onboarding"),
    path("game/result/", GameResultView.as_view(), name="game-result"),
    path("game/ai-result/", AiGameResultView.as_view(), name="game-ai-result"),
    path(
        "internal/color-balance/",
        InternalColorBalanceView.as_view(),
        name="internal-color-balance",
    ),
    # Fila de análise pós-jogo: o node-api PUXA daqui (nenhum canal
    # Django → node-api é criado — ver PLANO_FASE2_ANALISE_POS_JOGO.md).
    path(
        "internal/analysis/next/",
        InternalAnalysisNextView.as_view(),
        name="internal-analysis-next",
    ),
    path(
        "internal/analysis/result/",
        InternalAnalysisResultView.as_view(),
        name="internal-analysis-result",
    ),
    path(
        "games/<uuid:public_id>/analysis/",
        GameAnalysisView.as_view(),
        name="game-analysis",
    ),
    # Comentário humanizado (Fase 3), sob demanda. Rota FILHA da análise
    # porque é derivada dela: sem análise pronta não há o que comentar.
    # Conquistas — sistema IRMÃO do Modo Campanha (`campaign/`), não uma
    # extensão dele: rotas separadas, modelos separados.
    path(
        "achievements/",
        AchievementListView.as_view(),
        name="achievement-list",
    ),
    path(
        "achievements/seen/",
        AchievementSeenView.as_view(),
        name="achievement-seen",
    ),
    path(
        "games/<uuid:public_id>/analysis/feedback/",
        GameLLMFeedbackView.as_view(),
        name="game-llm-feedback",
    ),
    # A partida em si, irmã da rota de análise acima.
    path(
        "games/<uuid:public_id>/",
        GameDetailView.as_view(),
        name="game-detail",
    ),
    path("xp/", XpView.as_view(), name="xp"),
    path("mistakes/", MistakeQueueView.as_view(), name="mistakes"),
    path("mistakes/<int:pk>/check/", MistakeCheckView.as_view(), name="mistake-check"),
    path("mistakes/<int:pk>/hint/", MistakeHintView.as_view(), name="mistake-hint"),
    path(
        "mistakes/<int:pk>/finish/",
        MistakeFinishView.as_view(),
        name="mistake-finish",
    ),
    path(
        "training-tournament/",
        TrainingTournamentView.as_view(),
        name="training-tournament",
    ),
    path("league/", LeagueView.as_view(), name="league"),
    path("rating-history/", RatingHistoryView.as_view(), name="rating-history"),
    path("teams/", TeamsView.as_view(), name="teams"),
    path("teams/<int:pk>/", TeamView.as_view(), name="team"),
    path("arenas/", ArenasView.as_view(), name="arenas"),
    path("arenas/<int:pk>/", ArenaView.as_view(), name="arena"),
    path(
        "internal/arena-access/",
        InternalArenaAccessView.as_view(),
        name="internal-arena-access",
    ),
    path("campaign/", CampaignProgressView.as_view(), name="campaign-progress"),
    path("game/history/", GameHistoryView.as_view(), name="game-history"),
    path("leaderboard/", LeaderboardView.as_view(), name="leaderboard"),
    path("password/change/", ChangePasswordView.as_view(), name="password-change"),
    path("account/", DeleteAccountView.as_view(), name="account-delete"),
    path("friends/", FriendListView.as_view(), name="friends-list"),
    path("friends/request/", SendFriendRequestView.as_view(), name="friends-request"),
    path("friends/requests/", PendingRequestsView.as_view(), name="friends-pending"),
    path("friends/<int:pk>/", FriendRequestActionView.as_view(), name="friends-action"),
    # Fundação de push (pré-requisito do Modo Turno) — ver DeviceTokenView.
    path("device-token/", DeviceTokenView.as_view(), name="device-token"),
    # Modo Turno (correspondência) — desafio/matchmaking/lance, REST puro,
    # sem depender do node-api/Redis (ver docstring de CorrespondenceGame).
    path(
        "correspondence/",
        CorrespondenceListView.as_view(),
        name="correspondence-list",
    ),
    path(
        "correspondence/challenge/",
        CorrespondenceChallengeView.as_view(),
        name="correspondence-challenge",
    ),
    path(
        "correspondence/matchmaking/",
        CorrespondenceMatchmakingView.as_view(),
        name="correspondence-matchmaking",
    ),
    path(
        "correspondence/<int:pk>/",
        CorrespondenceDetailView.as_view(),
        name="correspondence-detail",
    ),
    path(
        "correspondence/<int:pk>/respond/",
        CorrespondenceChallengeRespondView.as_view(),
        name="correspondence-respond",
    ),
    path(
        "correspondence/<int:pk>/move/",
        CorrespondenceMoveView.as_view(),
        name="correspondence-move",
    ),
    path(
        "correspondence/<int:pk>/resign/",
        CorrespondenceResignView.as_view(),
        name="correspondence-resign",
    ),
]
