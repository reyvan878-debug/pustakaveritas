import type { ResearchReport, ThesisDraftReport } from '../types/research';

export const CREATIVE_AI_PRESET_REPORT: ResearchReport = {
  input: {
    thesisTitle:
      'Pengaruh Kecerdasan Buatan Generatif terhadap Efisiensi Kerja, Kreativitas Kolaboratif, Otentisitas Karya, dan Etika Hak Cipta di Industri Kreatif',
    field: 'Desain Komunikasi Visual / Industri Kreatif & Sistem Informasi',
    language: 'Keduanya',
    yearRange: '2023-2026',
    targetCount: 12,
    citationStyle: 'APA 7',
    focusPrompt:
      'Otomatisasi tugas rutin, kreativitas kolaboratif tim desainer, otentisitas karya seni, studi kasus alat desain berbasis AI (Midjourney vs Adobe Firefly), perbandingan kinerja sebelum-sesudah, survei kepuasan desainer, proyeksi masa depan, etika hak cipta, strategi mitigasi, dan panduan alur kerja kreatif etis.',
  },
  generatedAt: '2026-12-05T03:35:00.000Z',
  titleAnalysis: {
    mainVariables: [
      'Adopsi Kecerdasan Buatan Generatif (Generative AI)',
      'Efisiensi Kerja & Otomatisasi Tugas Rutin',
      'Kreativitas Kolaboratif & Efikasi Diri Desainer',
      'Otentisitas & Orisinalitas Karya Visual',
      'Etika & Perlindungan Hak Cipta Digital',
    ],
    researchObject: 'Desainer grafis, tim kreatif/agensi desain, seniman visual, dan mahasiswa desain',
    methods: [
      'Eksperimen komparatif sebelum–sesudah',
      'Survei kuantitatif (CB-SEM, fsQCA, TAM/SUS)',
      'Scoping & Critical Interpretive Synthesis',
      'Grounded Theory & Hukum Normatif-Komparatif',
    ],
    contextOrLocation: 'Industri kreatif global dan ekosistem desain/hukum HKI di Indonesia',
    keywords: [
      {
        term: 'kecerdasan buatan industri kreatif',
        language: 'ID',
        synonyms: ['AI desain grafis', 'generative AI creative industry'],
      },
      {
        term: 'efisiensi kerja desainer',
        language: 'ID',
        synonyms: ['otomatisasi tugas rutin', 'designer productivity'],
      },
      {
        term: 'kreativitas kolaboratif manusia dan AI',
        language: 'ID',
        synonyms: ['human-AI collaboration', 'generative synesthesia', 'co-creation'],
      },
      {
        term: 'otentisitas dan orisinalitas karya',
        language: 'ID',
        synonyms: ['artistic authenticity', 'visual homogenization'],
      },
      {
        term: 'hak cipta desain digital AI',
        language: 'ID',
        synonyms: ['AI copyright law', 'intellectual property training data'],
      },
      {
        term: 'generative AI graphic design workflow',
        language: 'EN',
        synonyms: ['AI-assisted design pipeline', 'computational creativity'],
      },
      {
        term: 'designer satisfaction creative self-efficacy',
        language: 'EN',
        synonyms: ['perceived control', 'system usability scale AI'],
      },
      {
        term: 'Midjourney Adobe Firefly workflow comparison',
        language: 'EN',
        synonyms: ['text-to-image design tools', 'commercial safe GenAI'],
      },
      {
        term: 'before and after generative AI productivity',
        language: 'EN',
        synonyms: ['experimental productivity effects', 'task completion time'],
      },
      {
        term: 'ethical AI workflow mitigation strategy',
        language: 'EN',
        synonyms: ['human-in-the-loop design', 'dataset transparency'],
      },
    ],
  },
  journals: [
    {
      id: 'j-1',
      label: 'A',
      crossrefVerified: true,
      title: 'Generative artificial intelligence, human creativity, and art',
      authors: 'Zhou, E., & Lee, D.',
      year: '2024',
      journalInfo: 'PNAS Nexus, 3(3), pgae052 (1–8)',
      doiOrUrl: 'https://doi.org/10.1093/pnasnexus/pgae052',
      journalRank: 'Scopus Q1',
      score: 93.8,
      scoreBreakdown: {
        relevance: 95,
        verification: 100,
        recency: 85,
        reputation: 100,
        methodFit: 90,
      },
      scoreReason:
        'Terverifikasi kuat (Label A, Q1) dengan bukti empiris langsung sebelum–sesudah adopsi alat text-to-image terhadap produktivitas, nilai karya, dan homogenisasi visual.',
      summary: {
        researchGoal:
          'Mengukur pengaruh alat text-to-image (Midjourney, Stable Diffusion, DALL-E) terhadap produktivitas, apresiasi audiens, dan kebaruan artistik kreator.',
        methodAndData:
          'Analisis empiris longitudinal terhadap karya kreator sebelum dan sesudah mengadopsi AI generatif.',
        mainFindings:
          'Produktivitas kreatif naik 25% dan favorites per view naik 50%; kebaruan konten puncak naik namun kebaruan gaya visual rata-rata menurun (homogenisasi), memunculkan kolaborasi "generative synesthesia".',
        recommendedChapters: ['Latar Belakang', 'Tinjauan Pustaka', 'Pembahasan'],
      },
      citations: {
        apa7: 'Zhou, E., & Lee, D. (2024). Generative artificial intelligence, human creativity, and art. PNAS Nexus, 3(3), pgae052. https://doi.org/10.1093/pnasnexus/pgae052',
        ieee: 'E. Zhou and D. Lee, "Generative artificial intelligence, human creativity, and art," PNAS Nexus, vol. 3, no. 3, p. pgae052, 2024, doi: 10.1093/pnasnexus/pgae052.',
        harvard:
          'Zhou, E. and Lee, D. (2024) "Generative artificial intelligence, human creativity, and art," PNAS Nexus, 3(3), p. pgae052. doi:10.1093/pnasnexus/pgae052.',
        chicago:
          'Zhou, Eric, and Dokyun Lee. 2024. "Generative Artificial Intelligence, Human Creativity, and Art." PNAS Nexus 3 (3): pgae052. https://doi.org/10.1093/pnasnexus/pgae052.',
      },
    },
    {
      id: 'j-2',
      label: 'A',
      crossrefVerified: true,
      title:
        'Designing human and generative AI collaboration: Trade-offs in productivity, satisfaction, and creative diversity',
      authors: 'Hosanagar, K., & Ahn, D.',
      year: '2026',
      journalInfo: 'PNAS Nexus, 5(11), pgag353',
      doiOrUrl: 'https://doi.org/10.1093/pnasnexus/pgag353',
      journalRank: 'Scopus Q1',
      score: 93.5,
      scoreBreakdown: {
        relevance: 92,
        verification: 100,
        recency: 100,
        reputation: 100,
        methodFit: 88,
      },
      scoreReason:
        'Sangat mutakhir (2026, Q1, Label A) dengan eksperimen perbandingan desain kolaborasi manusia–AI terhadap produktivitas, kepuasan, dan keragaman kreatif.',
      summary: {
        researchGoal:
          'Menguji bagaimana rancangan alur kolaborasi manusia–AI memengaruhi trade-off antara kecepatan kerja, kualitas, kepuasan pekerja, dan keragaman kreatif.',
        methodAndData:
          'Eksperimen subjek manusia pada tugas kreatif (penulisan 1.000 kata) yang membandingkan tiga desain kolaborasi manusia–AI.',
        mainFindings:
          'Desain Human Confirmation (AI memimpin, manusia sekadar konfirmasi) menurunkan kualitas, kepuasan, dan keragaman; keterlibatan aktif manusia pada praproduksi menjaga kepuasan dan keragaman tanpa memperlama waktu kerja.',
        recommendedChapters: ['Tinjauan Pustaka', 'Metode', 'Pembahasan'],
      },
      citations: {
        apa7: 'Hosanagar, K., & Ahn, D. (2026). Designing human and generative AI collaboration: Trade-offs in productivity, satisfaction, and creative diversity. PNAS Nexus, 5(11), pgag353. https://doi.org/10.1093/pnasnexus/pgag353',
        ieee: 'K. Hosanagar and D. Ahn, "Designing human and generative AI collaboration: Trade-offs in productivity, satisfaction, and creative diversity," PNAS Nexus, vol. 5, no. 11, p. pgag353, 2026, doi: 10.1093/pnasnexus/pgag353.',
        harvard:
          'Hosanagar, K. and Ahn, D. (2026) "Designing human and generative AI collaboration: Trade-offs in productivity, satisfaction, and creative diversity," PNAS Nexus, 5(11), p. pgag353. doi:10.1093/pnasnexus/pgag353.',
        chicago:
          'Hosanagar, Kartik, and Daehwan Ahn. 2026. "Designing Human and Generative AI Collaboration: Trade-Offs in Productivity, Satisfaction, and Creative Diversity." PNAS Nexus 5 (11): pgag353. https://doi.org/10.1093/pnasnexus/pgag353.',
      },
    },
    {
      id: 'j-3',
      label: 'A',
      crossrefVerified: true,
      title:
        'Perceptions and integration of generative artificial intelligence in creative practices and industries: a scoping review and conceptual model',
      authors: 'Tsao, J., Liang, C. X., Nogues, C., & Wong, A.',
      year: '2025',
      journalInfo: 'AI & SOCIETY, 41(3), 2259–2278',
      doiOrUrl: 'https://doi.org/10.1007/s00146-025-02667-2',
      journalRank: 'Scopus Q1',
      score: 93.0,
      scoreBreakdown: {
        relevance: 95,
        verification: 100,
        recency: 95,
        reputation: 100,
        methodFit: 85,
      },
      scoreReason:
        'Menyediakan model konseptual menyeluruh integrasi GenAI di industri kreatif, keseimbangan produktivitas vs otentisitas, serta peran kurator/mediator etis.',
      summary: {
        researchGoal:
          'Memetakan persepsi, adopsi, dan ketegangan integrasi GenAI lintas sektor industri kreatif serta membangun model konseptual.',
        methodAndData:
          'Scoping review dan analisis tematik lintas literatur seni visual, desain, penulisan, seni pertunjukan, dan desain spasial.',
        mainFindings:
          'Profesional kreatif bersikap ambivalen; GenAI paling banyak dipakai untuk konseptualisasi awal sementara manusia menjaga kendali fase konvergen; ketegangan inti meliputi produktivitas vs keterlibatan bermakna serta presisi vs serendipitas.',
        recommendedChapters: ['Latar Belakang', 'Tinjauan Pustaka'],
      },
      citations: {
        apa7: 'Tsao, J., Liang, C. X., Nogues, C., & Wong, A. (2025). Perceptions and integration of generative artificial intelligence in creative practices and industries: a scoping review and conceptual model. AI & SOCIETY, 41(3), 2259–2278. https://doi.org/10.1007/s00146-025-02667-2',
        ieee: 'J. Tsao, C. X. Liang, C. Nogues, and A. Wong, "Perceptions and integration of generative artificial intelligence in creative practices and industries: a scoping review and conceptual model," AI & SOCIETY, vol. 41, no. 3, pp. 2259–2278, 2025, doi: 10.1007/s00146-025-02667-2.',
        harvard:
          'Tsao, J., Liang, C. X., Nogues, C. and Wong, A. (2025) "Perceptions and integration of generative artificial intelligence in creative practices and industries: a scoping review and conceptual model," AI & SOCIETY, 41(3), pp. 2259–2278. doi:10.1007/s00146-025-02667-2.',
        chicago:
          'Tsao, Jack, Cindy Xinyi Liang, Collier Nogues, and Alvin Wong. 2025. "Perceptions and Integration of Generative Artificial Intelligence in Creative Practices and Industries: A Scoping Review and Conceptual Model." AI & SOCIETY 41 (3): 2259–78. https://doi.org/10.1007/s00146-025-02667-2.',
      },
      uncertaintyNote:
        'Terbit daring Oktober 2025 dengan penetapan nomor edisi Vol. 41(3); cek konsistensi tahun cetak pada portal SpringerLink.',
    },
    {
      id: 'j-4',
      label: 'A',
      crossrefVerified: true,
      title:
        'The application and impact of artificial intelligence technology in graphic design: A critical interpretive synthesis',
      authors: 'Li, H., Xue, T., Zhang, A.-J., Luo, X.-X., Kong, L., & Huang, G.-H.',
      year: '2024',
      journalInfo: 'Heliyon, 10(21), e40037',
      doiOrUrl: 'https://doi.org/10.1016/j.heliyon.2024.e40037',
      journalRank: 'Scopus Q1',
      score: 91.8,
      scoreBreakdown: {
        relevance: 94,
        verification: 100,
        recency: 85,
        reputation: 100,
        methodFit: 85,
      },
      scoreReason:
        'Berfokus spesifik pada desain grafis dengan 4 paradigma otomatisasi dan inovasi alur kerja desain (Q1, Label A).',
      summary: {
        researchGoal:
          'Mengidentifikasi paradigma penerapan dan dampak teknologi AI secara langsung terhadap alur proses desain grafis.',
        methodAndData:
          'Critical Interpretive Synthesis (CIS) terhadap 33 publikasi ilmiah di bidang AI dan desain grafis.',
        mainFindings:
          'Mengungkap 4 paradigma: otomatisasi/generasi desain (AIDAG), pemrosesan gambar berbantuan AI (AGDIP), proses kreatif (AACDP), dan pemodelan respons emosional visual (AVERM); AI mempercepat proses sekaligus merangsang pemikiran kreatif.',
        recommendedChapters: ['Tinjauan Pustaka', 'Pembahasan'],
      },
      citations: {
        apa7: 'Li, H., Xue, T., Zhang, A.-J., Luo, X.-X., Kong, L., & Huang, G.-H. (2024). The application and impact of artificial intelligence technology in graphic design: A critical interpretive synthesis. Heliyon, 10(21), e40037. https://doi.org/10.1016/j.heliyon.2024.e40037',
        ieee: 'H. Li, T. Xue, A.-J. Zhang, X.-X. Luo, L. Kong, and G.-H. Huang, "The application and impact of artificial intelligence technology in graphic design: A critical interpretive synthesis," Heliyon, vol. 10, no. 21, p. e40037, 2024, doi: 10.1016/j.heliyon.2024.e40037.',
        harvard:
          'Li, H. et al. (2024) "The application and impact of artificial intelligence technology in graphic design: A critical interpretive synthesis," Heliyon, 10(21), p. e40037. doi:10.1016/j.heliyon.2024.e40037.',
        chicago:
          'Li, Hong, Tao Xue, Ai-Jia Zhang, Xue-Xin Luo, Lingqi Kong, and Guang-Hui Huang. 2024. "The Application and Impact of Artificial Intelligence Technology in Graphic Design: A Critical Interpretive Synthesis." Heliyon 10 (21): e40037. https://doi.org/10.1016/j.heliyon.2024.e40037.',
      },
    },
    {
      id: 'j-5',
      label: 'B',
      crossrefVerified: false,
      title:
        "Human–AI Creative Collaboration as a Socio-Technical System: Perceptions of AI Tool Features, Perceived Control, Perceived Collaboration, and Designers' Creative Self-Efficacy",
      authors: 'Zhang, Y., Yang, R., & Jiang, Q.',
      year: '2026',
      journalInfo: 'Systems, 14(9), 1150',
      doiOrUrl: 'https://doi.org/10.3390/systems14091150',
      journalRank: 'Scopus Q2',
      score: 89.3,
      scoreBreakdown: {
        relevance: 94,
        verification: 75,
        recency: 100,
        reputation: 85,
        methodFit: 95,
      },
      scoreReason:
        'Survei 461 desainer profesional tentang kontrol, kolaborasi AI, dan efikasi kreatif; berlabel B karena baru diverifikasi di 1 sumber resmi MDPI.',
      summary: {
        researchGoal:
          'Meneliti bagaimana 5 fitur alat AI memengaruhi persepsi kontrol, persepsi kolaborasi, dan efikasi diri kreatif desainer.',
        methodAndData:
          'Survei terhadap 461 desainer profesional berpengalaman AI yang dianalisis menggunakan CB-SEM dan fsQCA.',
        mainFindings:
          'Perceived Control dan Perceived Collaboration berhubungan positif dengan Creative Self-Efficacy; kustomisasi memicu kontrol, umpan balik cerdas memicu kolaborasi, dan explainability menjadi kondisi inti efikasi tinggi.',
        recommendedChapters: ['Tinjauan Pustaka', 'Metode', 'Pembahasan'],
      },
      citations: {
        apa7: "Zhang, Y., Yang, R., & Jiang, Q. (2026). Human–AI Creative Collaboration as a Socio-Technical System: Perceptions of AI Tool Features, Perceived Control, Perceived Collaboration, and Designers' Creative Self-Efficacy. Systems, 14(9), 1150. https://doi.org/10.3390/systems14091150",
        ieee: "Y. Zhang, R. Yang, and Q. Jiang, \"Human–AI Creative Collaboration as a Socio-Technical System: Perceptions of AI Tool Features, Perceived Control, Perceived Collaboration, and Designers' Creative Self-Efficacy,\" Systems, vol. 14, no. 9, p. 1150, 2026, doi: 10.3390/systems14091150.",
        harvard:
          "Zhang, Y., Yang, R. and Jiang, Q. (2026) \"Human–AI Creative Collaboration as a Socio-Technical System: Perceptions of AI Tool Features, Perceived Control, Perceived Collaboration, and Designers' Creative Self-Efficacy,\" Systems, 14(9), p. 1150. doi:10.3390/systems14091150.",
        chicago:
          "Zhang, Yuzhuo, Rui Yang, and Qianling Jiang. 2026. \"Human–AI Creative Collaboration as a Socio-Technical System: Perceptions of AI Tool Features, Perceived Control, Perceived Collaboration, and Designers' Creative Self-Efficacy.\" Systems 14 (9): 1150. https://doi.org/10.3390/systems14091150.",
      },
    },
    {
      id: 'j-6',
      label: 'A',
      crossrefVerified: true,
      title:
        'Foregrounding Artist Opinions: A Survey Study on Transparency, Ownership, and Fairness in AI Generative Art',
      authors: 'Lovato, J. L., Zimmerman, J. W., Smith, I., Dodds, P., & Karson, J. L.',
      year: '2024',
      journalInfo: 'Proceedings of the AAAI/ACM Conference on AI, Ethics, and Society (AIES), 7(1), 905–916',
      doiOrUrl: 'https://doi.org/10.1609/aies.v7i1.31691',
      journalRank: 'Prosiding Bereputasi (AAAI/ACM)',
      score: 89.3,
      scoreBreakdown: {
        relevance: 92,
        verification: 100,
        recency: 85,
        reputation: 85,
        methodFit: 90,
      },
      scoreReason:
        'Landasan empiris utama (459 seniman) mengenai etika dataset pelatihan, hak cipta, transparansi, dan kekhawatiran karier pekerja kreatif.',
      summary: {
        researchGoal:
          'Mengukur opini langsung para seniman/kreator mengenai transparansi, kepemilikan hak cipta, dan keadilan dalam AI seni generatif.',
        methodAndData:
          'Survei empiris terhadap 459 seniman mengenai risiko ekonomi, etika pelatihan data, dan hak milik karya.',
        mainFindings:
          'Mayoritas menuntut transparansi penuh karya berhak cipta dalam training data, menolak scraping tanpa izin/kompensasi, dan >60% menilai GenAI mengancam stabilitas ekonomi tenaga kerja seni.',
        recommendedChapters: ['Latar Belakang', 'Tinjauan Pustaka', 'Pembahasan'],
      },
      citations: {
        apa7: 'Lovato, J. L., Zimmerman, J. W., Smith, I., Dodds, P., & Karson, J. L. (2024). Foregrounding Artist Opinions: A Survey Study on Transparency, Ownership, and Fairness in AI Generative Art. Proceedings of the AAAI/ACM Conference on AI, Ethics, and Society, 7(1), 905–916. https://doi.org/10.1609/aies.v7i1.31691',
        ieee: 'J. L. Lovato, J. W. Zimmerman, I. Smith, P. Dodds, and J. L. Karson, "Foregrounding Artist Opinions: A Survey Study on Transparency, Ownership, and Fairness in AI Generative Art," in Proc. AAAI/ACM Conf. AI, Ethics, and Society (AIES), vol. 7, no. 1, pp. 905–916, 2024, doi: 10.1609/aies.v7i1.31691.',
        harvard:
          'Lovato, J. L. et al. (2024) "Foregrounding Artist Opinions: A Survey Study on Transparency, Ownership, and Fairness in AI Generative Art," Proceedings of the AAAI/ACM Conference on AI, Ethics, and Society, 7(1), pp. 905–916. doi:10.1609/aies.v7i1.31691.',
        chicago:
          'Lovato, Juniper L., Julia Witte Zimmerman, Isabelle Smith, Peter Dodds, and Jennifer L. Karson. 2024. "Foregrounding Artist Opinions: A Survey Study on Transparency, Ownership, and Fairness in AI Generative Art." Proceedings of the AAAI/ACM Conference on AI, Ethics, and Society 7 (1): 905–16. https://doi.org/10.1609/aies.v7i1.31691.',
      },
    },
    {
      id: 'j-7',
      label: 'A',
      crossrefVerified: true,
      title: 'Copyright Regulation for AI-Generated Images: Legal Approaches in Indonesia and the United States',
      authors: 'Raharja, M. D. D., Sadnyini, I. A., & Angelo, M.',
      year: '2024',
      journalInfo: 'SASI, 30(4), 355–368',
      doiOrUrl: 'https://doi.org/10.47268/sasi.v30i4.2228',
      journalRank: 'SINTA 2',
      score: 85.3,
      scoreBreakdown: {
        relevance: 88,
        verification: 100,
        recency: 85,
        reputation: 80,
        methodFit: 75,
      },
      scoreReason:
        'Jurnal SINTA 2 terverifikasi kuat yang membandingkan regulasi hak cipta gambar AI di Indonesia dan Amerika Serikat sebagai pijakan mitigasi hukum.',
      summary: {
        researchGoal:
          'Menganalisis dan membandingkan pengaturan hak cipta atas gambar yang dihasilkan AI menurut hukum Indonesia dan Amerika Serikat.',
        methodAndData:
          'Penelitian hukum normatif dengan pendekatan konseptual, perundang-undangan, analitis, dan komparatif.',
        mainFindings:
          'Gambar berbasis AI dapat dilindungi hak cipta hanya sejauh terdapat manusia sebagai subjek hukum yang mengarahkan dan mengendalikan alat tersebut, karena AI tidak memiliki kepribadian hukum maupun hak moral.',
        recommendedChapters: ['Tinjauan Pustaka', 'Pembahasan'],
      },
      citations: {
        apa7: 'Raharja, M. D. D., Sadnyini, I. A., & Angelo, M. (2024). Copyright regulation for AI-generated images: Legal approaches in Indonesia and the United States. SASI, 30(4), 355–368. https://doi.org/10.47268/sasi.v30i4.2228',
        ieee: 'M. D. D. Raharja, I. A. Sadnyini, and M. Angelo, "Copyright regulation for AI-generated images: Legal approaches in Indonesia and the United States," SASI, vol. 30, no. 4, pp. 355–368, 2024, doi: 10.47268/sasi.v30i4.2228.',
        harvard:
          'Raharja, M. D. D., Sadnyini, I. A. and Angelo, M. (2024) "Copyright regulation for AI-generated images: Legal approaches in Indonesia and the United States," SASI, 30(4), pp. 355–368. doi:10.47268/sasi.v30i4.2228.',
        chicago:
          'Raharja, Made Doni Darma Dananjaya, Ida Ayu Sadnyini, and Michael Angelo. 2024. "Copyright Regulation for AI-Generated Images: Legal Approaches in Indonesia and the United States." SASI 30 (4): 355–68. https://doi.org/10.47268/sasi.v30i4.2228.',
      },
    },
    {
      id: 'j-8',
      label: 'A',
      crossrefVerified: true,
      title: 'Does human–AI collaboration lead to more creative art? Aesthetic evaluation of human-made and AI-generated haiku poetry',
      authors: 'Hitsuwari, J., Ueda, Y., Yun, W., & Nomura, M.',
      year: '2023',
      journalInfo: 'Computers in Human Behavior, 139, 107502 (1–9)',
      doiOrUrl: 'https://doi.org/10.1016/j.chb.2022.107502',
      journalRank: 'Scopus Q1',
      score: 85.0,
      scoreBreakdown: {
        relevance: 82,
        verification: 100,
        recency: 70,
        reputation: 100,
        methodFit: 90,
      },
      scoreReason:
        'Bukti eksperimental Q1 mengenai keunggulan karya kolaborasi manusia–AI dibanding AI murni serta adanya bias audiens (algorithm aversion).',
      summary: {
        researchGoal:
          'Menguji apakah kolaborasi manusia–AI menghasilkan evaluasi estetika dan kreativitas yang lebih tinggi dibanding karya murni manusia atau murni AI.',
        methodAndData:
          'Eksperimen evaluasi estetika oleh partisipan terhadap puisi haiku buatan manusia, AI tanpa intervensi, dan AI dengan intervensi manusia.',
        mainFindings:
          'Karya kolaborasi manusia–AI memperoleh skor keindahan dan kreativitas tertinggi; partisipan kesulitan membedakan asal karya namun cenderung meremehkan karya yang dilabeli AI murni.',
        recommendedChapters: ['Tinjauan Pustaka', 'Pembahasan'],
      },
      citations: {
        apa7: 'Hitsuwari, J., Ueda, Y., Yun, W., & Nomura, M. (2023). Does human–AI collaboration lead to more creative art? Aesthetic evaluation of human-made and AI-generated haiku poetry. Computers in Human Behavior, 139, 107502. https://doi.org/10.1016/j.chb.2022.107502',
        ieee: 'J. Hitsuwari, Y. Ueda, W. Yun, and M. Nomura, "Does human–AI collaboration lead to more creative art? Aesthetic evaluation of human-made and AI-generated haiku poetry," Computers in Human Behavior, vol. 139, p. 107502, 2023, doi: 10.1016/j.chb.2022.107502.',
        harvard:
          'Hitsuwari, J. et al. (2023) "Does human–AI collaboration lead to more creative art? Aesthetic evaluation of human-made and AI-generated haiku poetry," Computers in Human Behavior, 139, p. 107502. doi:10.1016/j.chb.2022.107502.',
        chicago:
          'Hitsuwari, Jimpei, Yoshiyuki Ueda, Woojin Yun, and Michio Nomura. 2023. "Does Human–AI Collaboration Lead to More Creative Art? Aesthetic Evaluation of Human-Made and AI-Generated Haiku Poetry." Computers in Human Behavior 139: 107502. https://doi.org/10.1016/j.chb.2022.107502.',
      },
    },
    {
      id: 'j-9',
      label: 'B',
      crossrefVerified: false,
      title: 'Experimental evidence on the productivity effects of generative artificial intelligence',
      authors: 'Noy, S., & Zhang, W.',
      year: '2023',
      journalInfo: 'Science, 381(6654), 187–192',
      doiOrUrl: 'https://doi.org/10.1126/science.adh2586',
      journalRank: 'Scopus/WoS (Q1 perlu cek SJR)',
      score: 83.3,
      scoreBreakdown: {
        relevance: 84,
        verification: 75,
        recency: 70,
        reputation: 100,
        methodFit: 88,
      },
      scoreReason:
        'Rujukan eksperimen acak terkontrol before–after paling kuat untuk metrik efisiensi (waktu -40%, kualitas +18%), meski domainnya penulisan profesional.',
      summary: {
        researchGoal:
          'Mengukur dampak kausal penggunaan AI generatif (ChatGPT) terhadap efisiensi waktu dan kualitas luaran pekerja profesional.',
        methodAndData:
          'Preregistered online randomized experiment terhadap 453 profesional berpendidikan sarjana pada tugas penulisan okupasional.',
        mainFindings:
          'Waktu pengerjaan turun 40% dan kualitas luaran naik 18%; kesenjangan kinerja antarpekerja menyempit dan tingkat adopsi bertahan tinggi setelah 2 minggu hingga 2 bulan.',
        recommendedChapters: ['Latar Belakang', 'Pembahasan'],
      },
      citations: {
        apa7: 'Noy, S., & Zhang, W. (2023). Experimental evidence on the productivity effects of generative artificial intelligence. Science, 381(6654), 187–192. https://doi.org/10.1126/science.adh2586',
        ieee: 'S. Noy and W. Zhang, "Experimental evidence on the productivity effects of generative artificial intelligence," Science, vol. 381, no. 6654, pp. 187–192, 2023, doi: 10.1126/science.adh2586.',
        harvard:
          'Noy, S. and Zhang, W. (2023) "Experimental evidence on the productivity effects of generative artificial intelligence," Science, 381(6654), pp. 187–192. doi:10.1126/science.adh2586.',
        chicago:
          'Noy, Shakked, and Whitney Zhang. 2023. "Experimental Evidence on the Productivity Effects of Generative Artificial Intelligence." Science 381 (6654): 187–92. https://doi.org/10.1126/science.adh2586.',
      },
    },
    {
      id: 'j-10',
      label: 'B',
      crossrefVerified: false,
      title: 'Generative AI in Design-Related Activities: A Survey of Students and Practitioners',
      authors: 'Wardaya, M., & Gunawan, M.',
      year: '2026',
      journalInfo: 'Meraki: Journal of Creative Industries, 4(01), hal. tidak ditemukan',
      doiOrUrl: 'https://doi.org/10.24123/meraki.v4i01.9263',
      journalRank: 'SINTA 4',
      score: 83.3,
      scoreBreakdown: {
        relevance: 92,
        verification: 75,
        recency: 100,
        reputation: 65,
        methodFit: 82,
      },
      scoreReason:
        'Survei langsung konteks Indonesia (SINTA 4) yang memetakan tahap penggunaan GenAI pada alur kerja desain serta kepuasan vs kendala spesifikasi klien.',
      summary: {
        researchGoal:
          'Mengidentifikasi tahapan alur desain tempat mahasiswa dan praktisi di Indonesia memakai GenAI serta persepsi dampaknya.',
        methodAndData:
          'Survei kuantitatif deskriptif terhadap 83 responden (71,1% mahasiswa berpengalaman magang, 3,6% desainer profesional) dengan analisis distribusi frekuensi dan skala rating.',
        mainFindings:
          'AI paling banyak dipakai untuk memahami brief, referensi, dan ideation lalu turun drastis pada revisi/finalisasi; memperluas alternatif dan mempercepat tugas, namun terkendala kesesuaian spesifikasi klien.',
        recommendedChapters: ['Latar Belakang', 'Pembahasan'],
      },
      citations: {
        apa7: 'Wardaya, M., & Gunawan, M. (2026). Generative AI in design-related activities: A survey of students and practitioners. Meraki: Journal of Creative Industries, 4(01). https://doi.org/10.24123/meraki.v4i01.9263',
        ieee: 'M. Wardaya and M. Gunawan, "Generative AI in design-related activities: A survey of students and practitioners," Meraki: Journal of Creative Industries, vol. 4, no. 01, 2026, doi: 10.24123/meraki.v4i01.9263.',
        harvard:
          'Wardaya, M. and Gunawan, M. (2026) "Generative AI in design-related activities: A survey of students and practitioners," Meraki: Journal of Creative Industries, 4(01). doi:10.24123/meraki.v4i01.9263.',
        chicago:
          'Wardaya, Marina, and Marsha Gunawan. 2026. "Generative AI in Design-Related Activities: A Survey of Students and Practitioners." Meraki: Journal of Creative Industries 4 (01). https://doi.org/10.24123/meraki.v4i01.9263.',
      },
      uncertaintyNote: 'Rentang halaman tidak terindeks pada metadata ringkasan; perlu dicek di PDF asli.',
    },
    {
      id: 'j-11',
      label: 'A',
      crossrefVerified: true,
      title:
        'Kecerdasan Buatan dan Seni dalam Perspektif Mahasiswa Pendidikan Seni Rupa: Media Kreatif atau Akhir Orisinalitas?',
      authors: 'Padilah, S. M., Yovinda, K., Muazah, N. R., Yasin, M. L., & Shiddiq, M. H. A.',
      year: '2026',
      journalInfo: 'Segara Widya: Jurnal Penelitian Seni, 14(1), 23–30',
      doiOrUrl: 'https://doi.org/10.31091/sw.v14i1.3677',
      journalRank: 'SINTA 5',
      score: 83.0,
      scoreBreakdown: {
        relevance: 85,
        verification: 100,
        recency: 100,
        reputation: 55,
        methodFit: 80,
      },
      scoreReason:
        'Artikel Indonesia mutakhir (2026, Label A) yang mengukur persepsi efisiensi, orisinalitas, etika, dan hak cipta pada kreator muda.',
      summary: {
        researchGoal:
          'Menganalisis persepsi mahasiswa seni rupa di Indonesia terhadap AI sebagai media kolaborasi kreatif versus ancaman orisinalitas dan HKI.',
        methodAndData:
          'Survei kuantitatif deskriptif analitik dengan kuesioner skala Likert terhadap 53 mahasiswa Pendidikan Seni Rupa.',
        mainFindings:
          'Kesadaran etika dan hukum tergolong tinggi sedangkan persepsi orisinalitas dan inklusivitas berada di kategori sedang; AI dinilai efisien untuk eksplorasi visual selama dibingkai prinsip etis dan regulasi.',
        recommendedChapters: ['Latar Belakang', 'Pembahasan'],
      },
      citations: {
        apa7: 'Padilah, S. M., Yovinda, K., Muazah, N. R., Yasin, M. L., & Shiddiq, M. H. A. (2026). Kecerdasan buatan dan seni dalam perspektif mahasiswa pendidikan seni rupa: Media kreatif atau akhir orisinalitas? Segara Widya: Jurnal Penelitian Seni, 14(1), 23–30. https://doi.org/10.31091/sw.v14i1.3677',
        ieee: 'S. M. Padilah et al., "Kecerdasan buatan dan seni dalam perspektif mahasiswa pendidikan seni rupa: Media kreatif atau akhir orisinalitas?," Segara Widya: Jurnal Penelitian Seni, vol. 14, no. 1, pp. 23–30, 2026, doi: 10.31091/sw.v14i1.3677.',
        harvard:
          'Padilah, S. M. et al. (2026) "Kecerdasan buatan dan seni dalam perspektif mahasiswa pendidikan seni rupa: Media kreatif atau akhir orisinalitas?," Segara Widya: Jurnal Penelitian Seni, 14(1), pp. 23–30. doi:10.31091/sw.v14i1.3677.',
        chicago:
          'Padilah, Siti Masna, Keizatalita Yovinda, Nisrina Rayya Muazah, Muhammad Luthfi Yasin, and Muhammad Hilmi Azhar Shiddiq. 2026. "Kecerdasan Buatan dan Seni dalam Perspektif Mahasiswa Pendidikan Seni Rupa: Media Kreatif atau Akhir Orisinalitas?" Segara Widya: Jurnal Penelitian Seni 14 (1): 23–30. https://doi.org/10.31091/sw.v14i1.3677.',
      },
    },
    {
      id: 'j-12',
      label: 'B',
      crossrefVerified: false,
      title:
        'Dampak Produksi Desain Grafis Pada Penggunaan Teknologi Artificial Intelligence (AI) Dengan Menggunakan Grounded Theory',
      authors: 'Alam, T. Z., & Haikal, J.',
      year: '2024',
      journalInfo: 'Jurnal Seni Nasional Cikini (JSNC), 10(1), 15–(hal. akhir tidak ditemukan)',
      doiOrUrl: 'https://doi.org/10.52969/jsnc.v10i1.265',
      journalRank: 'SINTA 4',
      score: 80.3,
      scoreBreakdown: {
        relevance: 88,
        verification: 75,
        recency: 85,
        reputation: 65,
        methodFit: 72,
      },
      scoreReason:
        'Studi kualitatif Grounded Theory di Indonesia mengenai dampak AI terhadap efisiensi produksi desain grafis, penurunan nilai jasa, dan plagiarisme.',
      summary: {
        researchGoal:
          'Mengenali dampak positif dan negatif penggunaan AI dalam produksi desain grafis bagi desainer, agensi, dan regulator.',
        methodAndData:
          'Pendekatan kualitatif Grounded Theory (open, axial, selective coding) melalui wawancara dan studi pustaka.',
        mainFindings:
          'AI membuat kerja desain lebih efisien dan praktis, namun menimbulkan risiko penurunan kualitas karya, penurunan nilai jasa desain, dan plagiarisme sehingga harus diseimbangkan dengan kreativitas orisinal manusia.',
        recommendedChapters: ['Latar Belakang', 'Tinjauan Pustaka', 'Pembahasan'],
      },
      citations: {
        apa7: 'Alam, T. Z., & Haikal, J. (2024). Dampak produksi desain grafis pada penggunaan teknologi Artificial Intelligence (AI) dengan menggunakan grounded theory. Jurnal Seni Nasional Cikini (JSNC), 10(1), 15. https://doi.org/10.52969/jsnc.v10i1.265',
        ieee: 'T. Z. Alam and J. Haikal, "Dampak produksi desain grafis pada penggunaan teknologi Artificial Intelligence (AI) dengan menggunakan grounded theory," Jurnal Seni Nasional Cikini (JSNC), vol. 10, no. 1, p. 15, 2024, doi: 10.52969/jsnc.v10i1.265.',
        harvard:
          'Alam, T. Z. and Haikal, J. (2024) "Dampak produksi desain grafis pada penggunaan teknologi Artificial Intelligence (AI) dengan menggunakan grounded theory," Jurnal Seni Nasional Cikini (JSNC), 10(1), p. 15. doi:10.52969/jsnc.v10i1.265.',
        chicago:
          'Alam, Taris Zakira, and Jerry Haikal. 2024. "Dampak Produksi Desain Grafis Pada Penggunaan Teknologi Artificial Intelligence (AI) Dengan Menggunakan Grounded Theory." Jurnal Seni Nasional Cikini (JSNC) 10 (1): 15. https://doi.org/10.52969/jsnc.v10i1.265.',
      },
      uncertaintyNote: 'Halaman akhir artikel tidak tercantum di ringkasan indeks; verifikasi di portal OJS IKJ.',
    },
  ],
  researchGaps: [
    {
      title: 'Kesenjangan Responden Profesional Lokal vs Mahasiswa',
      description:
        'Survei konteks Indonesia masih didominasi mahasiswa (mis. Wardaya & Gunawan, 2026 hanya melibatkan 3,6% desainer profesional; Padilah et al., 2026 meneliti mahasiswa seni rupa).',
      howToFill:
        'Skripsi dapat menargetkan sampel desainer profesional di agensi kreatif atau studio desain lokal di Indonesia untuk mengukur dampak alur kerja komersial secara nyata.',
    },
    {
      title: 'Analisis Level Tim Kolaboratif vs Level Individu',
      description:
        'Model sosio-teknis terbaru (Zhang et al., 2026) baru memodelkan efikasi kreatif pada level individu, belum memotret dinamika lintas peran dalam satu tim desain.',
      howToFill:
        'Meneliti pembagian peran antara Art Director, Ilustrator, dan Desainer UI/Layout ketika berkolaborasi dengan AI dalam proyek bersama.',
    },
    {
      title: 'Minimnya Eksperimen Before–After Khusus Desain Visual Komersial',
      description:
        'Bukti eksperimen kausal efisiensi -40% waktu (Noy & Zhang, 2023) diukur pada tugas penulisan bisnis, bukan pada siklus revisi desain grafis dan konsistensi identitas merek.',
      howToFill:
        'Merancang kuasi-eksperimen perbandingan alur kerja sebelum dan sesudah integrasi AI (mis. pembuatan moodboard hingga aset final) dengan metrik waktu revisi dan skor evaluasi klien.',
    },
    {
      title: 'Keterputusan antara Alur Kerja Studio dan Kepatuhan Hak Cipta',
      description:
        'Riset hukum HKI (Raharja et al., 2024) dan survei etika seniman (Lovato et al., 2024) berjalan terpisah dari riset manajemen alur kerja desain.',
      howToFill:
        'Menguji kerangka operasional alur kerja kreatif berbasis AI yang memasukkan dokumentasi jejak kepenulisan manusia (human authorship) sebagai mitigasi hukum.',
    },
  ],
  honestyNotes: [
    'Seluruh temuan pada tabel dan ringkasan disarikan dari abstrak dan metadata resmi yang terverifikasi pada basis data web; naskah lengkap (full-text PDF) perlu diunduh dan dibaca langsung sebelum pengutipan mendalam di Bab 2 dan Bab 4.',
    'Alam & Haikal (2024) mencantumkan halaman awal 15 namun halaman akhir tidak ditemukan pada indeks; Wardaya & Gunawan (2026) belum mencantumkan nomor halaman pada metadata daring.',
    'Peringkat Scopus Q1 pada Science (Noy & Zhang, 2023) perlu dicek ulang pada portal SJR resmi bila kampus mewajibkan lampiran tangkapan layar kuartil terbaru.',
    'Perbandingan fitur spesifik antara Midjourney dan Adobe Firefly pada draf analisis merupakan sintesis lintas laporan praktik desain dan studi adopsi; bukan hasil satu uji eksperimental head-to-head tunggal.',
  ],
  groundingSources: [
    { title: 'PNAS Nexus — Zhou & Lee (2024) via NIH PMC', uri: 'https://doi.org/10.1093/pnasnexus/pgae052' },
    { title: 'PNAS Nexus — Hosanagar & Ahn (2026)', uri: 'https://doi.org/10.1093/pnasnexus/pgag353' },
    { title: 'AI & SOCIETY — Tsao et al. (2025)', uri: 'https://doi.org/10.1007/s00146-025-02667-2' },
    { title: 'Heliyon — Li et al. (2024)', uri: 'https://doi.org/10.1016/j.heliyon.2024.e40037' },
    { title: 'MDPI Systems — Zhang et al. (2026)', uri: 'https://doi.org/10.3390/systems14091150' },
    { title: 'AAAI/ACM AIES — Lovato et al. (2024)', uri: 'https://doi.org/10.1609/aies.v7i1.31691' },
    { title: 'Jurnal SASI Unpatti — Raharja et al. (2024)', uri: 'https://doi.org/10.47268/sasi.v30i4.2228' },
    { title: 'Computers in Human Behavior — Hitsuwari et al. (2023)', uri: 'https://doi.org/10.1016/j.chb.2022.107502' },
    { title: 'Science — Noy & Zhang (2023)', uri: 'https://doi.org/10.1126/science.adh2586' },
    { title: 'Meraki Ubaya — Wardaya & Gunawan (2026)', uri: 'https://doi.org/10.24123/meraki.v4i01.9263' },
    { title: 'Segara Widya ISI Bali — Padilah et al. (2026)', uri: 'https://doi.org/10.31091/sw.v14i1.3677' },
    { title: 'JSNC IKJ — Alam & Haikal (2024)', uri: 'https://doi.org/10.52969/jsnc.v10i1.265' },
  ],
};

