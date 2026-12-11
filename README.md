# ТММ — тесты и патчи (ветка `qa`)

Ветка только для проверок. Сайт собирается из `main`, эта ветка на сайт не попадает.

Ночная проверка берёт отсюда тесты без входа в GitHub:
```bash
git clone --depth 1 -b qa https://github.com/punxxx123/tmm.git tmmqa
cd tmmqa/tests && cp /путь/к/tmm.html tmm.html
node w314.js tmm.html          # тест последней версии
node rndf.js tmm.html 3000     # случайные нажатия (нужен playwright)
```
- `tests/harness.js` — запуск кода приложения в Node с управляемыми часами.
- `tests/wNNN.js` — тесты версий; `tests/fixtures/` — эталонные профили v100–v132.
- `patches/patchNNN.py` — как вносились правки (`python3 patchNNN.py src.html dst.html`); `patches/old/` — часть патчей v246–v304.
- Более старые тесты (до v308) лежат в проекте claude.ai: `claude/tests/`.

Секретов здесь нет и быть не должно. Пишет в ветку только чат разработки: новые тесты ночной проверки он переносит сюда из `claude/tests/` проекта.
