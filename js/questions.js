// 题目数据
const questions = [
    {
        id: 1,
        question: "技术员在邮件开头说 'I am the computer technician designated to your case.' 这句话最可能是什么意思？",
        options: [
            "A. 我是专门研究您这种电脑型号的专家。",
            "B. 我是负责为您挑选新电脑的顾问。",
            "C. 我被公司指派来负责解决您的问题。",
            "D. 我设计了您正在使用的电脑系统。"
        ]
    },
    {
        id: 2,
        question: "信中提到 'I will be in charge of scheduling all logistics.' 这里的 'logistics' 指的是什么？",
        options: [
            "A. 电脑维修的技术细节和步骤。",
            "B. 与维修相关的日程、人员和资源安排。",
            "C. 电脑内部的逻辑运算单元。",
            "D. 新软件的安装和配置。"
        ]
    },
    {
        id: 3,
        question: "技术员承诺会处理问题 'as swiftly and optimally as I can'。以下哪个选项最好地描述了他的态度？",
        options: [
            "A. 他会非常迅速，但不保证效果。",
            "B. 他会尽可能做到既快速又高效。",
            "C. 他会采用最优但可能很慢的方法。",
            "D. 他会先尝试快速方法，不行再用好方法。"
        ]
    },
    {
        id: 4,
        question: "如果客户对长时间的等待感到 'indignant'，他们的情绪最可能是？",
        options: [
            "A. 困惑和不解。",
            "B. 满意和轻松。",
            "C. 愤怒和不公平感。",
            "D. 好奇和感兴趣。"
        ]
    },
    {
        id: 5,
        question: "客户描述电脑问题 'gradually got worse and worse' 并最终 'stopped working altogether'。这描述了一个怎样的过程？",
        options: [
            "A. 电脑问题突然爆发，毫无征兆。",
            "B. 电脑问题持续存在但没有变化。",
            "C. 电脑问题有一个从轻微到严重的恶化过程，直到完全失灵。",
            "D. 电脑问题间歇性出现，时好时坏。"
        ]
    },
    {
        id: 6,
        question: "技术员说他的首要任务之一是确保所有数据都已 'backed up'。 'backed up' 在这个语境下是什么意思？",
        options: [
            "A. 被删除以释放空间。",
            "B. 被压缩以方便传输。",
            "C. 被复制并安全存储，以防丢失。",
            "D. 被加密以保护隐私。"
        ]
    },
    {
        id: 7,
        question: "技术员提到，在极端的 'ensuing operative scenario' 下，他可能需要 'wipe the system directories clean' 和 'reconfigure default protocols'。这组操作最类似于我们常说的什么？",
        options: [
            "A. 给电脑杀毒。",
            "B. 重启电脑。",
            "C. 格式化硬盘并重装操作系统。",
            "D. 升级电脑硬件。"
        ]
    },
    {
        id: 8,
        question: "技术员说：'my first intervention should be to intricately retrieve all inventories that I can.' 这句话表明他的首要行动是什么？",
        options: [
            "A. 立即更换损坏的硬件。",
            "B. 复杂而精细地尝试找回所有可能的数据文件。",
            "C. 简单地快速扫描一下电脑。",
            "D. 订购新的数据库存。"
        ]
    },
    {
        id: 9,
        question: "在技术员的计划中，'intricately retrieve all inventories' 这一步骤最有可能在哪个步骤之后进行？",
        options: [
            "A. 在确认数据已从硬盘备份之后。",
            "B. 在清空系统目录和重新配置协议之后。",
            "C. 在确认数据已经'forever lost'之后。",
            "D. 在把电脑交给物流人员之后。"
        ]
    }
];