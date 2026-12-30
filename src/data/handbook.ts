export const chapters = [
  {
    title: 'Инфраструктура', id: 'infrastructure',
    topics: [
      ['Резервное копирование', 'Сколько данных компания может потерять и через какое время возобновит работу.', 'backup'],
      ['Управление доступами', 'Кто контролирует домен, серверы и публикацию приложения при смене подрядчика.', 'access-management'],
      ['Архитектура инфраструктуры', 'Какие операции остановятся, если один из внешних сервисов станет недоступен.'],
      ['Тестовая среда', 'Как проверять изменения без реальных списаний и рассылок клиентам.'],
      ['Безопасность инфраструктуры', 'Что защищает облачный провайдер и за какие настройки отвечает команда.'],
      ['Регулярное обслуживание', 'Что входит в ежемесячную поддержку и какие работы оплачиваются отдельно.'],
      ['Мониторинг', 'Как узнать, могут ли пользователи войти, оформить заказ и оплатить его.'],
      ['Оповещения и диагностика', 'Кто узнаёт о сбое первым и сколько времени проходит до начала работ.'],
      ['Сборка и развёртывание', 'Можно ли выпустить обновление силами другой команды и вернуть предыдущую версию.'],
      ['Расходы на инфраструктуру', 'Как изменится счёт за серверы и сервисы при росте числа клиентов.'],
    ]
  },
  {
    title: 'Инженерия', id: 'engineering',
    topics: [
      ['Архитектура приложения', 'Когда можно заменить отдельный модуль и как оценить необходимость полной переработки.'],
      ['Качество кода', 'Насколько легко новой команде разобраться в проекте и выпустить первую доработку.'],
      ['Информационная безопасность', 'Какие данные видят разные пользователи и кто может менять чужие записи.'],
      ['Целостность данных', 'Как сохранить заказ и избежать повторного списания при обрыве связи.'],
      ['Производительность', 'Как сравнить скорость одной операции до и после оптимизации при одинаковой нагрузке.'],
      ['Отказоустойчивость', 'Какие функции останутся доступны без сети и как синхронизируются изменения.'],
      ['Обработка ошибок', 'Как по обращению клиента установить причину сбоя и проверить исправление.'],
      ['Совместимость', 'Как долго поддерживать прежние версии приложения и операционных систем.'],
      ['Тестируемость', 'Какие проверки можно повторить перед каждым выпуском и сколько времени они занимают.'],
      ['Технический долг', 'Какие накопленные проблемы уже замедляют работу и сколько стоит отложить их устранение.'],
    ]
  },
  {
    title: 'Выпуск изменений', id: 'delivery',
    topics: [
      ['Управление задачами', 'Сколько времени до выпуска занимает разработка и сколько уходит на ожидание решений.'],
      ['История решений', 'Где найти согласованную версию требований и понять, почему изменилось правило.'],
      ['Тестирование и приёмка', 'Какие действия клиентов команда проверила и какие ограничения остались.'],
      ['Управление релизами', 'Когда обновление действительно станет доступно клиентам на каждой платформе.'],
    ]
  },
  {
    title: 'Продукт', id: 'product',
    topics: [
      ['Концепция продукта', 'Чью задачу решает продукт и по каким признакам стоит пересмотреть инвестиции.'],
      ['Функциональные требования', 'Какие условия влияют на стоимость функции и что именно войдёт в первую версию.'],
      ['Полнота функций', 'Что происходит после покупки, при возврате денег и при повторном входе.'],
      ['Пользовательский опыт', 'На каком шаге клиенты останавливаются и как проверить причину.'],
      ['Дизайн интерфейса', 'Как оценить удобство на маленьком экране, с длинным текстом и увеличенным шрифтом.'],
      ['Администрирование', 'Какие операции сотрудники смогут выполнять сами и сколько времени это сэкономит.'],
      ['Продуктовая аналитика', 'Какая доля клиентов увидела функцию, попробовала её и завершила действие.'],
      ['Развитие продукта', 'Как сопоставить эффект и стоимость доработок и решить, что отложить.'],
    ]
  },
] as const;

export const englishChapters = [
  {
    title: 'Infrastructure', id: 'infrastructure',
    topics: [
      ['Backup and recovery', 'How much data the business can afford to lose and how soon it needs to be back online.', 'backup'],
      ['Access management', 'Who controls the domain, servers and app store accounts when you switch providers.', 'access-management'],
      ['Infrastructure architecture', 'Which parts of your business would stop if a third-party service went down.'],
      ['Test environments', 'How the team can test changes without charging customers or sending real notifications.'],
      ['Infrastructure security', 'What your cloud provider protects and which settings your team manages.'],
      ['Routine maintenance', 'What your monthly support fee covers and which changes cost extra.'],
      ['Monitoring', 'How to tell whether customers can sign in, place an order and pay.'],
      ['Alerts and diagnosis', 'Who learns about an outage first and how long it takes for someone to act.'],
      ['Builds and deployments', 'Whether a new team can ship an update and roll it back if necessary.'],
      ['Infrastructure costs', 'How hosting and service fees will change as your customer base grows.'],
    ]
  },
  {
    title: 'Engineering', id: 'engineering',
    topics: [
      ['Application architecture', 'When replacing one component is enough and how to assess the case for a rewrite.'],
      ['Code quality', 'How easily a new team can understand the software and deliver its first change.'],
      ['Information security', 'Which records each user can see and who can change another person’s data.'],
      ['Data integrity', 'How to keep an order intact and avoid a duplicate charge if the connection drops.'],
      ['Performance', 'How to compare the speed of the same task under the same load before and after a change.'],
      ['Resilience', 'Which features work offline and how the app syncs changes once it reconnects.'],
      ['Error handling', 'How the team traces a customer complaint to its cause and verifies the fix.'],
      ['Compatibility', 'How long to support older versions of the app and its operating systems.'],
      ['Testability', 'Which checks the team can repeat before every release and how long they take.'],
      ['Technical debt', 'Which shortcuts are slowing delivery and what it costs to put off fixing them.'],
    ]
  },
  {
    title: 'Delivery', id: 'delivery',
    topics: [
      ['Managing requests', 'How much time a change spends in development and how much it spends waiting for decisions.'],
      ['Decision history', 'Where to find the approved requirements and the reason a business rule changed.'],
      ['Testing and acceptance', 'Which customer journeys the team verified and which limitations remain.'],
      ['Release management', 'When customers on each platform can actually use an update.'],
    ]
  },
  {
    title: 'Product', id: 'product',
    topics: [
      ['Product strategy', 'Whose problem the product solves and what would justify revisiting the investment.'],
      ['Functional requirements', 'Which requirements affect cost and what the first release will include.'],
      ['Feature coverage', 'What happens after a purchase, during a refund and when a customer signs in again.'],
      ['User experience', 'Where customers abandon a task and how to find out why.'],
      ['Interface design', 'How the interface handles small screens, longer text and larger fonts.'],
      ['Admin tools', 'Which tasks staff can handle on their own and how much time that saves.'],
      ['Product analytics', 'How many customers saw a feature, tried it and finished the task.'],
      ['Product roadmap', 'How to weigh cost against expected impact and decide what to postpone.'],
    ]
  },
] as const;
