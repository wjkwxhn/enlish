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
    },
	
	    // 新增的22道题目
	    {
	        id: 10,
	        question: "对应句子：After earning a bachelor's degree, I was determined to do what I love.\n根据第一句，作者在获得学士学位后做了什么决定？",
	        options: [
	            "A. 去环游世界",
	            "B. 决心从事自己热爱的事情",
	            "C. 找一份高薪工作", 
	            "D. 继续攻读博士学位"
	        ]
	    },
	    {
	        id: 11,
	        question: "对应句子：I headed straight to graduate school to investigate the social problems that fascinated me.\n作者进入研究生院的直接目的是什么？",
	        options: [
	            "A. 获得更高的学历",
	            "B. 研究令他着迷的社会问题",
	            "C. 逃避就业压力",
	            "D. 满足父母的期望"
	        ]
	    },
	    {
	        id: 12,
	        question: "对应句子：For almost a decade, I told everyone I encountered that they should do the same.\n在近十年的时间里，作者向他人给出了什么建议？",
	        options: [
	            "A. 尽早创业",
	            "B. 和他做出同样的选择（即追随激情）",
	            "C. 优先考虑薪资",
	            "D. 选择稳定的职业"
	        ]
	    },
	    {
	        id: 13,
	        question: "对应句子：\"Follow your passion,\" I counseled.\n作者给出的核心建议是什么？",
	        options: [
	            "A. 追随你的激情",
	            "B. 选择热门行业", 
	            "C. 听从父母安排",
	            "D. 追求物质财富"
	        ]
	    },
	    {
	        id: 14,
	        question: "对应句子：\"You can figure out the employment stuff later.\"\n作者认为\"就业问题\"应该如何处理？",
	        options: [
	            "A. 是首要问题",
	            "B. 可以稍后解决", 
	            "C. 无需考虑",
	            "D. 取决于市场"
	        ]
	    },
	    {
	        id: 15,
	        question: "对应句子：It wasn't until I began to research this widely accepted career advice that I understood how problematic it really was.\n作者在什么时候意识到\"追随激情\"这一建议是有问题的？",
	        options: [
	            "A. 在他自己找工作的时候",
	            "B. 在他开始研究这条建议之后", 
	            "C. 当他听到别人失败的经历后",
	            "D. 从他一开始就不相信"
	        ]
	    },
	    {
	        id: 16,
	        question: "对应句子：As a sociologist, I interviewed college students and professional workers to learn what it really meant to pursue their dreams, which I will refer to here as the passion principle.\n作者通过什么方法来研究\"追求梦想\"？",
	        options: [
	            "A. 分析历史数据",
	            "B. 采访大学生和职场人士", 
	            "C. 进行大规模问卷调查",
	            "D. 研究文学作品"
	        ]
	    },
	    {
	        id: 17,
	        question: "对应句子：I was stunned by what I found out about this principle in the research for my new book.\n作者对他的研究发现有何反应？",
	        options: [
	            "A. 感到失望",
	            "B. 感到震惊",
	            "C. 感到兴奋",
	            "D. 感到困惑"
	        ]
	    },
	    {
	        id: 18,
	        question: "对应句子：Surveys show the American public has long held the passion principle in high regard as a career decision-making priority.\n美国公众普遍如何看待\"激情原则\"？",
	        options: [
	            "A. 持怀疑态度",
	            "B. 认为它已经过时",
	            "C. 高度重视它",
	            "D. 认为它不切实际"
	        ]
	    },
	    {
	        id: 19,
	        question: "对应句子：And its popularity is even stronger among those facing job instability.\n在哪个群体中，\"激情原则\"尤其受欢迎？",
	        options: [
	            "A. 高收入群体",
	            "B. 工作不稳定的人群",
	            "C. 退休人员",
	            "D. 大学生"
	        ]
	    },
	    {
	        id: 20,
	        question: "对应句子：Advocates of the passion principle found it compelling because they believed that following one's passion can provide workers with both the motivation necessary to work hard and a place to find fulfillment.\n激情原则的拥护者认为追随激情的主要好处是什么？",
	        options: [
	            "A. 获得高薪和声望",
	            "B. 提供工作动力和成就感",
	            "C. 保证职业稳定",
	            "D. 减少工作时间"
	        ]
	    },
	    {
	        id: 21,
	        question: "对应句子：Yet, what I found is that following one's passion does not necessarily lead to fulfillment, but is one of the most powerful cultural forces perpetuating overwork.\n作者的研究发现，追随激情实际上可能导致什么？",
	        options: [
	            "A. 更好的工作与生活平衡",
	            "B. 过度工作",
	            "C. 迅速晋升",
	            "D. 创造力下降"
	        ]
	    },
	    {
	        id: 22,
	        question: "对应句子：I also found that promoting the pursuit of one's passion helps perpetuate social inequalities due to the fact that not everyone has the same economic resources to allow them to pursue their passion with ease.\n根据作者观点，推广\"追随激情\"可能加剧什么问题？",
	        options: [
	            "A. 技术差距",
	            "B. 社会不平等",
	            "C. 环境恶化",
	            "D. 教育质量下降"
	        ]
	    },
	    {
	        id: 23,
	        question: "对应句子：While the passion principle is broadly popular, not everyone has the necessary resources to turn their passion into a stable, good-paying job.\n作者指出\"激情原则\"的主要局限性是什么？",
	        options: [
	            "A. 它不适用于创意行业",
	            "B. 并非人人都有资源实现它",
	            "C. 它会导致人们变得懒惰",
	            "D. 它忽视了个人兴趣"
	        ]
	    },
	    {
	        id: 24,
	        question: "对应句子：Passion-seekers from wealthy families are better able to wait until a job they are passionate about comes along without worrying about student loans in the meantime.\n富裕家庭的激情追求者有什么优势？",
	        options: [
	            "A. 他们能获得更好的教育",
	            "B. 他们可以不急于找工作，安心等待理想工作",
	            "C. 他们的人脉更广",
	            "D. 他们更清楚自己的激情所在"
	        ]
	    },
	    {
	        id: 25,
	        question: "对应句子：They are also better situated to take unpaid internships to get their foot in the door while their parents pay their rent.\n富裕的激情追求者如何利用无薪实习？",
	        options: [
	            "A. 作为积累经验的主要方式",
	            "B. 作为获得入门机会的一种途径，因为有家庭经济支持",
	            "C. 为了逃避正式工作的压力",
	            "D. 为了满足毕业要求"
	        ]
	    },
	    {
	        id: 26,
	        question: "对应句子：And they often have access to parents' social networks to help them find jobs.\n富裕家庭的另一个优势是什么？",
	        options: [
	            "A. 他们不需要工作",
	            "B. 他们可以依靠父母的社交网络找工作",
	            "C. 他们天生能力更强",
	            "D. 他们对薪资要求更低"
	        ]
	    },
	    {
	        id: 27,
	        question: "对应句子：Surveys revealed that working-class and first-generation college graduates, regardless of their career field, are more likely than their wealthier peers to end up in low-paying unskilled jobs when they pursue their passion.\n当工人阶级和第一代大学毕业生追求激情时，更可能面临什么结果？",
	        options: [
	            "A. 迅速获得成功",
	            "B. 最终从事低薪非技术性工作",
	            "C. 获得稳定的公务员职位",
	            "D. 创办自己的公司"
	        ]
	    },
	    {
	        id: 28,
	        question: "对应句子：Colleges, workplaces and career counselors who promote the \"follow your passion\" path for everyone, without leveling the playing field, help perpetuate socioeconomic inequalities among career aspirants.\n作者批评机构在推广\"追随激情\"时忽略了什么？",
	        options: [
	            "A. 提供足够的实习机会",
	            "B. 创造公平的竞争环境",
	            "C. 提供准确的行业信息",
	            "D. 强调努力工作的重要性"
	        ]
	    },
	    {
	        id: 29,
	        question: "对应句子：It's not just well-off passion-seekers who benefit from the passion principle. Employers of passionate workers do, too.\n除了激情追求者本人，还有谁从\"激情原则\"中受益？",
	        options: [
	            "A. 大学",
	            "B. 政府",
	            "C. 雇主",
	            "D. 职业顾问"
	        ]
	    },
	    {
	        id: 30,
	        question: "对应句子：Potential employers showed greater interest in passionate applicants in part because they believed the applicants would work hard at their jobs without expecting an increase in pay.\n为什么雇主更喜欢有激情的求职者？",
	        options: [
	            "A. 他们认为这些人不需要培训",
	            "B. 他们认为这些人会努力工作且不期望高薪",
	            "C. 这些人能带来更多客户",
	            "D. 这些人更有领导力"
	        ]
	    },
	    {
	        id: 31,
	        question: "对应句子：They even sacrifice a good salary, job stability and leisure time to work in a job they love.\n有激情的员工可能会为了自己热爱的工作牺牲什么？",
	        options: [
	            "A. 他们的个人爱好",
	            "B. 高薪、稳定性和闲暇时间",
	            "C. 与家人的关系",
	            "D. 他们的健康"
	        ]
	    }
	];
