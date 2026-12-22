from django.db import migrations

# O problema "Xeque-mate de Canto" (0002) nasceu com os reis encostados e a
# solução capturando o rei: posição impossível, que quebra o tabuleiro.
BROKEN = "7k/6K1/8/8/8/8/8/7R w - - 0 1"


def fix(apps, schema_editor):
    apps.get_model("puzzles", "Puzzle").objects.filter(fen=BROKEN).update(
        fen="7k/8/6K1/8/8/8/8/4R3 w - - 0 1", solution=["e1e8"]
    )


class Migration(migrations.Migration):

    dependencies = [("puzzles", "0008_trail")]

    operations = [migrations.RunPython(fix, migrations.RunPython.noop)]
