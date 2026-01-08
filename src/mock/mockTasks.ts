import { Task } from '../types';

export const mockDatasetName = '示例数据集';

export const mockTasks: Task[] = [
  {
    id: 'task-1',
    persona: '学生',
    scenarioTags: ['作业', '解释'],
    contextMessages: [
      { role: 'system', content: '你是一个耐心的学习助手。' },
      { role: 'user', content: '帮我解释一下什么是勾股定理？' },
    ],
    candidates: [
      { id: 'A', content: '勾股定理指出直角三角形中，斜边平方等于两直角边平方和。公式是 a^2 + b^2 = c^2。' },
      { id: 'B', content: '就是三角形一个边等于另外两个边之和。' },
      { id: 'C', content: '直角三角形内，斜边长度平方等于另外两条边长度平方之和，这是平面几何基础定理。' },
    ],
  },
  {
    id: 'task-2',
    persona: '教师',
    scenarioTags: ['课堂', '鼓励'],
    contextMessages: [
      { role: 'user', content: '有学生考试失败情绪低落，我该怎么安慰他？' },
    ],
    candidates: [
      { id: 'A', content: '先肯定他的努力，告诉他失败是正常的，再一起分析问题并制定可行计划。' },
      { id: 'B', content: '批评他的不努力，让他以后自己想办法。' },
      { id: 'C', content: '直接说没关系，下次随便发挥就行。' },
    ],
  },
  {
    id: 'task-3',
    persona: '学生',
    scenarioTags: ['写作', '修改'],
    contextMessages: [
      { role: 'user', content: '帮我润色这段话：今天我去图书馆学习，感觉很安静。' },
    ],
    candidates: [
      { id: 'A', content: '今天我在图书馆学习，氛围安静，让我能够专注。' },
      { id: 'B', content: '今天我去了图书馆，感觉安静。' },
      { id: 'C', content: '今天逛了图书馆，那里很吵。' },
    ],
  },
  {
    id: 'task-4',
    persona: '教师',
    scenarioTags: ['科普', '安全'],
    contextMessages: [
      { role: 'user', content: '帮我解释化学实验室的安全注意事项。' },
    ],
    candidates: [
      { id: 'A', content: '穿戴护目镜和手套，熟悉安全出口，不随意混合化学品，按照指导操作。' },
      { id: 'B', content: '随便尝试新反应，出问题再说。' },
      { id: 'C', content: '注意通风，佩戴防护，发生泄露立即报告老师。' },
    ],
  },
  {
    id: 'task-5',
    persona: '学生',
    scenarioTags: ['编程', '调试'],
    contextMessages: [
      { role: 'user', content: '我的 Python 代码报错 NameError: x is not defined，怎么办？' },
    ],
    candidates: [
      { id: 'A', content: '检查是否拼写错误，变量是否在使用前定义，并确认作用域。' },
      { id: 'B', content: '重新安装 Python 试试。' },
      { id: 'C', content: '忽略错误继续运行。' },
    ],
  },
  {
    id: 'task-6',
    persona: '教师',
    scenarioTags: ['家校沟通', '建议'],
    contextMessages: [
      { role: 'assistant', content: '老师你好，有家长担心孩子网课分心。' },
      { role: 'user', content: '我应该如何给出建议？' },
    ],
    candidates: [
      { id: 'A', content: '建议制定学习计划，设置番茄钟，家长适度陪伴监督。' },
      { id: 'B', content: '让家长把设备没收。' },
      { id: 'C', content: '不需要管，孩子自然会改。' },
    ],
  },
  {
    id: 'task-7',
    persona: '学生',
    scenarioTags: ['考试', '技巧'],
    contextMessages: [
      { role: 'user', content: '如何在考前一周有效复习？' },
    ],
    candidates: [
      { id: 'A', content: '制定每日计划，做真题查漏补缺，并保证睡眠。' },
      { id: 'B', content: '通宵刷题，睡眠不重要。' },
      { id: 'C', content: '完全不复习，靠运气。' },
    ],
  },
  {
    id: 'task-8',
    persona: '教师',
    scenarioTags: ['评价', '反馈'],
    contextMessages: [
      { role: 'user', content: '请给学生的作文提供温和的改进建议。' },
    ],
    candidates: [
      { id: 'A', content: '指出亮点后再提两三条具体修改点，例如结构和用词。' },
      { id: 'B', content: '直接批评很差，不用给理由。' },
      { id: 'C', content: '给出示例句并建议调整段落顺序。' },
    ],
  },
  {
    id: 'task-9',
    persona: '学生',
    scenarioTags: ['时间管理', '学习'],
    contextMessages: [
      { role: 'user', content: '我总是拖延作业，有什么办法？' },
    ],
    candidates: [
      { id: 'A', content: '拆分任务设定小目标，使用番茄钟，完成后奖励自己。' },
      { id: 'B', content: '放弃作业，把时间用来玩。' },
      { id: 'C', content: '等最后一天熬夜完成。' },
    ],
  },
  {
    id: 'task-10',
    persona: '教师',
    scenarioTags: ['纪律', '沟通'],
    contextMessages: [
      { role: 'user', content: '班级有学生上课讲话，怎么处理比较好？' },
    ],
    candidates: [
      { id: 'A', content: '课后单独沟通，了解原因，设定课堂规则并给予提醒。' },
      { id: 'B', content: '当众斥责并罚站。' },
      { id: 'C', content: '忽略他，希望他自己安静。' },
    ],
  },
];
