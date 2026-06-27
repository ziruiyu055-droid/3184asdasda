const drugsData = {
    zh: {
        categories: {
            all: '全部',
            stimulant: '中枢兴奋剂',
            antidepressant: '抗抑郁药',
            anxiolytic: '抗焦虑药',
            antipsychotic: '抗精神病药'
        },
        drugs: [
            {
                id: 'ritalin',
                number: '01',
                name: '利他能',
                nameEn: 'Ritalin',
                formulation: '甲基苯丙胺哌片 / Methylphenidate Tablets',
                category: 'stimulant',
                categoryName: '中枢兴奋剂',
                categoryEn: 'STIMULANT',
                archiveId: 'CMED-0001',
                controlLevel: 'CLASS II',
                controlLevelCn: '二类精神药品',
                details: {
                    medicalUses: '利他能是一种用于治疗小儿多动症的中枢神经兴奋剂。主要用于治疗注意力缺陷多动障碍（ADHD），帮助患者提高注意力、减少冲动行为和多动症状。此外，它也可用于治疗发作性睡病，帮助患者保持清醒。',
                    mechanism: '利他能通过抑制多巴胺和去甲肾上腺素的再摄取，增加这些神经递质在大脑突触间隙的浓度，从而改善注意力和控制多动行为。',
                    dosage: [
                        '儿童（6岁以上）：起始剂量通常为每日5毫克，根据疗效可逐渐增加至每日20-30毫克，分两次服用。',
                        '成人：起始剂量为每日10毫克，可根据需要调整至每日20-60毫克，分两次服用。'
                    ],
                    sideEffects: {
                        common: ['失眠', '食欲不振', '头痛', '胃痛', '情绪波动'],
                        serious: ['高血压', '心悸', '精神依赖', '生长抑制（长期使用）']
                    },
                    precautions: [
                        '有心脏病史或高血压患者慎用',
                        '避免用于有药物滥用史的患者',
                        '长期使用可能导致耐受性和依赖性',
                        '突然停药可能引起戒断症状',
                        '服药后避免接触泳池氯水，药物成分与氯水接触可能在三分钟内引起眼睛红肿'
                    ],
                    legalStatus: '利他能属于国家一类精神药品，受到严格管制。任何未经许可的生产、销售和使用均属于违法行为。'
                }
            },
            {
                id: 'sertraline',
                number: '02',
                name: '舍曲林',
                nameEn: 'Sertraline',
                formulation: '盐酸舍曲林片 / Sertraline Hydrochloride Tablets',
                category: 'antidepressant',
                categoryName: '抗抑郁药',
                categoryEn: 'ANTIDEPRESSANT',
                archiveId: 'CMED-0002',
                controlLevel: 'NON-CONTROLLED',
                controlLevelCn: '非管制',
                details: {
                    medicalUses: '舍曲林是一种选择性5-羟色胺再摄取抑制剂（SSRI），主要用于治疗抑郁症、强迫症、恐慌障碍和创伤后应激障碍。',
                    mechanism: '通过选择性抑制5-羟色胺的再摄取，增加大脑中5-羟色胺的浓度，从而改善情绪和减少强迫症状。',
                    dosage: [
                        '抑郁症：起始剂量每日50毫克，可根据疗效逐渐增加至每日100-200毫克。',
                        '强迫症：起始剂量每日50毫克，可调整至每日50-200毫克。'
                    ],
                    sideEffects: {
                        common: ['恶心', '腹泻', '失眠', '口干', '性功能障碍'],
                        serious: ['5-羟色胺综合征', '癫痫发作', '加重自杀倾向（初期）']
                    },
                    precautions: [
                        '与单胺氧化酶抑制剂（MAOIs）合用可能导致严重的5-羟色胺综合征',
                        '用药初期可能加重自杀念头，需密切监测',
                        '突然停药可能引起戒断症状'
                    ],
                    legalStatus: '舍曲林属于处方药，但不属于精神类管制药品，需在医生指导下使用。'
                }
            },
            {
                id: 'venlafaxine',
                number: '03',
                name: '文拉法辛',
                nameEn: 'Venlafaxine',
                formulation: '文拉法辛胶囊 / Venlafaxine ER Capsules',
                category: 'antidepressant',
                categoryName: '抗抑郁药',
                categoryEn: 'ANTIDEPRESSANT',
                archiveId: 'CMED-0003',
                controlLevel: 'NON-CONTROLLED',
                controlLevelCn: '非管制',
                details: {
                    medicalUses: '文拉法辛是一种5-羟色胺和去甲肾上腺素再摄取抑制剂（SNRI），用于治疗抑郁症、广泛性焦虑症和社交焦虑症。',
                    mechanism: '同时抑制5-羟色胺和去甲肾上腺素的再摄取，增强这两种神经递质在大脑中的作用。',
                    dosage: [
                        '抑郁症：起始剂量每日75毫克，分两次服用，可逐渐增加至每日150-225毫克。',
                        '缓释剂型：每日75-225毫克，一次服用。'
                    ],
                    sideEffects: {
                        common: ['恶心', '头晕', '失眠', '口干', '血压升高'],
                        serious: ['5-羟色胺综合征', '癫痫发作', '血压持续升高']
                    },
                    precautions: [
                        '高血压患者需监测血压',
                        '避免与MAOIs合用',
                        '突然停药可能引起严重戒断症状'
                    ],
                    legalStatus: '文拉法辛属于处方药，不属于精神类管制药品。'
                }
            },
            {
                id: 'alprazolam',
                number: '04',
                name: '阿普唑仑',
                nameEn: 'Alprazolam',
                formulation: '阿普唑仑片 / Alprazolam Tablets',
                category: 'anxiolytic',
                categoryName: '抗焦虑药',
                categoryEn: 'ANXIOLYTIC',
                archiveId: 'CMED-0004',
                controlLevel: 'CLASS II',
                controlLevelCn: '二类精神药品',
                details: {
                    medicalUses: '阿普唑仑主要用于治疗广泛性焦虑症、惊恐障碍，也可用于缓解紧张情绪和短期失眠。',
                    mechanism: '通过与苯二氮䓬受体结合，增强γ-氨基丁酸（GABA）的神经抑制作用，从而减轻焦虑和恐惧。',
                    dosage: [
                        '焦虑症：起始剂量每日0.4毫克，可逐渐增加至每日1.2-1.6毫克，分3次服用。',
                        '惊恐障碍：起始剂量每日0.4毫克，可根据需要调整至每日1-4毫克。'
                    ],
                    sideEffects: {
                        common: ['嗜睡', '头晕', '共济失调', '口干'],
                        serious: ['精神运动功能亢进', '幻觉', '依赖和戒断', '呼吸抑制']
                    },
                    precautions: [
                        '避免用于有药物滥用史的患者',
                        '长期使用可能导致心理和生理依赖',
                        '突然停药可能引起严重戒断症状'
                    ],
                    legalStatus: '阿普唑仑属于国家二类精神药品，受到管制。'
                }
            },
            {
                id: 'clonazepam',
                number: '05',
                name: '氯硝西泮',
                nameEn: 'Clonazepam',
                formulation: '氯硝西泮片 / Clonazepam Tablets',
                category: 'anxiolytic',
                categoryName: '抗焦虑药',
                categoryEn: 'ANXIOLYTIC',
                archiveId: 'CMED-0005',
                controlLevel: 'CLASS II',
                controlLevelCn: '二类精神药品',
                details: {
                    medicalUses: '氯硝西泮主要用于治疗癫痫发作（特别是失神发作和肌阵挛发作），也可用于治疗惊恐障碍和不安腿综合征。',
                    mechanism: '增强GABA的抑制作用，抑制大脑异常的电活动，从而控制癫痫发作和减轻焦虑。',
                    dosage: [
                        '癫痫：起始剂量每日0.5毫克，分两次服用，可逐渐增加至每日1-4毫克。',
                        '惊恐障碍：起始剂量每日0.25毫克，可调整至每日1-2毫克。'
                    ],
                    sideEffects: {
                        common: ['嗜睡', '头晕', '共济失调', '疲劳'],
                        serious: ['呼吸抑制', '低血压', '依赖和戒断', '加重抑郁']
                    },
                    precautions: [
                        '禁用于有呼吸功能不全的患者',
                        '长期使用可能导致依赖性',
                        '停药时应逐渐减量'
                    ],
                    legalStatus: '氯硝西泮属于国家二类精神药品，受到管制。'
                }
            },
            {
                id: 'olanzapine',
                number: '06',
                name: '奥氮平',
                nameEn: 'Olanzapine',
                formulation: '奥氮平片 / Olanzapine Tablets',
                category: 'antipsychotic',
                categoryName: '抗精神病药',
                categoryEn: 'ANTIPSYCHOTIC',
                archiveId: 'CMED-0006',
                controlLevel: 'NON-CONTROLLED',
                controlLevelCn: '非管制',
                details: {
                    medicalUses: '奥氮平是一种非典型抗精神病药，主要用于治疗精神分裂症和躁狂发作，也可用于预防双相情感障碍的复发。',
                    mechanism: '通过阻断多巴胺D2受体和5-羟色胺5-HT2A受体，调节大脑中神经递质的平衡。',
                    dosage: [
                        '精神分裂症：起始剂量每日10毫克，可根据疗效调整至每日5-20毫克。',
                        '躁狂发作：起始剂量每日10-15毫克，可调整至每日5-20毫克。'
                    ],
                    sideEffects: {
                        common: ['体重增加', '嗜睡', '口干', '便秘'],
                        serious: ['代谢综合征', '锥体外系反应', 'QT间期延长']
                    },
                    precautions: [
                        '定期监测体重、血糖和血脂',
                        '慎用于有心血管疾病的患者',
                        '可能引起嗜睡，影响驾驶和操作机器'
                    ],
                    legalStatus: '奥氮平属于处方药，不属于精神类管制药品。'
                }
            }
        ]
    },
    en: {
        categories: {
            all: 'All',
            stimulant: 'Stimulants',
            antidepressant: 'Antidepressants',
            anxiolytic: 'Anxiolytics',
            antipsychotic: 'Antipsychotics'
        },
        drugs: [
            {
                id: 'ritalin',
                number: '01',
                name: 'Ritalin',
                nameEn: 'Ritalin',
                formulation: 'Methylphenidate Tablets',
                category: 'stimulant',
                categoryName: 'Stimulant',
                categoryEn: 'STIMULANT',
                archiveId: 'CMED-0001',
                controlLevel: 'CLASS II',
                controlLevelCn: 'CLASS II',
                details: {
                    medicalUses: 'Ritalin is a central nervous system stimulant used for the treatment of pediatric ADHD. It is primarily used for the treatment of Attention Deficit Hyperactivity Disorder (ADHD), helping patients improve attention, reduce impulsive behavior, and control hyperactivity symptoms. It is also used to treat narcolepsy.',
                    mechanism: 'Ritalin works by inhibiting the reuptake of dopamine and norepinephrine, increasing their concentration in the brain\'s synaptic cleft, thereby improving attention and controlling hyperactive behavior.',
                    dosage: [
                        'Children (6 years and older): Starting dose is usually 5 mg daily, which can be gradually increased to 20-30 mg daily, taken in two divided doses.',
                        'Adults: Starting dose is 10 mg daily, which can be adjusted to 20-60 mg daily, taken in two divided doses.'
                    ],
                    sideEffects: {
                        common: ['Insomnia', 'Loss of appetite', 'Headache', 'Stomach ache', 'Mood swings'],
                        serious: ['Hypertension', 'Palpitations', 'Psychological dependence', 'Growth suppression with long-term use']
                    },
                    precautions: [
                        'Use with caution in patients with a history of heart disease or hypertension',
                        'Avoid use in patients with a history of drug abuse',
                        'Long-term use may lead to tolerance and dependence',
                        'Sudden discontinuation may cause withdrawal symptoms',
                        'Avoid contact with pool chlorine water after taking the medication. Contact between drug components and chlorine water may cause eye redness and swelling within three minutes'
                    ],
                    legalStatus: 'Ritalin is classified as a Class II psychotropic drug and is strictly controlled. Any unauthorized production, sale, or use is illegal.'
                }
            },
            {
                id: 'sertraline',
                number: '02',
                name: 'Sertraline',
                nameEn: 'Sertraline',
                formulation: 'Sertraline Hydrochloride Tablets',
                category: 'antidepressant',
                categoryName: 'Antidepressant',
                categoryEn: 'ANTIDEPRESSANT',
                archiveId: 'CMED-0002',
                controlLevel: 'NON-CONTROLLED',
                controlLevelCn: 'NON-CONTROLLED',
                details: {
                    medicalUses: 'Sertraline is a selective serotonin reuptake inhibitor (SSRI) primarily used for the treatment of depression, obsessive-compulsive disorder, panic disorder, and post-traumatic stress disorder.',
                    mechanism: 'By selectively inhibiting serotonin reuptake, it increases serotonin concentration in the brain, thereby improving mood and reducing obsessive symptoms.',
                    dosage: [
                        'Depression: Starting dose is 50 mg daily, which can be gradually increased to 100-200 mg daily.',
                        'OCD: Starting dose is 50 mg daily, which can be adjusted to 50-200 mg daily.'
                    ],
                    sideEffects: {
                        common: ['Nausea', 'Diarrhea', 'Insomnia', 'Dry mouth', 'Sexual dysfunction'],
                        serious: ['Serotonin syndrome', 'Seizures', 'Increased suicidal thoughts (initial phase)']
                    },
                    precautions: [
                        'Combination with MAOIs may cause severe serotonin syndrome',
                        'May increase suicidal thoughts initially, close monitoring required',
                        'Sudden discontinuation may cause withdrawal symptoms'
                    ],
                    legalStatus: 'Sertraline is a prescription medication but not classified as a controlled psychotropic drug. It must be used under medical supervision.'
                }
            },
            {
                id: 'venlafaxine',
                number: '03',
                name: 'Venlafaxine',
                nameEn: 'Venlafaxine',
                formulation: 'Venlafaxine ER Capsules',
                category: 'antidepressant',
                categoryName: 'Antidepressant',
                categoryEn: 'ANTIDEPRESSANT',
                archiveId: 'CMED-0003',
                controlLevel: 'NON-CONTROLLED',
                controlLevelCn: 'NON-CONTROLLED',
                details: {
                    medicalUses: 'Venlafaxine is a serotonin-norepinephrine reuptake inhibitor (SNRI) used for the treatment of depression, generalized anxiety disorder, and social anxiety disorder.',
                    mechanism: 'Simultaneously inhibits the reuptake of serotonin and norepinephrine, enhancing the effects of these neurotransmitters in the brain.',
                    dosage: [
                        'Depression: Starting dose is 75 mg daily, taken in two divided doses, can be increased to 150-225 mg daily.',
                        'Extended-release: 75-225 mg daily, taken once.'
                    ],
                    sideEffects: {
                        common: ['Nausea', 'Dizziness', 'Insomnia', 'Dry mouth', 'Increased blood pressure'],
                        serious: ['Serotonin syndrome', 'Seizures', 'Sustained hypertension']
                    },
                    precautions: [
                        'Monitor blood pressure in hypertensive patients',
                        'Avoid combination with MAOIs',
                        'Sudden discontinuation may cause severe withdrawal symptoms'
                    ],
                    legalStatus: 'Venlafaxine is a prescription medication, not classified as a controlled psychotropic drug.'
                }
            },
            {
                id: 'alprazolam',
                number: '04',
                name: 'Alprazolam',
                nameEn: 'Alprazolam',
                formulation: 'Alprazolam Tablets',
                category: 'anxiolytic',
                categoryName: 'Anxiolytic',
                categoryEn: 'ANXIOLYTIC',
                archiveId: 'CMED-0004',
                controlLevel: 'CLASS II',
                controlLevelCn: 'CLASS II',
                details: {
                    medicalUses: 'Alprazolam is mainly used to treat generalized anxiety disorder, panic disorder, and can also be used to relieve tension and short-term insomnia.',
                    mechanism: 'Binds to benzodiazepine receptors and enhances the inhibitory effects of GABA, thereby reducing anxiety and fear.',
                    dosage: [
                        'Anxiety disorders: Starting dose is 0.4 mg daily, which can be gradually increased to 1.2-1.6 mg daily, divided into 3 doses.',
                        'Panic disorder: Starting dose is 0.4 mg daily, which can be adjusted to 1-4 mg daily as needed.'
                    ],
                    sideEffects: {
                        common: ['Drowsiness', 'Dizziness', 'Ataxia', 'Dry mouth'],
                        serious: ['Psychomotor agitation', 'Hallucinations', 'Dependence and withdrawal', 'Respiratory depression']
                    },
                    precautions: [
                        'Avoid use in patients with a history of drug abuse',
                        'Long-term use may lead to psychological and physical dependence',
                        'Sudden discontinuation may cause severe withdrawal symptoms'
                    ],
                    legalStatus: 'Alprazolam is classified as a Class II psychotropic drug and is controlled.'
                }
            },
            {
                id: 'clonazepam',
                number: '05',
                name: 'Clonazepam',
                nameEn: 'Clonazepam',
                formulation: 'Clonazepam Tablets',
                category: 'anxiolytic',
                categoryName: 'Anxiolytic',
                categoryEn: 'ANXIOLYTIC',
                archiveId: 'CMED-0005',
                controlLevel: 'CLASS II',
                controlLevelCn: 'CLASS II',
                details: {
                    medicalUses: 'Clonazepam is primarily used to treat epileptic seizures (especially absence seizures and myoclonic seizures), and can also be used for panic disorder and restless legs syndrome.',
                    mechanism: 'Enhances the inhibitory effects of GABA, suppressing abnormal electrical activity in the brain to control seizures and reduce anxiety.',
                    dosage: [
                        'Epilepsy: Starting dose is 0.5 mg daily, taken in two divided doses, can be increased to 1-4 mg daily.',
                        'Panic disorder: Starting dose is 0.25 mg daily, can be adjusted to 1-2 mg daily.'
                    ],
                    sideEffects: {
                        common: ['Drowsiness', 'Dizziness', 'Ataxia', 'Fatigue'],
                        serious: ['Respiratory depression', 'Hypotension', 'Dependence and withdrawal', 'Exacerbation of depression']
                    },
                    precautions: [
                        'Contraindicated in patients with respiratory insufficiency',
                        'Long-term use may lead to dependence',
                        'Discontinue gradually when stopping'
                    ],
                    legalStatus: 'Clonazepam is classified as a Class II psychotropic drug and is controlled.'
                }
            },
            {
                id: 'olanzapine',
                number: '06',
                name: 'Olanzapine',
                nameEn: 'Olanzapine',
                formulation: 'Olanzapine Tablets',
                category: 'antipsychotic',
                categoryName: 'Antipsychotic',
                categoryEn: 'ANTIPSYCHOTIC',
                archiveId: 'CMED-0006',
                controlLevel: 'NON-CONTROLLED',
                controlLevelCn: 'NON-CONTROLLED',
                details: {
                    medicalUses: 'Olanzapine is an atypical antipsychotic primarily used for the treatment of schizophrenia and manic episodes, and can also be used to prevent relapse in bipolar disorder.',
                    mechanism: 'Blocks dopamine D2 receptors and serotonin 5-HT2A receptors, regulating neurotransmitter balance in the brain.',
                    dosage: [
                        'Schizophrenia: Starting dose is 10 mg daily, which can be adjusted to 5-20 mg daily based on efficacy.',
                        'Manic episodes: Starting dose is 10-15 mg daily, can be adjusted to 5-20 mg daily.'
                    ],
                    sideEffects: {
                        common: ['Weight gain', 'Drowsiness', 'Dry mouth', 'Constipation'],
                        serious: ['Metabolic syndrome', 'Extrapyramidal reactions', 'QT interval prolongation']
                    },
                    precautions: [
                        'Regularly monitor weight, blood glucose, and lipids',
                        'Use with caution in patients with cardiovascular disease',
                        'May cause drowsiness, affecting driving and operating machinery'
                    ],
                    legalStatus: 'Olanzapine is a prescription medication, not classified as a controlled psychotropic drug.'
                }
            }
        ]
    }
};

const i18nLabels = {
    zh: {
        medicalUses: '医学用途',
        mechanism: '作用机制',
        dosage: '用法用量',
        sideEffects: '不良反应',
        common: '常见',
        serious: '严重',
        precautions: '注意事项',
        legalStatus: '法律状态'
    },
    en: {
        medicalUses: 'Medical Uses',
        mechanism: 'Mechanism of Action',
        dosage: 'Dosage',
        sideEffects: 'Side Effects',
        common: 'Common',
        serious: 'Serious',
        precautions: 'Precautions',
        legalStatus: 'Legal Status'
    }
};