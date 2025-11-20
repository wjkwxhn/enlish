// 答案和解析数据 - 与题目通过id关联
const answers = {
    1: {
        correctAnswer: 2, // 选项C的索引
        explanation: "解析：关键在于理解 'designated to your case' 意为'被指派来处理您的案子/问题'。"
    },
    2: {
        correctAnswer: 1, // 选项B的索引
        explanation: "解析：'logistics' 在这里不是指技术，而是指支持技术工作所需的一切后勤安排，如预约时间、安排人员上门等。"
    },
    3: {
        correctAnswer: 1, // 选项B的索引
        explanation: "解析：'swiftly' 对应'快速'，'optimally' 对应'高效/最佳'。"
    },
    4: {
        correctAnswer: 2, // 选项C的索引
        explanation: "解析：'indignant' 的核心意思是因感到不公正而愤怒。"
    },
    5: {
        correctAnswer: 2, // 选项C的索引
        explanation: "解析：'gradually got worse and worse' 对应'逐渐恶化'，'stopped working altogether' 对应'完全失灵'。"
    },
    6: {
        correctAnswer: 2, // 选项C的索引
        explanation: "解析：'back up' 是IT领域的核心术语，特指'备份'数据。"
    },
    7: {
        correctAnswer: 2, // 选项C的索引
        explanation: "解析：'wipe the system directories clean' 好比格式化，'reconfigure default protocols' 好比恢复出厂设置或重装系统，这是一组比较彻底的系统重置操作。"
    },
    8: {
        correctAnswer: 1, // 选项B的索引
        explanation: "解析：这是对难点短语 'intricately retrieve all inventories that I can' 的直接理解。'intricately' 强调过程的复杂性，'retrieve' 意为找回，'inventories' 在此语境下引申为'数据文件'。"
    },
    9: {
        correctAnswer: 0, // 选项A的索引
        explanation: "解析：根据常理和技术员的描述，他的首要措施是'intricately retrieve'（精细找回数据），这本身就是一种备份或数据抢救行为。在执行更危险的'清空系统'等操作之前，必须先尽可能确保数据安全。因此，数据抢救是第一步，它发生在任何可能导致数据丢失的激进操作之前。"
    },
	
	    // 新增的22个答案
	    10: {
	        correctAnswer: 1,
	        explanation: "解析：原文明确提到 \"I was determined to do what I love\"。其中，\"was determined to\" 意为\"决心要\"，\"do what I love\" 意为\"做我热爱的事情\"。选项B准确地概括了这句话的含义。"
	    },
	    11: {
	        correctAnswer: 1,
	        explanation: "解析：原文 \"to investigate the social problems that fascinated me\" 直接说明了目的。\"investigate\" 对应\"研究\"，\"fascinated me\" 对应\"令他着迷\"。选项B完整地转述了这个目的。"
	    },
	    12: {
	        correctAnswer: 1,
	        explanation: "解析：原文 \"they should do the same\" 中的 \"do the same\" 指代前文作者自己的行为——追求热爱之事。因此，作者的建议是让他人效仿自己，与选项B意思一致。"
	    },
	    13: {
	        correctAnswer: 0,
	        explanation: "解析：这是一个直接引语，作者的建议就是 \"Follow your passion\"，这与选项A完全一致。"
	    },
	    14: {
	        correctAnswer: 1,
	        explanation: "解析：原文 \"figure out... later\" 意为\"以后再解决\"。选项B准确地转述了这个意思。A、C项与文意相反，D项未提及。"
	    },
	    15: {
	        correctAnswer: 1,
	        explanation: "解析：\"It wasn't until... that...\" 是一个强调句型，意为\"直到...才...\"。句子的核心是直到他开始研究（research），他才意识到问题。因此B是正确答案。"
	    },
	    16: {
	        correctAnswer: 1,
	        explanation: "解析：原文明确说明 \"I interviewed college students and professional workers\"（我采访了大学生和职业工作者）。\"interviewed\" 对应选项B中的\"采访\"。句子后半部分说明，他将这种\"追求梦想\"的行为称为\"激情原则\"。"
	    },
	    17: {
	        correctAnswer: 1,
	        explanation: "解析：原文中的 \"stunned\" 意为\"震惊的\"，与选项B完全对应。"
	    },
	    18: {
	        correctAnswer: 2,
	        explanation: "解析：\"held the passion principle in high regard\" 意为\"高度重视激情原则\"，\"as a priority\" 意为\"作为优先考虑\"。因此C是正确答案。"
	    },
	    19: {
	        correctAnswer: 1,
	        explanation: "解析：原文明确指出 \"among those facing job instability\"（在面临工作不稳定的人群中），其受欢迎程度更强。选项B是原文的同义转述。"
	    },
	    20: {
	        correctAnswer: 1,
	        explanation: "解析：原文明确列出了两个好处：\"the motivation necessary to work hard\"（努力工作的必要动力）和 \"a place to find fulfillment\"（找到成就感的地方）。选项B完美地概括了这两点。"
	    },
	    21: {
	        correctAnswer: 1,
	        explanation: "解析：原文转折（Yet）后指出，追随激情是 \"perpetuating overwork\"（助长过度工作）的强大力量。选项B是 \"overwork\" 的直接同义表达。"
	    },
	    22: {
	        correctAnswer: 1,
	        explanation: "解析：原文直接说明 \"helps perpetuate social inequalities\"（助长社会不平等）。选项B是原文核心词的直接重现。"
	    },
	    23: {
	        correctAnswer: 1,
	        explanation: "解析：句子后半部分直接点明局限性：\"not everyone has the necessary resources\"（并非每个人都有必要的资源）。选项B是这句话的完美同义转述。"
	    },
	    24: {
	        correctAnswer: 1,
	        explanation: "解析：原文 \"are better able to wait until a job they are passionate about comes along\" 意为\"更有能力等待一份他们热爱的工作出现\"，\"without worrying about student loans\" 补充说明了他们能这样做的经济原因。选项B准确地捕捉了这一含义。"
	    },
	    25: {
	        correctAnswer: 1,
	        explanation: "解析：原文说明了他们利用无薪实习的目的 \"to get their foot in the door\"（获得入门机会），以及前提条件 \"while their parents pay their rent\"（父母支付房租，即家庭经济支持）。选项B完整地概括了目的和条件。"
	    },
	    26: {
	        correctAnswer: 1,
	        explanation: "解析：原文明确指出他们 \"have access to parents' social networks to help them find jobs\"（可以利用父母的社交网络来帮助他们找工作）。选项B是这句话的直接转述。"
	    },
	    27: {
	        correctAnswer: 1,
	        explanation: "解析：原文的结论是 \"are more likely... to end up in low-paying unskilled jobs\"（更有可能最终从事低薪、无需技能的工作）。选项B是这一结论的准确表达。"
	    },
	    28: {
	        correctAnswer: 1,
	        explanation: "解析：原文的批判点在于 \"without leveling the playing field\"（没有创造公平的竞争环境）。\"leveling the playing field\" 是一个习语，意为\"创造公平竞争的条件\"。因此B是正确答案。"
	    },
	    29: {
	        correctAnswer: 2,
	        explanation: "解析：原文第二句直接点明 \"Employers of passionate workers do, too\"（雇佣充满激情的员工的雇主也受益）。选项C是原文的直接答案。"
	    },
	    30: {
	        correctAnswer: 1,
	        explanation: "解析：原文明确给出了原因：\"they believed the applicants would work hard... without expecting an increase in pay\"（他们认为求职者会努力工作...而不期望加薪）。选项B完整地概括了这个原因。"
	    },
	    31: {
	        correctAnswer: 1,
	        explanation: "解析：原文明确列出了牺牲的三样东西：\"a good salary, job stability and leisure time\"（高薪、工作稳定性和闲暇时间）。选项B是原文内容的直接重现。"
	    }
	};
