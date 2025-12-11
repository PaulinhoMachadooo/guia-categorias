import { Comercio, Categoria } from "../types";

export const categorias: Categoria[] = [
  {
    id: "academia",
    nome: "Academia",
  },
  {
    id: "açougue",
    nome: "Açougue",
  },
  {
    id: "agua e gas",
    nome: "Água e Gás",
  },
  {
    id: "alarme e seguranca",
    nome: "Alarme e Segurança",
  },
  {
    id: "aluguel de equipamentos",
    nome: "Aluguel de Equipamentos",
  },
   {
    id: "alvara e licenças",
    nome: "Alvará e Licenças",
  },
  {
    id: "artigos de festa",
    nome: "Artigos de Festa",
  },
  {
    id: "assistencia tecnica",
    nome: "Assistência Técnica",
  },
  {
    id: "auto eletrica",
    nome: "Auto Elétrica",
  },
  {
    id: "auto escola",
    nome: "Auto Escola",
  },
  {
    id: "auto pecas",
    nome: "Auto Peças",
  },
   {
    id: "banho e tosa",
    nome: "Banho e Tosa",
  },
  {
    id: "barbearia",
    nome: "Barbearia",
  },
  {
    id: "bebidas",
    nome: "Bebidas",
  },
  {
    id: "beleza e estetica",
    nome: "Beleza e Estética",
  },
  {
    id: "borracharia",
    nome: "Borracharia",
  },
  {
    id: "cartorio",
    nome: "Cartório",
  },
  {
    id: "chaveiro",
    nome: "Chaveiro",
  },
  {
    id: "clinica e laboratorio",
    nome: "Clínica e Laboratório",
  },
  {
    id: "clinica veterinaria",
    nome: "Clínica Veterinária",
  },
  {
    id: "comida",
    nome: "Comida",
  },
  {
    id: "doces e salgados",
    nome: "Doces e Salgados",
  },
  {
    id: "imobiliaria",
    nome: "Imobiliária",
  },
  {
    id: "material de construcao",
    nome: "Material de Construção",
  },
  {
    id: "moveis e decoracao",
    nome: "Móveis e Decoração",
  },
  {
    id: "padaria",
    nome: "Padaria",
  },
  {
    id: "pet shop",
    nome: "Pet Shop",
  },
  {
    id: "piscina e jardim",
    nome: "Piscina e Jardim",
  },
  {
    id: "pizzaria",
    nome: "Pizzaria",
  },
  {
    id: "posto de combustivel",
    nome: "Posto de Combustível",
  },
  {
    id: "restaurante",
    nome: "Restaurante",
  },
  {
    id: "tapeçaria",
    nome: "Tapeçaria",
  },
];

