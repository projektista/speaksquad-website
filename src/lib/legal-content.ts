// GENERATED from the approved legal texts in the Obsidian Vault (08-legal/).
// Portuguese and Japanese carry the same content; the Japanese version prevails
// (stated in each document). Keep both languages in sync when editing.

export type LegalBlock =
  | { t: "p"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: { text: string; sub?: string[] }[] }
  | { t: "ol"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] };

export type LegalSection = {
  heading: string;
  blocks: LegalBlock[];
};

export type LegalContent = {
  metaTitle: string;
  metaDescription: string;
  sectionCode: string;
  sectionLabel: string;
  title: string;
  updatedLabel: string;
  updatedAt: string;
  intro: LegalBlock[];
  sections: LegalSection[];
};

export const privacyContent: Record<"pt" | "jp", LegalContent> = {
  "pt": {
    "metaTitle": "Política de Privacidade — SpeakSquad",
    "metaDescription": "Como o SpeakSquad coleta, usa e protege os dados pessoais de alunos e responsáveis.",
    "sectionCode": "05",
    "sectionLabel": "privacidade",
    "title": "Política de Privacidade",
    "updatedLabel": "Última atualização",
    "updatedAt": "13 de dezembro de 2026",
    "intro": [],
    "sections": [
      {
        "heading": "1. Quem somos",
        "blocks": [
          {
            "t": "p",
            "text": "SpeakSquad (\"nós\", \"nosso\", \"a plataforma\") é um serviço de aulas particulares de inglês ministradas através de jogos (Minecraft, Fortnite), operado por Hugo Correia (ウーゴ コヘイヤ), que mora no Japão. O endereço completo é informado a quem entrar em contato e pedir, sem demora. Contato: contact@speaksquad.co."
          },
          {
            "t": "p",
            "text": "Esta política explica quais dados coletamos, como usamos, com quem compartilhamos e quais direitos você tem sobre eles."
          }
        ]
      },
      {
        "heading": "2. Dados que coletamos",
        "blocks": [
          {
            "t": "h3",
            "text": "2.1 Dados fornecidos diretamente por você"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "Nome e e-mail (cadastro)"
              },
              {
                "text": "Se você entrar com a sua conta Google: o nome e o e-mail fornecidos pelo Google"
              },
              {
                "text": "Senha (armazenada de forma criptografada — nunca temos acesso a ela em texto puro)"
              },
              {
                "text": "Gamertag / nickname do Minecraft ou Fortnite"
              },
              {
                "text": "Nível de inglês autodeclarado e jogo de preferência"
              },
              {
                "text": "Data de nascimento do aluno (exigida para agendar a primeira aula)"
              },
              {
                "text": "Interesses e objetivo de aprender inglês, quando informados"
              },
              {
                "text": "Mensagens trocadas no chat da aula (histórico vinculado à aula específica)"
              },
              {
                "text": "Pagamento: o SpeakSquad **não coleta, não recebe e não armazena** dados de cartão de crédito (número, validade, CVV) nem dados bancários. Todo o pagamento é feito diretamente no Stripe, empresa de pagamentos usada no mundo todo e certificada no padrão de segurança PCI DSS (nível 1). Guardamos apenas o registro da compra (pacote, valor e data)"
              }
            ]
          },
          {
            "t": "h3",
            "text": "2.2 Dados coletados automaticamente"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "Dados de uso da plataforma (login, aulas agendadas, histórico de créditos)"
              },
              {
                "text": "Informações técnicas básicas (endereço IP, tipo de navegador) para fins de segurança e prevenção de fraude"
              }
            ]
          },
          {
            "t": "h3",
            "text": "2.3 O que NÃO coletamos"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "Não gravamos as aulas em vídeo ou áudio. Uma gravação só seria feita com autorização prévia e expressa dos responsáveis legais do aluno"
              },
              {
                "text": "O Zoom é um serviço de terceiros, com política de privacidade própria; o SpeakSquad não guarda áudio nem vídeo das chamadas"
              },
              {
                "text": "Não coletamos dados dentro do próprio jogo (Minecraft/Fortnite) além do gamertag informado por você"
              }
            ]
          }
        ]
      },
      {
        "heading": "3. Por que coletamos esses dados (finalidade)",
        "blocks": [
          {
            "t": "table",
            "head": [
              "Dado",
              "Finalidade"
            ],
            "rows": [
              [
                "Nome, e-mail, senha (ou os dados da conta Google, se você entrar por ela)",
                "Criar e proteger sua conta"
              ],
              [
                "Gamertag, jogo preferido",
                "Personalizar a aula e conectar você ao professor"
              ],
              [
                "Data de nascimento do aluno",
                "Adequar linguagem e abordagem pedagógica"
              ],
              [
                "Interesses e objetivo de aprender inglês",
                "Personalizar a aula"
              ],
              [
                "Dados de pagamento (via Stripe)",
                "Processar compra de créditos"
              ],
              [
                "Histórico de aulas e mensagens de chat",
                "Dar continuidade pedagógica (registro do que foi aprendido, retomada de conteúdo)"
              ],
              [
                "Dados técnicos",
                "Segurança da plataforma, prevenção de fraude"
              ],
              [
                "Mensagens enviadas para contact@speaksquad.co",
                "Responder à sua mensagem"
              ]
            ]
          }
        ]
      },
      {
        "heading": "4. Com quem compartilhamos dados",
        "blocks": [
          {
            "t": "p",
            "text": "Não vendemos, alugamos ou compartilhamos seus dados com terceiros para fins de marketing. Também não compartilhamos seus dados sem a sua autorização, exceto quando a lei exigir. Compartilhamos dados apenas com prestadores de serviço estritamente necessários para o funcionamento da plataforma:"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "**Stripe** (processamento de pagamento) — recebe dados de pagamento diretamente; o SpeakSquad não tem acesso a eles"
              },
              {
                "text": "**Supabase** (banco de dados e autenticação) — hospeda os dados de cadastro, aulas e créditos em servidores em Tóquio, Japão"
              },
              {
                "text": "**Vercel** (hospedagem do site) — entrega as páginas do site e executa as funções do sistema; por isso recebe o endereço IP e o tipo de navegador de quem acessa. As funções rodam em Tóquio, mas a empresa é dos Estados Unidos"
              },
              {
                "text": "**Zoom** (videochamada) — usado apenas como ferramenta de comunicação durante a aula; não temos integração de dados além do link de acesso"
              },
              {
                "text": "**Google** — fornece o login com Google (se você escolher essa opção) e as fontes de letra do site. Ao abrir o site, o seu navegador busca as fontes no Google, o que envia o seu endereço IP a ele"
              },
              {
                "text": "**Zoho Mail** (e-mail) — recebe e guarda as mensagens que você envia para contact@speaksquad.co"
              }
            ]
          },
          {
            "t": "p",
            "text": "Cada um desses serviços possui sua própria política de privacidade. Ao escolher os prestadores, verificamos as práticas de segurança de cada um."
          },
          {
            "t": "h3",
            "text": "4.1 Dados fora do Japão"
          },
          {
            "t": "p",
            "text": "Entre esses prestadores, Stripe, Supabase, Vercel, Zoom e Google são operados por empresas dos Estados Unidos. O Zoho Mail também trata os dados em um centro de dados nos Estados Unidos. Por isso, os dados que você fornece podem ser tratados fora do Japão."
          },
          {
            "t": "table",
            "head": [
              "Empresa",
              "Finalidade",
              "País da empresa (onde os dados ficam)"
            ],
            "rows": [
              [
                "Stripe",
                "Pagamento",
                "EUA"
              ],
              [
                "Supabase",
                "Banco de dados e autenticação",
                "EUA (servidor em Tóquio)"
              ],
              [
                "Vercel",
                "Hospedagem do site",
                "EUA (funções em Tóquio)"
              ],
              [
                "Zoom",
                "Videochamada",
                "EUA"
              ],
              [
                "Google",
                "Login com Google e fontes do site",
                "EUA"
              ],
              [
                "Zoho Mail",
                "E-mail",
                "EUA (centro de dados também nos EUA)"
              ]
            ]
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "**Leis de cada país:** sobre o sistema de proteção de dados dos Estados Unidos, consulte a página \"Sistemas jurídicos de outros países e regiões (Estados Unidos)\" da autoridade japonesa de proteção de dados pessoais (PPC): https://www.ppc.go.jp/enforcement/infoprovision/laws/offshore_report_america/. Para outros países e regiões: https://www.ppc.go.jp/enforcement/infoprovision/laws/"
              },
              {
                "text": "**Medidas de cada empresa:** cada empresa adota medidas de segurança conforme a sua própria política de privacidade publicada. Essas medidas nem sempre são iguais, em todos os pontos, às exigidas pela lei japonesa."
              },
              {
                "text": "**Consentimento:** ao marcar a caixa de aceite desta política no cadastro, você concorda com esse envio de dados para fora do Japão. Se o aluno for uma criança, quem concorda é o responsável. Como o SpeakSquad funciona com essas empresas, quem não concorda não pode se cadastrar. Se quiser retirar o consentimento depois, peça a exclusão da conta (seção 7)."
              }
            ]
          }
        ]
      },
      {
        "heading": "5. Dados de menores de idade",
        "blocks": [
          {
            "t": "p",
            "text": "O SpeakSquad ensina crianças e adolescentes através de aulas particulares. Reconhecemos a sensibilidade especial desses dados e adotamos os seguintes princípios:"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "O cadastro na plataforma (criação de login, pagamento) deve ser feito por um responsável legal (pai, mãe ou tutor), não pela criança"
              },
              {
                "text": "Coletamos apenas os dados necessários para viabilizar a aula: nome ou apelido, data de nascimento, jogo e gamertag; e, se informados, nível de inglês, interesses e objetivo"
              },
              {
                "text": "As mensagens do chat da aula só podem ser lidas pelo aluno e pelo professor daquela aula"
              },
              {
                "text": "Pais e responsáveis podem solicitar, a qualquer momento, acesso, correção ou exclusão dos dados da criança, através do e-mail contact@speaksquad.co"
              },
              {
                "text": "Não usamos dados de menores para publicidade direcionada ou qualquer finalidade comercial além da prestação do próprio serviço de aula"
              }
            ]
          }
        ]
      },
      {
        "heading": "6. Por quanto tempo guardamos seus dados",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "Dados de conta: enquanto a conta estiver ativa"
              },
              {
                "text": "Histórico de aulas e créditos: enquanto a conta existir, para dar continuidade às aulas"
              },
              {
                "text": "Após o pedido de exclusão da conta: removemos os dados pessoais em até 30 dias. Os registros de pagamento exigidos pela legislação tributária são mantidos no Stripe e na contabilidade do SpeakSquad pelo prazo legal"
              }
            ]
          }
        ]
      },
      {
        "heading": "7. Seus direitos",
        "blocks": [
          {
            "t": "p",
            "text": "Você pode, a qualquer momento:"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "Solicitar uma cópia dos dados que temos sobre você"
              },
              {
                "text": "Corrigir dados incorretos ou desatualizados"
              },
              {
                "text": "Solicitar a exclusão da sua conta e dados pessoais"
              }
            ]
          },
          {
            "t": "p",
            "text": "Para exercer qualquer um desses direitos:"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "**Como pedir:** envie um e-mail para **contact@speaksquad.co** a partir do e-mail cadastrado na conta, para confirmarmos que é você."
              },
              {
                "text": "**Taxa:** para receber uma cópia dos dados, pode haver taxa dentro do custo real, com o valor avisado antes; receber os dados por e-mail é, em geral, grátis. Corrigir, apagar ou parar de usar os dados nunca tem taxa."
              },
              {
                "text": "**Resposta:** em até 15 dias. Se não pudermos atender ao pedido, explicaremos o motivo."
              }
            ]
          }
        ]
      },
      {
        "heading": "8. Segurança",
        "blocks": [
          {
            "t": "p",
            "text": "Adotamos medidas técnicas razoáveis para proteger seus dados, incluindo:"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "Senhas armazenadas de forma criptografada"
              },
              {
                "text": "Conexões protegidas por HTTPS/SSL em toda a plataforma"
              },
              {
                "text": "Controle de acesso restrito aos dados (apenas Hugo Correia, como operador único, tem acesso administrativo)"
              }
            ]
          },
          {
            "t": "p",
            "text": "Nenhum sistema é 100% imune a falhas de segurança. Se ocorrer um vazamento de dados que possa causar dano grave às pessoas, avisaremos a autoridade japonesa de proteção de dados (PPC) e os usuários afetados o mais rápido possível."
          }
        ]
      },
      {
        "heading": "9. Cookies",
        "blocks": [
          {
            "t": "p",
            "text": "O site usa o armazenamento do navegador (cookies e armazenamento local) apenas para manter você conectado e lembrar o idioma e preferências de exibição. Na tela de pagamento, o Stripe pode usar cookies próprios para segurança e prevenção de fraude. Não usamos cookies de rastreamento nem de publicidade."
          }
        ]
      },
      {
        "heading": "10. Alterações nesta política",
        "blocks": [
          {
            "t": "p",
            "text": "Podemos atualizar esta Política de Privacidade periodicamente. Mudanças significativas serão comunicadas por e-mail ou aviso na plataforma. A data da última atualização está sempre indicada no topo deste documento. Esta política existe em português e em japonês. Em caso de diferença, vale a versão em japonês."
          }
        ]
      },
      {
        "heading": "11. Contato",
        "blocks": [
          {
            "t": "p",
            "text": "Dúvidas, reclamações ou pedidos sobre esta política ou sobre o tratamento dos seus dados: **contact@speaksquad.co**"
          },
          {
            "t": "p",
            "text": "Responsável pelo tratamento dos dados: Hugo Correia (ウーゴ コヘイヤ)"
          }
        ]
      }
    ]
  },
  "jp": {
    "metaTitle": "プライバシーポリシー — SpeakSquad",
    "metaDescription": "SpeakSquadにおける生徒・保護者の個人情報の取得、利用、保護についてのご案内。",
    "sectionCode": "05",
    "sectionLabel": "privacy_policy",
    "title": "プライバシーポリシー",
    "updatedLabel": "最終更新",
    "updatedAt": "2026年12月13日",
    "intro": [],
    "sections": [
      {
        "heading": "1. 事業者について・基本方針",
        "blocks": [
          {
            "t": "p",
            "text": "SpeakSquad（以下「当サービス」）は、ゲーム（MinecraftやFortnite）を使って、マンツーマンで英語を学ぶオンラインレッスンです。運営者はHugo Correia（ウーゴ コヘイヤ）、居住地は日本です。詳しい住所につきましては、お問い合わせいただいた方へ速やかにお知らせいたします。"
          },
          {
            "t": "p",
            "text": "連絡先：contact@speaksquad.co"
          },
          {
            "t": "p",
            "text": "運営者は、個人情報の大切さを認識し、個人情報保護法その他の法令を守って、適切に取り扱います。このポリシーでは、どんな情報を取得するか、何のために使うか、誰と共有するか、ご本人にどんな権利があるかをご説明します。"
          }
        ]
      },
      {
        "heading": "2. 取得する個人情報",
        "blocks": [
          {
            "t": "h3",
            "text": "2-1 ご本人（保護者の方を含みます）に入力していただく情報"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "お名前、メールアドレス（会員登録のとき）"
              },
              {
                "text": "Googleアカウントでログインする場合：Googleから提供されるお名前とメールアドレス"
              },
              {
                "text": "パスワード（暗号化して保存します。運営者がパスワードそのものを見ることはできません）"
              },
              {
                "text": "MinecraftまたはFortniteのゲームタグ（ニックネーム）"
              },
              {
                "text": "ご自身で選んだ英語レベル、希望するゲーム"
              },
              {
                "text": "生徒の生年月日（最初のレッスンを予約するために必要です）"
              },
              {
                "text": "興味のあること、英語を学ぶ目的（入力は任意です）"
              },
              {
                "text": "レッスンのチャットでやり取りしたメッセージ（各レッスンに紐づけて保存します）"
              },
              {
                "text": "お支払い：当サービスは、クレジットカードの情報（番号、有効期限、セキュリティコード）や銀行口座の情報を取得せず、受け取らず、保存しません。お支払いはすべてStripeで直接行われます。Stripeは世界中で使われている決済サービスで、決済業界のセキュリティ基準（PCI DSS）のレベル1の認証を受けています。当サービスが保存するのは、購入の記録（コース、金額、日付）だけです。"
              }
            ]
          },
          {
            "t": "h3",
            "text": "2-2 自動的に取得する情報"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "当サービスの利用状況（ログイン、予約したレッスン、クレジットの履歴）"
              },
              {
                "text": "技術的な基本情報（IPアドレス、ブラウザの種類）。セキュリティの確保と不正利用の防止のために使います。"
              }
            ]
          },
          {
            "t": "h3",
            "text": "2-3 取得しない情報"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "レッスンの映像や音声は録画しません。録画が必要な場合は、事前に保護者の方の明確な同意をいただきます。"
              },
              {
                "text": "ビデオ通話に使うZoomは外部のサービスで、独自のプライバシーポリシーがあります。当サービスは、通話の音声や映像を保存しません。"
              },
              {
                "text": "ゲームの中のデータ（MinecraftやFortniteの内部の情報）は、ご入力いただいたゲームタグ以外は取得しません。"
              }
            ]
          }
        ]
      },
      {
        "heading": "3. 利用目的",
        "blocks": [
          {
            "t": "p",
            "text": "取得した情報は、下の表の目的でのみ使います。個人情報保護法などの法令で認められる場合を除き、ご本人の同意なく、この範囲を超えて使うことはありません。"
          },
          {
            "t": "table",
            "head": [
              "情報",
              "利用目的"
            ],
            "rows": [
              [
                "お名前、メールアドレス、パスワード（またはGoogleアカウントの情報）",
                "アカウントの作成と保護のため"
              ],
              [
                "ゲームタグ、希望するゲーム",
                "レッスンを一人ひとりに合わせるため、講師と連絡をとるため"
              ],
              [
                "生徒の生年月日",
                "話し方や教え方を年齢に合わせるため"
              ],
              [
                "興味のあること、英語を学ぶ目的",
                "レッスンを一人ひとりに合わせるため"
              ],
              [
                "お支払いの情報（Stripe）",
                "クレジットの購入手続きのため"
              ],
              [
                "レッスンの履歴、チャットのメッセージ",
                "学習を続けやすくするため（学んだ内容の記録、前回の振り返り）"
              ],
              [
                "技術的な情報",
                "サービスの安全の確保、不正利用の防止のため"
              ],
              [
                "contact@speaksquad.co に送られたメッセージ",
                "お問い合わせに回答するため"
              ]
            ]
          }
        ]
      },
      {
        "heading": "4. 第三者への提供と委託先",
        "blocks": [
          {
            "t": "p",
            "text": "当サービスは、広告などのマーケティングのために、個人情報を販売・貸与・共有することはありません。法令に基づく場合を除き、ご本人の同意なく第三者に提供することもありません。"
          },
          {
            "t": "p",
            "text": "サービスの運営に必要な範囲で、次の事業者に個人情報の取扱いを委託しています。"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "**Stripe**（決済）：お支払いの情報を直接受け取ります。当サービスはその情報を受け取りません。"
              },
              {
                "text": "**Supabase**（データベース・認証）：会員情報、レッスン、クレジットの情報を、東京にあるサーバーに保存します。"
              },
              {
                "text": "**Vercel**（サイトのホスティング）：サイトのページを表示し、システムの機能を動かします。そのため、サイトにアクセスした方のIPアドレスとブラウザの種類を受け取ります。機能は東京で動きますが、運営会社は米国の企業です。"
              },
              {
                "text": "**Zoom**（ビデオ通話）：レッスン中の連絡手段としてのみ使います。アクセス用のリンク以外に、情報のやり取りはありません。"
              },
              {
                "text": "**Google**：Googleログイン（ご利用になる場合）と、サイトの文字（フォント）を提供します。サイトを開くと、お使いのブラウザがGoogleからフォントを取得するため、IPアドレスがGoogleに送られます。"
              },
              {
                "text": "**Zoho Mail**（メール）：contact@speaksquad.co に送られたメッセージを受け取り、保管します。"
              }
            ]
          },
          {
            "t": "p",
            "text": "各社には、それぞれのプライバシーポリシーがあります。委託先を選ぶときは、各社の安全管理の取り組みを確認しています。"
          },
          {
            "t": "h3",
            "text": "4-1 日本国外の事業者への提供"
          },
          {
            "t": "p",
            "text": "上の事業者のうち、Stripe、Supabase、Vercel、Zoom、Googleの運営会社は米国の企業です。Zoho Mailも、データは米国のデータセンターで取り扱われます。そのため、ご提供いただいた個人情報が、日本国外で取り扱われることがあります。"
          },
          {
            "t": "table",
            "head": [
              "事業者",
              "目的",
              "運営会社の所在国（データの保存場所）"
            ],
            "rows": [
              [
                "Stripe",
                "お支払い",
                "米国"
              ],
              [
                "Supabase",
                "データベース・認証",
                "米国（サーバーは東京）"
              ],
              [
                "Vercel",
                "サイトのホスティング",
                "米国（機能は東京で稼働）"
              ],
              [
                "Zoom",
                "ビデオ通話",
                "米国"
              ],
              [
                "Google",
                "Googleログイン、フォント",
                "米国"
              ],
              [
                "Zoho Mail",
                "メール",
                "米国（データセンターも米国）"
              ]
            ]
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "**各国の個人情報保護制度：**米国の制度については、個人情報保護委員会が公表している「諸外国・地域の法制度（アメリカ合衆国）」（https://www.ppc.go.jp/enforcement/infoprovision/laws/offshore_report_america/）をご覧ください。そのほかの国・地域については、同委員会の「諸外国・地域の法制度」のページ（https://www.ppc.go.jp/enforcement/infoprovision/laws/）をご覧ください。"
              },
              {
                "text": "**各事業者の措置：**各事業者は、それぞれが公表しているプライバシーポリシーに基づいて、個人情報の安全管理などの措置を講じています。ただし、日本の個人情報保護法が求める措置と、すべての点で同じとは限りません。"
              },
              {
                "text": "**同意について：**会員登録のときに、このポリシーへの同意欄にチェックしていただくことで、日本国外の事業者へのこの提供にも同意いただいたものとします。お子さまの場合は、保護者の方が同意するものとします。当サービスはこれらの事業者を使って運営しているため、同意いただけない場合は、会員登録をご遠慮いただくことになります。登録後に同意を取り消したい場合は、第7条のとおり、アカウントの削除をご請求ください。"
              }
            ]
          }
        ]
      },
      {
        "heading": "5. 未成年者の個人情報",
        "blocks": [
          {
            "t": "p",
            "text": "当サービスは、子どもや10代の方に、マンツーマンでレッスンを提供しています。お子さまの情報はとくに大切に扱うべきものと考え、次のとおり取り扱います。"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "会員登録（ログインの作成、お支払い）は、保護者の方（親権者または後見人）が行ってください。お子さま本人が行うことはできません。"
              },
              {
                "text": "取得するのは、レッスンに必要な情報だけです。お名前またはニックネーム、生年月日、ゲームとゲームタグ、そして入力いただいた場合は、英語レベル、興味のあること、英語を学ぶ目的です。"
              },
              {
                "text": "レッスンのチャットは、その生徒とそのレッスンの講師だけが読めます。"
              },
              {
                "text": "保護者の方は、いつでも、お子さまの情報の開示、訂正、削除をご請求いただけます。contact@speaksquad.co までご連絡ください。"
              },
              {
                "text": "お子さまの情報は、広告のためには使いません。レッスンの提供以外の商業目的にも使いません。"
              }
            ]
          }
        ]
      },
      {
        "heading": "6. 保存期間",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "アカウント情報：アカウントがある間"
              },
              {
                "text": "レッスンの履歴、クレジットの履歴：アカウントがある間（レッスンを続けやすくするため）"
              },
              {
                "text": "アカウントの削除をご請求いただいた場合：30日以内に個人情報を削除します。ただし、税法で保存が求められる支払いの記録は、StripeとSpeakSquadの会計の中に、法律で定められた期間、保管します。"
              }
            ]
          }
        ]
      },
      {
        "heading": "7. ご本人の権利と請求の方法",
        "blocks": [
          {
            "t": "p",
            "text": "ご本人（お子さまの場合は保護者の方）は、いつでも次のことを請求できます。"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "当サービスが保有する個人情報の開示（写しの提供）"
              },
              {
                "text": "誤りのある情報の訂正、追加、削除"
              },
              {
                "text": "個人情報の利用の停止、消去（アカウントの削除を含みます）"
              }
            ]
          },
          {
            "t": "p",
            "text": "**請求の方法：**contact@speaksquad.co に、アカウントに登録しているメールアドレスからご連絡ください。ご本人であることを確認するためです。"
          },
          {
            "t": "p",
            "text": "**手数料：**開示（写しの提供）のご請求には、実費の範囲内で手数料をいただくことがあります。その場合は、金額を事前にお知らせします。メールでのデータの提供は、原則として無料です。訂正、削除、利用停止のご請求に、手数料はかかりません。"
          },
          {
            "t": "p",
            "text": "**回答：**15日以内にご連絡します。"
          },
          {
            "t": "p",
            "text": "開示などをお断りする場合は、その旨と理由をお知らせします。"
          }
        ]
      },
      {
        "heading": "8. 安全管理",
        "blocks": [
          {
            "t": "p",
            "text": "個人情報を守るために、次のような対策を行っています。"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "パスワードは暗号化して保存します。"
              },
              {
                "text": "サイトの通信は、すべてHTTPS（SSL）で保護します。"
              },
              {
                "text": "個人情報へのアクセスは制限しています。管理者として扱えるのは、運営者のHugo Correia（ウーゴ コヘイヤ）だけです。"
              }
            ]
          },
          {
            "t": "p",
            "text": "どんなシステムも、不具合の可能性がゼロではありません。万一、個人情報の漏えいなどが起き、個人の権利や利益を害するおそれが大きいときは、個人情報保護委員会に報告し、影響を受けるご本人にできるだけ早くお知らせします。"
          }
        ]
      },
      {
        "heading": "9. クッキーなど",
        "blocks": [
          {
            "t": "p",
            "text": "当サイトは、ログイン状態を保つことと、言語や表示の設定を覚えることだけのために、ブラウザの保存機能（クッキーとローカルストレージ）を使います。お支払いの画面では、安全の確保と不正の防止のために、Stripeが独自のクッキーを使うことがあります。行動の追跡や広告のためのクッキーは使いません。"
          }
        ]
      },
      {
        "heading": "10. このポリシーの改定",
        "blocks": [
          {
            "t": "p",
            "text": "このポリシーは、必要に応じて改定することがあります。大きな変更があるときは、メールまたはサイト上のお知らせでお伝えします。最終改定日は、このページの上部に記載します。このポリシーには日本語版とポルトガル語版があります。内容に違いがある場合は、日本語版が優先します。"
          }
        ]
      },
      {
        "heading": "11. お問い合わせ窓口",
        "blocks": [
          {
            "t": "p",
            "text": "このポリシーやご自身の情報についてのご質問、個人情報の取扱いに関する苦情やご相談は、次の窓口で受け付けます。"
          },
          {
            "t": "p",
            "text": "メール：contact@speaksquad.co"
          },
          {
            "t": "p",
            "text": "個人情報の取扱いの責任者：Hugo Correia（ウーゴ コヘイヤ）"
          }
        ]
      }
    ]
  }
};

