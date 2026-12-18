// Russian translations for the visual configuration editors.
// Home Assistant owns the surrounding dialog; this module translates only
// text authored by this card and leaves entity IDs, YAML values and user text alone.

type EditorLocale = { language?: string; locale?: { language?: string } };

const RU: Record<string, string> = Object.fromEntries([
  ["Show all settings", "Показать все настройки"],
  ["Settings you've changed always show", "Изменённые настройки всегда отображаются"],
  ["All settings shown.", "Все настройки показаны."],
  [" More sections at the end.", " В конце доступны дополнительные разделы."],
  ["Showing the basics, and the settings you've changed.", "Показаны основные и изменённые настройки."],
  ["Start from", "Начать с"],
  ["Start from a preset", "Выбрать готовый вариант"],
  ["Weather", "Погода"],
  ["Weather entity", "Сущность погоды"],
  ["Pick a weather entity to start.", "Выберите сущность погоды."],
  ["Place name", "Название места"],
  ["Shown above the temperature", "Отображается над температурой"],
  ["Show the place name", "Показывать название места"],
  ["Temperature from", "Температура из"],
  ["A sensor of yours, shown instead of the weather entity's", "Ваш датчик вместо данных сущности погоды"],
  ["Feels like from", "Ощущается как (датчик)"],
  ["Without one, the weather entity's own, when it reports one", "Если не выбран, используется значение сущности погоды"],
  ["Weather for another place", "Погода в другом месте"],
  ["Its sun, and its times in its time zone", "Солнце и время для выбранного часового пояса"],
  ["Latitude", "Широта"],
  ["Longitude", "Долгота"],
  ["Time zone", "Часовой пояс"],
  ["For weather in another place, such as -33.87, 151.21 and Australia/Sydney: the coordinates give the card that place's sun, and its times are shown in its time zone", "Для другого места укажите координаты и часовой пояс. По координатам рассчитывается положение солнца, а время отображается в часовом поясе этого места."],
  ["Layout and colors", "Макет и цвета"],
  ["Layout", "Макет"],
  ["Regular", "Обычный"],
  ["Compact", "Компактный"],
  ["Nightstand", "Ночная тумба"],
  ["Background only", "Только фон"],
  ["Sky and weather animations only, with no text, readings or tap action. Overrides Compact and Nightstand", "Только небо и погодные анимации, без текста, показаний и действий. Имеет приоритет над компактным режимом и режимом ночных часов."],
  ["Colors", "Цвета"],
  ["Sky", "Небо"],
  ["Theme", "Тема"],
  ["One decimal", "Один знак после запятой"],
  ["21.5° rather than 22°", "21,5° вместо 22°"],
  ["Units", "Единицы измерения"],
  ["Temperature unit", "Единица температуры"],
  ["Wind speed unit", "Единица скорости ветра"],
  ["Every temperature on this card, whatever unit Home Assistant uses", "Для всех температур на этой карточке, независимо от единиц Home Assistant"],
  ["The wind and its gusts on this card", "Для скорости ветра и порывов на карточке"],
  ["Same as Home Assistant", "Как в Home Assistant"],
  ["Celsius (°C)", "Цельсий (°C)"],
  ["Fahrenheit (°F)", "Фаренгейт (°F)"],
  ["Both (°C and °F)", "Обе (°C и °F)"],
  ["Both keeps Home Assistant's and shows the other unit's temperature before the condition", "Сохраняет единицы Home Assistant и дополнительно показывает температуру в другой системе."],
  ["Nightstand", "Ночная тумба"],
  ["These apply with the Nightstand layout.", "Эти параметры используются в режиме ночных часов."],
  ["Next alarm", "Следующий будильник"],
  ["Optional. Your phone's next alarm sensor, or a date and time helper", "Необязательно. Датчик следующего будильника телефона или помощник даты и времени."],
  ["Wake time", "Время пробуждения"],
  ["When you get up without an alarm", "Время, когда вы просыпаетесь без будильника"],
  ["Night mode", "Ночной режим"],
  ["Automatic: when the room goes dark, or from bed time without a light sensor", "Автоматически: при затемнении комнаты или по времени отхода ко сну, если датчика освещённости нет."],
  ["Light sensor", "Датчик освещённости"],
  ["An illuminance sensor near the screen", "Датчик освещённости рядом с экраном"],
  ["Dark below (lx)", "Считать темнотой ниже (лк)"],
  ["Raise it if the screen or a street light keeps the room brighter", "Увеличьте значение, если экран или уличный фонарь не дают комнате затемниться."],
  ["Bed time", "Время отхода ко сну"],
  ["By default, 8 h 30 min before the alarm or wake time", "По умолчанию — за 8 ч 30 мин до будильника или времени пробуждения"],
  ["Red at night", "Красный цвет ночью"],
  ["Red on black, like a bedside clock", "Красный на чёрном фоне, как у прикроватных часов"],
  ["Forecast and clock", "Прогноз и часы"],
  ["The nightstand shows the time, the date and what's coming on its own.", "В режиме ночных часов время, дата и прогноз отображаются автоматически."],
  ["Forecast", "Прогноз"],
  ["Today's high and low, the hours ahead, and the week on a tap", "Максимум и минимум за сегодня, почасовой прогноз и прогноз на неделю по нажатию"],
  ["Days under the hours", "Количество дней под почасовым прогнозом"],
  ["Hours open on", "Почасовой прогноз: показатель"],
  ["The value the hours start on: the temperature, the rain, the wind and the rest", "Показатель, который будет выбран при открытии: температура, дождь, ветер и другие данные"],
  ["Buttons under the hours", "Кнопки под почасовым прогнозом"],
  ["One for each value, to change what the hours show. Off, they stay on what Hours open on says", "Кнопки переключения показателей почасового прогноза. Если выключить, останется выбранный показатель."],
  ["Graph", "График"],
  ["Time and date", "Время и дата"],
  ["Before the place name, in your profile's 12- or 24-hour format", "Перед названием места, в 12- или 24-часовом формате профиля"],
  ["Big number", "Крупное значение"],
  ["Temperature", "Температура"],
  ["Time", "Время"],
  ["Weather note", "Заметка о погоде"],
  ["The compact card has no room for the note.", "В компактном режиме для заметки нет места."],
  ["The nightstand doesn't show the note.", "В режиме ночных часов заметка не отображается."],
  ["Note", "Заметка"],
  ["Voice", "Стиль текста"],
  ["Serious weather always gets plain advice", "При опасной погоде рекомендации всегда будут краткими и прямыми."],
  ["AI Task", "Задача ИИ"],
  ["Leave empty for your default AI Task", "Оставьте пустым, чтобы использовать задачу ИИ по умолчанию"],
  ["Calendar", "Календарь"],
  ["For what to wear when you're out. Only the times reach your AI", "Для рекомендаций по одежде. ИИ получает только время событий."],
  ["Note entity", "Сущность заметки"],
  ["A text helper or a sensor: its state is the short note", "Текстовый помощник или датчик: его состояние используется как краткая заметка"],
  ["Longer version", "Расширенная версия"],
  ["The attribute shown where there's room for two lines", "Атрибут, который отображается там, где помещаются две строки"],
  ["Hide after (minutes)", "Скрыть через (минут)"],
  ["Counted from when the note was written. 0 keeps it up", "Отсчёт начинается с момента создания заметки. 0 — не скрывать."],
  ["Show the readings", "Показывать показатели"],
  ["Readings", "Показатели"],
  ["Each reading shows", "Отображение показателей"],
  ["UV levels", "Уровни УФ-индекса"],
  ["Air quality levels", "Уровни качества воздуха"],
  ["Indoor temperature", "Температура в помещении"],
  ["Indoor humidity", "Влажность в помещении"],
  ["Indoor line starts with", "Сначала показывать"],
  ["Text size", "Размер текста"],
  ["Small", "Маленький"],
  ["Large", "Большой"],
  ["Default", "По умолчанию"],
  ["Extra small", "Очень маленький"],
  ["Extra large", "Очень большой"],
  ["Custom size in px", "Свой размер в пикселях"],
  ["Custom", "Свой"],
  ["The exact size,", "Точный размер,"],
  ["Sky and motion", "Небо и анимация"],
  ["Animate the weather", "Анимировать погоду"],
  ["Off, a still sky in the weather's colors", "При выключении небо остаётся неподвижным, в цветах текущей погоды"],
  ["Let weather spill out", "Анимация за пределами карточки"],
  ["Rain, snow and leaves fall past the card's edges", "Дождь, снег и листья могут выходить за края карточки"],
  ["WebGL (experimental)", "WebGL (экспериментально)"],
  ["Draw supported effects with WebGL when hardware acceleration is available", "Использовать WebGL для поддерживаемых эффектов при наличии аппаратного ускорения"],
  ["Clouds", "Облака"],
  ["Several shapes", "Разные формы"],
  ["One shape", "Одна форма"],
  ["Shake on lightning", "Встряхивание при молнии"],
  ["A small jolt when lightning strikes", "Небольшое встряхивание при вспышке молнии"],
  ["Pause in the background", "Приостанавливать в фоне"],
  ["Also while this window isn't in front. The card always pauses off screen", "Приостанавливать, когда окно неактивно. За пределами экрана карточка всегда приостанавливается."],
  ["Frame rate cap (10–60 fps)", "Ограничение частоты кадров (10–60 кадр/с)"],
  ["Uncapped", "Без ограничений"],
  ["Sky follows", "Небо следует за"],
  ["The sun", "Солнцем"],
  ["Set hours", "Заданным временем"],
  ["Day begins at", "Начало дня"],
  ["Night begins at", "Начало ночи"],
  ["Sun", "Солнце"],
  ["Moon phase", "Фаза Луны"],
  ["Seasonal lights", "Сезонная подсветка"],
  ["Their colors", "Цвета подсветки"],
  ["Warm white", "Тёплый белый"],
  ["Colors", "Цвета"],
  ["Follow the calendar", "По календарю"],
  ["Christmas, always", "Всегда Рождество"],
  ["Halloween, always", "Всегда Хэллоуин"],
  ["Off", "Выключено"],
  ["Yesterday", "Вчера"],
  ["Last week", "Прошлая неделя"],
  ["Last month", "Прошлый месяц"],
  ["Nothing", "Ничего"],
  ["Compare with", "Сравнить с"],
  ["Direction", "Направление"],
  ["From your location", "По вашему местоположению"],
  ["Left to right", "Слева направо"],
  ["Right to left", "Справа налево"],
  ["What it shows", "Что отображать"],
  ["Details", "Подробности"],
  ["Next sunrise or sunset", "Следующий восход или закат"],
  ["The headline time and the countdown to it", "Основное время и обратный отсчёт до него"],
  ["First and last light, solar noon, daylight and the moon", "Начало и конец сумерек, солнечный полдень, продолжительность дня и Луна"],
  ["A string of lights along the card's top edge, lit from dusk to dawn: at Christmas (1 December to 6 January) and round Halloween, or always", "Гирлянда вдоль верхнего края карточки, включается от заката до рассвета: на Рождество (с 1 декабря по 6 января), на Хэллоуин или постоянно."],
  ["Warm white at Christmas and orange at Halloween, or each bulb its own", "Тёплый белый на Рождество и оранжевый на Хэллоуин либо разноцветные лампочки"],
  ["Sky and place", "Небо и местоположение"],
  ["Share the sky of", "Использовать небо карточки"],
  ["Without one, the sky of the weather card on the same sun", "Если не выбрано, используется небо погодной карточки с тем же солнцем"],
  ["Another place", "Другое место"],
  ["Its sun, from its coordinates, and its times in its time zone", "Солнце рассчитывается по координатам, время — в часовом поясе этого места"],
  ["Simulated weather", "Имитация погоды"],
  ["The dev card's sun and sky, with no sun entity needed", "Тестовое солнце и небо без сущности солнца"],
  ["Interactions", "Действия"],
  ["Tap behavior", "Действие при нажатии"],
  ["Hold behavior", "Действие при удержании"],
  ["Double tap behavior", "Действие при двойном нажатии"],
  ["Another action", "Другое действие"],
  ["Reset", "Сброс"],
  ["Default", "По умолчанию"],
  ["More info", "Подробнее"],
  ["Navigate", "Перейти"],
  ["Open a URL", "Открыть URL"],
  ["Nothing", "Ничего"],
  ["Path", "Путь"],
  ["URL", "URL"],
  ["Add a reading", "Добавить показатель"],
  ["Remove", "Удалить"],
  ["Move up", "Переместить вверх"],
  ["Move down", "Переместить вниз"],
  ["Show in forecast", "Показывать в прогнозе"],
  ["Entity", "Сущность"],
  ["Name", "Название"],
  ["Use the weather entity", "Использовать сущность погоды"],
  ["Sunny sky", "Солнечное небо"],
  ["Cloudy sky", "Облачное небо"],
  ["Rainy sky", "Дождливое небо"],
  ["Stormy sky", "Грозовое небо"],
  ["Snowy sky", "Снежное небо"],
  ["Windy sky", "Ветреное небо"],
  ["Fog", "Туман"],
  ["Temperature", "Температура"],
  ["Feels like", "По ощущениям"],
  ["Chance of rain", "Вероятность дождя"],
  ["Rain amount", "Количество осадков"],
  ["UV index", "УФ-индекс"],
  ["Wind", "Ветер"],
  ["Wind gusts", "Порывы ветра"],
  ["Humidity", "Влажность"],
  ["Dew point", "Точка росы"],
  ["Cloud cover", "Облачность"],
  ["Pressure", "Давление"],
  ["Line", "Линия"],
  ["Line with a soft fill", "Линия с заливкой"],
  ["Bars", "Столбцы"],
  ["No graph, the values alone", "Без графика, только значения"],
  ["Regular", "Обычный"],
  ["Compact", "Компактный"],
  ["Nightstand", "Ночные часы"],
  ["Place", "Место"],
  ["Weather for another place", "Погода в другом месте"],
  ["Title (optional)", "Заголовок (необязательно)"],
  ["Above the next sunrise or sunset", "Над временем следующего восхода или заката"],
  ["The sun's path through the day, the next sunrise or sunset, and the day's details", "Путь солнца в течение дня, следующий восход или закат и подробности дня"],
  ["One line: the next sunrise or sunset beside the sun's path", "Одна строка: следующий восход или закат рядом с траекторией солнца"],
  ["Your dashboard theme's colors, light or dark", "Цвета темы вашей панели — светлые или тёмные"],
  ["The sky of the weather it shares, at the time of day", "Небо связанной погодной карточки в соответствии со временем суток"],
]);