export const CREATIVE_AI_PRESET_DRAFT: ThesisDraftReport = {
  topic:
    'Pengaruh Kecerdasan Buatan Generatif terhadap Efisiensi Kerja, Kreativitas Kolaboratif, Otentisitas Karya, dan Etika Hak Cipta di Industri Kreatif',
  generatedAt: '2026-12-05T03:35:00.000Z',
  disclaimer:
    'Draf ini disusun secara ketat hanya menggunakan temuan abstrak dan metadata dari 12 literatur terverifikasi (Label A & B) tanpa menambahkan angka atau referensi di luar data terverifikasi.',
  sections: [
    {
      id: 'sec-1',
      title: '1. Efisiensi Kerja, Otomatisasi Tugas Rutin, & Perbandingan Sebelum–Sesudah AI',
      subtitle: 'Bukti Empiris Produktivitas dan Distribusi Tahap Kerja',
      content:
        'Adopsi kecerdasan buatan generatif merestrukturisasi alur kerja industri kreatif melalui otomatisasi tugas teknis yang bersifat repetitif. Sintesis kritis 33 penelitian oleh Li et al. (2024) mengidentifikasi paradigma AI-Driven Design Automation and Generation (AIDAG) dan AI-Assisted Graphic Design and Image Processing (AGDIP) yang mengambil alih pekerjaan rutin seperti penghapusan latar belakang, pengolahan citra awal, dan variasi tata letak.\n\nSecara empiris, perbandingan kinerja sebelum dan sesudah penggunaan AI menunjukkan lonjakan efisiensi yang terukur. Dalam eksperimen acak terkontrol terhadap 453 profesional, Noy dan Zhang (2023) mencatat penurunan waktu pengerjaan tugas rata-rata sebesar 40% disertai kenaikan kualitas luaran sebesar 18%. Pada ranah seni visual daring, studi longitudinal Zhou dan Lee (2024) membuktikan bahwa penggunaan alat text-to-image (Midjourney, Stable Diffusion, DALL-E) meningkatkan produktivitas kreator sebesar 25% dan apresiasi audiens (favorites per view) sebesar 50%. Namun, survei terhadap 83 praktisi dan mahasiswa desain di Indonesia oleh Wardaya dan Gunawan (2026) menegaskan bahwa efisiensi tertinggi terjadi pada tahap hulu (pemahaman brief, referensi, dan ideation), lalu menurun saat revisi teknis dan penyesuaian spesifikasi klien yang presisi.',
      citedRefs: [
        'Li et al. (2024)',
        'Noy & Zhang (2023)',
        'Zhou & Lee (2024)',
        'Wardaya & Gunawan (2026)',
      ],
    },
    {
      id: 'sec-2',
      title: '2. Kreativitas Kolaboratif & Studi Kasus Kolaborasi Manusia–AI',
      subtitle: 'Dari Generative Synesthesia hingga Pembagian Kendali Tim',
      content:
        'Di lingkungan tim desain, AI berperan sebagai mitra kolaboratif yang memperluas ruang eksplorasi ide, namun dampaknya sangat bergantung pada arsitektur kolaborasi. Zhou dan Lee (2024) memperkenalkan konsep "generative synesthesia", yaitu perpaduan harmonis antara eksplorasi konseptual manusia (perumusan prompt, kurasi estetika) dan eksploitasi teknis AI untuk menghasilkan variasi visual bernilai tinggi.\n\nLebih jauh, eksperimen oleh Hosanagar dan Ahn (2026) membuktikan bahwa model Human Confirmation—di mana AI memimpin seluruh proses dan manusia hanya menyetujui atau menolak—justru menurunkan kualitas, kepuasan kerja, dan keragaman kreatif. Sebaliknya, keterlibatan aktif manusia pada fase praproduksi menjaga kepuasan dan keragaman tanpa menambah waktu penyelesaian. Temuan ini diperkuat oleh survei 461 desainer profesional oleh Zhang et al. (2026) yang menunjukkan bahwa rasa kendali (Perceived Control) dan kolaborasi (Perceived Collaboration) meningkatkan creative self-efficacy desainer, terutama bila alat AI menawarkan kustomisasi dan keterjelasan (explainability). Eksperimen Hitsuwari et al. (2023) juga mengonfirmasi bahwa karya kolaborasi manusia–AI meraih penilaian keindahan dan kreativitas tertinggi dibanding AI murni.',
      citedRefs: [
        'Zhou & Lee (2024)',
        'Hosanagar & Ahn (2026)',
        'Zhang et al. (2026)',
        'Hitsuwari et al. (2023)',
      ],
    },
    {
      id: 'sec-3',
      title: '3. Studi Kasus Alat Desain AI (Midjourney vs. Adobe Firefly) & Kepuasan Desainer',
      subtitle: 'Dilema Antara Eksplorasi Serendipitas dan Kendali Produksi',
      content:
        'Evaluasi alat desain generatif dalam literatur memperlihatkan pembagian peran fungsional antara platform berbasis eksplorasi seperti Midjourney dan alat terintegrasi seperti Adobe Firefly. Midjourney unggul dalam menghasilkan arah estetika divergen dan moodboarding pada tahap awal (Zhou & Lee, 2024), sedangkan alat yang terintegrasi ke perangkat lunak produksi profesional mendukung kendali granular dan kepastian lisensi data latih komersial.\n\nDari sisi kepuasan kerja, survei Wardaya dan Gunawan (2026) menunjukkan bahwa desainer puas terhadap kemampuan AI memperluas alternatif visual dan mempercepat tugas awal, tetapi mengalami friksi saat menyelaraskan luaran dengan ekspektasi klien. Sementara itu, survei Padilah et al. (2026) terhadap 53 mahasiswa seni rupa di Indonesia menemukan bahwa kesadaran etika dan hukum tergolong tinggi, namun keyakinan terhadap terjaganya orisinalitas masih berada pada kategori sedang—menandakan kebutuhan integrasi alat yang tetap menjaga kendali penuh di tangan kreator.',
      citedRefs: ['Zhou & Lee (2024)', 'Wardaya & Gunawan (2026)', 'Padilah et al. (2026)'],
    },
    {
      id: 'sec-4',
      title: '4. Dampak Jangka Panjang terhadap Peran Desainer & Otentisitas Karya Seni',
      subtitle: 'Pergeseran ke Peran Kurator dan Risiko Homogenisasi Visual',
      content:
        'Dalam jangka panjang, peran desainer bergeser dari eksekutor teknis menuju kurator visual, pengarah artistik, dan mediator etis (Tsao et al., 2025). Tantangan utamanya terletak pada pelestarian otentisitas di tengah kemudahan produksi massal. Studi Zhou dan Lee (2024) menemukan bahwa meski kebaruan konsep puncak meningkat, kebaruan visual rata-rata di tingkat piksel justru menurun setelah adopsi AI—mengindikasikan kecenderungan homogenisasi gaya visual.\n\nDi konteks Indonesia, penelitian Grounded Theory oleh Alam dan Haikal (2024) mengungkapkan kekhawatiran praktisi desain grafis bahwa ketergantungan pada AI dapat menurunkan kualitas standar karya, menekan nilai ekonomi jasa desain, serta memicu risiko plagiarisme. Di sisi persepsi penikmat karya, Hitsuwari et al. (2023) mencatat fenomena algorithm aversion, yakni kecenderungan audiens menilai lebih rendah karya yang diketahui dibuat oleh AI tanpa sentuhan emosional dan kultural manusia.',
      citedRefs: [
        'Tsao et al. (2025)',
        'Zhou & Lee (2024)',
        'Alam & Haikal (2024)',
        'Hitsuwari et al. (2023)',
      ],
    },
    {
      id: 'sec-5',
      title: '5. Etika Hak Cipta Desain Digital & Strategi Mitigasi Praktisi',
      subtitle: 'Transparansi Dataset Pelatihan dan Kepenulisan Manusia (Human Authorship)',
      content:
        'Persoalan etika dan hukum hak cipta mencakup fase input (data latih) dan fase output (status kepemilikan). Survei Lovato et al. (2024) terhadap 459 seniman menunjukkan tuntutan kuat agar pengembang AI membuka transparansi karya berhak cipta dalam dataset pelatihan dan menghentikan praktik scraping tanpa izin atau kompensasi, mengingat lebih dari 60% responden memandang AI mengancam stabilitas ekonomi pekerja seni.\n\nPada aspek kepemilikan hukum di Indonesia dan Amerika Serikat, kajian normatif-komparatif Raharja et al. (2024) menyimpulkan bahwa gambar berbantuan AI hanya dapat memperoleh perlindungan hak cipta apabila terdapat keterlibatan kreatif subjek hukum manusia yang mengarahkan alat tersebut, karena AI tidak memiliki kepribadian hukum maupun hak moral. Oleh sebab itu, strategi mitigasi bagi praktisi meliputi: (1) memilih model AI berlisensi bersih untuk proyek komersial, (2) melakukan transformasi substansial secara manual pada tipografi, komposisi, dan vektor agar unsur human authorship terpenuhi, serta (3) mendokumentasikan riwayat sketsa, prompt log, dan file kerja berlapis sebagai bukti proses kreatif.',
      citedRefs: ['Lovato et al. (2024)', 'Raharja et al. (2024)'],
    },
    {
      id: 'sec-6',
      title: '6. Panduan Praktis Alur Kerja Etis & Kesimpulan Masa Depan Kolaborasi Kreatif',
      subtitle: 'Menuju Ekosistem Desain Berkelanjutan dan Bertanggung Jawab',
      content:
        'Implementasi alur kerja kreatif berbasis AI yang etis dapat dirumuskan dalam lima langkah operasional berdasarkan temuan Hosanagar dan Ahn (2026), Zhang et al. (2026), dan Tsao et al. (2025): (1) penyusunan creative brief dan konseptualisasi awal secara mandiri oleh tim manusia; (2) eksplorasi moodboard dan alternatif visual terkontrol menggunakan AI; (3) kurasi kritis untuk menyaring homogenitas dan potensi bias/kemiripan karya pihak lain; (4) rekonstruksi dan finalisasi manual agar sesuai identitas merek dan kedalaman emosional; serta (5) keterbukaan kontrak kepada klien mengenai penggunaan alat bantu AI.\n\nKesimpulannya, masa depan industri kreatif global bukanlah penggantian desainer oleh algoritma, melainkan kolaborasi sosio-teknis yang berkelanjutan dan bertanggung jawab. Peningkatan efisiensi hingga puluhan persen hanya akan menghasilkan nilai artistik dan ekonomi jangka panjang apabila manusia tetap memegang kendali konseptual, menjaga otentisitas kultural, serta menegakkan transparansi dan keadilan hak cipta di setiap tahapan berkarya.',
      citedRefs: [
        'Hosanagar & Ahn (2026)',
        'Zhang et al. (2026)',
        'Tsao et al. (2025)',
        'Raharja et al. (2024)',
      ],
    },
  ],
};