export const termsContent: Record<"pt" | "jp", LegalContent> = {
  "pt": {
    "metaTitle": "Termos de Uso — SpeakSquad",
    "metaDescription": "Regras de uso do SpeakSquad: aulas, créditos, cancelamentos e responsabilidades.",
    "sectionCode": "06",
    "sectionLabel": "termos",
    "title": "Termos de Uso",
    "updatedLabel": "Última atualização",
    "updatedAt": "13 de dezembro de 2026",
    "intro": [],
    "sections": [
      {
        "heading": "1. Aceitação dos termos",
        "blocks": [
          {
            "t": "p",
            "text": "Ao criar uma conta (marcando a caixa de aceite), agendar uma aula ou comprar créditos no SpeakSquad, você concorda com estes Termos de Uso e com nossa [Política de Privacidade](/ptbr/privacy). Se você é responsável legal de um menor de idade que usará o serviço, você aceita estes termos em nome dele."
          },
          {
            "t": "p",
            "text": "Se você não concorda com algum ponto, pedimos que não utilize a plataforma."
          }
        ]
      },
      {
        "heading": "2. O que é o SpeakSquad",
        "blocks": [
          {
            "t": "p",
            "text": "O SpeakSquad é uma plataforma de aulas particulares de inglês 1-a-1, ministradas por meio de jogos (Minecraft, Fortnite) e de uma ferramenta de videochamada, voltada principalmente para crianças e adolescentes."
          }
        ]
      },
      {
        "heading": "3. Quem pode usar",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "O cadastro e a compra de créditos devem ser feitos por um adulto responsável (pai, mãe ou tutor legal), mesmo quando a aula é destinada a uma criança"
              },
              {
                "text": "O responsável é quem garante que as informações fornecidas (data de nascimento, nível, jogo de preferência) são precisas"
              },
              {
                "text": "Não é permitido criar contas falsas ou fornecer informações incorretas deliberadamente"
              },
              {
                "text": "A aula experimental gratuita vale uma vez por pessoa. Contas duplicadas criadas para obter outra aula grátis podem ser encerradas"
              }
            ]
          }
        ]
      },
      {
        "heading": "4. Sua conta",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "Você é responsável por manter a confidencialidade da sua senha"
              },
              {
                "text": "Você é responsável por todas as atividades realizadas através da sua conta"
              },
              {
                "text": "Notifique-nos imediatamente em caso de uso não autorizado da sua conta: contact@speaksquad.co"
              }
            ]
          }
        ]
      },
      {
        "heading": "5. Como funcionam as aulas",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "Cada aula tem duração de 50 minutos e consome 1 crédito"
              },
              {
                "text": "As aulas são conduzidas dentro do jogo escolhido (Minecraft ou Fortnite) combinado com uma videochamada"
              },
              {
                "text": "Pedimos que o aluno ou responsável providencie, antes do início da aula, o jogo instalado e atualizado, um computador ou console, um dispositivo com câmera para a videochamada, conexão estável à internet e, de preferência, um headset"
              },
              {
                "text": "Se a aula não puder acontecer por problema técnico do lado do professor ou do SpeakSquad, a aula é remarcada ou o crédito é devolvido. Instabilidades do lado do aluno (como queda de internet) ou da ferramenta de videochamada, fora do nosso controle, não geram devolução automática, mas buscaremos remarcar a aula de boa-fé"
              },
              {
                "text": "Em caso de desastre natural (como terremoto ou tufão), falha geral do sistema ou outra situação fora do controle do SpeakSquad que impeça a aula, conversaremos com o aluno (ou o responsável) e remarcaremos a aula ou devolveremos o crédito"
              }
            ]
          }
        ]
      },
      {
        "heading": "6. Créditos, agendamento e cancelamento",
        "blocks": [
          {
            "t": "p",
            "text": "As regras específicas sobre compra, expiração, cancelamento e reembolso de créditos estão detalhadas nos [Termos de Compra de Créditos](/ptbr/purchase-terms), que fazem parte integrante destes Termos de Uso."
          }
        ]
      },
      {
        "heading": "7. Conduta esperada",
        "blocks": [
          {
            "t": "p",
            "text": "Ao usar o SpeakSquad, você (ou o menor sob sua responsabilidade) concorda em:"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "Tratar o professor com respeito"
              },
              {
                "text": "Não usar linguagem ofensiva, discriminatória ou inadequada durante as aulas"
              },
              {
                "text": "Não gravar, redistribuir ou comercializar o conteúdo das aulas sem autorização"
              },
              {
                "text": "Usar a plataforma apenas para os fins a que se destina (aprendizado de inglês)"
              }
            ]
          },
          {
            "t": "p",
            "text": "O SpeakSquad se reserva o direito de suspender ou encerrar contas que violem essas regras, sem reembolso dos créditos não utilizados em casos de violação grave (ex: abuso verbal ao professor)."
          }
        ]
      },
      {
        "heading": "8. Ambiente de jogo e segurança",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "As aulas ocorrem dentro dos modos de jogo definidos pelo professor, com foco pedagógico"
              },
              {
                "text": "Se o aluno tiver dificuldade para entrar no jogo, na videochamada ou na plataforma, o SpeakSquad ajuda a resolver, inclusive no início da aula. Para crianças que ainda não leem ou não conseguem acessar essas ferramentas sozinhas, pedimos que um dos pais ou responsáveis esteja junto para dar apoio à criança"
              },
              {
                "text": "Recomendamos que os responsáveis estejam cientes das configurações de privacidade e comunicação do jogo utilizado pela criança fora do horário de aula — o SpeakSquad não controla nem se responsabiliza pela atividade da criança no jogo fora das sessões agendadas"
              }
            ]
          }
        ]
      },
      {
        "heading": "9. Propriedade intelectual",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "Todo o conteúdo da plataforma (marca, design, textos, materiais pedagógicos) é de propriedade do SpeakSquad"
              },
              {
                "text": "O conteúdo desenvolvido durante as aulas (registro de vocabulário e anotações) pode ser usado livremente pelo aluno para fins de estudo pessoal"
              }
            ]
          }
        ]
      },
      {
        "heading": "10. Limitação de responsabilidade",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "O SpeakSquad é um serviço educacional complementar. Não garantimos um nível específico de fluência ou resultado de aprendizado em um prazo determinado — o progresso depende de fatores individuais, incluindo frequência e engajamento do aluno"
              },
              {
                "text": "Nossa responsabilidade por danos é limitada ao valor pago pelo aluno nos últimos 3 meses. Esse limite não se aplica quando o dano resultar de dolo ou culpa grave do SpeakSquad, nem a casos em que a lei não permite limitar a responsabilidade"
              },
              {
                "text": "Nada nestes Termos limita direitos que a lei garante ao consumidor"
              }
            ]
          }
        ]
      },
      {
        "heading": "11. Alterações no serviço",
        "blocks": [
          {
            "t": "p",
            "text": "Podemos alterar, suspender ou descontinuar funcionalidades da plataforma a qualquer momento. Mudanças que afetem créditos já comprados serão comunicadas com antecedência razoável. Se o serviço for encerrado, os créditos ainda válidos serão reembolsados."
          }
        ]
      },
      {
        "heading": "12. Encerramento de conta",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "Você pode encerrar sua conta a qualquer momento, entrando em contato pelo e-mail contact@speaksquad.co"
              },
              {
                "text": "Créditos já expirados não são reembolsáveis. Créditos ainda válidos seguem a Seção 9 dos Termos de Compra de Créditos"
              },
              {
                "text": "Seus dados pessoais são tratados conforme a Política de Privacidade (exclusão em até 30 dias após o pedido)"
              },
              {
                "text": "O SpeakSquad pode encerrar contas em caso de violação destes Termos, com ou sem aviso prévio dependendo da gravidade"
              }
            ]
          }
        ]
      },
      {
        "heading": "13. Lei aplicável",
        "blocks": [
          {
            "t": "p",
            "text": "Estes Termos são regidos pelas leis do Japão, local de operação do SpeakSquad. Há versões em português e em japonês destes Termos. Em caso de diferença, vale a versão em japonês."
          }
        ]
      },
      {
        "heading": "14. Alterações nestes termos",
        "blocks": [
          {
            "t": "p",
            "text": "Podemos atualizar estes Termos periodicamente. A versão vigente estará sempre disponível nesta página, com a data da última atualização indicada no topo. Mudanças significativas serão avisadas na plataforma e passam a valer a partir da data indicada no aviso."
          }
        ]
      },
      {
        "heading": "15. Contato",
        "blocks": [
          {
            "t": "p",
            "text": "Dúvidas sobre estes Termos: **contact@speaksquad.co**"
          },
          {
            "t": "p",
            "text": "Responsável: Hugo Correia (ウーゴ コヘイヤ)"
          }
        ]
      }
    ]
  },
  "jp": {
    "metaTitle": "利用規約 — SpeakSquad",
    "metaDescription": "SpeakSquadのご利用にあたってのルール（レッスン、クレジット、キャンセル、責任範囲）。",
    "sectionCode": "06",
    "sectionLabel": "terms_of_use",
    "title": "利用規約",
    "updatedLabel": "最終更新",
    "updatedAt": "2026年12月13日",
    "intro": [],
    "sections": [
      {
        "heading": "第1条（本規約への同意）",
        "blocks": [
          {
            "t": "p",
            "text": "当サービスで会員登録（同意欄へのチェックを含みます）をするとき、レッスンを予約するとき、またはクレジットを購入するときに、ユーザーは、この利用規約と、当サービスの[プライバシーポリシー](/privacy)に同意したものとします。お子さまが利用する場合、保護者の方が、お子さまに代わってこの規約に同意するものとします。"
          },
          {
            "t": "p",
            "text": "この規約に同意できない場合は、当サービスをご利用にならないでください。"
          }
        ]
      },
      {
        "heading": "第2条（当サービスについて）",
        "blocks": [
          {
            "t": "p",
            "text": "SpeakSquad（以下「当サービス」）は、ゲーム（Minecraft、Fortnite）とビデオ通話ツールを使って行う、マンツーマンの英語レッスンです。主に、子どもや10代の方を対象としています。"
          }
        ]
      },
      {
        "heading": "第3条（ご利用いただける方）",
        "blocks": [
          {
            "t": "ol",
            "items": [
              "会員登録とクレジットの購入は、レッスンを受けるのがお子さまの場合でも、保護者の方（親権者または後見人）などの成人が行ってください。",
              "登録する情報（生年月日、レベル、希望するゲームなど）が正しいことは、保護者の方が責任を持って確認してください。",
              "偽りのアカウントを作ること、わざと誤った情報を登録することは禁止します。",
              "無料の体験レッスンは、お一人につき1回限りです。無料の体験レッスンを重ねて受けるために複数のアカウントを作った場合、アカウントを削除することがあります。"
            ]
          }
        ]
      },
      {
        "heading": "第4条（アカウント）",
        "blocks": [
          {
            "t": "ol",
            "items": [
              "パスワードは、ユーザーご自身の責任で厳重に管理してください。",
              "アカウントを通じて行われたすべての行為は、ユーザーの責任となります。",
              "アカウントが無断で使われたときは、すぐに contact@speaksquad.co までご連絡ください。"
            ]
          }
        ]
      },
      {
        "heading": "第5条（レッスンの進め方）",
        "blocks": [
          {
            "t": "ol",
            "items": [
              "1回のレッスンは50分で、1クレジットを使います。",
              "レッスンは、選んだゲーム（MinecraftまたはFortnite）の中で、ビデオ通話をつなぎながら行います。",
              "レッスン開始までに、次のものを生徒または保護者の方にてご準備くださいますようお願いいたします：インストールして更新済みのゲーム、パソコンまたはゲーム機、ビデオ通話用のカメラ付きの機器、安定したインターネット接続。ヘッドセットがあることが望ましいです。",
              "講師側または運営者側の技術的な問題でレッスンができなかった場合は、レッスンを振り替えるか、クレジットを返却します。生徒側の問題（インターネットの切断など）や、運営者がコントロールできないビデオ通話ツールの問題の場合、自動的にはクレジットを返却しませんが、できる限りレッスンの振り替えに誠意をもって対応します。",
              "地震や台風などの自然災害、システム全体の障害、そのほか運営者がコントロールできない事情でレッスンができなくなった場合は、生徒（または保護者の方）と相談のうえ、レッスンを振り替えるか、クレジットを返却します。"
            ]
          }
        ]
      },
      {
        "heading": "第6条（クレジット・予約・キャンセル）",
        "blocks": [
          {
            "t": "p",
            "text": "クレジットの購入、有効期限、キャンセル、払い戻しについては、[クレジット購入規約](/purchase-terms)に詳しく定めています。クレジット購入規約は、この利用規約の一部です。"
          }
        ]
      },
      {
        "heading": "第7条（守っていただきたいこと）",
        "blocks": [
          {
            "t": "p",
            "text": "当サービスを利用するとき、ユーザー（およびユーザーが責任を持つお子さま）は、次のことを守ってください。"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "講師を尊重して接すること"
              },
              {
                "text": "レッスン中に、攻撃的な言葉、差別的な言葉、ふさわしくない言葉を使わないこと"
              },
              {
                "text": "許可なく、レッスンの内容を録画・転載・販売しないこと"
              },
              {
                "text": "英語を学ぶという、当サービス本来の目的でのみ利用すること"
              }
            ]
          },
          {
            "t": "p",
            "text": "これらのルールに違反するアカウントは、運営者の判断で、利用の停止または退会の手続きをとることがあります。講師への暴言など重大な違反の場合は、未使用のクレジットの払い戻しは行いません。"
          }
        ]
      },
      {
        "heading": "第8条（ゲーム環境と安全）",
        "blocks": [
          {
            "t": "ol",
            "items": [
              "レッスンは、講師が学習のために決めたゲームモードの中で行います。",
              "生徒がゲーム、ビデオ通話、またはサイトに入るのに困っているときは、運営者がレッスンの冒頭も含めて解決をお手伝いします。まだ文字が読めないお子さまや、これらのツールにお一人でアクセスできないお子さまの場合は、保護者の方がそばでお子さまをサポートしてください。",
              "お子さまがレッスン時間以外にゲームの中で行うことについて、運営者は管理しておらず、責任も負いません。保護者の方は、お子さまが使っているゲームのプライバシー設定やコミュニケーション機能の設定を把握しておくことをおすすめします。"
            ]
          }
        ]
      },
      {
        "heading": "第9条（知的財産権）",
        "blocks": [
          {
            "t": "ol",
            "items": [
              "当サービスのコンテンツ（ブランド、デザイン、文章、教材）は、運営者に帰属します。",
              "レッスンの中で作られたもの（学んだ語彙の記録、メモなど）は、生徒が個人の学習のために自由に使えます。"
            ]
          }
        ]
      },
      {
        "heading": "第10条（責任の範囲）",
        "blocks": [
          {
            "t": "ol",
            "items": [
              "当サービスは、英語学習を補う教育サービスです。特定の期間で一定の英語力に達することや、学習の成果を保証するものではありません。学習の進み方は、レッスンを受ける頻度や、生徒の取り組みなど、一人ひとりの状況によって変わります。",
              "運営者の責任は、生徒が直近3か月の間に支払った金額を上限とします。ただし、損害が運営者の故意または重大な過失によって生じた場合や、法律で責任を制限できない場合には、この上限は適用されません。",
              "この規約のいかなる規定も、消費者契約法その他の法令によって消費者に認められている権利を制限するものではありません。"
            ]
          }
        ]
      },
      {
        "heading": "第11条（サービス内容の変更）",
        "blocks": [
          {
            "t": "p",
            "text": "運営者は、当サービスの機能を、いつでも変更、停止、または終了することができます。すでに購入されたクレジットに影響する変更は、相当な期間をおいて事前にお知らせします。サービスを終了する場合は、有効期限内のクレジットの代金をお返しします。"
          }
        ]
      },
      {
        "heading": "第12条（退会・アカウントの削除）",
        "blocks": [
          {
            "t": "ol",
            "items": [
              "ユーザーは、contact@speaksquad.co にご連絡いただくことで、いつでも退会できます。",
              "すでに有効期限が切れたクレジットの払い戻しはできません。有効期限内のクレジットは、[クレジット購入規約](/purchase-terms)第9条に従います。",
              "個人情報は、[プライバシーポリシー](/privacy)に従って取り扱います（削除のご請求から30日以内に削除します）。",
              "この規約に違反した場合、違反の重大さに応じて、事前に通知する場合と、通知しない場合がありますが、運営者はアカウントを削除することがあります。"
            ]
          }
        ]
      },
      {
        "heading": "第13条（準拠法・言語）",
        "blocks": [
          {
            "t": "p",
            "text": "この規約には、日本法が適用されます。この規約には日本語版とポルトガル語版があります。内容に違いがある場合は、日本語版が優先します。"
          }
        ]
      },
      {
        "heading": "第14条（本規約の変更）",
        "blocks": [
          {
            "t": "p",
            "text": "運営者は、この規約を必要に応じて変更することがあります。最新の規約は、いつでもこのページで確認できます。ページの上部に、最終改定日を記載します。大きな変更は、サイト上でお知らせし、お知らせに記載した日から適用します。"
          }
        ]
      },
      {
        "heading": "第15条（お問い合わせ）",
        "blocks": [
          {
            "t": "p",
            "text": "この規約についてのご質問：contact@speaksquad.co"
          },
          {
            "t": "p",
            "text": "運営者：Hugo Correia（ウーゴ コヘイヤ）"
          }
        ]
      }
    ]
  }
};

