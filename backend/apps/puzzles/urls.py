from django.urls import path

from .views import (
    DailyPuzzleView,
    LegendsView,
    NextPuzzleView,
    PhasesView,
    PuzzleCheckMoveView,
    PuzzleDetailView,
    PuzzleHintView,
    PuzzleMapView,
    PuzzleProgressView,
    PuzzleStatsView,
    TrailLessonView,
    TrailView,
)

app_name = "puzzles"

urlpatterns = [
    path("daily/", DailyPuzzleView.as_view(), name="daily"),
    path("next/", NextPuzzleView.as_view(), name="next"),
    path("map/", PuzzleMapView.as_view(), name="map"),
    path("stats/", PuzzleStatsView.as_view(), name="stats"),
    path("trail/", TrailView.as_view(), name="trail"),
    path("phases/", PhasesView.as_view(), name="phases"),
    path("legends/", LegendsView.as_view(), name="legends"),
    path(
        "trail/<slug:unit>/<int:lesson>/",
        TrailLessonView.as_view(),
        name="trail-lesson",
    ),
    path("<int:pk>/hint/", PuzzleHintView.as_view(), name="hint"),
    path("<int:pk>/", PuzzleDetailView.as_view(), name="detail"),
    path("<int:pk>/check-move/", PuzzleCheckMoveView.as_view(), name="check_move"),
    path("<int:pk>/progress/", PuzzleProgressView.as_view(), name="progress"),
]