function translateText(value: string): string {
  if (RU[value] !== undefined) return RU[value];
  // Translate the variable-sized helper text used by the text-size controls.
  return value.replace(/^The exact size, (\d+) to (\d+) px\. The card shows it as it is, and doesn't shrink it to fit$/,
    (_m, a, b) => `Точный размер от ${a} до ${b} пикселей. Карточка использует его без уменьшения для подгонки.`);
}

function translateTree(root: ParentNode): void {
  const doc = root as Node;
  const walker = document.createTreeWalker(doc, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const old = node.nodeValue ?? '';
    const trimmed = old.trim();
    if (!trimmed) continue;
    const translated = translateText(trimmed);
    if (translated !== trimmed) node.nodeValue = old.replace(trimmed, translated);
  }
  const elements = root instanceof Element ? [root, ...Array.from(root.querySelectorAll('*'))] : Array.from(root.querySelectorAll('*'));
  for (const el of elements) {
    for (const attr of ['label', 'placeholder', 'helper', 'hint', 'aria-label', 'title']) {
      const value = el.getAttribute(attr);
      if (value) {
        const translated = translateText(value);
        if (translated !== value) el.setAttribute(attr, translated);
      }
    }
    const select = el as HTMLElement & { options?: Array<{ value: string; label: string }> };
    if (el.tagName.toLowerCase() === 'ha-select' && Array.isArray(select.options)) {
      const next = select.options.map(option => ({ ...option, label: translateText(option.label) }));
      if (next.some((option, i) => option.label !== select.options![i].label)) select.options = next;
    }
  }
}

/** Translate the card's editor in Russian; other Home Assistant languages retain the original English labels. */
export function localizeEditor(root: HTMLElement, hass?: EditorLocale): void {
  const language = (hass?.locale?.language || hass?.language || '').toLowerCase().split(/[-_]/)[0];
  if (language !== 'ru') return;
  translateTree(root);
  // ha-select options may be assigned just after the editor's first render.
  queueMicrotask(() => { if (root.isConnected) translateTree(root); });
  if (root.dataset.ruObserver !== '1') {
    root.dataset.ruObserver = '1';
    const observer = new MutationObserver(() => translateTree(root));
    observer.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['label','placeholder','helper','hint','aria-label','title'] });
  }
}