export const purchaseTermsContent: Record<"pt" | "jp", LegalContent> = {
  "pt": {
    "metaTitle": "Termos de Compra de Créditos — SpeakSquad",
    "metaDescription": "Como comprar, usar, cancelar e reembolsar créditos de aula no SpeakSquad.",
    "sectionCode": "07",
    "sectionLabel": "compra_de_creditos",
    "title": "Termos de Compra de Créditos",
    "updatedLabel": "Última atualização",
    "updatedAt": "13 de dezembro de 2026",
    "intro": [
      {
        "t": "p",
        "text": "Este documento detalha as regras específicas sobre compra, uso, expiração, cancelamento e reembolso de créditos no SpeakSquad. Ele complementa os [Termos de Uso](/ptbr/terms) gerais da plataforma."
      },
      {
        "t": "p",
        "text": "**Ao comprar créditos, você declara ter lido e concordado com todos os pontos abaixo.**"
      }
    ],
    "sections": [
      {
        "heading": "1. O que é um crédito",
        "blocks": [
          {
            "t": "p",
            "text": "1 crédito = 1 aula de 50 minutos. Créditos são vendidos em três formatos:"
          },
          {
            "t": "table",
            "head": [
              "Pacote",
              "Valor",
              "Aulas",
              "Validade a partir da compra"
            ],
            "rows": [
              [
                "Aula Unitária",
                "¥2.800",
                "1",
                "20 dias"
              ],
              [
                "Pacote 5 Aulas",
                "¥13.000",
                "5",
                "45 dias"
              ],
              [
                "Pacote 10 Aulas",
                "¥24.000",
                "10",
                "90 dias"
              ]
            ]
          },
          {
            "t": "p",
            "text": "Novas contas recebem 1 crédito de aula experimental gratuito, válido por 30 dias a partir do cadastro. Ele não tem valor em dinheiro e não é reembolsável. A aula experimental gratuita vale uma vez por pessoa."
          }
        ]
      },
      {
        "heading": "2. Pagamento",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "Todos os pagamentos são processados através do Stripe, de forma segura"
              },
              {
                "text": "O SpeakSquad não coleta nem armazena dados de cartão de crédito; o pagamento é feito diretamente no Stripe"
              },
              {
                "text": "O pagamento é confirmado no momento da compra; créditos ficam disponíveis na sua conta imediatamente após a confirmação"
              }
            ]
          }
        ]
      },
      {
        "heading": "3. Expiração de créditos",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "Créditos comprados têm validade contada **a partir da data da compra**, conforme a tabela acima"
              },
              {
                "text": "Créditos não utilizados dentro do prazo de validade **expiram automaticamente e não são reembolsados nem convertidos em outro benefício**"
              },
              {
                "text": "A expiração existe para incentivar o uso regular, que ajuda no aprendizado de idiomas"
              },
              {
                "text": "Você pode consultar a validade de cada lote de créditos a qualquer momento na página \"Créditos\" do seu painel"
              }
            ]
          }
        ]
      },
      {
        "heading": "4. Agendamento de aulas",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "Créditos são consumidos automaticamente no momento em que você confirma o agendamento de uma aula"
              },
              {
                "text": "Os créditos mais próximos de expirar são usados primeiro, para evitar perda desnecessária"
              }
            ]
          }
        ]
      },
      {
        "heading": "5. Política de cancelamento pelo aluno",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "**Cancelamento com 6 horas ou mais de antecedência** do horário agendado: o crédito utilizado retorna integralmente à sua conta, disponível para novo agendamento"
              },
              {
                "text": "**Cancelamento com menos de 6 horas de antecedência**: o crédito **não é devolvido**"
              },
              {
                "text": "O cancelamento deve ser feito através da página da aula na plataforma — cancelamentos solicitados por e-mail ou outro canal fora do prazo de 6h não garantem devolução do crédito"
              }
            ]
          }
        ]
      },
      {
        "heading": "6. Não comparecimento (no-show)",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "Enviamos um lembrete por e-mail antes da aula. Mesmo que o e-mail não chegue, pedimos que o aluno ou responsável confirme por conta própria a data e o horário da aula"
              },
              {
                "text": "O professor não entra em contato ativo com o aluno para avisar ou chamar para a aula (por videochamada, chat ou qualquer outro canal) além desse lembrete"
              },
              {
                "text": "Se o aluno não comparecer à aula agendada dentro de **10 minutos** do horário marcado, a aula é considerada \"não compareceu\" e o crédito correspondente **é consumido integralmente**, sem direito a reembolso ou reagendamento automático"
              },
              {
                "text": "A marcação de não comparecimento é feita manualmente pelo professor, que aguarda o aluno dentro da janela de tolerância"
              }
            ]
          }
        ]
      },
      {
        "heading": "6-A. Problemas de conexão ou de dispositivo durante a aula",
        "blocks": [
          {
            "t": "p",
            "text": "O SpeakSquad é um serviço prestado pela internet. Ter uma conexão de internet boa e estável, e um dispositivo (PC ou console) funcionando corretamente, é responsabilidade do aluno/responsável — assim como ter o jogo instalado e atualizado. Esta seção existe para deixar claro o que é e o que não é coberto quando algo dá errado tecnicamente, tanto para dar segurança a quem contrata quanto para evitar uso indevido dessa tolerância."
          },
          {
            "t": "p",
            "text": "**Quando o problema é do lado do SpeakSquad/professor**"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "Se a aula não puder acontecer por indisponibilidade do professor ou problema na infraestrutura do SpeakSquad, o crédito é **devolvido integralmente** à conta do aluno, independentemente de quando isso ocorrer durante a aula"
              }
            ]
          },
          {
            "t": "p",
            "text": "**Regra geral quando o problema é do lado do aluno: crédito consumido**"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "Conexão instável, rede fraca, múltiplos dispositivos consumindo banda, problema no console ou PC do aluno são de responsabilidade do aluno"
              },
              {
                "text": "Como regra geral, se o aluno não conseguir se conectar, ou se conectar e cair sem retornar imediatamente, **o crédito é consumido** — o professor permanece na sala pelos 50 minutos completos da aula, esperando o aluno retornar, mas isso não garante devolução do crédito"
              },
              {
                "text": "Essa regra vale tanto para quem nunca conseguiu entrar (no-show, Seção 6) quanto para quem entrou uma vez, caiu, e não retornou"
              }
            ]
          },
          {
            "t": "p",
            "text": "**Única exceção: aviso dentro dos primeiros 10 minutos**"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "Se, dentro dos **primeiros 10 minutos** do horário marcado, o aluno avisar o professor (por mensagem, chat da página da aula, ou verbalmente caso consiga entrar) que a conexão, o console ou o PC estão com problema e a aula provavelmente não vai ser possível, seremos tolerantes: o crédito **é devolvido integralmente**"
              },
              {
                "text": "Essa é a única janela de tolerância para problemas de origem no lado do aluno. Passados os 10 minutos, aplica-se a regra geral acima"
              }
            ]
          },
          {
            "t": "p",
            "text": "**Contestação (apenas para um cenário específico)**"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "A janela de contestação existe apenas para o caso em que o aluno **entrou na aula ao menos uma vez, caiu, e não conseguiu retornar imediatamente**, sem ter avisado dentro dos primeiros 10 minutos"
              },
              {
                "text": "Nesse cenário, o aluno ou responsável pode contestar e pedir revisão do crédito consumido, desde que o faça em até **2 horas** após o horário agendado da aula, por e-mail de suporte ou pelo chat da página da aula, descrevendo o que aconteceu. Avaliaremos o caso individualmente, sem garantia de devolução"
              },
              {
                "text": "Essa janela de contestação **não se aplica** a no-show puro (aluno que nunca conseguiu entrar) — esse caso segue direto a regra da Seção 6, sem contestação"
              },
              {
                "text": "Contestações feitas após as 2 horas, ou relativas a uma aula onde o cancelamento dentro da antecedência mínima da Seção 5 já não era mais possível, serão avaliadas com o entendimento de que a Seção 5 (cancelamento), e não esta seção, é a que se aplica ao caso"
              }
            ]
          },
          {
            "t": "p",
            "text": "**Como funciona a verificação**"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "A confirmação de que houve problema técnico, e de que lado ele ocorreu, é feita pelo professor, que está presente e acompanha a situação em tempo real durante todas as aulas"
              },
              {
                "text": "Avaliaremos de boa-fé o que aconteceu. Isso não limita direitos que a lei garante ao consumidor"
              }
            ]
          }
        ]
      },
      {
        "heading": "7. Cancelamento pelo professor",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "Caso o professor precise cancelar uma aula já agendada (imprevisto, indisponibilidade), o crédito correspondente é devolvido integralmente à conta do aluno e ganha 30 dias extras de validade"
              },
              {
                "text": "Faremos o possível para avisar com antecedência sempre que isso ocorrer"
              }
            ]
          }
        ]
      },
      {
        "heading": "8. Reembolso em dinheiro",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "Créditos comprados **não são reembolsáveis em dinheiro** após a confirmação do pagamento, exceto:",
                "sub": [
                  "Em caso de erro comprovado de cobrança (cobrança duplicada, valor incorreto)",
                  "Quando exigido por lei aplicável"
                ]
              },
              {
                "text": "Não realizamos reembolso de créditos por simples desistência após a compra, arrependimento, ou não utilização dentro do prazo de validade"
              }
            ]
          }
        ]
      },
      {
        "heading": "9. Encerramento de conta",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "Ao encerrar sua conta, créditos não utilizados e ainda dentro do prazo de validade **não são reembolsados automaticamente**"
              },
              {
                "text": "Caso deseje discutir uma situação específica, entre em contato: contact@speaksquad.co — avaliaremos caso a caso, sem garantia de reembolso"
              }
            ]
          }
        ]
      },
      {
        "heading": "10. Suspensão por violação de conduta",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "Em caso de violação grave das regras de conduta previstas nos Termos de Uso (ex: abuso verbal ao professor), o SpeakSquad reserva-se o direito de suspender a conta e cancelar créditos remanescentes sem reembolso"
              }
            ]
          }
        ]
      },
      {
        "heading": "11. Alterações de preço",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "Alterações de preço não afetam créditos já comprados"
              },
              {
                "text": "Créditos já adquiridos mantêm o valor e as condições vigentes no momento da compra"
              }
            ]
          }
        ]
      },
      {
        "heading": "12. Dúvidas e contato",
        "blocks": [
          {
            "t": "p",
            "text": "Qualquer dúvida sobre estas condições, ou sobre uma compra específica: **contact@speaksquad.co**"
          },
          {
            "t": "p",
            "text": "Estes Termos de Compra existem em português e em japonês. Em caso de diferença, vale a versão em japonês."
          }
        ]
      }
    ]
  },
  "jp": {
    "metaTitle": "クレジット購入規約 — SpeakSquad",
    "metaDescription": "SpeakSquadのクレジットの購入、有効期限、キャンセル、払い戻しについての規約。",
    "sectionCode": "07",
    "sectionLabel": "credit_terms",
    "title": "クレジット購入規約",
    "updatedLabel": "最終更新",
    "updatedAt": "2026年12月13日",
    "intro": [
      {
        "t": "p",
        "text": "この規約は、SpeakSquad（以下「当サービス」）でのクレジットの購入、使い方、有効期限、キャンセル、払い戻しについて、具体的に定めたものです。当サービスの[利用規約](/terms)を補うものです。"
      },
      {
        "t": "p",
        "text": "**クレジットを購入することで、ユーザーは、以下のすべての内容を読み、同意したものとします。**"
      }
    ],
    "sections": [
      {
        "heading": "第1条（クレジットとは）",
        "blocks": [
          {
            "t": "p",
            "text": "1クレジット＝50分のレッスン1回です。クレジットは、次の3種類で販売します。"
          },
          {
            "t": "table",
            "head": [
              "種類",
              "価格",
              "レッスン回数",
              "有効期限（購入日から）"
            ],
            "rows": [
              [
                "単発レッスン",
                "2,800円",
                "1回",
                "20日間"
              ],
              [
                "5回コース",
                "13,000円",
                "5回",
                "45日間"
              ],
              [
                "10回コース",
                "24,000円",
                "10回",
                "90日間"
              ]
            ]
          },
          {
            "t": "p",
            "text": "新しく登録されたアカウントには、無料の体験レッスン用に1クレジットを差し上げます。登録日から30日間有効です。このクレジットに現金としての価値はなく、払い戻しもできません。無料の体験レッスンは、お一人につき1回限りです。"
          }
        ]
      },
      {
        "heading": "第2条（お支払い）",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "お支払いは、すべてStripeを通じて、安全に処理されます。"
              },
              {
                "text": "当サービスは、クレジットカードの情報を取得せず、保存しません。お支払いはStripeで直接行われます。"
              },
              {
                "text": "お支払いは購入の時点で確定します。クレジットは、確定後すぐにアカウントで使えるようになります。"
              }
            ]
          }
        ]
      },
      {
        "heading": "第3条（クレジットの有効期限）",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "クレジットの有効期限は、**購入日から**数えます。期間は上の表のとおりです。"
              },
              {
                "text": "有効期限内に使われなかったクレジットは、**自動的に失効し、払い戻しや、ほかの特典への交換はできません。**"
              },
              {
                "text": "有効期限があるのは、定期的にレッスンを受けることが、語学の学習に役立つからです。"
              },
              {
                "text": "各クレジットの有効期限は、ダッシュボードの「クレジット」ページで、いつでも確認できます。"
              }
            ]
          }
        ]
      },
      {
        "heading": "第4条（レッスンの予約）",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "クレジットは、レッスンの予約を確定した時点で、自動的に使われます。"
              },
              {
                "text": "有効期限が近いクレジットから優先的に使用されます。無駄に失効することを防ぐためです。"
              }
            ]
          }
        ]
      },
      {
        "heading": "第5条（生徒側のキャンセル）",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "**レッスン開始の6時間以上前**にキャンセルした場合：使ったクレジットは全額アカウントに戻り、新しい予約に使えます。"
              },
              {
                "text": "**レッスン開始の6時間前を過ぎて**キャンセルした場合：クレジットは**戻りません**。"
              },
              {
                "text": "キャンセルは、サイトのレッスンのページから行ってください。メールなどほかの方法で、6時間前を過ぎてからキャンセルを申し出られた場合、クレジットが戻ることは保証できません。"
              }
            ]
          }
        ]
      },
      {
        "heading": "第6条（欠席・連絡なしの不参加）",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "レッスン前にリマインドメールをお送りしますが、メールの未着等にかかわらず、レッスン日時はご自身でご確認くださいますようお願いいたします。"
              },
              {
                "text": "講師は、このリマインド以外に、ビデオ通話、チャット、そのほかの方法で、生徒に連絡したり、レッスンに呼びかけたりすることはしません。"
              },
              {
                "text": "予約した時刻から**10分**以内に生徒が参加しなかった場合、そのレッスンは「欠席」とみなし、そのクレジットは**全額使われたものとして扱われます**。払い戻しや、自動的な振り替えはありません。"
              },
              {
                "text": "欠席の記録は、10分間の待機時間を待った講師が、手作業で行います。"
              }
            ]
          }
        ]
      },
      {
        "heading": "第6条の2（レッスン中の接続や機器の問題）",
        "blocks": [
          {
            "t": "p",
            "text": "当サービスは、インターネットを通じて提供されます。安定したインターネット接続と、正常に動くパソコンやゲーム機を用意することや、ゲームをインストールして更新しておくことは、生徒または保護者の方の責任です。この条は、レッスン中に技術的な問題が起きたとき、どこまでが対象でどこからが対象外かをはっきりさせるものです。ご契約の方の安心のためであり、この寛容な扱いが悪用されることを防ぐためでもあります。"
          },
          {
            "t": "p",
            "text": "**問題が運営者・講師の側にある場合**"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "講師が都合で対応できない場合や、当サービスのシステムに問題があってレッスンができない場合は、レッスンのどの時点で起きたかに関わらず、クレジットを**全額返却**します。"
              }
            ]
          },
          {
            "t": "p",
            "text": "**原則：問題が生徒の側にある場合はクレジットを使ったものとして扱います**"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "インターネットの接続が不安定、電波が弱い、ほかの機器が通信量を使っている、生徒のゲーム機やパソコンの不具合などは、生徒の側の責任です。"
              },
              {
                "text": "原則として、生徒が接続できなかった場合や、接続しても切断されてすぐに戻れなかった場合は、**クレジットを使ったものとして扱います**。講師は、生徒が戻るのを待って、50分間ずっと部屋にいますが、それはクレジットの返却を保証するものではありません。"
              },
              {
                "text": "この原則は、一度も入れなかった場合（欠席、第6条）にも、一度入ったあとで切断され戻れなかった場合にも当てはまります。"
              }
            ]
          },
          {
            "t": "p",
            "text": "**唯一の例外：最初の10分以内の連絡**"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "予約した時刻から**10分以内**に、生徒が講師に（メッセージ、レッスンのページのチャット、入れた場合は口頭で）、接続、ゲーム機、またはパソコンに問題があり、レッスンが難しそうだと連絡してきた場合は、クレジットを**全額返却**します。"
              },
              {
                "text": "生徒の側の問題について、この10分以内の連絡が唯一の例外です。10分を過ぎた場合は、上の原則が適用されます。"
              }
            ]
          },
          {
            "t": "p",
            "text": "**異議の申し立て（特定のケースのみ）**"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "異議の申し立てができるのは、生徒が**一度はレッスンに入ったが、切断されてすぐに戻れず**、最初の10分以内にも連絡できなかった場合に限ります。"
              },
              {
                "text": "このケースでは、生徒または保護者の方は、使われたクレジットの見直しを求めることができます。レッスンの予定時刻から**2時間以内**に、サポート用のメールまたはレッスンのページのチャットで、何が起きたかをご説明ください。個別に確認しますが、返却をお約束するものではありません。"
              },
              {
                "text": "一度も入れなかった場合（単なる欠席）は、異議の申し立てはできません。第6条がそのまま適用されます。"
              },
              {
                "text": "2時間を過ぎてからの申し立て、または第5条のキャンセル期限をすでに過ぎていたレッスンについての申し立ては、第5条（キャンセル）が適用されるものとして判断します。"
              }
            ]
          },
          {
            "t": "p",
            "text": "**確認の方法**"
          },
          {
            "t": "ul",
            "items": [
              {
                "text": "技術的な問題があったかどうか、どちら側の問題かは、レッスン中ずっとその場にいて状況を見ている講師が確認します。"
              },
              {
                "text": "運営者は、何が起きたかを誠意をもって確認します。このことは、法律で消費者に認められている権利を制限するものではありません。"
              }
            ]
          }
        ]
      },
      {
        "heading": "第7条（講師側のキャンセル）",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "講師が都合（急な用事や対応できない事情）で、予約済みのレッスンをキャンセルする場合は、そのクレジットを全額アカウントに返却し、有効期限を30日間延長します。"
              },
              {
                "text": "可能な限り、事前にお知らせします。"
              }
            ]
          }
        ]
      },
      {
        "heading": "第8条（現金での払い戻し）",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "購入したクレジットは、お支払いが確定したあとは、**現金での払い戻しはできません**。ただし、次の場合は除きます。",
                "sub": [
                  "請求に誤りがあったことが確認できた場合（二重請求、金額の間違いなど）",
                  "適用される法律で求められている場合"
                ]
              },
              {
                "text": "購入後の都合による取りやめ、気が変わった場合、有効期限内に使わなかった場合のクレジットは、払い戻しをしません。"
              }
            ]
          }
        ]
      },
      {
        "heading": "第9条（退会）",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "退会するとき、有効期限内で未使用のクレジットは、**自動的には払い戻されません**。"
              },
              {
                "text": "個別の事情についてご相談の場合は、contact@speaksquad.co までご連絡ください。ケースごとに確認しますが、払い戻しをお約束するものではありません。"
              }
            ]
          }
        ]
      },
      {
        "heading": "第10条（行動規範に違反した場合の停止）",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "利用規約で定めた行動のルールに重大な違反があった場合（講師への暴言など）、運営者は、アカウントを停止し、残りのクレジットを払い戻しなく取り消すことができます。"
              }
            ]
          }
        ]
      },
      {
        "heading": "第11条（価格の変更）",
        "blocks": [
          {
            "t": "ul",
            "items": [
              {
                "text": "価格を変更しても、すでに購入されたクレジットには影響しません。"
              },
              {
                "text": "すでに購入されたクレジットは、購入の時点の価値と条件が維持されます。"
              }
            ]
          }
        ]
      },
      {
        "heading": "第12条（お問い合わせ）",
        "blocks": [
          {
            "t": "p",
            "text": "この規約や、特定の購入についてのご質問：contact@speaksquad.co"
          },
          {
            "t": "p",
            "text": "運営者：Hugo Correia（ウーゴ コヘイヤ）"
          },
          {
            "t": "p",
            "text": "この規約には日本語版とポルトガル語版があります。内容に違いがある場合は、日本語版が優先します。"
          }
        ]
      }
    ]
  }
};