export const comercios: Comercio[] = [
  // alimentação
  {
    id: "pizzaria-surreal",
    nome: "Pizzaria Surreal",
    categoria: "pizzaria",
    descricao:
      "Pizzaria com ingredientes frescos e sabores surreal. Ambiente aconchegante e familiar.",
    endereco: "Rua Newton Prado, 535 - Centro",
    telefone: "(15) 99655-2341",
    horarios: "Seg-Ter: 19h às 23h,\nQua: Fechado,\nQui-Dom: 19h às 23h",
    avaliacao: 4.8,
    totalAvaliacoes: 247,
    imagem:
      "https://lh3.googleusercontent.com/pw/AP1GczOCZd4wCGau0xNcS40wSShDDnlomtBex3xVv_ChSUdBUiylzjb40Nes6-WrcSMrBMGgkw8x-i6nsKZ9bGhMTCEbBJDxWyPZbuvQqLMhpAETjCOq8r1TxjC1jrGB-RhKTulheYSxBSdYiYsRcKFu13KW=w640-h640-s-no-gm?authuser=4",
    galeria: [
      "https://lh3.googleusercontent.com/pw/AP1GczMOeiDqyyh2REp8osYzItris4SbONALDgyQlTfGcvUrfp3DyXEQp-0Hp3UVV_3ZJVmxOOlRUgr8hzwpMsLP9sysgVoAPaF_3Abqt2Syp2OumKGuYOMM6bex1jKBhkRAYj0TuzPdWH_b5HjqJLD2Tfw-=w1080-h608-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczNHhIjLrohNvOIWaKiqdl8NFdqmehQIqa6_bh1iV9H-EdlaqvNo2dgOV0ialTP_e5T0_Ad4xiCo3VzbPR31B6HnmS935vzQxO1QJNEknzgz8md6KkVeqEqYmg9HtaQfpu04d2WyYMbVMfHphJwgO6Ae=w912-h912-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczMXHo3GhhZrRg4oP8HBN17bbCJaxcbMN-zj103lI7y929iaeAQpZxf3G1_OEulL1Ww01TGwvlprFh6CmpZiw6lqThF7HvkIM42th6nNPJlOrMWgXXctI9V6IYlz0J3APrrtAn0xz6IzxEmaCQTMjuey=w858-h524-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczOEMz2UsoPifSgxg0kDV3gea3QeDZKLav2fbmlZnRtg0t4lKTIrq7mIu_TOrvreXBB7KG7aOb6JJdOncPbLH9d3mur2Ta_CbEPTX7MdOgWfwOAJb5_Z8o34CyHjzqhDi1XL8DFkwk_g5mXh_lXlMM9_=w858-h644-s-no-gm?authuser=4",
    ],
    especialidades: [
      "Delivery",
      "Balcão",
      "Mesas e cadeiras",
      "Ambiente familiar",
      "Sabor incrível",
    ],
    facebook: "pizzariasurreal",
    instagram: "@pizzariasurreall",
    whatsapp: "15996552341",
    tipoAnuncio: "pago",
  },
  // animais - pet shop
  {
    id: "fran-pet",
    nome: "Fran Pet",
    categoria: "banho e tosa",
    descricao: "Pet shop completo com produtos e serviços para animais.",
    endereco: "Rua Agostinho Alcalá, 76 - Vila Alcalá",
    telefone: "(15) 99744-8363",
    horarios:
      "Seg-Dom: Fechado,\nTer-Sex: 08:00 às 18:00,\nSáb: 08:00 às 13:00",
    avaliacao: 4.8,
    totalAvaliacoes: 247,
    imagem:
      "https://lh3.googleusercontent.com/pw/AP1GczOX36mhhITU64y4-NO2gUtwja4CrXnLKo8eOV9cd4mPnLKJ52wXx4DhSq0s0v9STDm7e8BqVsdMog2JMc1LPgQ6m78-ehvG8vuZR2aPECVFI9XfKhU4Z8mjH2FStd_UGPuYVJfOJ2j2Ww-nVumfj7uO=w1043-h501-s-no-gm?authuser=Zero",
    galeria: [
      "https://lh3.googleusercontent.com/pw/AP1GczPgjvKKzkpAKSNQ96tcml3H0dSsmBjJx7e3Nu1lhzmrx-Hh99re_3WvqB8bbAEvEEAMjciodKjKlbVeXri0rGGEl3bsOO9xze_oeJkFqnD3RjA64-GRsICXC1RPC9pO1qaBWG83syVQzMhr5DIuwFXd=w912-h912-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczOSB8JNmgZSD28ultIo7CKZ1ZmKg67VG6NYfTYyNQyKNp2Sltx2rmnVgKlUI_p6uqySVPHVyZQqDa4bIKdKBIvJUnEieeClS83nmKIa9ceJ3BgeDVp7L2LuntqiPvUoh4ptlOGE3JAUHFkyiL1x0rhl=w912-h912-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczMR_UCGeYTedIm22h3zLk5F9muyFiVEt3ZUIg-k-peD_94Yxm8sKwRdDhbkAINdxU5TML4posE8pklGeAqwoAXj6gCdUGhrCDGCLgl-sKWwYkQAmYnLIzNM49-hBmkc4S7IRJ1dm1YHmXp_nBDBmvA5=w912-h912-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczO6suIB-cjdXMR_v9vJY1FHiDe-2TWjrKICnLq13CVfDqmTCvZgeZNRGIJDYF3i1C50Wyi7mUKlGckgYExKKVcMlR3tPxlw8AwZ6fPX9PE-fyLUnCKaMwZNCRuq7YwOe_U65d_pIWmXZGy7EZ2g8IBo=w912-h912-s-no-gm?authuser=4",
    ],
    especialidades: [
      "Banho",
      "Tosa",
      "Higiene",
      "Corte de unhas",
      "Hidratação",
    ],
    facebook: "Fran-Pet-61553915347534/?locale=pt_BR",
    instagram: "@franpet.banhoetosa",
    whatsapp: "15997448363",
    tipoAnuncio: "pago",
  },
  // serviços - extintores
  {
    id: "md-extintores",
    nome: "MD Extintores",
    categoria: "alvara e licenças",
    descricao: "A primeira de Porto Feliz, especializada em extintores.",
    endereco: "Rua Armando de Salles Oliveira, 130 - Vila Progresso",
    telefone: "(15) 99747-7510",
    horarios: "Seg-Sex: 08:00 às 17:00,\nSáb-Dom: Fechado",
    avaliacao: 4.8,
    totalAvaliacoes: 247,
    imagem:
      "https://lh3.googleusercontent.com/pw/AP1GczPcObF90eg-q0lV1N3yniWISCoF7fw7PVqDDXAkBiamuUsR0mIg5tMigxtrauH4qovt86KV9mvFM1ThuErJits01IRF-V-7TVuK982GXwLY3ie2jHYHqByKLatfvWAnNub8lfquB_m83r0GRjhAUzIM=w684-h912-s-no-gm?authuser=4",
    galeria: [
      "https://lh3.googleusercontent.com/pw/AP1GczMekeYTSi263NVJnsv0ZiOEGcknt63G-aP2l6IKcRYOpSTtr_fC-g9dwgvlQTJVF8YLijRaO_qQaqPRNFvHsLqRpZ8UUGouD-P19BJTFw7cvFcArqLG9dNnhsdVxVO4a_Fd80N9fZ0FQKvBTqWkP1HD=w648-h540-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczNvsE23vidGi1aiDgQoa5nBQbqARgAujCcqjCL5kdJrYdlswyG6R6nj-FD1-1PbHkY_Wb-wLbOByVZOuf1Qqo31tbjfjp5IZcCerzA2TbnQGhZe4hFV0ufuszXKh_qT6mi3-JouPKb6XPX71eMVOlDF=w720-h722-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczPNZ99m4gOnKoGrtpPpKj5WU9OxOsyvOj2ZXVs2f2YgfDMVoB9wf7LRoHTf-oAqvpzH6pOkoBgL_xbGoUVpqeLzysMq9vRW_YHU6QNDghDkhLSujYook62vTb-of3YHjDPSnXWQledOfw5eN65osWK2=w720-h768-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczNpG3bZSaXWlqb3bkBRathsrBdvTBvnxCCRYy9LDb3EaFLAf-lTX3G1j0R3g3rXrIeyMQd_-O7grF9yxENdpVyD5vET6tQMFAjKipWchQ0vrYelZqChnA-KAnkc8nML5zDOM_enI9oUzTvwwO1s3Nzv=w405-h709-s-no-gm?authuser=4",
    ],
    especialidades: [
      "Manutenção",
      "Recarga",
      "Venda",
      "Sinalização",
      "EPIs",
      "Treinamentos",
      "Alvará do Bombeiro",
    ],
    instagram: "@mdextintores",
    facebook: "/md.extintores.2025",
    whatsapp: "15997477510",
    tipoAnuncio: "pago",
  },
  {
    id: "jz-embelezamento-automotivo",
    nome: "JZ Embelezamento Automotivo",
    categoria: "servicos",
    descricao: "Excelência em serviços de Limpeza e Higiene.",
    endereco: "Rua Newton Prado, Centro",
    telefone: "(15) 99850-1620",
    horarios: "Seg-Sex: 08:00 às 17:00,\nSáb-Dom:Fechado",
    avaliacao: 1.8,
    totalAvaliacoes: 247,
    imagem:
      "https://lh3.googleusercontent.com/pw/AP1GczO3fvZ8FYPTT1TdjcDpGMWBEu1oQ53-Ew9YoeLkH2NY3a_18Hj6Cbj5tSPOpVxsyBNA1viyaFU7BoUXSf1rdpu54FZiIoh1toTDbsOC0Dsv9WdoAvtPobRnL8GofgnF4ZtcYdjkpeJi6Qs25C126RKB=w905-h905-s-no-gm?authuser=4",
    galeria: [
      "https://lh3.googleusercontent.com/pw/AP1GczMKwXb6LwyVTVQCOjemRu7MoAUcrZf6PvtN8A-RimcidhyxA_xwMiRkb2NBlbSt6nJ20hqOAbi-ea1zYi1kxNyMcFb1QO4rATBhsDqn0vU2TMWlUYbB6_FmfJmcYHp5ltfR1mL6lIBDOFnF4OO9Prl1=w905-h905-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczMkdmi0Sc_YSf1MJliNTNrKr8GYUp-WHTGFmvKGMs22lr8gwlXTAeyaVgM1iEYuIqpav8GvZvLWkpw4TOrAE2797zZF3IU72PPUXeWTnT8E-IupICRlhHZORhJ8GUSkOIuo_WpNLcpr1Rbxm-_glqJx=w905-h905-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczMvxusU6Jucai_fKyOVINbOqK28XZY5joWagqG3CEFFNHtvbahtd4VxmIPl3ZggFlJTpMgQwUIk4i6L_1eTt020oYqbd0Rlg8biM9PhOdNnwUv1Q2sWNHv3jkJznvIFgo9Pz31MGU_pd8ovxzikyqd-=w679-h905-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczM6qrPiipLyCKwx-02M0_BsB2MBOC9Q61wHMXVDjxFzsNVxdecswiSV94JzUBCfQIMIkdRX4Ukr1vThw9AO0h_2KmyXVqrKfSDmroLBY7Etm7KStCivMdrPIUTSfRW72CBUKCUXyAat1cq10auxx1w2=w905-h905-s-no-gm?authuser=4",
    ],
    especialidades: [
      "Lava Rápido",
      "Limpeza Simples",
      "Limpeza Completa",
      "Higienização Interna",
      "Lavagem Técnica do Motor",
      "Revitalização da Pintura",
      "Cristalização",
      "Vitrificação",
      "Revitalização do Couro",
    ],
    //instagram: "@mdextintores",
    facebook: "/jzdetailer",
    whatsapp: "15998501620",
    tipoAnuncio: "pago",
  },
  {
    id: "fonseca-projetos",
    nome: "Fonseca Projetos",
    categoria: "alvara e licenças",
    descricao: "Segurança e Conformidade Profissional.",
    endereco: "",
    telefone: "(15) 99115-6870",
    horarios: "Seg-Sex: 24h ,\nSáb: 08:00 às 17:00,\nDom: Fechado",
    avaliacao: 4.9,
    totalAvaliacoes: 300,
    imagem:
      "https://lh3.googleusercontent.com/pw/AP1GczO5n7KjMOIGJu4fzqlUSsJwgrkRCv7jhMqNr3ZsDeVkAgYnnOs4Bz3VaHkF7EJtlZ64f_tK9te354VBgw_I1QwncHnscXnIE6zpfBT2B5STnHjewrECUNplouWnyBBvyvwOJ7efrlPQvDZP_33EDllm=w1024-h674-s-no-gm?authuser=4",

    galeria: [
      "https://lh3.googleusercontent.com/pw/AP1GczPsoWfwwWl6avWT3tyKHy4khlpbO3GZrk1et0kYV2QQ335vQ7MSTWp77TAmcy6mNpZ21WZ4TvDlCIi7M4FFVzZIoBUt_v5NiiAC3UyPz3RrA1jXbR9WWmn_xCw31oio2Lyab5uHo4xLVo7ShNb2UQLS=w679-h905-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczPuSOt7dRwi2OuO0IZyYnUAqzXvO-5Ql7pvV18CnIlDVUpu_t7RFi4LK_ORu8WsrMxGqDyFjkwHMCm7SzBHp4mCCymJwYx2GZ0JQq-CjxRBIvQ_zeN0c7MCBCtNhiERUj_4brR6qRpjRs3nm8puvbwA=w1207-h905-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczNnKfxeXlhWER25nRjQfVt6e8FznWMWqtD0UZaIw4dhuXFtQOd5hKUikLGodZF92PsvOMQVD4EKvsL44QHiNz-rA76ODxlEiT9lxJIcIVVgh7_N_9Oy90cmJgBLkCdu53RmjMdsz0U4ayuHsT0m17_U=w407-h905-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczMUOZLbE4ftHd7KBtHswEemEjI2PqzIdWnkWDJ6WjVYReWlQadg7153kI6rMKU35Tnmu4v_aWz9865qSNoseVuqRUbCVwPO9Nx4NPCujqFYZzWuFcuGjts6z3UYLrjEvz7xxifmQ_as4PkrEYg4q8sA=w905-h905-s-no-gm?authuser=4",
    ],
    especialidades: [
      "AVCB",
      "CLCB",
      "SPDA",
      "CETESB",
      "PCMSO",
      "PGR",
      "LTCAT",
      "NRs",
      "Laudos Técnicos",
    ],
    instagram: "@projetos.fonseca",
    whatsapp: "159991156870",
    tipoAnuncio: "pago",
  },
  //varejo moveis planejados
  {
    id: "movepar",
    nome: "Movepar",
    categoria: "moveis e decoracao",
    descricao: "Loja de móveis e decoração com estilo.",
    endereco: "Avenida Getúlio Vargas, 271 - Bambu",
    telefone: "(15) 99713-9132",
    horarios: "Seg-Sex: 9:00 às 18:00,\nSáb: 08:00 às 12:00,\nDom: Fechado",
    avaliacao: 5.0,
    totalAvaliacoes: 500,
    imagem:
      "https://lh3.googleusercontent.com/pw/AP1GczOIYGLwrvL2kHItmfrYyqE_zXvLPSRDYA6QtunTeJIeR8aVLunKVwoql4trQGeodxle4PQ9o1kK0g9CMrb9vXe9Tt5R4DXT1Iw5kZ5R-kgf8-K59winbDVhRobqzy_bc11XuBH9J229NuQY98hN4ldf=w1080-h771-s-no-gm?authuser=4",
    galeria: [
      "https://lh3.googleusercontent.com/pw/AP1GczMQMUjKEyOVy13n4-Va5TyvENtVlBXLYanTpHJJjdvxnCott7nDn7_s2xUFsnS_0tKcxYwunP15yQET5QS-b7bLJvcp_jToZZUGdgeJNMsqvOpvN1iMImiSXACp9e0STHlL353vJIv5zEpp4OJvMf5J=w513-h912-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczOYd9o_NLAL5uO48hZgF3weUHwSopQ2SqjvAcjssjIuXUjhU0X_EcDPc3CDiDLakeYbQgu5fn2-D45Vmno_fLq3V63aThJzTqGIBEPOQKvHW5ckRJn0H3pkRha99V7sGJ12lfAa-8u4x1Rezo3RvtMh=w858-h483-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczOyzvQTLqJdNdS7C30B6gQ7i-cR_3zIdg0dZmy-R4AXbKa-dl2GCuc8HmdsnHzl3_elustgDUwNCy_2QBSu3y716TxIhzjmyIVxIMF007JNHTPnAb46c38UhhH-0mzatrpTMiYVGNM62qDdGXLEQKpE=w858-h483-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczNvruF7KeC3gZCBA_rf-tNpJ44BKRdMMaOYxQ7yOVLjgYmxpirMhMBcVndpPKF7QJiQkdoCubsMMDRjTn0tOXx4unXQVGyFVIr2b41py9DKSWqWttDLZrned-WXr1B36vRfUz7oZ_54gCTwE4v7k4Bd=w684-h912-s-no-gm?authuser=4",
    ],
    especialidades: [
      "Móveis Planejados",
      "Móveis Sob Medida",
      "Serralheria",
      "Vidros",
      "Led e iluminação",
      "Montagem e instalação",
    ],
    instagram: "@moveparportofeliz",
    facebook: "movepar.portofeliz",
    whatsapp: "15997139132",
    tipoAnuncio: "pago",
  },
  // varejo tapeçaria
  {
    id: "tapecaria-antunes",
    nome: "Antunes Tapeçaria",
    categoria: "tapeçaria",
    descricao: "Loja especializada em tapeçaria e estofados.",
    endereco: "Rua João Portela Sobrinho, 616 - Centro",
    telefone: "(15) 99758-9870",
    horarios: "Seg-Sex: 08:00 às 17:00,\nSáb: 08:00 às 12:00\nDom: Fechado",
    avaliacao: 4.8,
    totalAvaliacoes: 247,
    imagem:
      "https://lh3.googleusercontent.com/pw/AP1GczMOZbq5YaWFeOYFmJsVgr1_gttJVY_vPBp8Wq0FeC0HWzFtOvTXgouDv9dKvHD0PDeMLbZgUGvB3ZV4dFXMkcTQ6PBWuh0NM-ltquPZK9WYLK0Hrf9F1-LrNM-Z3ib8QOtWZHEJPO1x4FfBHYHS6XLl=w851-h315-s-no-gm?authuser=4",
    galeria: [
      "https://lh3.googleusercontent.com/pw/AP1GczPvR4rc7TPnRJLKJ8ihO0s7IUW1HUDdls9P-LZl0P68q2i-ytYm6rWBj6Fi3XVvZlxFZwAKR2bONv37Dn6R3V2gZeyXk1tA2v-7jH2Lr0azVoUn8rnGMVSkQ2VfEd1V5QYuFYg429xUffIoiJpCrUZC=w680-h373-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczM43Suyf_2ZSmmxvTPug4QcCZTWrT51RxBY5RoRZfF4wDqMjeKvv6rLDpS7CaCILhbd2MwmSpF5LmVBsD7gEUEcByjdxrXZeypRxVfWT28PpYcgGV6aNONmAZajH8lqe0vty-EgeED9Y3qIB2XklEqM=w680-h495-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczMAHC4ohWGr8OU2Uubf9me9B5UezDcE3tGsuIq0W8N2nj_vEEsnigWseyDl7ZOMUjxHn2FciIusbGF3vrX8FqRRgv1W_Cecs6o5G7Cz0fTDRTZuGk9nq0rkUb9ueV1tvu3fuOebUhKe6hudGbQFlWrN=w680-h471-s-no-gm?authuser=4",
      "https://lh3.googleusercontent.com/pw/AP1GczOyXSHt_Fni3GwKji1hbNoibLnR2WuF-tQusTqkSCXTpHh6FD9LESOmdbvB4p1paOnRvsRaB7xMGo1JVWs3IvFeLicM8Ly_0mO-E7AsorkGRYNMXdg-ASnCW_2Wj5StlOCZkDDhf2R79Nxyhox6dCEN=w680-h369-s-no-gm?authuser=4",
    ],
    especialidades: [
      "Reformas",
      "Vendas",
      "Qualidade",
      "Reparação de estofados",
    ],
    facebook: "marcelo.antunes.585",
    whatsapp: "15997589870",
    tipoAnuncio: "pago",
  },
  // Exemplos de anúncios gratuitos
  {
    id: "amc",
    nome: "AMC",
    categoria: "academia",
    descricao: "Academia moderna com equipamentos de última geração",
    endereco: "Av. Antônio Pires de Almeida, 811",
    telefone: "(15) 99712-4530",
    horarios: "Seg-Sex: 06:00 às 22:00,\nSáb: 06:00 às 13:00,\nDom: Fechado",
    avaliacao: 4.2,
    totalAvaliacoes: 45,
    imagem:
      "https://images.pexels.com/photos/1070946/pexels-photo-1070946.jpeg?auto=compress&cs=tinysrgb&w=800",
    tipoAnuncio: "gratuito",
  },
  {
    id: "farmacia-popular",
    nome: "Farmácia Popular",
    categoria: "saude",
    descricao: "Medicamentos e produtos de saúde",
    endereco: "Av. Principal, 456 - Centro",
    telefone: "(15) 3261-5678",
    horarios: "Seg-Sex: 08:00 às 18:00",
    avaliacao: 4.0,
    totalAvaliacoes: 32,
    imagem:
      "https://images.pexels.com/photos/305568/pexels-photo-305568.jpeg?auto=compress&cs=tinysrgb&w=800",
    tipoAnuncio: "gratuito",
  },
  {
    id: "mercadinho-do-bairro",
    nome: "Mercadinho do Bairro",
    categoria: "varejo",
    descricao: "Produtos básicos e conveniência",
    endereco: "Rua São João, 789 - Vila Progresso",
    telefone: "(15) 99123-4567",
    horarios: "Seg-Dom: 07:00 às 22:00",
    avaliacao: 3.8,
    totalAvaliacoes: 28,
    imagem:
      "https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=800",
    tipoAnuncio: "gratuito",
  },
];
