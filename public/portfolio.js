// Shared portfolio. Translations in Chinese, English and Korean.
const portfolioItems = [
  {
    "url": "https://nick-lulu.github.io/x-solopreneur-playbook/daily/",
    "translations": [
      [
        "Fieldnotes",
        "一份给实践者的 AI 晨刊。选一条产品更新，试一个具体任务，再想想怎样验证它是否有用。",
        "阅读晨刊 ↗"
      ],
      [
        "Fieldnotes",
        "A Chinese-language AI briefing that turns a product update into a practical experiment with a clear way to check the result.",
        "Read the brief ↗"
      ],
      [
        "Fieldnotes",
        "AI 제품 소식을 실제 업무에 적용해 보고 결과를 확인하는 방법까지 담은 중국어 아침 브리핑입니다.",
        "브리핑 읽기 ↗"
      ]
    ]
  },
  {
    "url": "https://nick-lulu.github.io/x-solopreneur-playbook/",
    "translations": [
      [
        "一人公司变现知识库",
        "从 X 上独立开发者的经历里，拆解产品怎么定价、第一批客户从哪里来。",
        "打开知识库 ↗"
      ],
      [
        "Solo business playbook",
        "A collection in Chinese exploring how independent builders on X price their products and find their first customers.",
        "Open the playbook ↗"
      ],
      [
        "1인 기업 실전 노트",
        "X에서 활동하는 독립 개발자들이 가격을 정하고 첫 고객을 만난 과정을 중국어로 정리했습니다.",
        "노트 읽기 ↗"
      ]
    ]
  }
];

function renderProjects(languageIndex) {
  const container = document.querySelector('#projects > div');
  container.replaceChildren();
  for (const project of portfolioItems) {
    const [title, description, action] = project.translations[languageIndex];
    const entry = document.createElement('article');
    const heading = document.createElement('h3');
    heading.textContent = title;
    const summary = document.createElement('p');
    summary.textContent = description;
    const link = document.createElement('a');
    link.href = project.url;
    link.textContent = action;
    entry.append(heading, summary, link);
    container.append(entry);
  }
}
