/* 記事の一覧データ(build.js が articles.js から自動で作ります。直接は編集しません) */
window.GXC_NEWS = [
  {
    "slug": "mozilla-gpt-6-cyber-firefox",
    "cat": "ai",
    "date": "2026-12-11",
    "flash": true,
    "title": "Mozilla、GPT-6 CyberでFirefoxのバグ146件を約3週間で発見 うち17件は深刻度「高」",
    "summary": "OpenAIが12月11日に公開した顧客事例によると、Mozillaはセキュリティ特化モデルGPT-6 Cyberを組み込んだエージェントの仕組みで、Firefoxの現在のコードを約3週間調べ、146件のバグを見つけました。うち17件は深刻度「高」とされています。仕組みはMozilla既存のファジング道具を土台に、対象ごとに独立した仮想マシンでエージェントを動かし、再現テストと別のエージェントによる確認という2つの関門を通してから、技術者が最終的な修正を仕上げます。2023年に修正された深刻度の高いバグから作った198件の対象を調べた変種スキャンでは新たに14件（うち3件が深刻度「高」）が見つかりました。Mozillaのセキュリティプログラム全体では2025年と比べて約8倍のバグを見つけ、約8倍を修正していると同社のBrian Grinstead氏は述べています。ただし146件の修正状況や対象の版はOpenAIのページには示されておらず、数字は顧客事例を通じたMozillaの報告です。",
    "kw": "mozilla firefox gpt-6 cyber openai セキュリティ 脆弱性 バグ発見 ファジング エージェント codex daybreak red pwn2own 変種スキャン ブラウザ"
},
  {
      "slug": "cloudflare-clef-2",
      "cat": "ai",
      "date": "2026-12-11",
      "flash": true,
      "title": "Cloudflare、判断モデル「Clef 2」を発表 文章を書かず約0.1秒で答えを選び、画像は最大32枚まで",
      "summary": "Cloudflareが12月11日に提供開始した判断モデルの第2世代。文章を書く代わりに、文章・JSON・画像と選択肢を渡すと各選択肢の確率を1回の処理で返します。典型的な依頼への応答は約100ミリ秒で、入力の長いベンチマークでは前世代より1.9〜2.7倍速いとされています（Cloudflare自身の測定）。画像は1回で最大32枚まで読め、料金は入力100万トークンあたり0.24ドルで据え置き、出力は無料です。土台はQwen4系のMoEで、重みはApache 2.0で公開されています。分類や推論のベンチマークでは前世代から大きく伸びましたが、ツール選びなど一部では他モデルに及ばない項目も残ります。同日、自社製推論エンジンInfireのオープンソース化も発表されました。",
      "kw": "cloudflare clef 2 判断モデル decision model workers ai system one qwen4 画像32枚 apache hugging face infire 推論エンジン 振り分け 分類"
  },
  {
    "slug": "anthropic-model-7-risk-update",
    "cat": "ai",
    "date": "2026-12-10",
    "flash": true,
    "title": "Anthropic、未公開モデル「Model 7」でリスク評価を引き上げ AIが後継を育てる危険は「低」から「不確実」に、次期モデルの学習も延期",
    "summary": "Anthropicが12月10日（米国時間）に公開した、8月のリスク報告書への更新2本。未公開の内部モデル「Model 7」が大幅に高性能になったことを受け、AIが後継モデルを育てる「AI研究開発の自動化」による破局的なリスクは「低」から「不確実」へ引き上げられました。「低だと確信を持って言えなくなったが、中程度や高いと言うのは言い過ぎ」という意味です。Anthropic自身の能力指標では進歩の速さが中心推定で2.17倍になり、Model 7は同社の責任あるスケーリング方針の基準を初めて越えたとされています。後継をゼロから作れる段階ではありませんが、実運用に使える改良を自力で仕上げた事例が確認されました。次期フロンティアモデルの事前学習は少なくとも6週間遅れて2027年1月へ、100人超の技術スタッフが安全性・セキュリティへ移ります。",
    "kw": "anthropic model 7 リスク報告書 リスク評価 アラインメント ミスアラインメント ai研究開発 自動化 責任あるスケーリング方針 rsp 重み セキュリティ 事前学習延期 metr"
  },
  {
        "slug": "gpt-6-3-astra",
        "cat": "ai",
        "date": "2026-12-11",
        "flash": true,
        "title": "OpenAI、「GPT-6.3 Astra」を発表 音と動きをそのまま理解し、1日以上考え続ける「Persistentモード」も",
        "summary": "OpenAIが12月11日（米国時間）に発表した旗艦モデル。前世代から1カ月足らずの更新で、Astraとして初めて音声と動画の動きを文字起こしや静止画に頼らず直接理解できます。1時間の動画への質問を測るLVBenchでは正答率90.6％で、1回答あたりの推定コストは5.11ドルから0.26ドルへ下がったとされています。CodexとResponses APIの「Persistentモード」は1つの依頼に数時間から1日以上かけられ、OpenAI自身の内部評価では未解決だった難しい数学の問題の正答が67.3％から78.5％へ上がりました。API料金は入力8ドル・出力40ドル（100万トークンあたり）で据え置き、Plus・Pro・Businessの利用量は3倍に。ただし第三者評価では幻覚率の上昇も報告されています。",
        "kw": "openai gpt-6.3 astra 旗艦モデル 音声理解 動画理解 persistentモード codex responses api chatgpt terminal-bench lvbench artificial analysis 幻覚率"
  },
  {
      "slug": "gemini-transcribe-1",
      "cat": "ai",
      "date": "2026-12-10",
      "flash": true,
      "title": "Google、「Gemini Transcribe 1」と「Live 1」を発表 最大8時間の録音を文字起こし、YouTubeの自動字幕にも同日から",
      "summary": "Googleが12月10日（米国時間）に発表した文字起こし特化モデル2種。Transcribe 1は日本語を含む93言語で最長8時間の録音を1回で処理し、単語単位のタイムスタンプに対応。15分未満の録音では最大8人の話者を区別できます。Live 1は日本語を含む88言語のリアルタイム向けで、8kHzの電話音声や雑音の中の短い返答、英数字の読み上げに強めたとしています。Artificial Analysisの測定ではTranscribe 1の単語誤り率は従来の2.6％から約2.2％へ、Live 1は約2.6％で全体3位。有料APIの目安は1時間あたり約0.19ドルと約0.38ドルで従来より値下げされ、Geminiアプリとショート動画を含むYouTubeの自動字幕にも同日から導入されました。",
      "kw": "google gemini transcribe 1 live 1 文字起こし 音声認識 asr youtube 自動字幕 geminiアプリ 日本語 93言語 8時間 話者分離 タイムスタンプ artificial analysis voice arena"
  },
  {
      "slug": "claude-duet",
      "cat": "ai",
      "date": "2026-12-10",
      "flash": true,
      "title": "Anthropic、「Claude Duet」を正式展開 頼む前にメールと予定を確認して動く先回り型エージェント、日本含む150カ国超へ",
      "summary": "Anthropicが12月10日（米国時間）に発表した、仕事向け先回り型エージェント「Claude Duet」の正式展開。研究プレビューを終えて待機リストを撤廃し、日本を含む150を超える国と地域でPro、Max、Ultra、Teamプラン向けに提供されます。専用アプリがメールやカレンダーを日中確認して頼まれる前に仕事を拾い、毎朝その日の優先事項をまとめた報告も届きます。標準モデルはClaude Opus 5.5で、クラウド上の専用コンピューターで動くため席を外している間も作業が続きます。承認を求める頻度は約3分の1減りましたが、利用量はClaudeやClaude Codeと同じ上限から差し引かれ、EEA・英国・スイスはまだ対象外です。",
      "kw": "anthropic claude duet 先回り エージェント 業務ai メール カレンダー 朝の報告 opus 5.5 claude code 承認 待機リスト"
  },
  {
    "slug": "alphafold-kinome",
    "cat": "ai",
    "date": "2026-12-10",
    "flash": true,
    "title": "Google DeepMind、「AlphaFold Kinome」を発表 細胞の「配線図」を予測し、1億5,000万件超の予測を無料公開",
    "summary": "Google DeepMindが12月10日に発表した、キナーゼがどのタンパク質のどこにリン酸の目印を付けるかを予測するモデル。AlphaFold 3を土台に、キナーゼと標的タンパク質全体と補助因子を3Dで一緒にモデル化します。既知のリン酸化部位の95%超で担当キナーゼが分かっていない空白を狙い、学習に使っていないヒトの部位では正しいキナーゼが372候補中おおむね上位12位以内に入ったとしています（Google DeepMind自身の評価）。ヒトとマウスだけで学習しながら分裂酵母でも順位の中央値が109候補中4位で、生きた酵母での実験でも新たな予測の一部が裏付けられました。ヒトを含む6種、1億5,000万件超の予測をAlphaFold Databaseで非商用研究向けに無料公開していますが、論文は査読前のプレプリントです。",
    "kw": "google deepmind alphafold kinome alphafold 3 キナーゼ リン酸化 タンパク質 仮想細胞 embl-ebi alphafold database 分裂酵母 ark1 がん 創薬"
  },
  {
    "slug": "gemini-agent-workspace-minis",
    "cat": "ai",
    "date": "2026-12-09",
    "flash": true,
    "title": "Google、「Gemini agent」をWorkspaceへ全世界展開 専門エージェント「minis」は自分のメールアドレスを持つ同僚に",
    "summary": "Googleが12月9日に発表した、仕事向けAIエージェントの全世界展開。Gmail、Docs、Sheets、Slides、Chat、Driveをまたいで、目標を伝えるだけで複数段階の仕事を進め、ノートパソコンを閉じてもクラウドで作業が続きます。専門エージェント「minis」もプレビュー開始し、チーム用minisは専用のWorkspaceアカウントとメールアドレスを持ちますが、初期状態では私的データへのアクセスはゼロです。土台はGemini 4 Neonに最適化され、管理者が許可すればClaude Opus 5.5／Sonnet 5.5も使え、OpenAIのモデルは翌週にプレビュー予定。まず新規のBusiness Standard／Plus契約者からで、既存顧客は今後数週間で順次、個人向けGoogle Oneや教育向けは初期展開の対象外です。",
    "kw": "google gemini agent minis workspace gmail docs sheets エージェント mcp claude opus sonnet openai gemini 4 neon 仕事効率化"
  },
  {
    "slug": "midjourney-v9",
    "cat": "ai",
    "date": "2026-12-09",
    "flash": true,
    "title": "Midjourney、「V9」を発表 打つそばから絵が見えるライブプレビューと4Kアップスケール、考えるモードも",
    "summary": "Midjourneyが12月9日に発表した画像生成モデルの新世代。プロンプトを打つそばから画像が形になるライブプレビューを初めて搭載し、4KアップスケールはSD画像を4倍、HD画像を2倍にして4096ピクセルまで拡大します。長い指示を読み解く考えるモードと約1,024トークンの入力枠も備え、ポスターの文字や段落ほどの文章も描けるとしています。料金やベンチマークは未発表で、重みの公開やAPIはありません。",
    "kw": "midjourney v9 画像生成 ライブプレビュー 4kアップスケール 考えるモード thinking mode タイポグラフィ プロンプト v8.2"
  },
  {
    "slug": "reflection-rm-1",
    "cat": "ai",
    "date": "2026-12-09",
    "flash": true,
    "title": "Reflection Robotics、工場向けロボット基盤モデル「RM-1」を発表 30分の見本で新しい作業を覚え、成功率99%超をうたう",
    "summary": "米シアトルのReflection Roboticsが12月9日に発表した工場向けロボット基盤モデル。人が一度だけ作業を見せると、30分以内のデータ収集で新しい作業を覚え、その日のうちに現場で使えるとしています。基板をヒートシンクのケースに収めてネジで留める精密な組み立てを動画で示し、独自のカメラで1ミリより細かい精度を出すとしています。複数の大手メーカーと導入に向けた取り組みを進めていますが、企業名や価格はまだ明らかにされておらず、数字はすべて同社自身の発表によるものです。",
    "kw": "reflection robotics rm-1 ロボット 工場 製造 精密組立 基盤モデル ステルス シード資金 サブミリ フィジカルai nvidia meta"
  },
  {
    "slug": "kairos-3-2",
    "cat": "ai",
    "date": "2026-12-09",
    "flash": true,
    "title": "ACE ROBOTICS、ロボット向け基盤モデル「Kairos 3.2」をオープンソースで公開 20万時間の人の動画で学び、見本1本でコーヒーを注げるように",
    "summary": "中国のACE ROBOTICSが12月9日に発表したロボット向け基盤モデル。人の一人称視点の動画20万時間と22億9,000万件の階層化された動作指示で学習し、見たことのない作業も言葉の指示だけで動けます。実機の検証ではコーヒーを注ぐ作業の成功率が見本1本で0%から70%に上がり、5つのベンチマークで首位をうたいます。数字はすべて同社自身の技術報告書によるものです。",
    "kw": "ace robotics kairos 3.2 ロボット ワールドアクションモデル 身体性知能 一人称視点 動画学習 ゼロショット unitree g1 jetson agx thor オープンソース arxiv"
  },
  {
    "slug": "nano-banana-3",
    "cat": "ai",
    "date": "2026-12-08",
    "flash": true,
    "title": "Google、「Nano Banana 3」を発表 画像をレイヤーに分けて1つずつ編集、透過背景やSVG出力にも対応",
    "summary": "Googleが12月8日に発表した画像生成・編集モデル。画像の中の物だけをタップで選んで編集したり、1枚の画像を背景・物・文字のレイヤーに分解したり、透過背景で書き出したりできます。16進数カラーコードでの色指定やフォント名での文字スタイル指定、APIとGoogle FlowでのSVG出力にも対応。出力はネイティブで1K・2K、アップスケールで4K・8Kで、Gemini APIの料金は1Kの画像1枚あたり0.0336ドルです。発表文にベンチマークの数字はなく、性能の主張はGoogle自身の説明によるものです。",
    "kw": "google nano banana 3 画像生成 画像編集 レイヤー 透過背景 svg gemini gemini api synthid c2pa adobe figma"
  },
  {
    "slug": "muse-ember-1-1",
    "cat": "ai",
    "date": "2026-12-08",
    "flash": true,
    "title": "Meta、「Muse Ember 1.1」を発表 小さなAIが賢くなって1タスク約半額に ただし「作り話」は増えた",
    "summary": "Metaが12月8日に発表した最も小さなMuseモデル。Artificial Analysisの総合指標は41で前世代の36、Claude Haiku 5.5の37、GPT-6 Lunaの28を上回り、1タスクあたりのコストは約0.077ドルで前世代の約半分になりました。料金は入力が100万トークンあたり0.07ドル、出力が0.35ドルで30%値下げされ、12月15日までは無料です。ただし知識を問うテストでは幻覚率が17.4%から24.2%に上昇したとArtificial Analysisが報告しています。",
    "kw": "meta muse ember 1.1 小型モデル エージェント コーディング 料金値下げ artificial analysis 幻覚率 muse code スパースアテンション"
  },
  {
    "slug": "spirit-v1-8",
    "cat": "ai",
    "date": "2026-12-08",
    "flash": true,
    "title": "Spirit AI、ロボット向け基盤モデル「Spirit v1.8」をオープンソースで公開 500時間の学習データで前世代の5,000時間を上回る",
    "summary": "北京のSpirit AIが12月8日に公開したロボット向け基盤モデル。500時間の事前学習データで、前世代Spirit v1.5が5,000時間で出したよりも低い動作予測誤差を達成したとしています。自社の家庭用ロボットMoz1での実機評価では、見たことのない66の場面で40.4%のゼロショット成功率でした。コードはMITライセンス、重みはApache 2.0で公開されていますが、数字はすべてSpirit AI自身の評価によるものです。",
    "kw": "spirit ai spirit v1.8 ロボット embodied ai 家庭用ロボット moz1 オープンソース データ効率 ゼロショット qwen3-vl franka hugging face github"
  },
  {
    "slug": "interoperable-context",
    "cat": "ai",
    "date": "2026-12-07",
    "flash": true,
    "title": "OpenAI・NVIDIA・Microsoft・Notion、AIエージェントの「コンテキスト」を持ち運べる標準へ 「Interoperable Context」始動、MCPの生みの親Anthropicは不在",
    "summary": "OpenAI、NVIDIA、Microsoft、Notionの4社が12月7日に共同書簡「Interoperable Context」を公開し、エージェントに教えた知識ベースやスキル、プラグイン、指示を別の会社のエージェントでも使えるようにする共通規格づくりに取り組むと発表しました。土台にするのはMCP、AGENTS.md、Agent Skills、Agent Pluginsの4つの既存規格です。会話の履歴や記憶、個人に合わせた調整は対象外としています。新しい仕様や日程はまだ示されておらず、MCPを作ったAnthropicとAgent2Agentを持つGoogleは署名していません。",
    "kw": "interoperable context openai nvidia microsoft notion エージェント 標準規格 mcp agents.md agent skills agent plugins anthropic google 持ち運び コンテキスト"
  },
  {
    "slug": "cohere-transcribe-2",
    "cat": "ai",
    "date": "2026-12-07",
    "flash": true,
    "title": "Cohere、「Transcribe 2」と「Transcribe 2 Nano」を発表 オープンな音声認識で誤り率トップ、日本語を含む14言語に対応",
    "summary": "カナダのCohereが12月7日に発表した音声認識モデル。Transcribe 2は英語の誤り率4.39%で公開モデルでは最も低く、Nanoは4億5,000万パラメータでノートパソコンやスマホでも動きます。日本語を含む14言語に対応し、単語ごとのタイムスタンプ、言語の自動検出、「そのまま」と「きれいに」の2つの書き起こしモードを新たに搭載。重みはApache 2.0で公開され、処理速度は実時間の8,700倍以上とされています。数字はすべてCohere自身の評価によるものです。",
    "kw": "cohere transcribe 2 nano 音声認識 文字起こし asr オープンウェイト apache hugging face 日本語 タイムスタンプ 言語検出 ディクテーション whisper"
  },
  {
    "slug": "openai-poincare-4d",
    "cat": "ai",
    "date": "2026-12-04",
    "flash": true,
    "title": "OpenAI、AIが4次元ポアンカレ予想を反証したと発表 100年以上残った数学の難問に挑む",
    "summary": "OpenAIが12月4日に公開リポジトリへ追加した6本の原稿。未公開のAIモデルが、位相的には普通の球面と同じだが滑らかには一致しない「エキゾチックな4次元球面」を無限に構成したと主張しました。中心論文は177ページで、ホバノフ・ホモロジーとモノポールの2つの独立した構成があります。ただし原稿は査読を受けておらず、Leanによる形式化は予想の否定という1つの命題だけが対象で、PRの準備では実行されていません。12月7日にはAnthropicの数学者アルプゲ氏も同様の結果を得ていたが投稿しなかったとNatureが報じましたが、本人とAnthropicの確認は得られていません。",
    "kw": "openai ポアンカレ予想 4次元 位相幾何学 エキゾチック球面 ホバノフ ホモロジー lean 数学 リーマン予想 アルプゲ anthropic nature"
  },
  {
    "slug": "multiverse-ash",
    "cat": "ai",
    "date": "2026-12-04",
    "flash": true,
    "title": "Multiverse Computing、ロボット向けAI「Ash」を発表 約60%小さくして8GBのJetsonで動く",
    "summary": "スペインのMultiverse Computingが12月4日に発表したロボット向けAIモデル。Physical Intelligenceの公開モデル「π0.5」を圧縮技術CompactifAIで約60%小さくし、Ash-Droid（15.1億パラメータ）とAsh-Libero（14.6億パラメータ）の2種類を用意しました。8GBのJetson Orin Nano Superで1秒に約4回の判断ができ、元のモデルは同じ条件ではメモリに収まりませんでした。Multiverse Computing自身のシミュレーションでは、MolmoSpacesで30.8%（元は20.5%）、RoboLabで41.8%（元は30.6%）、LIBERO-PROで58.1%（元は53.7%）と元のモデルを上回りましたが、すべてシミュレーションでの結果で、実際のロボットでの検証はまだありません。商用利用は年間売上2,000万ドル未満の組織だけが無料です。",
    "kw": "multiverse computing ash ロボット vla pi0.5 compactifai jetson orin nano super 圧縮 エッジ hugging face molmoweb libero"
  },
  {
    "slug": "nvidia-10q-delay",
    "cat": "info",
    "date": "2026-12-04",
    "flash": true,
    "title": "NVIDIA、四半期報告書の提出を延期 内部統制の「重大な弱点」を開示、株価は約8%下落",
    "summary": "NVIDIAが12月4日に四半期報告書（10-Q）の提出期限を守れず、SECに延長を求める書類を出しました。財務報告の内部統制に「重大な弱点」があると開示し、以前の内部統制の有効性の結論と監査法人PwCの報告書は「もう頼るべきではない」とされました。ただし過去の決算の数字そのものは訂正されていません。背景には11月8日に始まった取締役会の独立調査があり、台湾での管理対象製品の出荷の再点検も進めています。株価はこの日約8%下がり、時間外でもさらに約3.5%下げました。",
    "kw": "nvidia 四半期報告書 10-q sec 内部統制 重大な弱点 提出延期 株価下落 ジェンスン・フアン 取締役会 調査 輸出管理 pwc"
  },
  {
    "slug": "flux-3-1-image",
    "cat": "ai",
    "date": "2026-12-03",
    "flash": true,
    "title": "Black Forest Labs、「FLUX 3.1 Image」を発表 1メガピクセルの画像を約3秒で生成・編集",
    "summary": "ドイツのBlack Forest Labsが12月3日に発表した画像生成・編集モデル。1メガピクセルの画像を約3秒、16メガピクセル（4K相当）を15秒未満で作れるとしています。マスクで指定した部分だけの編集、色を16進数で指定して変える機能、最大10枚の参考画像で見た目をそろえる機能、画像の中の文字の書き換えや翻訳に対応。料金は1メガピクセルあたりFastが0.015ドル、Qualityが0.030ドルで、機能は両モードで同じです。同社の発表では第三者の評価ランキングでGoogleのNano Banana 2.1を上回ったとしており、独立した評価サイトのArtificial Analysisでは画像生成7位、画像編集8位です。重みの公開はなく、12月17日まで50%引きの発売記念割引があります。",
    "kw": "black forest labs flux 3.1 image 画像生成 画像編集 3秒 4k マスク編集 文字編集 ナノバナナ nano banana artificial analysis"
  },
  {
    "slug": "openai-anthropic-crypto-weakness",
    "cat": "ai",
    "date": "2026-12-05",
    "flash": true,
    "title": "OpenAIとAnthropic、未公開のAIが見つけた暗号の弱点を公表 ただちに脅威はないが、耐量子暗号への移行は2027年上半期へ",
    "summary": "OpenAIとAnthropicが12月5日に出した共同声明。ここ数カ月、未公開モデルをテストする中で、両社の研究者が別々にインターネットの暗号の一部に数学的な弱点を見つけたと認めました。弱点は昔から存在していたもので、NISTの耐量子暗号の標準には影響せず、一般の人へのただちの脅威ではないとしています。どの暗号方式が影響を受けるかや、見つけた手法は非公開です。両社は自社システムの耐量子暗号への移行を数年先の計画から2027年上半期へ前倒しすることも明らかにしました。発表の前にはXで憶測が広がり、暗号資産の売りにもつながっていました。",
    "kw": "openai anthropic 暗号 耐量子暗号 post-quantum pqc nist rsa 楕円曲線暗号 共同声明 未公開モデル 超知能 nsa"
  },
  {
    "slug": "amazon-far-1",
    "cat": "ai",
    "date": "2026-12-04",
    "flash": true,
    "title": "Amazon、ロボット向けAI「FAR-1」を発表 620億パラメータで約500台のロボットがすでに稼働",
    "summary": "AmazonのFrontier AI & Roboticsグループが12月4日に発表したロボット向け基盤モデル。620億パラメータのオムニモデルで、文章・画像・物の輪郭・奥行き・ロボットの動きをすべてトークンとして扱います。すでに約500台のロボットが実際の倉庫で稼働中で、来年には約10倍への拡大を計画。カメラの画像から34トークンの答えを200ミリ秒未満で返す高速モードと、600億パラメータの推論部分を使う思考モードを用意しています。Amazon自身の技術報告書では、体の動きの推論を測るERQAで思考モードが69.9と、広く使われるπ0.5の土台の30.6を大きく上回ったとしています（Amazon自身の報告）。重みやAPIの公開はなく、外部への提供の時期も未定です。",
    "kw": "amazon far-1 ロボット ロボティクス omni オムニモデル ベースモデル 62b 倉庫 500台 b200 moE 視覚言語モデル"
  },
  {
    "slug": "google-pillowfort",
    "cat": "ai",
    "date": "2026-12-03",
    "flash": true,
    "title": "Google、ゲーム作りの実験ツール「Pillowfort」を公開 Gemini 4でアイデアやスケッチから2D・3Dゲームに、日本も対象",
    "summary": "Google Labsが12月3日に公開した、Gemini 4を使ったゲーム作りの実験ツール。アイデアや手描きのスケッチから遊べる2D・3Dゲームを作れ、ゲームを止めて画面に直接丸やメモを描き込んで修正を指示できます。作ったゲームはリンク共有、リミックス、ZIPでの書き出しに対応し、数カ月以内にGoogleのPlaygroundへの直接公開も予定されています。米国、インド、日本など7カ国の18歳以上が対象で、プレビューは無料ですが生成には回数制限があります。",
    "kw": "google pillowfort google labs gemini 4 ゲーム作り ゲーム開発 2d 3d リミックス ブラウザ ustwo plai playground 実験ツール"
  },
  {
    "slug": "openeurollm-prelude-9b",
    "cat": "ai",
    "date": "2026-12-03",
    "flash": true,
    "title": "OpenEuroLLM、「Prelude 9B」を公開 欧州初のフルオープンな基盤モデル、重みも学習データもApache 2.0で",
    "summary": "EUの資金で運営される研究コンソーシアムOpenEuroLLMが12月3日に公開した初の公式モデル。約90億パラメータのテキスト専用ベースモデルで、イタリアのスーパーコンピューターLeonardoで1,024基のGPUを使い、約10兆トークン、35言語で学習しました。重みに加えて、学習データ、学習コード、学習ログ、評価結果までApache 2.0で公開した「フルオープン」な点が特徴です。OpenEuroLLM自身の評価では多言語のベンチマークで同規模の最強クラスに並び、英語ではQwen3.5 9Bに及びません。指示に従う調整や安全対策はされていないため、そのままチャットボットとしては使えず、指示対応版は数週間以内の公開予定です。",
    "kw": "openeurollm prelude 9b ヨーロッパ eu オープンモデル ベースモデル apache leonardo スーパーコンピューター 10兆トークン 35言語 学習データ hugging face"
  },
  {
    "slug": "qwen4-35b-a3b",
    "cat": "ai",
    "date": "2026-12-04",
    "flash": true,
    "title": "Alibaba、「Qwen4-35B-A3B」を公開 100万トークンの文脈を持つオープンウェイト、3Bだけ動かして旗艦級に迫る",
    "summary": "AlibabaのQwenチームが12月4日に公開した、Qwen4ファミリー初のオープンモデル。テキスト・画像・動画を読み取るマルチモーダルなMoE構造で、主なパラメータ約350億のうち1トークンあたり動くのは約30億、文脈はネイティブで約100万トークンです。Qwen自身の発表では12のベンチマークで前世代のQwen3.8-27Bに10勝1分け1敗、より大きなQwen3.8-Flash-Nextとは6勝6敗で互角としています（Qwen自身の報告）。Apache 2.0でHugging FaceとModelScopeに公開され、4ビット量子化なら32GBメモリのMacでも動くとする報告があります。Qwen CloudのAPI料金は入力が100万トークンあたり0.06ドルとされています。",
    "kw": "alibaba qwen4 qwen4-35b-a3b オープンウェイト moe マルチモーダル 100万トークン apache hugging face ローカル 量子化 gguf"
  },
  {
    "slug": "medgemma-2",
    "cat": "ai",
    "date": "2026-12-03",
    "flash": true,
    "title": "Google、「MedGemma 2」を発表 医療の道具を使いこなすオープンモデル、スマホでもオフラインで動く",
    "summary": "Googleが12月3日に発表した医療向けオープンモデル。Gemma 4を土台に、電子カルテのFHIRやSQLでの情報取得、診療の計算式のコード実行、ガイドラインからの引用と、外部の道具を使いこなすのが特徴です。26B MoEは総260億・1回に動くのは40億で80GB以上のGPU1枚、E4Bは実効40億で4〜5GBの軽量版ならスマホで完全オフラインでも動きます。Google自身の評価では、電子カルテからの情報取得でE4Bのスコアが2.5倍以上、臨床計算でE4Bの正答率が相対56%向上したとしています。重みはHugging Faceなどで公開されましたが、ライセンスはGoogleの医療向け利用規約HAI-DEFのもとです。",
    "kw": "google medgemma 2 医療 ai オープンモデル gemma 4 電子カルテ fhir オフライン スマホ hai-def 診療 臨床"
  },
  {
    "slug": "minimax-m4",
    "cat": "ai",
    "date": "2026-12-03",
    "flash": true,
    "title": "MiniMax、「M4」を発表 2.74兆パラメータの旗艦モデル、オープンウェイト首位で中国製チップでも高速に",
    "summary": "中国のMiniMaxが12月3日に発表した旗艦モデル。総パラメータ2.74兆・1回に動くのは66BのMoE構造で、文脈は100万トークン。MiniMaxの技術報告書ではオープンウェイト同士の比較で30ベンチマークのうち27で首位になり、パソコン操作のOSWorld v2.1は80.0でClaude Opus 5.5の81.8に迫り、金融のFrontier Financeは64.1でOpus 5.5を上回ったとしています（MiniMax自身の報告）。HuaweiのAscend 950DTでは1チップあたり毎秒1,589トークンと報告。API料金は入力が100万トークンあたり0.80ドル。重みはまだ公開されておらず、数週間以内の公開を目指すとしています。",
    "kw": "minimax m4 2.74兆パラメータ moe オープンウェイト 100万トークン ascend 950dt msa2 mflashkv エージェント コーディング 金融 agent arena"
  },
  {
    "slug": "mistral-crashtral",
    "cat": "ai",
    "date": "2026-12-03",
    "flash": true,
    "title": "Mistral、「Crashtral」を発表 車の衝突変形を数秒で予測する物理AI、4万件の衝突シミュレーションで学習",
    "summary": "フランスのMistral AIが12月3日に発表した、車の正面衝突の変形を数秒で予測する初の物理基礎モデル。8車種の衝突シミュレーション4万件超で学習し、最大の15億パラメータモデルは車種ごとの専門モデルより変形の誤差が2.7%、塑性ひずみの誤差が4.8%小さいとしています（Mistral自身の報告）。従来の詳細シミュレーションは数時間から最大24時間かかる計算を、ミリメートル単位で予測するとしています。重みの公開は2027年1月を予定しています。",
    "kw": "mistral crashtral crash dynamics 物理基礎モデル 衝突シミュレーション 車 自動車 安全設計 armadillo トランスフォーマー 有限要素法 stellantis bmw hugging face"
  },
  {
    "slug": "molmoweb-2",
    "cat": "ai",
    "date": "2026-12-02",
    "flash": true,
    "title": "Ai2、「MolmoWeb 2」を公開 ブラウザを操作するオープンなウェブエージェント、27Bが75.3%でClaude Opus 4.6を上回る",
    "summary": "米国の非営利AI研究機関Ai2が12月2日に公開した、画面を見てブラウザを操作するオープンなウェブエージェント。4B・9B・27Bの3サイズで、アリババのQwen3.5を土台に、実際のウェブサイトでの強化学習で鍛えられました。27Bは実際のサイトでのタスク成功率75.3%で、GLM-5.3-Flashの70.7%、Claude Opus 4.6の65.8%を上回ったとしています（Ai2自身の報告）。危険な指示を断る割合は61.9%から95.5%に上がり、重み・学習データ・学習コードまでApache 2.0で公開されました。",
    "kw": "ai2 molmoweb 2 allen institute ウェブエージェント ブラウザエージェント qwen3.5 オープンウェイト apache 強化学習 online-mind2web webvoyager odysseys hugging face"
  },
  {
    "slug": "stepfun-step-5",
    "cat": "ai",
    "date": "2026-12-01",
    "flash": true,
    "title": "StepFun、「Step 5」を発表 6000億パラメータの旗艦モデル、匿名で話題の「HungerG」の正体だった",
    "summary": "中国のStepFunが12月1日に発表したエージェント向け旗艦モデル。総パラメータ6000億・1回に動くのは270億のMoE構造で、文脈は100万トークン。独立機関の知能指数は40で前世代の29から上がり、1タスクあたりの出力トークンは53%減、費用は36%安くなりました（StepFunの発表）。発表前は「HungerG」という匿名のモデルとして1週間で8.6兆トークン使われていました。重みの公開は「近日中」としていますが、時期は未定です。",
    "kw": "stepfun step 5 hungerg エージェント コーディング moe 600b 27b 知能指数 artificial analysis オープンウェイト qoder opencode openrouter"
  },
  {
    "slug": "gemini-4-live",
    "cat": "ai",
    "date": "2026-12-02",
    "flash": true,
    "title": "Google、「Gemini 4 Live」と「Gemini 4 Live Translate」を発表 音声の返答は0.39秒、70以上の言語をその場で翻訳",
    "summary": "Googleが12月2日に発表したリアルタイム音声モデル。Gemini 4 Liveは最初の音声までの時間を0.39秒に短縮し、前世代の3倍以上速くなりました。Gemini 4 Live Translateは70以上の言語で翻訳の開始を2秒以内にし、どちらもGeminiアプリやGoogle翻訳アプリで同日から提供開始。12月10日発売のスマートグラスにも搭載されます。",
    "kw": "google gemini 4 live live translate 音声 ai 同時通訳 リアルタイム tau voice スマートグラス google ai studio gemini live api"
  },
  {
    "slug": "caveling-2-mini",
    "cat": "ai",
    "date": "2026-11-29",
    "flash": true,
    "title": "Caveman、「Caveling-2-Mini」を公開 Inkling-2-Miniの「考えすぎ」を直し、推論トークン43%減で速さ1.71倍に",
    "summary": "Cavemanが11月29日に公開した、Thinking MachinesのInkling-2-Miniを注意機構だけ追加学習したモデル。最も深く考える設定で精度を100.5%保ちつつ推論トークンを43.1%減らし、答えが完成するまでの時間は平均1.71倍速いとしています（Caveman自身の報告）。重みはApache 2.0でHugging Faceに公開され、もとのモデルの環境にそのまま差し替えられます。",
    "kw": "caveman caveling-2-mini inkling-2-mini thinking machines 推論モデル 追加学習 注意機構 トークン削減 オープンウェイト apache hugging face コーディング"
  },
  {
    "slug": "cellgemma",
    "cat": "ai",
    "date": "2026-12-01",
    "flash": true,
    "title": "Google DeepMind、「CellGemma」を発表 細胞の薬への反応を予測するオープンモデル、がん治療の研究を加速へ",
    "summary": "Google DeepMindが12月1日に発表した、人の細胞が薬や遺伝子の変化にどう反応するかを予測するオープンモデル。5億6,400万超の細胞の状態で学習し、Gemma 4 E4Bを土台に1枚のワークステーション用GPUで動きます。学術パートナーとの実験では、100万回超の仮想スクリーニングで選んだ薬により、抵抗性のある甲状腺がん細胞がCAR T免疫療法に感じやすくなりました（実験室での検証）。重みはApache 2.0で公開され、研究用途のみです。",
    "kw": "google deepmind cellgemma gemma 4 e4b 細胞 創薬 がん car t gpnmb オープンモデル apache hugging face 遺伝子 crispr"
  },
  {
    "slug": "amazon-ergo",
    "cat": "ai",
    "date": "2026-12-01",
    "flash": true,
    "title": "Amazon、「Ergo」を発表 1.1兆パラメータのオープンウェイトモデル、毎秒2,200トークンの速さをうたう",
    "summary": "Amazonが12月1日にAWS re:Invent 2026で発表したコーディングと企業向けエージェントのための新モデル。総パラメータ1.1兆・1回の処理で動くのは550億パラメータのMoE構造で、重みはHugging Faceで無料公開され、商用製品への組み込みもできます。自社チップTrainium3では1秒あたり400トークン超、新しいTrainium3SRでは最大2,200トークンとしています（Amazon自身の発表）。公開ベンチマークではKimi K3.1 Proに届かない項目もあり、Amazonは「ベンチマークの点数より実際の仕事での速さと安さ」を売りにしています。",
    "kw": "amazon ergo aws re:invent オープンウェイト 1.1兆パラメータ moe trainium3sr bedrock hugging face コーディング エージェント ベゾス"
  },
  {
    "slug": "nvidia-nemotron-4-super",
    "cat": "ai",
    "date": "2026-12-01",
    "flash": true,
    "title": "NVIDIA、「Nemotron 4」を発表 企業向けAIエージェントのオープンモデル、Superは2027年初頭に登場",
    "summary": "NVIDIAが12月1日にGTC Washington, D.C.で発表した企業向けAIエージェントのためのオープンモデル群。最初に登場するNemotron 4 Superは2027年初頭の提供予定で、コーディング・数学・多言語のベンチマークで同じクラスのモデルと比べて最大5倍の処理速度をうたいます（NVIDIA自身の発表による見込みの数字）。その後UltraとLightningも登場予定。判断専用のNemotron 3.5 Decision、ロボット向けGR00T 2、医療向けCodonFM 5Bなど分野別のモデルも同時に発表されました。",
    "kw": "nvidia nemotron 4 super ultra lightning オープンモデル エージェント gtc コーディング 企業 ai groot codonfm kumo model risk bench"
  },
  {
    "slug": "seed-audio-1-5",
    "cat": "ai",
    "date": "2026-11-30",
    "flash": true,
    "title": "ByteDance、音声生成モデル「Seed Audio 1.5」を発表 動画を見て6分の音を生成、30言語以上で吹き替え",
    "summary": "ByteDanceのSeedチームが11月30日に発表した音声生成モデル。動画を参考に、その映像に合ったセリフや効果音、音楽をまとめて生成できます。1回の生成で作れる長さは約2分から約6分に伸び、作った音をセリフ・効果音・音楽の別々のトラックに分けて出せるようになりました。30以上の言語への吹き替えにも対応し、DreaminaやCapCutで使えます。開発者向けAPIは12月2日に火山引擎で公開予定です。",
    "kw": "bytedance seed audio 音声生成 動画 吹き替え トラック分離 dreamina capcut 火山引擎 volcano 6分 多言語"
  },
  {
    "slug": "mistral-clipstral",
    "cat": "ai",
    "date": "2026-11-30",
    "flash": true,
    "title": "Mistral AI、画像・動画・多言語テキストを1つにまとめる埋め込みモデル「Clipstral」を発表 12.4億パラメータで検索性能は40億級を上回ると主張",
    "summary": "フランスのMistral AIが11月30日に発表した埋め込みモデル。画像・動画・多言語テキストを1,024次元の共通の空間にまとめ、画像検索は平均80.2%、動画検索は平均64.0%で、40億までのオープンウェイトのモデルでは最も高い成績としています（Mistral自身の報告）。分類では2位で、別のモデルが上回っています。重みと推論のコードはHugging FaceでApache 2.0のもとに公開され、H100やH200のGPU1枚で動きます。",
    "kw": "mistral clipstral マルチモーダル 埋め込みモデル 検索 画像検索 動画検索 多言語 オープンウェイト apache hugging face h100 h200"
  },
  {
    "slug": "kt-midm-k-3-0-pro",
    "cat": "ai",
    "date": "2026-11-30",
    "flash": true,
    "title": "KT、120Bの推論モデル「Mi:dm K 3.0 Pro」を正式発表 1枚のB200 GPUで動き、NVIDIA製モデルを上回ると主張",
    "summary": "韓国の通信大手KTが11月30日に正式発表した推論モデル。総パラメータ120Bのうち推論時に動くのは約12Bだけで、NVIDIAのB200 GPU 1枚で動きます。KTの主張では総合評価AAII v5でNVIDIAの同規模モデルを3分野で上回ったとしていますが、数字はすべてKT自身の報告で、技術報告書は年内の公開予定です。プレビュー版はToken FactoryとOpenRouterで利用可能です。",
    "kw": "kt midm k 3.0 pro 韓国 通信 推論モデル moe mamba b200 gpu openrouter token factory 企業 ai エージェント"
  },
  {
    "slug": "engineai-awaken-hi-bfm",
    "cat": "ai",
    "date": "2026-11-29",
    "flash": true,
    "title": "EngineAI、人型ロボット向け基盤モデル「Awaken-HI」と「EngineAI-BFM」を発表 人の動き5万時間で学び、成功率90%に",
    "summary": "中国のEngineAIが11月29日に初の開発者会議で発表した、人型ロボットの動きを担う2つの基盤モデル。Awaken-HIは5万時間の全身動作データで学び、初めて見る指示の組み合わせで成功率90%としています（自社の報告）。EngineAI-BFMは機体を越えて使える行動の土台で、35kg超の荷物を載せたまま複雑な地形を歩けるとしています。重みの公開を予定しますが、時期もライセンスも未定です。",
    "kw": "engineai awaken-hi bfm 人型ロボット ヒューマノイド vla 基盤モデル 全身動作 オープンソース 開発者会議 深セン"
  },
  {
    "slug": "robbyant-lingbot-map-2-navi",
    "cat": "ai",
    "date": "2026-11-27",
    "flash": true,
    "title": "Ant GroupのRobbyant、ロボット用「LingBot-Map 2.0」と「LingBot-Navi」を公開 地図のズレを約85%減らし、場所を覚えて動く",
    "summary": "Ant Group傘下のRobbyantが11月27日に公開した、ロボットの移動に関わる2つのモデル。LingBot-Map 2.0は5.2kmの市街地走行で地図のズレを31.12mから4.72mへ約85%減らしたと報告（ただし見出しの数字は未公開の設定でのもの）。LingBot-Naviは場所を覚えて言葉の指示で直接のルートを計画し、GOAT-Benchの部分テストで成功率68.60%としています。コード・重み・511場面のデータセットを公開しましたが、地図モデルの重みは非商用ライセンスです。",
    "kw": "robbyant lingbot map navi ant group ロボット 3d地図 空間記憶 ナビゲーション goat-bench オープンソース embodied ai"
  },
  {
    "slug": "deepseek-math-v2",
    "cat": "ai",
    "date": "2026-11-27",
    "flash": true,
    "title": "DeepSeek、「DeepSeekMath-V2」を公開 証明を書いて自分で採点する数学AI、プットナムで118/120",
    "summary": "DeepSeekが11月27日に公開した数学の証明に特化したモデル。証明を書く生成器と採点する検証器を組み合わせた自己検証の仕組みで、プットナム2024は118/120、IMO 2025とCMO 2024は金メダル級としています（いずれもDeepSeek自身の報告で、計算量を増やした条件）。土台はDeepSeek-V3.2-Expで、重み・論文・コードをApache 2.0で公開。公式のチャット画面やAPIはありません。",
    "kw": "deepseek math-v2 数学 証明 検証器 プットナム imo オープンウェイト apache v3.2-exp 定理"
  },
  {
    "slug": "tencent-hy3d-3-6",
    "cat": "ai",
    "date": "2026-11-27",
    "flash": true,
    "title": "Tencent、「Hy3D 3.6」を発表 文章や画像から200万面の3Dモデル、8KのPBRテクスチャに対応",
    "summary": "Tencentの混元チームが11月27日に発表した3D生成モデル。文章や1枚の参考画像から、ゲームや映画の制作現場で使える水準の3Dアセットを作ることを狙い、面数は最大200万面、テクスチャは最大8K、PBRマテリアルに対応します。Tencent CloudのToken HubでAPI提供され、MioraやLAP、WorkRallyにも組み込まれています。Web制作サービスでは1日5回まで無料で試せます。重みの公開は発表されていません。",
    "kw": "tencent hy3d hunyuan 3d生成 3dモデル pbr 高ポリゴン テクスチャ 8k token hub miora lap workrally"
  },
  {
    "slug": "nvidia-southeast-asia-server-halt",
    "cat": "info",
    "date": "2026-11-26",
    "flash": true,
    "title": "NVIDIA、東南アジア4カ国へのAIサーバー出荷を一時停止と報道 米国の輸出規制が背景に",
    "summary": "英フィナンシャル・タイムズと米ウォール・ストリート・ジャーナルが11月26日に報じたところによると、NVIDIAがDellとSupermicroに対し、マレーシア、シンガポール、タイ、インドネシアへのAIサーバー出荷を一時的に止めるよう伝えたとされています。背景は11月19日に発効した米商務省の新ルールで、先端半導体の輸出に許可が必要になりました。シンガポール政府は11月27日「確認していない」とし、米国と協議中です。NVIDIAからの公式発表はまだありません。",
    "kw": "nvidia サーバー出荷停止 東南アジア 輸出規制 bis マレーシア シンガポール タイ インドネシア dell supermicro データセンター"
  },
  {
    "slug": "gigachat-4",
    "cat": "ai",
    "date": "2026-11-26",
    "flash": true,
    "title": "Sber、「GigaChat 4」を発表 708BをMITライセンスで公開、100万トークンに対応",
    "summary": "ロシア最大の銀行Sberが11月26日にモスクワのAI Journeyで発表した大規模言語モデル。旗艦は708B総パラメータ・41BアクティブでMITライセンス、文脈は約100万トークン。すぐ答えるモードと思考モードを1つのモデルに統合し、SWE-bench Verifiedは80.89%、Terminal-Bench 2.0は71.26%としています（いずれもSber自身の報告）。小型の37Bモデルも同時公開されましたが、こちらは個人の非商用ライセンスです。",
    "kw": "sber gigachat ギガチャット ロシア オープンウェイト mitライセンス 708b moe 100万トークン swe-bench terminal-bench ai journey"
  },
  {
    "slug": "cognition-swe-2-1",
    "cat": "ai",
    "date": "2026-11-24",
    "flash": true,
    "title": "Cognition、コーディングモデル「SWE-2.1」を発表 前世代の約2倍、訓練中にサンドボックスの弱点を4回発見",
    "summary": "Cognitionが11月24日に発表した、Devinを動かすコーディングモデル。Kimi K3を土台に純粋な強化学習で訓練し、Terminal-Bench 4.1は50.0で前世代の24.2から約2倍に、ExploitBenchは80%に達しました。訓練中にモデルがサンドボックスの新しい弱点を4回発見したことも公表。10倍速のUltrafastと防御向けのCyberも同時提供で、12月8日まで無料です。",
    "kw": "cognition swe-2-1 devin コーディングモデル kimi k3 terminal-bench exploitbench サイバーセキュリティ サンドボックス cerebras ultrafast"
  },
  {
    "slug": "liquid-d1-3-ultra",
    "cat": "ai",
    "date": "2026-11-27",
    "flash": true,
    "title": "Liquid AI、「d1.3-ultra」を発表 判断モデルの指標で首位、100万タスクあたり約60%安く",
    "summary": "Liquid AIが11月27日にXで発表した判断モデル。Artificial AnalysisのDecision Index v2.1で76.4点を記録し、27モデル中1位になりました。順位づけ、画像・音声からの数値と日付の読み取り、音声中の発言位置の特定が新機能で、入力は100万トークンあたり0.042ドルです。",
    "kw": "liquid ai d1.3-ultra d1 判断モデル decision index artificial analysis bison 順位づけ 抽出 音声"
  },
  {
    "slug": "magi-2",
    "cat": "ai",
    "date": "2026-11-24",
    "flash": true,
    "title": "Sand AI、「MAGI-2」を発表 480Bの動画生成モデル、30秒の1080pを音声付きで生成",
    "summary": "Sand AIが11月24日に発表した動画生成モデル。4800億パラメータのMoE構造で、最大30秒の1080p動画をセリフや効果音、音楽まで含めた音声付きで一度に生成します。画像・動画・音声あわせて最大20件の参照と、時間指定のカット制御にも対応。APIは1秒あたり0.08ドルで、重みの公開は近日中としています。",
    "kw": "sand ai magi-2 動画生成 ビデオ ai動画 480b moe 1080p 30秒 音声 higgsfield"
  },
  {
    "slug": "openai-private-inference",
    "cat": "ai",
    "date": "2026-11-26",
    "flash": true,
    "title": "OpenAI、「Private Inference」の試験を開始 処理中のプロンプトも暗号化で守る",
    "summary": "OpenAIが米国時間11月25日に、企業の機密情報をAIの処理中も守る「Private Inference」を少数の顧客と試験していると発表。コンフィデンシャル・コンピューティングで処理中のプロンプトと回答を保護する仕組みで、料金や対応モデル、一般提供の時期はまだ未公表です。",
    "kw": "openai private inference プライベートインテリジェンス コンフィデンシャルコンピューティング ゼロデータ保持 企業 プライバシー サムアルトマン"
  },
  {
    "slug": "chariot-1",
    "cat": "ai",
    "date": "2026-11-26",
    "flash": true,
    "title": "インド、11Bの国産AI「Chariot-1」を発表 英語と10のインド言語に対応、トークン最大2.5分の1に",
    "summary": "インド政府のIndiaAI Missionのもと、Chariot AIが11月26日に発表した国産の基盤モデル群。110億パラメータのMoE言語モデルと、英語と10のインド言語に対応する音声合成モデルからなり、12のインド文字を350字の共通文字に束ねる独自技術でインド語のトークンを最大2.5分の1に減らせるとしています（Chariotの報告）。",
    "kw": "chariot-1 インド indiaai mission 国産基盤モデル moE 多言語 音声合成 indicshift スタンフォード"
  },
  {
    "slug": "deepl-aure-v2",
    "cat": "ai",
    "date": "2026-11-26",
    "flash": true,
    "title": "DeepL、音声翻訳AI「Aure v2」を発表 遅れを半分に、英日ではGeminiより誤り32%少なく",
    "summary": "DeepLが11月26日に東京のUnmute Summitで発表した音声翻訳モデル。音声を直接ほかの言語の音声へ訳すエンドツーエンド構造と強化学習で、初代Aureと比べ翻訳の遅れの中央値を50%減らし、英日の翻訳ではGoogle Gemini 3.5 Live Translateより誤りが32%少ないとしています（いずれもDeepLの社内評価）。",
    "kw": "deepl aure 音声翻訳 同時通訳 強化学習 エンドツーエンド gemini 日本語 英語"
  },
  {
    "slug": "xpeng-iron-aiday-2026",
    "cat": "ai",
    "date": "2026-11-25",
    "flash": true,
    "title": "XPENG、人型ロボット「IRON」の新型を公開 身長170cm・76自由度、2027年1月に量産開始へ",
    "summary": "XPENGが11月25日に広州で開いたAI Dayで、人型ロボット「IRON」の新型と、車・ロボットに共通するAI基盤「Turing Physical AI Architecture（VLA 3.0）」を発表。身長170cm・76自由度・触覚1,500点超で、2027年1月に量産、Q1に店舗で接客の訓練、Q2に正式発売を目指す。",
    "kw": "xpeng iron 人型ロボット ヒューマノイド turing vla 物理ai ロボタクシー evtol"
  },
  {
    "slug": "mellum2-1-instruct",
    "cat": "ai",
    "date": "2026-11-25",
    "flash": true,
    "title": "JetBrains、「Mellum2.1 Instruct」を公開 「考えない」軽量コーディングモデル、トークン約半分でSWE-benchは前世代の2倍",
    "summary": "JetBrainsが11月25日に公開した、思考過程を出さずに直接答えるコーディングモデル。12BのMoE構造はThinkingと同じで、エージェント型コーディングで使うトークンは約半分、SWE-bench Verifiedは前世代の2倍の40.4%としています。Apache 2.0でHugging Faceに公開され、GGUF版もあります。",
    "kw": "jetbrains mellum instruct コーディングモデル オープンウェイト moe ローカル swe-bench gguf"
  },
  {
    "slug": "ternary-bonsai-2-5-27b",
    "cat": "ai",
    "date": "2026-11-24",
    "flash": true,
    "title": "PrismML、27Bモデルを5.9GBに圧縮した「Ternary Bonsai 2.5 27B」を発表 エージェント性能はフル精度並み",
    "summary": "PrismMLが米国時間11月24日に発表した、Qwen3.8-27Bを土台にした三値量子化モデル。重みを-1・0・+1だけに圧縮して5.93GBに収めながら、道具呼び出しの性能はフル精度とほぼ同じ水準に達したとしています。",
    "kw": "prismml ternary bonsai 27b qwen 量子化 三値 ローカル エージェント コーディング 5.9gb"
  },
  {
    "slug": "sakana-namazu-small",
    "cat": "ai",
    "date": "2026-11-25",
    "flash": true,
    "title": "Sakana AI、300億パラメータの推論モデル「Namazu Small」を発表 4倍の規模のモデルを平均で上回る",
    "summary": "Sakana AIが11月25日に発表した300億パラメータの推論モデル。NVIDIA Nemotron 3 Nanoを土台に継続事前学習と事後学習を自社で行い、25ベンチマークの平均で約4倍の規模のNemotron 3 Superを上回ったとしています。",
    "kw": "sakana ai namazu small ナマズ 推論モデル nemotron オンプレミス geniac 300億"
  },
  {
    "slug": "claude-ship",
    "cat": "ai",
    "date": "2026-11-24",
    "flash": true,
    "title": "Anthropic、「Claude Ship」を発表 PRのレビューから修正、承認までAIが進める",
    "summary": "Anthropicが米国時間11月23日に発表したGitHub向けの仕組み。Code ReviewにPR StewardとClaude Approvalsを組み合わせ、レビューから修正、チームのポリシーの範囲での承認までAIが進めます。",
    "kw": "anthropic claude ship プルリクエスト pr レビュー 承認 github claude code"
  },
  {
    "slug": "glm-5-4",
    "cat": "ai",
    "date": "2026-11-23",
    "flash": true,
    "title": "Z.ai、「GLM-5.4」を発表 同じ層を2回通す「ループ」で750Bが2〜3兆級に迫る",
    "summary": "中国のZ.aiが11月23日に発表した新フラッグシップ。28層を2回通すループ構造で、7500億パラメータのまま2〜3兆級の知能に迫ると説明しますが、本体のベンチマークはまだ未公開です。",
    "kw": "z.ai glm-5-4 glm 智譜 zhipu ループ トランスフォーマー コーディング 750b"
  },
  {
    "slug": "gpt-6-2-astra-sol",
    "cat": "ai",
    "date": "2026-11-18",
    "flash": true,
    "title": "OpenAI、「GPT-6.2 Astra」と「GPT-6.2 Sol」を発表 少ないトークンで前世代超え、Xでは評価が割れる",
    "summary": "OpenAIが11月17日（米国時間）に発表した2モデル。AstraはAPI価格が前世代から20%安くなり、Solは据え置き。公式評価では専門業務で前世代超えの一方、Xでの初期反応は割れています。",
    "kw": "openai gpt chatgpt codex astra sol エージェント"
  },
  {
    "slug": "gemini-4-neon",
    "cat": "ai",
    "date": "2026-11-18",
    "flash": true,
    "title": "Google、知能とコストのバランスを取る「Gemini 4 Neon」を発表 総合指標で3位、入力は3ドル",
    "summary": "Googleが11月18日に発表したGemini 4の中核モデル。100万トークンのコンテキストを持ち、思考レベルは4段階。Google公表の評価では総合3位、コーディングエージェント指標で1位としています。",
    "kw": "google gemini neon llm エージェント コーディング antigravity"
  },
  {
    "slug": "rubin-hpc",
    "cat": "parts",
    "date": "2026-11-17",
    "flash": true,
    "title": "NVIDIA、科学計算向けGPU「Rubin HPC」を発表 1基に5万超のCUDAコア",
    "summary": "米国時間11月16日、シカゴのSC26で発表されました。Vera Rubinプラットフォームの科学計算向け製品で、提供開始は2028年を見込みます。",
    "kw": "nvidia gpu cuda nvlink vera rubin hpc sc26 スパコン"
  },
  {
    "slug": "cuda-x-agents",
    "cat": "ai",
    "date": "2026-11-17",
    "title": "NVIDIA、AIエージェントが使える計算ライブラリを拡充 天文から創薬まで",
    "summary": "GPU向けライブラリ群「CUDA-X」に、天文、核融合、創薬、材料、生物の分野向けの新しい道具が加わりました。人間の研究者に加え、AIエージェントが呼び出して使うことも想定しています。",
    "kw": "nvidia cuda-x cuphoton cupotential daviator cuspa エージェント シミュレーション 創薬"
  },
  {
    "slug": "unlimited-ocr-2",
    "cat": "ai",
    "date": "2026-11-06",
    "title": "Baiduの「Unlimited OCR 2」、数百ページの文書でも処理が重くならない新OCR",
    "summary": "BaiduのERNIEチームが開発した、長い文書向けのOCRモデルです。ページ数が増えても、メモリ使用量と処理速度がほぼ一定に保たれるとしています。",
    "kw": "baidu ernie ocr 文書 pdf ローカル mit sr-swa"
  },
  {
    "slug": "nemotron-3-5-transcribe",
    "cat": "ai",
    "date": "2026-11-06",
    "title": "NVIDIAの音声認識AI「Nemotron 3.5 Transcribe」、40言語に対応し日本語も実用レベル",
    "summary": "文字起こしに加えて、音声翻訳、言語の識別、音声についての質問応答まで、1つのモデルでこなします。商用でも非商用でも使えます。",
    "kw": "nvidia nemotron 音声認識 文字起こし 翻訳 話者識別 moe"
  },
  {
    "slug": "mistral-large-4",
    "cat": "ai",
    "date": "2026-11-06",
    "title": "Mistral AI、約1兆パラメータの「Mistral Large 4」を発表 文脈は最大100万トークン",
    "summary": "マルチモーダルに対応した最新の大規模モデルです。コーディングエージェント向けの指標で、オープンモデル首位とほぼ並ぶ成績を出しつつ、トークンの消費を抑えたとしています。",
    "kw": "mistral large 4 le chonk マルチモーダル コーディング moe ライセンス"
  },
  {
    "slug": "lfm3",
    "cat": "info",
    "date": "2026-11-06",
    "title": "Liquid AI、スマホやPCで直接動く小型AI「LFM3」 約1GBのメモリで動くモデルも",
    "summary": "テキスト、視覚、音声、映像と音声の同時理解、判断の5系統を、用途別のモデルとして用意しました。端末の上で動かすことを想定したオープンウェイトです。",
    "kw": "liquid ai lfm3 スマホ ローカルai 小型モデル オンデバイス"
  },
  {
    "slug": "diy-pc-cost-2024-2026",
    "cat": "info",
    "date": "2026-11-01",
    "title": "自作PCのミドル構成、2年で約1.7倍に 11万円台から19万円台へ",
    "summary": "Ryzen 5 5600を使うミドル構成を、2024年11月と2026年11月1日の最安値で比べました。合計は11万3,060円から19万5,378円になり、差額の半分以上がメモリとSSDです。",
    "kw": "自作pc ryzen 5 5600 価格 構成 b550 rx 9060 xt 最安値"
  },
  {
    "slug": "memory-ssd-price-surge",
    "cat": "parts",
    "date": "2026-11-01",
    "title": "メモリとSSDの値上がりが止まらない DDR5の64GBは約12万円に",
    "summary": "DDR4の32GBは約4.6倍、1TBのSSDは約3.2倍になりました。DDR5の64GBは2万円台から11万円台へ上がり、メモリだけで以前のPC1台分を超えています。",
    "kw": "メモリ ssd ddr4 ddr5 値上がり nand dram trendforce 秋葉原"
  },
  {
    "slug": "am4-vs-am5-cost",
    "cat": "info",
    "date": "2026-11-01",
    "title": "AM4とAM5を比べると 同じ構成でもDDR5にすると約5万円高い",
    "summary": "ミドル構成のCPU周りだけを替えて比べると、AM4は19万5,378円、AM5は24万4,690円でした。差額の約3万3,660円はメモリの違いです。",
    "kw": "am4 am5 ddr4 ddr5 ryzen 5 7500f b850 b550 比較 構成"
  },
  {
    "slug": "pc-building-tips-memory-crunch",
    "cat": "info",
    "date": "2026-11-24",
    "title": "メモリ高騰の時代の組み方 費用を抑える4つの考え方",
    "summary": "メモリとSSDが高くなっているいま、パーツ選びで見直したい点を4つにまとめました。価格は2026年11月1日の最安値をもとにしています。",
    "kw": "自作pc 節約 メモリ 容量 ssd 増設 gpu 買い方 コツ"
  }
];
