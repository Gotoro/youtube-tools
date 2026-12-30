# youtube-tools

Небольшие инструменты для работы с YouTube.

## extensions/yt-comments-export

Минимальное Firefox-расширение: выгружает комментарии со страницы YouTube в `comments.txt`.

**Установка:**
1. `about:debugging#/runtime/this-firefox`
2. «Загрузить временное дополнение…» → `extensions/yt-comments-export/manifest.json`
3. На странице YouTube раскрой комменты и нажми иконку расширения.

Расширение прокручивает страницу до конца ветки, собирает комментарии в формате
`автор: текст` и скачивает файл.