export const tokushohoContent: Record<"pt" | "jp", LegalContent> = {
  "pt": {
    "metaTitle": "Informações do vendedor — SpeakSquad",
    "metaDescription": "Quem vende e em que condições: informações do vendedor e condições de venda dos créditos do SpeakSquad (lei japonesa de transações comerciais).",
    "sectionCode": "08",
    "sectionLabel": "vendedor",
    "title": "Informações do vendedor (Lei de Transações Comerciais Específicas do Japão)",
    "updatedLabel": "Última atualização",
    "updatedAt": "13 de dezembro de 2026",
    "intro": [
      {
        "t": "p",
        "text": "Esta página reúne as informações sobre o vendedor e as condições de venda dos créditos de aula do SpeakSquad, conforme a Lei de Transações Comerciais Específicas do Japão (特定商取引法)."
      },
      {
        "t": "table",
        "head": [
          "Item",
          "Informação"
        ],
        "rows": [
          [
            "Vendedor",
            "Hugo Correia（ウーゴ コヘイヤ）（nome do negócio: SpeakSquad）"
          ],
          [
            "Responsável",
            "Hugo Correia（ウーゴ コヘイヤ）"
          ],
          [
            "Endereço",
            "Informado sem demora a quem pedir. O pedido deve ser feito por e-mail para contact@speaksquad.co"
          ],
          [
            "Telefone",
            "Informado sem demora a quem pedir. O pedido deve ser feito por e-mail para contact@speaksquad.co"
          ],
          [
            "E-mail",
            "contact@speaksquad.co"
          ],
          [
            "Site",
            "https://www.speaksquad.co"
          ],
          [
            "Serviço",
            "Aulas particulares de inglês, uma pessoa por vez, usando jogos (Minecraft, Fortnite) e uma ferramenta de videochamada"
          ],
          [
            "Preço",
            "Aula avulsa ¥2.800, Pacote 5 aulas ¥13.000, Pacote 10 aulas ¥24.000. O valor exibido é o total a pagar"
          ],
          [
            "Custos além do preço",
            "Nenhum. A conexão com a internet, as tarifas de comunicação e a compra dos jogos ficam por conta do cliente"
          ],
          [
            "Forma de pagamento",
            "Cartão de crédito (pagamento processado pelo Stripe)"
          ],
          [
            "Momento do pagamento",
            "O pagamento é confirmado no momento da compra"
          ],
          [
            "Quando o serviço é prestado",
            "Os créditos ficam disponíveis logo depois da confirmação do pagamento. A aula é dada no dia e horário reservados"
          ],
          [
            "Validade dos créditos",
            "A partir da data da compra: aula avulsa 20 dias, Pacote 5 aulas 45 dias, Pacote 10 aulas 90 dias. Créditos fora do prazo expiram"
          ],
          [
            "Cancelamento, devolução e reembolso",
            "Cancelando uma aula com 6 horas ou mais de antecedência, o crédito volta por inteiro. Com menos de 6 horas, ele não volta. Se o professor cancelar, o crédito volta e a validade ganha 30 dias. Créditos comprados não são reembolsados em dinheiro, exceto em caso de erro na cobrança. Na venda pela internet não existe, pela lei, o direito de desistir em 8 dias (クーリング・オフ). Mais detalhes nos [Termos de Compra de Créditos](/ptbr/purchase-terms)(/ptbr/purchase-terms)"
          ],
          [
            "O que é preciso para as aulas",
            "O jogo instalado e atualizado, um computador ou console, um dispositivo com câmera para a videochamada e conexão estável à internet (headset recomendado)"
          ],
          [
            "Contato e horário de atendimento",
            "Por e-mail, contact@speaksquad.co. Segunda a sexta, das 10h às 17h (horário do Japão)"
          ]
        ]
      },
      {
        "t": "p",
        "text": "Esta página existe em português e em japonês. Em caso de diferença, vale a versão em japonês."
      }
    ],
    "sections": []
  },
  "jp": {
    "metaTitle": "特定商取引法に基づく表記 — SpeakSquad",
    "metaDescription": "SpeakSquadのクレジットの販売者情報と販売条件（特定商取引法に基づく表記）。",
    "sectionCode": "08",
    "sectionLabel": "tokushoho",
    "title": "特定商取引法に基づく表記",
    "updatedLabel": "最終更新",
    "updatedAt": "2026年12月13日",
    "intro": [
      {
        "t": "p",
        "text": "このページは、特定商取引法に基づき、SpeakSquadのクレジット（レッスン回数券）の販売者情報と販売条件をご案内するものです。"
      },
      {
        "t": "table",
        "head": [
          "項目",
          "内容"
        ],
        "rows": [
          [
            "販売業者",
            "Hugo Correia（ウーゴ コヘイヤ）（屋号：SpeakSquad）"
          ],
          [
            "運営責任者",
            "Hugo Correia（ウーゴ コヘイヤ）"
          ],
          [
            "所在地",
            "ご請求があった場合、遅滞なくお知らせします。ご請求は、メール contact@speaksquad.co までお送りください"
          ],
          [
            "電話番号",
            "ご請求があった場合、遅滞なくお知らせします。ご請求は、メール contact@speaksquad.co までお送りください"
          ],
          [
            "メールアドレス",
            "contact@speaksquad.co"
          ],
          [
            "サイトURL",
            "https://www.speaksquad.co"
          ],
          [
            "サービスの内容",
            "ゲーム（Minecraft、Fortnite）とビデオ通話ツールを使った、マンツーマンのオンライン英語レッスン"
          ],
          [
            "販売価格",
            "単発レッスン 2,800円、5回コース 13,000円、10回コース 24,000円。表示の金額が、お支払いいただく総額です"
          ],
          [
            "販売価格以外の必要料金",
            "ありません。インターネット接続料金、通信料金、ゲームの購入費用は、お客様のご負担です"
          ],
          [
            "お支払い方法",
            "クレジットカード（Stripeによる決済）"
          ],
          [
            "お支払い時期",
            "購入の手続きの時点で、決済が確定します"
          ],
          [
            "サービスの提供時期",
            "決済の確定後すぐに、クレジットをご利用いただけます。レッスンは、ご予約いただいた日時に提供します"
          ],
          [
            "クレジットの有効期限",
            "購入日から、単発レッスンは20日間、5回コースは45日間、10回コースは90日間です。有効期限を過ぎたクレジットは失効します"
          ],
          [
            "申込みの撤回・キャンセル・返金",
            "レッスンの開始の6時間以上前にキャンセルした場合は、クレジットが全額戻ります。6時間前を過ぎた場合は戻りません。講師の都合でレッスンがキャンセルされた場合は、クレジットを返却し、有効期限を30日間延長します。購入したクレジットの現金での払い戻しは、請求の誤りがあった場合を除き、できません。通信販売には、法律上のクーリング・オフ制度はありません。詳しくは[クレジット購入規約](/purchase-terms)(/purchase-terms)をご覧ください"
          ],
          [
            "レッスンに必要なもの",
            "インストール・更新済みのゲーム、パソコンまたはゲーム機、ビデオ通話用のカメラ付きの機器、安定したインターネット接続（ヘッドセット推奨）"
          ],
          [
            "お問い合わせ・受付時間",
            "メール contact@speaksquad.co。月曜日から金曜日の10時から17時（日本時間）"
          ]
        ]
      },
      {
        "t": "p",
        "text": "このページには日本語版とポルトガル語版があります。内容に違いがある場合は、日本語版が優先します。"
      }
    ],
    "sections": []
  }
};

