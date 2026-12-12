/* XPTO Tools — internationalisation.
   Pages are written in English; every visible string is looked up here by its English text.
   - Static markup and anything rendered later is translated by a DOM walker + MutationObserver.
   - Strings with variables use X.t('Total: {from} → {to}', { from, to }).
   To add a language: add it to LANGS and append one entry to every row of ROWS (same order).
   A string with no row simply stays in English. */
(function () {
  'use strict';

  const LANGS = [
    ['en', 'English'], ['pt', 'Português'], ['es', 'Español'], ['fr', 'Français'],
    ['de', 'Deutsch'], ['it', 'Italiano'], ['ja', '日本語'], ['zh', '中文']
  ];

  /* Column order: en, pt, es, fr, de, it, ja, zh */
  const ROWS = [
    /* ── Chrome ── */
    ['Admin', 'Admin', 'Admin', 'Admin', 'Admin', 'Admin', '管理', '管理'],
    ['Toggle theme', 'Alternar tema', 'Cambiar tema', 'Changer de thème', 'Design wechseln', 'Cambia tema', 'テーマを切り替え', '切换主题'],
    ['Language', 'Idioma', 'Idioma', 'Langue', 'Sprache', 'Lingua', '言語', '语言'],
    ['XPTO Tools — built for developers', 'XPTO Tools — feito para desenvolvedores', 'XPTO Tools — hecho para desarrolladores', 'XPTO Tools — conçu pour les développeurs', 'XPTO Tools — für Entwickler gebaut', 'XPTO Tools — pensato per gli sviluppatori', 'XPTO Tools — 開発者のために', 'XPTO Tools — 为开发者打造'],

    /* ── Home ── */
    ['Developer toolbox', 'Caixa de ferramentas', 'Caja de herramientas', 'Boîte à outils', 'Werkzeugkasten', 'Cassetta degli attrezzi', '開発者ツールボックス', '开发者工具箱'],
    ['Small tools,', 'Ferramentas pequenas,', 'Herramientas pequeñas,', 'Des petits outils,', 'Kleine Tools,', 'Piccoli strumenti,', '小さなツールで、', '小工具，'],
    ['sharp results.', 'resultados afiados.', 'resultados precisos.', 'des résultats précis.', 'scharfe Ergebnisse.', 'risultati precisi.', '確かな結果を。', '精准结果。'],
    ['Fast, no-nonsense utilities for everyday work. Most of them run entirely in your browser.', 'Utilitários rápidos e diretos para o dia a dia. A maioria roda inteiramente no seu navegador.', 'Utilidades rápidas y sin rodeos para el trabajo diario. La mayoría se ejecuta por completo en tu navegador.', 'Des utilitaires rapides et efficaces pour le quotidien. La plupart fonctionnent entièrement dans votre navigateur.', 'Schnelle, unkomplizierte Helfer für den Alltag. Die meisten laufen komplett in deinem Browser.', 'Utility rapide e senza fronzoli per il lavoro di tutti i giorni. La maggior parte funziona interamente nel browser.', '日々の作業に役立つ、シンプルで高速なユーティリティ。ほとんどはブラウザ内で完結します。', '日常工作所需的快速实用工具，大多数完全在浏览器中运行。'],
    ['Search tools…', 'Buscar ferramentas…', 'Buscar herramientas…', 'Rechercher un outil…', 'Tools durchsuchen…', 'Cerca strumenti…', 'ツールを検索…', '搜索工具…'],
    ['Search tools', 'Buscar ferramentas', 'Buscar herramientas', 'Rechercher un outil', 'Tools durchsuchen', 'Cerca strumenti', 'ツールを検索', '搜索工具'],
    ['No tools match your search', 'Nenhuma ferramenta encontrada', 'Ninguna herramienta coincide con tu búsqueda', 'Aucun outil ne correspond à votre recherche', 'Keine passenden Tools gefunden', 'Nessuno strumento corrisponde alla ricerca', '一致するツールがありません', '没有匹配的工具'],
    ['Try a different keyword.', 'Tente outra palavra-chave.', 'Prueba con otra palabra clave.', 'Essayez un autre mot-clé.', 'Versuche ein anderes Stichwort.', 'Prova con un’altra parola chiave.', '別のキーワードをお試しください。', '请尝试其他关键词。'],
    ['Open', 'Abrir', 'Abrir', 'Ouvrir', 'Öffnen', 'Apri', '開く', '打开'],

    /* ── Tool registry: names ── */
    ['URL Shortener', 'Encurtador de URL', 'Acortador de URL', 'Raccourcisseur d’URL', 'URL-Kürzer', 'Accorcia URL', 'URL短縮', '网址缩短'],
    ['Base58 Converter', 'Conversor Base58', 'Conversor Base58', 'Convertisseur Base58', 'Base58-Konverter', 'Convertitore Base58', 'Base58変換', 'Base58 转换器'],
    ['Token Generator', 'Gerador de tokens', 'Generador de tokens', 'Générateur de jetons', 'Token-Generator', 'Generatore di token', 'トークン生成', '令牌生成器'],
    ['JSON Formatter', 'Formatador de JSON', 'Formateador de JSON', 'Formateur JSON', 'JSON-Formatierer', 'Formattatore JSON', 'JSON整形', 'JSON 格式化'],
    ['PDF Splitter', 'Divisor de PDF', 'Divisor de PDF', 'Découpeur de PDF', 'PDF-Splitter', 'Divisore PDF', 'PDF分割', 'PDF 拆分'],
    ['PDF Signer', 'Assinador de PDF', 'Firmador de PDF', 'Signature de PDF', 'PDF-Signierer', 'Firma PDF', 'PDF署名', 'PDF 签名'],
    ['Image to PDF', 'Imagem para PDF', 'Imagen a PDF', 'Image en PDF', 'Bild zu PDF', 'Immagine in PDF', '画像からPDF', '图片转 PDF'],
    ['Image Compressor', 'Compressor de imagens', 'Compresor de imágenes', 'Compresseur d’images', 'Bildkomprimierer', 'Compressore di immagini', '画像圧縮', '图片压缩'],

    /* ── Tool registry: descriptions ── */
    ['Turn long URLs into short, shareable links with click tracking.', 'Transforme URLs longas em links curtos e compartilháveis, com contagem de cliques.', 'Convierte URLs largas en enlaces cortos y compartibles con seguimiento de clics.', 'Transformez de longues URL en liens courts à partager, avec suivi des clics.', 'Verwandle lange URLs in kurze, teilbare Links mit Klick-Tracking.', 'Trasforma URL lunghe in link brevi da condividere, con conteggio dei clic.', '長いURLを、クリック数を追跡できる短い共有リンクに変換します。', '将长网址变成可分享的短链接，并统计点击量。'],
    ['Encode text to Base58 and decode it back — the Bitcoin alphabet, no lookalike characters.', 'Codifique texto em Base58 e decodifique de volta — o alfabeto do Bitcoin, sem caracteres parecidos.', 'Codifica texto a Base58 y decodifícalo de nuevo: el alfabeto de Bitcoin, sin caracteres parecidos.', 'Encodez du texte en Base58 et décodez-le — l’alphabet Bitcoin, sans caractères ambigus.', 'Text in Base58 kodieren und zurück dekodieren — das Bitcoin-Alphabet, ohne verwechselbare Zeichen.', 'Codifica il testo in Base58 e decodificalo — l’alfabeto di Bitcoin, senza caratteri ambigui.', 'テキストをBase58にエンコード／デコード。紛らわしい文字のないBitcoinのアルファベットです。', '将文本编码为 Base58 并解码——比特币字母表，没有易混淆字符。'],
    ['Generate secure random tokens in your browser: hex, base64, base62, UUID and more.', 'Gere tokens aleatórios seguros no navegador: hex, base64, base62, UUID e mais.', 'Genera tokens aleatorios seguros en tu navegador: hex, base64, base62, UUID y más.', 'Générez des jetons aléatoires sécurisés dans votre navigateur : hex, base64, base62, UUID, etc.', 'Erzeuge sichere Zufalls-Tokens im Browser: Hex, Base64, Base62, UUID und mehr.', 'Genera token casuali sicuri nel browser: hex, base64, base62, UUID e altro.', 'ブラウザ上で安全なランダムトークンを生成：hex、base64、base62、UUIDなど。', '在浏览器中生成安全随机令牌：hex、base64、base62、UUID 等。'],
    ['Format, minify and validate JSON with precise error locations. Runs entirely in your browser.', 'Formate, minifique e valide JSON com localização exata dos erros. Roda inteiramente no navegador.', 'Formatea, minimiza y valida JSON con ubicación exacta de los errores. Se ejecuta por completo en tu navegador.', 'Formatez, minifiez et validez du JSON avec la position exacte des erreurs. Fonctionne entièrement dans votre navigateur.', 'JSON formatieren, minimieren und validieren – mit genauer Fehlerposition. Läuft komplett im Browser.', 'Formatta, minimizza e valida JSON con la posizione esatta degli errori. Funziona interamente nel browser.', 'JSONの整形・圧縮・検証。エラー位置を正確に表示。すべてブラウザ内で動作します。', '格式化、压缩并校验 JSON，精确定位错误。完全在浏览器中运行。'],
    ['Split a PDF into one file per page and download them individually or as a ZIP.', 'Divida um PDF em um arquivo por página e baixe individualmente ou em ZIP.', 'Divide un PDF en un archivo por página y descárgalos por separado o en un ZIP.', 'Découpez un PDF en un fichier par page et téléchargez-les séparément ou en ZIP.', 'Teile ein PDF in eine Datei pro Seite und lade sie einzeln oder als ZIP herunter.', 'Dividi un PDF in un file per pagina e scaricali singolarmente o in ZIP.', 'PDFをページごとのファイルに分割し、個別またはZIPでダウンロードできます。', '将 PDF 拆分为每页一个文件，可单独下载或打包为 ZIP。'],
    ['Place your signature image anywhere on a PDF. Everything happens in your browser.', 'Posicione a imagem da sua assinatura em qualquer lugar do PDF. Tudo acontece no navegador.', 'Coloca la imagen de tu firma en cualquier parte del PDF. Todo ocurre en tu navegador.', 'Placez l’image de votre signature n’importe où sur un PDF. Tout se passe dans votre navigateur.', 'Platziere dein Unterschriftsbild an beliebiger Stelle im PDF. Alles passiert im Browser.', 'Posiziona l’immagine della tua firma ovunque nel PDF. Tutto avviene nel browser.', '署名画像をPDFの好きな位置に配置。処理はすべてブラウザ内で行われます。', '把签名图片放到 PDF 的任意位置。所有操作都在浏览器中完成。'],
    ['Combine images into a single PDF, reorder the pages and pick the page size.', 'Combine imagens em um único PDF, reordene as páginas e escolha o tamanho da página.', 'Combina imágenes en un único PDF, reordena las páginas y elige el tamaño de página.', 'Combinez des images en un seul PDF, réorganisez les pages et choisissez le format.', 'Kombiniere Bilder zu einem PDF, ordne die Seiten neu und wähle das Seitenformat.', 'Unisci le immagini in un unico PDF, riordina le pagine e scegli il formato.', '複数の画像を1つのPDFにまとめ、ページ順とサイズを選べます。', '将多张图片合并为一个 PDF，可调整页面顺序并选择页面尺寸。'],
    ['Shrink photos to a target size in MB so any website accepts them. Compression runs in your browser.', 'Reduza fotos para um tamanho-alvo em MB para qualquer site aceitá-las. A compressão roda no navegador.', 'Reduce fotos a un tamaño objetivo en MB para que cualquier sitio las acepte. La compresión se ejecuta en tu navegador.', 'Réduisez vos photos à une taille cible en Mo pour que n’importe quel site les accepte. La compression s’effectue dans votre navigateur.', 'Verkleinere Fotos auf eine Zielgröße in MB, damit jede Website sie akzeptiert. Die Komprimierung läuft im Browser.', 'Riduci le foto a una dimensione obiettivo in MB perché qualsiasi sito le accetti. La compressione avviene nel browser.', '写真を指定のMBサイズまで縮小し、どのサイトでもアップロードできるように。圧縮はブラウザ内で行われます。', '把照片压缩到目标 MB 大小，让任何网站都能接受。压缩在浏览器中完成。'],
    ['Usage and error statistics for the JSON formatter.', 'Estatísticas de uso e erros do formatador de JSON.', 'Estadísticas de uso y errores del formateador de JSON.', 'Statistiques d’utilisation et d’erreurs du formateur JSON.', 'Nutzungs- und Fehlerstatistiken des JSON-Formatierers.', 'Statistiche di utilizzo ed errori del formattatore JSON.', 'JSON整形ツールの利用状況とエラー統計。', 'JSON 格式化工具的使用与错误统计。'],

    /* ── Tool registry: chips ── */
    ['Short links', 'Links curtos', 'Enlaces cortos', 'Liens courts', 'Kurze Links', 'Link brevi', '短縮リンク', '短链接'],
    ['Click tracking', 'Contagem de cliques', 'Seguimiento de clics', 'Suivi des clics', 'Klick-Tracking', 'Conteggio clic', 'クリック追跡', '点击统计'],
    ['Instant redirect', 'Redirecionamento instantâneo', 'Redirección instantánea', 'Redirection instantanée', 'Sofortige Weiterleitung', 'Reindirizzamento immediato', '即時リダイレクト', '即时跳转'],
    ['Encode', 'Codificar', 'Codificar', 'Encoder', 'Kodieren', 'Codifica', 'エンコード', '编码'],
    ['Decode', 'Decodificar', 'Decodificar', 'Décoder', 'Dekodieren', 'Decodifica', 'デコード', '解码'],
    ['UTF-8 safe', 'Seguro com UTF-8', 'Compatible con UTF-8', 'Compatible UTF-8', 'UTF-8-sicher', 'Sicuro con UTF-8', 'UTF-8対応', '支持 UTF-8'],
    ['Crypto-secure', 'Criptograficamente seguro', 'Criptográficamente seguro', 'Sécurisé cryptographiquement', 'Kryptografisch sicher', 'Crittograficamente sicuro', '暗号学的に安全', '密码学安全'],
    ['Custom format', 'Formato personalizado', 'Formato personalizado', 'Format personnalisé', 'Eigenes Format', 'Formato personalizzato', 'カスタム形式', '自定义格式'],
    ['Bulk export', 'Exportação em massa', 'Exportación masiva', 'Export en masse', 'Massenexport', 'Esportazione in blocco', '一括エクスポート', '批量导出'],
    ['Pretty print', 'Formatação legível', 'Formato legible', 'Mise en forme', 'Schön formatiert', 'Formattazione leggibile', '整形表示', '美化输出'],
    ['Minify', 'Minificar', 'Minificar', 'Minifier', 'Minimieren', 'Minimizza', '圧縮', '压缩'],
    ['Sort keys', 'Ordenar chaves', 'Ordenar claves', 'Trier les clés', 'Schlüssel sortieren', 'Ordina le chiavi', 'キーを並べ替え', '排序键'],
    ['One PDF per page', 'Um PDF por página', 'Un PDF por página', 'Un PDF par page', 'Ein PDF pro Seite', 'Un PDF per pagina', 'ページごとにPDF', '每页一个 PDF'],
    ['ZIP download', 'Download em ZIP', 'Descarga en ZIP', 'Téléchargement ZIP', 'ZIP-Download', 'Download in ZIP', 'ZIPダウンロード', 'ZIP 下载'],
    ['Up to 50 MB', 'Até 50 MB', 'Hasta 50 MB', 'Jusqu’à 50 Mo', 'Bis zu 50 MB', 'Fino a 50 MB', '最大50MB', '最大 50 MB'],
    ['Drag & resize', 'Arrastar e redimensionar', 'Arrastrar y redimensionar', 'Glisser et redimensionner', 'Ziehen & skalieren', 'Trascina e ridimensiona', 'ドラッグ＆リサイズ', '拖动并缩放'],
    ['Multi-page', 'Várias páginas', 'Varias páginas', 'Multi-pages', 'Mehrseitig', 'Più pagine', '複数ページ', '多页'],
    ['Private', 'Privado', 'Privado', 'Privé', 'Privat', 'Privato', 'プライベート', '隐私安全'],
    ['PNG / JPG / WebP', 'PNG / JPG / WebP', 'PNG / JPG / WebP', 'PNG / JPG / WebP', 'PNG / JPG / WebP', 'PNG / JPG / WebP', 'PNG / JPG / WebP', 'PNG / JPG / WebP'],
    ['Reorder pages', 'Reordenar páginas', 'Reordenar páginas', 'Réorganiser les pages', 'Seiten umordnen', 'Riordina le pagine', 'ページ並べ替え', '调整页面顺序'],
    ['Target size in MB', 'Tamanho-alvo em MB', 'Tamaño objetivo en MB', 'Taille cible en Mo', 'Zielgröße in MB', 'Dimensione in MB', 'MBで目標サイズ指定', '按 MB 设定目标大小'],
    ['JPEG / WebP', 'JPEG / WebP', 'JPEG / WebP', 'JPEG / WebP', 'JPEG / WebP', 'JPEG / WebP', 'JPEG / WebP', 'JPEG / WebP'],
    ['Batch + ZIP', 'Lote + ZIP', 'Lote + ZIP', 'Lot + ZIP', 'Stapel + ZIP', 'Batch + ZIP', '一括＋ZIP', '批量 + ZIP'],

    /* ── Shared UI ── */
    ['Copy', 'Copiar', 'Copiar', 'Copier', 'Kopieren', 'Copia', 'コピー', '复制'],
    ['Copy all', 'Copiar tudo', 'Copiar todo', 'Tout copier', 'Alle kopieren', 'Copia tutto', 'すべてコピー', '全部复制'],
    ['Download', 'Baixar', 'Descargar', 'Télécharger', 'Herunterladen', 'Scarica', 'ダウンロード', '下载'],
    ['Remove', 'Remover', 'Quitar', 'Retirer', 'Entfernen', 'Rimuovi', '削除', '移除'],
    ['Add more', 'Adicionar mais', 'Añadir más', 'Ajouter', 'Mehr hinzufügen', 'Aggiungi altri', 'さらに追加', '继续添加'],
    ['Clear all', 'Limpar tudo', 'Borrar todo', 'Tout effacer', 'Alles löschen', 'Cancella tutto', 'すべてクリア', '全部清除'],
    ['Download all as ZIP', 'Baixar tudo em ZIP', 'Descargar todo en ZIP', 'Tout télécharger en ZIP', 'Alles als ZIP laden', 'Scarica tutto in ZIP', 'すべてZIPでダウンロード', '全部打包下载 ZIP'],
    ['ZIP download started', 'Download do ZIP iniciado', 'Descarga del ZIP iniciada', 'Téléchargement du ZIP lancé', 'ZIP-Download gestartet', 'Download ZIP avviato', 'ZIPのダウンロードを開始しました', 'ZIP 开始下载'],
    ['Failed to build ZIP: {msg}', 'Falha ao gerar o ZIP: {msg}', 'No se pudo crear el ZIP: {msg}', 'Échec de la création du ZIP : {msg}', 'ZIP konnte nicht erstellt werden: {msg}', 'Impossibile creare lo ZIP: {msg}', 'ZIPの作成に失敗しました：{msg}', '生成 ZIP 失败：{msg}'],
    ['Copied to clipboard', 'Copiado para a área de transferência', 'Copiado al portapapeles', 'Copié dans le presse-papiers', 'In die Zwischenablage kopiert', 'Copiato negli appunti', 'クリップボードにコピーしました', '已复制到剪贴板'],
    ['Could not copy to clipboard', 'Não foi possível copiar', 'No se pudo copiar', 'Copie impossible', 'Kopieren nicht möglich', 'Impossibile copiare', 'コピーできませんでした', '无法复制'],
    ['Processing…', 'Processando…', 'Procesando…', 'Traitement…', 'Verarbeitung…', 'Elaborazione…', '処理中…', '处理中…'],
    ['Working…', 'Trabalhando…', 'Trabajando…', 'Traitement…', 'Wird bearbeitet…', 'Elaborazione…', '処理中…', '处理中…'],
    ['Page', 'Página', 'Página', 'Page', 'Seite', 'Pagina', 'ページ', '页'],
    ['Page {n}', 'Página {n}', 'Página {n}', 'Page {n}', 'Seite {n}', 'Pagina {n}', '{n}ページ', '第 {n} 页'],
    ['{n} page', '{n} página', '{n} página', '{n} page', '{n} Seite', '{n} pagina', '{n}ページ', '{n} 页'],
    ['{n} pages', '{n} páginas', '{n} páginas', '{n} pages', '{n} Seiten', '{n} pagine', '{n}ページ', '{n} 页'],
    ['{n} image', '{n} imagem', '{n} imagen', '{n} image', '{n} Bild', '{n} immagine', '{n}枚', '{n} 张图片'],
    ['{n} images', '{n} imagens', '{n} imágenes', '{n} images', '{n} Bilder', '{n} immagini', '{n}枚', '{n} 张图片'],
    ['Something went wrong. Please try again.', 'Algo deu errado. Tente novamente.', 'Algo salió mal. Inténtalo de nuevo.', 'Une erreur est survenue. Veuillez réessayer.', 'Etwas ist schiefgelaufen. Bitte versuche es erneut.', 'Qualcosa è andato storto. Riprova.', 'エラーが発生しました。もう一度お試しください。', '出错了，请重试。'],

    /* ── Server messages shown to users ── */
    ['Please enter a valid http(s) URL.', 'Informe uma URL http(s) válida.', 'Introduce una URL http(s) válida.', 'Saisissez une URL http(s) valide.', 'Bitte gib eine gültige http(s)-URL ein.', 'Inserisci un URL http(s) valido.', '有効なhttp(s) URLを入力してください。', '请输入有效的 http(s) 网址。'],
    ['Could not allocate a key, please try again.', 'Não foi possível gerar uma chave, tente novamente.', 'No se pudo asignar una clave, inténtalo de nuevo.', 'Impossible d’attribuer une clé, veuillez réessayer.', 'Schlüssel konnte nicht vergeben werden, bitte erneut versuchen.', 'Impossibile assegnare una chiave, riprova.', 'キーを割り当てられませんでした。もう一度お試しください。', '无法分配密钥，请重试。'],
    ['Too many requests, slow down.', 'Muitas requisições, vá com calma.', 'Demasiadas solicitudes, ve más despacio.', 'Trop de requêtes, ralentissez.', 'Zu viele Anfragen, bitte langsamer.', 'Troppe richieste, rallenta.', 'リクエストが多すぎます。少し待ってください。', '请求过多，请稍后再试。'],
    ['Too many login attempts. Try again in a few minutes.', 'Muitas tentativas de login. Tente novamente em alguns minutos.', 'Demasiados intentos de acceso. Inténtalo de nuevo en unos minutos.', 'Trop de tentatives de connexion. Réessayez dans quelques minutes.', 'Zu viele Anmeldeversuche. Versuche es in einigen Minuten erneut.', 'Troppi tentativi di accesso. Riprova tra qualche minuto.', 'ログイン試行が多すぎます。数分後にお試しください。', '登录尝试次数过多，请几分钟后再试。'],
    ['Payload too large', 'Conteúdo grande demais', 'Contenido demasiado grande', 'Contenu trop volumineux', 'Inhalt zu groß', 'Contenuto troppo grande', 'データが大きすぎます', '内容过大'],
    ['Bad request', 'Requisição inválida', 'Solicitud no válida', 'Requête invalide', 'Ungültige Anfrage', 'Richiesta non valida', '不正なリクエスト', '请求无效'],
    ['Internal server error', 'Erro interno do servidor', 'Error interno del servidor', 'Erreur interne du serveur', 'Interner Serverfehler', 'Errore interno del server', 'サーバー内部エラー', '服务器内部错误'],
    ['Unauthorized', 'Não autorizado', 'No autorizado', 'Non autorisé', 'Nicht autorisiert', 'Non autorizzato', '認証されていません', '未授权'],
    ['Invalid credentials', 'Credenciais inválidas', 'Credenciales no válidas', 'Identifiants invalides', 'Ungültige Zugangsdaten', 'Credenziali non valide', '認証情報が正しくありません', '凭据无效'],
    ['Request body is not a supported image', 'O conteúdo enviado não é uma imagem compatível', 'El contenido enviado no es una imagen compatible', 'Le contenu envoyé n’est pas une image prise en charge', 'Der Inhalt ist kein unterstütztes Bild', 'Il contenuto inviato non è un’immagine supportata', '送信された内容は対応する画像ではありません', '提交的内容不是受支持的图片'],

    /* ── URL Shortener ── */
    ['Destination URL', 'URL de destino', 'URL de destino', 'URL de destination', 'Ziel-URL', 'URL di destinazione', '転送先URL', '目标网址'],
    ['Shorten URL', 'Encurtar URL', 'Acortar URL', 'Raccourcir l’URL', 'URL kürzen', 'Accorcia URL', 'URLを短縮', '缩短网址'],
    ['Shortening…', 'Encurtando…', 'Acortando…', 'Raccourcissement…', 'Wird gekürzt…', 'Accorciamento…', '短縮中…', '正在缩短…'],
    ['Enter a URL to shorten.', 'Informe uma URL para encurtar.', 'Introduce una URL para acortar.', 'Saisissez une URL à raccourcir.', 'Gib eine URL zum Kürzen ein.', 'Inserisci un URL da accorciare.', '短縮するURLを入力してください。', '请输入要缩短的网址。'],
    ['Your short link', 'Seu link curto', 'Tu enlace corto', 'Votre lien court', 'Dein Kurzlink', 'Il tuo link breve', '短縮リンク', '你的短链接'],
    ['Short link copied', 'Link curto copiado', 'Enlace corto copiado', 'Lien court copié', 'Kurzlink kopiert', 'Link breve copiato', '短縮リンクをコピーしました', '短链接已复制'],
    ['Shorten another', 'Encurtar outra', 'Acortar otra', 'En raccourcir un autre', 'Weitere kürzen', 'Accorcia un altro', '別のURLを短縮', '再缩短一个'],

    /* ── Base58 ── */
    ['Plain text → Base58', 'Texto simples → Base58', 'Texto plano → Base58', 'Texte brut → Base58', 'Klartext → Base58', 'Testo semplice → Base58', 'プレーンテキスト → Base58', '纯文本 → Base58'],
    ['Base58 → plain text', 'Base58 → texto simples', 'Base58 → texto plano', 'Base58 → texte brut', 'Base58 → Klartext', 'Base58 → testo semplice', 'Base58 → プレーンテキスト', 'Base58 → 纯文本'],
    ['Bitcoin alphabet', 'Alfabeto Bitcoin', 'Alfabeto Bitcoin', 'Alphabet Bitcoin', 'Bitcoin-Alphabet', 'Alfabeto Bitcoin', 'Bitcoinのアルファベット', '比特币字母表'],
    ['Source text', 'Texto de origem', 'Texto de origen', 'Texte source', 'Quelltext', 'Testo sorgente', '元のテキスト', '源文本'],
    ['Type or paste text to encode…', 'Digite ou cole o texto para codificar…', 'Escribe o pega el texto a codificar…', 'Saisissez ou collez le texte à encoder…', 'Text zum Kodieren eingeben oder einfügen…', 'Scrivi o incolla il testo da codificare…', 'エンコードするテキストを入力または貼り付け…', '输入或粘贴要编码的文本…'],
    ['Encode to Base58', 'Codificar em Base58', 'Codificar a Base58', 'Encoder en Base58', 'In Base58 kodieren', 'Codifica in Base58', 'Base58にエンコード', '编码为 Base58'],
    ['Base58 output', 'Saída Base58', 'Salida Base58', 'Sortie Base58', 'Base58-Ausgabe', 'Output Base58', 'Base58出力', 'Base58 输出'],
    ['Output will appear here…', 'O resultado aparecerá aqui…', 'El resultado aparecerá aquí…', 'Le résultat s’affichera ici…', 'Die Ausgabe erscheint hier…', 'L’output apparirà qui…', 'ここに結果が表示されます…', '结果将显示在这里…'],
    ['Base58 string', 'Texto Base58', 'Cadena Base58', 'Chaîne Base58', 'Base58-Zeichenfolge', 'Stringa Base58', 'Base58文字列', 'Base58 字符串'],
    ['Paste a Base58 string to decode…', 'Cole um texto Base58 para decodificar…', 'Pega una cadena Base58 para decodificar…', 'Collez une chaîne Base58 à décoder…', 'Base58-Zeichenfolge zum Dekodieren einfügen…', 'Incolla una stringa Base58 da decodificare…', 'デコードするBase58文字列を貼り付け…', '粘贴要解码的 Base58 字符串…'],
    ['Decode Base58', 'Decodificar Base58', 'Decodificar Base58', 'Décoder le Base58', 'Base58 dekodieren', 'Decodifica Base58', 'Base58をデコード', '解码 Base58'],
    ['Decoded text', 'Texto decodificado', 'Texto decodificado', 'Texte décodé', 'Dekodierter Text', 'Testo decodificato', 'デコード結果', '解码后的文本'],
    ['Non-Base58 character: {c}', 'Caractere fora do Base58: {c}', 'Carácter no válido en Base58: {c}', 'Caractère hors Base58 : {c}', 'Kein Base58-Zeichen: {c}', 'Carattere non Base58: {c}', 'Base58以外の文字：{c}', '非 Base58 字符：{c}'],
    ['Encoding failed: {msg}', 'Falha ao codificar: {msg}', 'Error al codificar: {msg}', 'Échec de l’encodage : {msg}', 'Kodierung fehlgeschlagen: {msg}', 'Codifica non riuscita: {msg}', 'エンコードに失敗しました：{msg}', '编码失败：{msg}'],
    ['Invalid Base58 string: {msg}', 'Texto Base58 inválido: {msg}', 'Cadena Base58 no válida: {msg}', 'Chaîne Base58 invalide : {msg}', 'Ungültige Base58-Zeichenfolge: {msg}', 'Stringa Base58 non valida: {msg}', '無効なBase58文字列：{msg}', '无效的 Base58 字符串：{msg}'],

    /* ── Token Generator ── */
    ['Configuration', 'Configuração', 'Configuración', 'Configuration', 'Konfiguration', 'Configurazione', '設定', '配置'],
    ['Token type', 'Tipo de token', 'Tipo de token', 'Type de jeton', 'Token-Typ', 'Tipo di token', 'トークンの種類', '令牌类型'],
    ['Numeric', 'Numérico', 'Numérico', 'Numérique', 'Numerisch', 'Numerico', '数字', '数字'],
    ['Alphanum', 'Alfanum.', 'Alfanum.', 'Alphanum.', 'Alphanum.', 'Alfanum.', '英数字', '字母数字'],
    ['Length', 'Tamanho', 'Longitud', 'Longueur', 'Länge', 'Lunghezza', '長さ', '长度'],
    ['Quantity', 'Quantidade', 'Cantidad', 'Quantité', 'Anzahl', 'Quantità', '個数', '数量'],
    ['Prefix', 'Prefixo', 'Prefijo', 'Préfixe', 'Präfix', 'Prefisso', '接頭辞', '前缀'],
    ['e.g. tok_', 'ex.: tok_', 'p. ej. tok_', 'ex. : tok_', 'z. B. tok_', 'es. tok_', '例：tok_', '例如 tok_'],
    ['Separator', 'Separador', 'Separador', 'Séparateur', 'Trennzeichen', 'Separatore', '区切り文字', '分隔符'],
    ['None', 'Nenhum', 'Ninguno', 'Aucun', 'Keins', 'Nessuno', 'なし', '无'],
    ['Dash', 'Hífen', 'Guion', 'Tiret', 'Bindestrich', 'Trattino', 'ハイフン', '连字符'],
    ['Underscore', 'Sublinhado', 'Guion bajo', 'Tiret bas', 'Unterstrich', 'Trattino basso', 'アンダースコア', '下划线'],
    ['Dot', 'Ponto', 'Punto', 'Point', 'Punkt', 'Punto', 'ドット', '点'],
    ['Group every', 'Agrupar a cada', 'Agrupar cada', 'Grouper tous les', 'Gruppieren alle', 'Raggruppa ogni', 'グループ化の間隔', '每隔几位分组'],
    ['off', 'desligado', 'desactivado', 'désactivé', 'aus', 'disattivato', 'オフ', '关闭'],
    ['Generate tokens', 'Gerar tokens', 'Generar tokens', 'Générer des jetons', 'Tokens erzeugen', 'Genera token', 'トークンを生成', '生成令牌'],
    ['Generated tokens', 'Tokens gerados', 'Tokens generados', 'Jetons générés', 'Erzeugte Tokens', 'Token generati', '生成されたトークン', '已生成的令牌'],
    ['Everything is generated in your browser with the Web Crypto API.', 'Tudo é gerado no seu navegador com a Web Crypto API.', 'Todo se genera en tu navegador con la Web Crypto API.', 'Tout est généré dans votre navigateur avec l’API Web Crypto.', 'Alles wird in deinem Browser mit der Web Crypto API erzeugt.', 'Tutto viene generato nel browser con la Web Crypto API.', 'すべてWeb Crypto APIを使ってブラウザ内で生成されます。', '全部通过 Web Crypto API 在浏览器中生成。'],
    ['No tokens yet', 'Nenhum token ainda', 'Aún no hay tokens', 'Aucun jeton pour l’instant', 'Noch keine Tokens', 'Ancora nessun token', 'トークンはまだありません', '还没有令牌'],
    ['Choose your options and press “Generate tokens”.', 'Escolha as opções e clique em “Gerar tokens”.', 'Elige tus opciones y pulsa “Generar tokens”.', 'Choisissez vos options et cliquez sur « Générer des jetons ».', 'Wähle deine Optionen und klicke auf „Tokens erzeugen“.', 'Scegli le opzioni e premi “Genera token”.', 'オプションを選んで「トークンを生成」を押してください。', '选择选项后点击“生成令牌”。'],
    ['Click to copy', 'Clique para copiar', 'Haz clic para copiar', 'Cliquez pour copier', 'Zum Kopieren klicken', 'Clicca per copiare', 'クリックでコピー', '点击复制'],
    ['All tokens copied', 'Todos os tokens copiados', 'Todos los tokens copiados', 'Tous les jetons copiés', 'Alle Tokens kopiert', 'Tutti i token copiati', 'すべてのトークンをコピーしました', '已复制全部令牌'],
    ['Tokens file downloaded', 'Arquivo de tokens baixado', 'Archivo de tokens descargado', 'Fichier de jetons téléchargé', 'Token-Datei heruntergeladen', 'File dei token scaricato', 'トークンファイルをダウンロードしました', '令牌文件已下载'],
    ['{n} {type} token in {ms} ms · generated in your browser', '{n} token {type} em {ms} ms · gerado no seu navegador', '{n} token {type} en {ms} ms · generado en tu navegador', '{n} jeton {type} en {ms} ms · généré dans votre navigateur', '{n} {type}-Token in {ms} ms · in deinem Browser erzeugt', '{n} token {type} in {ms} ms · generato nel browser', '{type}トークン{n}個（{ms} ms）· ブラウザ内で生成', '{n} 个 {type} 令牌，用时 {ms} ms · 在浏览器中生成'],
    ['{n} {type} tokens in {ms} ms · generated in your browser', '{n} tokens {type} em {ms} ms · gerados no seu navegador', '{n} tokens {type} en {ms} ms · generados en tu navegador', '{n} jetons {type} en {ms} ms · générés dans votre navigateur', '{n} {type}-Tokens in {ms} ms · in deinem Browser erzeugt', '{n} token {type} in {ms} ms · generati nel browser', '{type}トークン{n}個（{ms} ms）· ブラウザ内で生成', '{n} 个 {type} 令牌，用时 {ms} ms · 在浏览器中生成'],

    /* ── JSON Formatter ── */
    ['Indentation', 'Indentação', 'Sangría', 'Indentation', 'Einrückung', 'Indentazione', 'インデント', '缩进'],
    ['2 spaces', '2 espaços', '2 espacios', '2 espaces', '2 Leerzeichen', '2 spazi', 'スペース2', '2 个空格'],
    ['4 spaces', '4 espaços', '4 espacios', '4 espaces', '4 Leerzeichen', '4 spazi', 'スペース4', '4 个空格'],
    ['Tab', 'Tab', 'Tab', 'Tab', 'Tab', 'Tab', 'タブ', '制表符'],
    ['Format', 'Formatar', 'Formatear', 'Formater', 'Formatieren', 'Formatta', '整形', '格式化'],
    ['Sample', 'Exemplo', 'Ejemplo', 'Exemple', 'Beispiel', 'Esempio', 'サンプル', '示例'],
    ['Input', 'Entrada', 'Entrada', 'Entrée', 'Eingabe', 'Input', '入力', '输入'],
    ['Output', 'Saída', 'Salida', 'Sortie', 'Ausgabe', 'Output', '出力', '输出'],
    ['Paste JSON here, e.g. {"hello": "world"}', 'Cole o JSON aqui, ex.: {"hello": "world"}', 'Pega el JSON aquí, p. ej. {"hello": "world"}', 'Collez le JSON ici, ex. : {"hello": "world"}', 'JSON hier einfügen, z. B. {"hello": "world"}', 'Incolla qui il JSON, es. {"hello": "world"}', 'ここにJSONを貼り付け（例：{"hello": "world"}）', '在此粘贴 JSON，例如 {"hello": "world"}'],
    ['Result will appear here…', 'O resultado aparecerá aqui…', 'El resultado aparecerá aquí…', 'Le résultat s’affichera ici…', 'Das Ergebnis erscheint hier…', 'Il risultato apparirà qui…', 'ここに結果が表示されます…', '结果将显示在这里…'],
    ['Use as input', 'Usar como entrada', 'Usar como entrada', 'Utiliser comme entrée', 'Als Eingabe verwenden', 'Usa come input', '入力に使う', '用作输入'],
    ['Use output as input', 'Usar a saída como entrada', 'Usar la salida como entrada', 'Utiliser la sortie comme entrée', 'Ausgabe als Eingabe verwenden', 'Usa l’output come input', '出力を入力として使う', '将输出用作输入'],
    ['Paste some JSON first.', 'Cole algum JSON primeiro.', 'Pega primero algo de JSON.', 'Collez d’abord du JSON.', 'Füge zuerst JSON ein.', 'Incolla prima del JSON.', '先にJSONを貼り付けてください。', '请先粘贴 JSON。'],
    ['Valid JSON', 'JSON válido', 'JSON válido', 'JSON valide', 'Gültiges JSON', 'JSON valido', '有効なJSON', '有效的 JSON'],
    ['Invalid JSON', 'JSON inválido', 'JSON no válido', 'JSON invalide', 'Ungültiges JSON', 'JSON non valido', '無効なJSON', '无效的 JSON'],
    ['Invalid JSON — line {line}, column {col}', 'JSON inválido — linha {line}, coluna {col}', 'JSON no válido — línea {line}, columna {col}', 'JSON invalide — ligne {line}, colonne {col}', 'Ungültiges JSON — Zeile {line}, Spalte {col}', 'JSON non valido — riga {line}, colonna {col}', '無効なJSON — {line}行目、{col}列目', '无效的 JSON — 第 {line} 行，第 {col} 列'],
    ['JSON copied', 'JSON copiado', 'JSON copiado', 'JSON copié', 'JSON kopiert', 'JSON copiato', 'JSONをコピーしました', 'JSON 已复制'],
    ['Nothing to copy yet', 'Nada para copiar ainda', 'Aún no hay nada que copiar', 'Rien à copier pour l’instant', 'Noch nichts zu kopieren', 'Ancora niente da copiare', 'コピーする内容がありません', '暂无可复制的内容'],
    ['Nothing to download yet', 'Nada para baixar ainda', 'Aún no hay nada que descargar', 'Rien à télécharger pour l’instant', 'Noch nichts zum Herunterladen', 'Ancora niente da scaricare', 'ダウンロードする内容がありません', '暂无可下载的内容'],

    /* ── PDF Splitter ── */
    ['Drop a PDF here, or click to browse', 'Solte um PDF aqui ou clique para escolher', 'Suelta un PDF aquí o haz clic para elegir', 'Déposez un PDF ici ou cliquez pour parcourir', 'PDF hier ablegen oder zum Auswählen klicken', 'Trascina qui un PDF o clicca per sfogliare', 'PDFをここにドロップ、またはクリックして選択', '拖放 PDF 到此处，或点击选择'],
    ['PDF files up to 50 MB', 'Arquivos PDF de até 50 MB', 'Archivos PDF de hasta 50 MB', 'Fichiers PDF jusqu’à 50 Mo', 'PDF-Dateien bis 50 MB', 'File PDF fino a 50 MB', '50MBまでのPDFファイル', '最大 50 MB 的 PDF 文件'],
    ['Reading PDF…', 'Lendo PDF…', 'Leyendo PDF…', 'Lecture du PDF…', 'PDF wird gelesen…', 'Lettura del PDF…', 'PDFを読み込み中…', '正在读取 PDF…'],
    ['Splitting pages…', 'Dividindo páginas…', 'Dividiendo páginas…', 'Découpage des pages…', 'Seiten werden getrennt…', 'Divisione delle pagine…', 'ページを分割中…', '正在拆分页面…'],
    ['Please select a PDF file.', 'Selecione um arquivo PDF.', 'Selecciona un archivo PDF.', 'Veuillez sélectionner un fichier PDF.', 'Bitte wähle eine PDF-Datei aus.', 'Seleziona un file PDF.', 'PDFファイルを選択してください。', '请选择 PDF 文件。'],
    ['That file is larger than 50 MB.', 'Esse arquivo tem mais de 50 MB.', 'Ese archivo supera los 50 MB.', 'Ce fichier dépasse 50 Mo.', 'Diese Datei ist größer als 50 MB.', 'Il file supera i 50 MB.', 'ファイルが50MBを超えています。', '该文件超过 50 MB。'],
    ['This PDF has no pages.', 'Este PDF não tem páginas.', 'Este PDF no tiene páginas.', 'Ce PDF ne contient aucune page.', 'Dieses PDF hat keine Seiten.', 'Questo PDF non ha pagine.', 'このPDFにはページがありません。', '该 PDF 没有页面。'],
    ['PDF split successfully', 'PDF dividido com sucesso', 'PDF dividido correctamente', 'PDF découpé avec succès', 'PDF erfolgreich getrennt', 'PDF diviso con successo', 'PDFを分割しました', 'PDF 拆分成功'],
    ['Could not process PDF: {msg}', 'Não foi possível processar o PDF: {msg}', 'No se pudo procesar el PDF: {msg}', 'Impossible de traiter le PDF : {msg}', 'PDF konnte nicht verarbeitet werden: {msg}', 'Impossibile elaborare il PDF: {msg}', 'PDFを処理できませんでした：{msg}', '无法处理 PDF：{msg}'],

    /* ── PDF Signer ── */
    ['Document', 'Documento', 'Documento', 'Document', 'Dokument', 'Documento', 'ドキュメント', '文档'],
    ['Drop a PDF or click to browse', 'Solte um PDF ou clique para escolher', 'Suelta un PDF o haz clic para elegir', 'Déposez un PDF ou cliquez pour parcourir', 'PDF ablegen oder zum Auswählen klicken', 'Trascina un PDF o clicca per sfogliare', 'PDFをドロップ、またはクリックして選択', '拖放 PDF 或点击选择'],
    ['Signature', 'Assinatura', 'Firma', 'Signature', 'Unterschrift', 'Firma', '署名', '签名'],
    ['Drop a signature image', 'Solte a imagem da assinatura', 'Suelta la imagen de la firma', 'Déposez l’image de la signature', 'Unterschriftsbild ablegen', 'Trascina l’immagine della firma', '署名画像をドロップ', '拖放签名图片'],
    ['PNG with transparency works best', 'PNG com transparência funciona melhor', 'PNG con transparencia funciona mejor', 'Un PNG transparent donne le meilleur résultat', 'PNG mit Transparenz funktioniert am besten', 'Il PNG con trasparenza funziona meglio', '透過PNGが最適です', '透明背景的 PNG 效果最佳'],
    ['Signature preview', 'Prévia da assinatura', 'Vista previa de la firma', 'Aperçu de la signature', 'Unterschriftsvorschau', 'Anteprima della firma', '署名プレビュー', '签名预览'],
    ['Signature width', 'Largura da assinatura', 'Ancho de la firma', 'Largeur de la signature', 'Unterschriftsbreite', 'Larghezza della firma', '署名の幅', '签名宽度'],
    ['Previous page', 'Página anterior', 'Página anterior', 'Page précédente', 'Vorherige Seite', 'Pagina precedente', '前のページ', '上一页'],
    ['Next page', 'Próxima página', 'Página siguiente', 'Page suivante', 'Nächste Seite', 'Pagina successiva', '次のページ', '下一页'],
    ['Placed signatures', 'Assinaturas posicionadas', 'Firmas colocadas', 'Signatures placées', 'Platzierte Unterschriften', 'Firme posizionate', '配置済みの署名', '已放置的签名'],
    ['None yet — drag the signature onto the page.', 'Nenhuma ainda — arraste a assinatura para a página.', 'Ninguna aún: arrastra la firma a la página.', 'Aucune pour l’instant — faites glisser la signature sur la page.', 'Noch keine — ziehe die Unterschrift auf die Seite.', 'Nessuna per ora — trascina la firma sulla pagina.', 'まだありません — 署名をページにドラッグしてください。', '暂无——请把签名拖到页面上。'],
    ['Upload a PDF to begin', 'Envie um PDF para começar', 'Sube un PDF para empezar', 'Importez un PDF pour commencer', 'Lade ein PDF hoch, um zu beginnen', 'Carica un PDF per iniziare', 'PDFをアップロードして開始', '上传 PDF 开始'],
    ['Download signed PDF', 'Baixar PDF assinado', 'Descargar PDF firmado', 'Télécharger le PDF signé', 'Signiertes PDF herunterladen', 'Scarica il PDF firmato', '署名済みPDFをダウンロード', '下载已签名的 PDF'],
    ['Loaded “{name}” — {n} pages', '“{name}” carregado — {n} páginas', '“{name}” cargado — {n} páginas', '« {name} » chargé — {n} pages', '„{name}“ geladen — {n} Seiten', '“{name}” caricato — {n} pagine', '「{name}」を読み込みました — {n}ページ', '已加载“{name}”——共 {n} 页'],
    ['Loaded “{name}” — {n} page', '“{name}” carregado — {n} página', '“{name}” cargado — {n} página', '« {name} » chargé — {n} page', '„{name}“ geladen — {n} Seite', '“{name}” caricato — {n} pagina', '「{name}」を読み込みました — {n}ページ', '已加载“{name}”——共 {n} 页'],
    ['Could not open that PDF.', 'Não foi possível abrir esse PDF.', 'No se pudo abrir ese PDF.', 'Impossible d’ouvrir ce PDF.', 'Dieses PDF konnte nicht geöffnet werden.', 'Impossibile aprire quel PDF.', 'このPDFを開けませんでした。', '无法打开该 PDF。'],
    ['Signature loaded — drag it into position', 'Assinatura carregada — arraste até a posição', 'Firma cargada: arrástrala a su posición', 'Signature chargée — faites-la glisser à sa place', 'Unterschrift geladen — an die Position ziehen', 'Firma caricata — trascinala nella posizione', '署名を読み込みました — 位置までドラッグしてください', '签名已加载——请拖到合适位置'],
    ['Signed PDF downloaded', 'PDF assinado baixado', 'PDF firmado descargado', 'PDF signé téléchargé', 'Signiertes PDF heruntergeladen', 'PDF firmato scaricato', '署名済みPDFをダウンロードしました', '已下载签名后的 PDF'],
    ['Error: {msg}', 'Erro: {msg}', 'Error: {msg}', 'Erreur : {msg}', 'Fehler: {msg}', 'Errore: {msg}', 'エラー：{msg}', '错误：{msg}'],

    /* ── Image to PDF ── */
    ['Drop images here, or click to browse', 'Solte imagens aqui ou clique para escolher', 'Suelta imágenes aquí o haz clic para elegir', 'Déposez des images ici ou cliquez pour parcourir', 'Bilder hier ablegen oder zum Auswählen klicken', 'Trascina qui le immagini o clicca per sfogliare', '画像をここにドロップ、またはクリックして選択', '拖放图片到此处，或点击选择'],
    ['PNG, JPG or WebP · multiple files allowed', 'PNG, JPG ou WebP · vários arquivos permitidos', 'PNG, JPG o WebP · se permiten varios archivos', 'PNG, JPG ou WebP · plusieurs fichiers possibles', 'PNG, JPG oder WebP · mehrere Dateien erlaubt', 'PNG, JPG o WebP · più file consentiti', 'PNG・JPG・WebP ／ 複数ファイル可', 'PNG、JPG 或 WebP · 可多选'],
    ['No valid image files found.', 'Nenhuma imagem válida encontrada.', 'No se encontraron imágenes válidas.', 'Aucune image valide trouvée.', 'Keine gültigen Bilddateien gefunden.', 'Nessuna immagine valida trovata.', '有効な画像ファイルが見つかりません。', '未找到有效的图片文件。'],
    ['Pages', 'Páginas', 'Páginas', 'Pages', 'Seiten', 'Pagine', 'ページ', '页面'],
    ['Drag to reorder', 'Arraste para reordenar', 'Arrastra para reordenar', 'Glisser pour réorganiser', 'Zum Umordnen ziehen', 'Trascina per riordinare', 'ドラッグで並べ替え', '拖动排序'],
    ['Move up', 'Mover para cima', 'Subir', 'Monter', 'Nach oben', 'Sposta su', '上へ', '上移'],
    ['Move down', 'Mover para baixo', 'Bajar', 'Descendre', 'Nach unten', 'Sposta giù', '下へ', '下移'],
    ['Page size', 'Tamanho da página', 'Tamaño de página', 'Format de page', 'Seitengröße', 'Formato pagina', 'ページサイズ', '页面尺寸'],
    ['Fit to image', 'Ajustar à imagem', 'Ajustar a la imagen', 'Ajuster à l’image', 'An Bild anpassen', 'Adatta all’immagine', '画像に合わせる', '适应图片'],
    ['Letter', 'Carta', 'Carta', 'Lettre US', 'Letter', 'Letter', 'レター', '信纸'],
    ['Orientation', 'Orientação', 'Orientación', 'Orientation', 'Ausrichtung', 'Orientamento', '向き', '方向'],
    ['Auto (per image)', 'Automática (por imagem)', 'Automática (por imagen)', 'Auto (par image)', 'Automatisch (pro Bild)', 'Automatico (per immagine)', '自動（画像ごと）', '自动（按图片）'],
    ['Portrait', 'Retrato', 'Vertical', 'Portrait', 'Hochformat', 'Verticale', '縦', '纵向'],
    ['Landscape', 'Paisagem', 'Horizontal', 'Paysage', 'Querformat', 'Orizzontale', '横', '横向'],
    ['Generate PDF', 'Gerar PDF', 'Generar PDF', 'Générer le PDF', 'PDF erstellen', 'Genera PDF', 'PDFを作成', '生成 PDF'],
    ['Processing image {i} of {n}…', 'Processando imagem {i} de {n}…', 'Procesando imagen {i} de {n}…', 'Traitement de l’image {i} sur {n}…', 'Bild {i} von {n} wird verarbeitet…', 'Elaborazione immagine {i} di {n}…', '画像 {i}/{n} を処理中…', '正在处理第 {i}/{n} 张图片…'],
    ['Saving PDF…', 'Salvando PDF…', 'Guardando PDF…', 'Enregistrement du PDF…', 'PDF wird gespeichert…', 'Salvataggio del PDF…', 'PDFを保存中…', '正在保存 PDF…'],
    ['PDF saved — {n} pages', 'PDF salvo — {n} páginas', 'PDF guardado — {n} páginas', 'PDF enregistré — {n} pages', 'PDF gespeichert — {n} Seiten', 'PDF salvato — {n} pagine', 'PDFを保存しました — {n}ページ', 'PDF 已保存——共 {n} 页'],
    ['PDF saved — {n} page', 'PDF salvo — {n} página', 'PDF guardado — {n} página', 'PDF enregistré — {n} page', 'PDF gespeichert — {n} Seite', 'PDF salvato — {n} pagina', 'PDFを保存しました — {n}ページ', 'PDF 已保存——共 {n} 页'],
    ['Could not decode an image', 'Não foi possível decodificar uma imagem', 'No se pudo decodificar una imagen', 'Impossible de décoder une image', 'Ein Bild konnte nicht dekodiert werden', 'Impossibile decodificare un’immagine', '画像をデコードできませんでした', '无法解码某张图片'],

    /* ── Image Compressor ── */
    ['Settings', 'Configurações', 'Ajustes', 'Réglages', 'Einstellungen', 'Impostazioni', '設定', '设置'],
    ['Mode', 'Modo', 'Modo', 'Mode', 'Modus', 'Modalità', 'モード', '模式'],
    ['Target size', 'Tamanho-alvo', 'Tamaño objetivo', 'Taille cible', 'Zielgröße', 'Dimensione obiettivo', '目標サイズ', '目标大小'],
    ['Quality', 'Qualidade', 'Calidad', 'Qualité', 'Qualität', 'Qualità', '画質', '质量'],
    ['Maximum size (MB)', 'Tamanho máximo (MB)', 'Tamaño máximo (MB)', 'Taille maximale (Mo)', 'Maximale Größe (MB)', 'Dimensione massima (MB)', '最大サイズ（MB）', '最大大小（MB）'],
    ['Maximum dimension', 'Dimensão máxima', 'Dimensión máxima', 'Dimension maximale', 'Maximale Abmessung', 'Dimensione massima', '最大ピクセル数', '最大尺寸'],
    ['Original size', 'Tamanho original', 'Tamaño original', 'Taille d’origine', 'Originalgröße', 'Dimensione originale', '元のサイズ', '原始尺寸'],
    ['Output format', 'Formato de saída', 'Formato de salida', 'Format de sortie', 'Ausgabeformat', 'Formato di output', '出力形式', '输出格式'],
    ['JPEG (most compatible)', 'JPEG (mais compatível)', 'JPEG (más compatible)', 'JPEG (le plus compatible)', 'JPEG (am kompatibelsten)', 'JPEG (più compatibile)', 'JPEG（互換性が高い）', 'JPEG（兼容性最好）'],
    ['WebP (smaller)', 'WebP (menor)', 'WebP (más pequeño)', 'WebP (plus léger)', 'WebP (kleiner)', 'WebP (più leggero)', 'WebP（より小さい）', 'WebP（体积更小）'],
    ['Images', 'Imagens', 'Imágenes', 'Images', 'Bilder', 'Immagini', '画像', '图片'],
    ['Compress', 'Comprimir', 'Comprimir', 'Compresser', 'Komprimieren', 'Comprimi', '圧縮する', '压缩'],
    ['Waiting…', 'Aguardando…', 'En espera…', 'En attente…', 'Wartet…', 'In attesa…', '待機中…', '等待中…'],
    ['Compressing…', 'Comprimindo…', 'Comprimiendo…', 'Compression…', 'Wird komprimiert…', 'Compressione…', '圧縮中…', '压缩中…'],
    ['Could not read this image.', 'Não foi possível ler esta imagem.', 'No se pudo leer esta imagen.', 'Impossible de lire cette image.', 'Dieses Bild konnte nicht gelesen werden.', 'Impossibile leggere questa immagine.', 'この画像を読み込めませんでした。', '无法读取这张图片。'],
    ['Already small enough', 'Já é pequena o bastante', 'Ya es lo bastante pequeña', 'Déjà assez légère', 'Bereits klein genug', 'Già abbastanza piccola', 'すでに十分小さい', '已经足够小'],
    ['Could not reach the target size', 'Não foi possível atingir o tamanho-alvo', 'No se pudo alcanzar el tamaño objetivo', 'Taille cible non atteinte', 'Zielgröße nicht erreichbar', 'Dimensione obiettivo non raggiunta', '目標サイズに届きませんでした', '未能达到目标大小'],
    ['Total: {from} → {to} (saved {saved})', 'Total: {from} → {to} (economia de {saved})', 'Total: {from} → {to} (ahorro de {saved})', 'Total : {from} → {to} ({saved} économisés)', 'Gesamt: {from} → {to} ({saved} gespart)', 'Totale: {from} → {to} (risparmiati {saved})', '合計：{from} → {to}（{saved} 削減）', '合计：{from} → {to}（节省 {saved}）'],
    ['Up to {n} images at a time.', 'Até {n} imagens por vez.', 'Hasta {n} imágenes a la vez.', 'Jusqu’à {n} images à la fois.', 'Bis zu {n} Bilder gleichzeitig.', 'Fino a {n} immagini alla volta.', '一度に最大{n}枚までです。', '一次最多 {n} 张图片。'],
    ['Some images are larger than 80 MB and were skipped.', 'Algumas imagens têm mais de 80 MB e foram ignoradas.', 'Algunas imágenes superan los 80 MB y se omitieron.', 'Certaines images dépassent 80 Mo et ont été ignorées.', 'Einige Bilder sind größer als 80 MB und wurden übersprungen.', 'Alcune immagini superano 80 MB e sono state ignorate.', '80MBを超える画像はスキップしました。', '部分图片超过 80 MB，已跳过。'],

    /* ── Admin login ── */
    ['Welcome back', 'Bem-vindo de volta', 'Bienvenido de nuevo', 'Content de vous revoir', 'Willkommen zurück', 'Bentornato', 'おかえりなさい', '欢迎回来'],
    ['Sign in to manage your tools.', 'Entre para gerenciar suas ferramentas.', 'Inicia sesión para gestionar tus herramientas.', 'Connectez-vous pour gérer vos outils.', 'Melde dich an, um deine Tools zu verwalten.', 'Accedi per gestire i tuoi strumenti.', 'サインインしてツールを管理します。', '登录以管理你的工具。'],
    ['Email', 'E-mail', 'Correo electrónico', 'E-mail', 'E-Mail', 'E-mail', 'メールアドレス', '邮箱'],
    ['Password', 'Senha', 'Contraseña', 'Mot de passe', 'Passwort', 'Password', 'パスワード', '密码'],
    ['Sign in', 'Entrar', 'Iniciar sesión', 'Se connecter', 'Anmelden', 'Accedi', 'サインイン', '登录'],
    ['Verifying…', 'Verificando…', 'Verificando…', 'Vérification…', 'Wird geprüft…', 'Verifica…', '確認中…', '验证中…'],
    ['Invalid email or password.', 'E-mail ou senha inválidos.', 'Correo o contraseña no válidos.', 'E-mail ou mot de passe invalide.', 'Ungültige E-Mail oder ungültiges Passwort.', 'E-mail o password non validi.', 'メールアドレスまたはパスワードが正しくありません。', '邮箱或密码错误。'],
    ['← Back to tools', '← Voltar às ferramentas', '← Volver a las herramientas', '← Retour aux outils', '← Zurück zu den Tools', '← Torna agli strumenti', '← ツール一覧に戻る', '← 返回工具'],

    /* ── Video Editor ── */
    ['Video Editor', 'Editor de vídeo', 'Editor de vídeo', 'Éditeur vidéo', 'Videoeditor', 'Editor video', '動画エディター', '视频编辑器'],
    ['Cut, speed up, stretch, blur and crop video on a timeline with video and audio tracks. Everything runs in your browser.', 'Corte, acelere, estique, desfoque e recorte vídeos numa linha do tempo com faixas de vídeo e áudio. Tudo roda no seu navegador.', 'Corta, acelera, estira, desenfoca y recorta vídeos en una línea de tiempo con pistas de vídeo y audio. Todo se ejecuta en tu navegador.', 'Coupez, accélérez, étirez, floutez et recadrez des vidéos sur une timeline avec pistes vidéo et audio. Tout s’exécute dans votre navigateur.', 'Videos auf einer Timeline mit Video- und Audiospur schneiden, beschleunigen, strecken, weichzeichnen und zuschneiden. Alles läuft in Ihrem Browser.', 'Taglia, accelera, allunga, sfoca e ritaglia video su una timeline con tracce video e audio. Tutto funziona nel tuo browser.', 'タイムライン上で動画と音声トラックをカット、速度変更、伸縮、ぼかし、トリミング。すべてブラウザ内で処理されます。', '在带有视频和音频轨道的时间线上剪切、变速、拉伸、模糊和裁剪视频。全部在浏览器中运行。'],
    ['Timeline', 'Linha do tempo', 'Línea de tiempo', 'Timeline', 'Timeline', 'Timeline', 'タイムライン', '时间线'],
    ['Speed & cuts', 'Velocidade e cortes', 'Velocidad y cortes', 'Vitesse et coupes', 'Tempo & Schnitte', 'Velocità e tagli', '速度とカット', '变速与剪切'],
    ['Stretch, blur, crop', 'Esticar, borrar, recortar', 'Estirar, desenfocar, recortar', 'Étirer, flouter, recadrer', 'Strecken, Weichzeichnen, Zuschneiden', 'Allunga, sfoca, ritaglia', '伸縮・ぼかし・トリミング', '拉伸、模糊、裁剪'],
    ['Drop videos here, or click to browse', 'Solte vídeos aqui ou clique para procurar', 'Suelta vídeos aquí o haz clic para buscar', 'Déposez des vidéos ici ou cliquez pour parcourir', 'Videos hier ablegen oder klicken zum Auswählen', 'Trascina qui i video o clicca per sfogliare', '動画をここにドロップ、またはクリックして選択', '将视频拖到此处，或点击浏览'],
    ['MP4, MOV or WebM · several files allowed', 'MP4, MOV ou WebM · vários arquivos permitidos', 'MP4, MOV o WebM · se permiten varios archivos', 'MP4, MOV ou WebM · plusieurs fichiers possibles', 'MP4, MOV oder WebM · mehrere Dateien möglich', 'MP4, MOV o WebM · più file consentiti', 'MP4、MOV、WebM · 複数ファイル可', 'MP4、MOV 或 WebM · 可选多个文件'],
    ['This browser cannot export video. Use a recent Chrome, Edge or Safari.', 'Este navegador não consegue exportar vídeo. Use um Chrome, Edge ou Safari recente.', 'Este navegador no puede exportar vídeo. Usa un Chrome, Edge o Safari reciente.', 'Ce navigateur ne peut pas exporter de vidéo. Utilisez un Chrome, Edge ou Safari récent.', 'Dieser Browser kann kein Video exportieren. Verwenden Sie ein aktuelles Chrome, Edge oder Safari.', 'Questo browser non può esportare video. Usa un Chrome, Edge o Safari recente.', 'このブラウザでは動画を書き出せません。最新のChrome、Edge、Safariをご利用ください。', '此浏览器无法导出视频。请使用较新的 Chrome、Edge 或 Safari。'],
    ['Video', 'Vídeo', 'Vídeo', 'Vidéo', 'Video', 'Video', 'ビデオ', '视频'],
    ['Audio', 'Áudio', 'Audio', 'Audio', 'Audio', 'Audio', 'オーディオ', '音频'],
    ['Clip', 'Clipe', 'Clip', 'Clip', 'Clip', 'Clip', 'クリップ', '片段'],
    ['Speed', 'Velocidade', 'Velocidad', 'Vitesse', 'Tempo', 'Velocità', '速度', '速度'],
    ['Picture', 'Imagem', 'Imagen', 'Image', 'Bild', 'Immagine', '映像', '画面'],
    ['Effects', 'Efeitos', 'Efectos', 'Effets', 'Effekte', 'Effetti', 'エフェクト', '特效'],
    ['Resolution', 'Resolução', 'Resolución', 'Résolution', 'Auflösung', 'Risoluzione', '解像度', '分辨率'],
    ['Original', 'Original', 'Original', 'Original', 'Original', 'Originale', 'オリジナル', '原始'],
    ['Frame rate', 'Taxa de quadros', 'Fotogramas por segundo', 'Fréquence d’images', 'Bildrate', 'Frame rate', 'フレームレート', '帧率'],
    ['High', 'Alta', 'Alta', 'Élevée', 'Hoch', 'Alta', '高', '高'],
    ['Medium', 'Média', 'Media', 'Moyenne', 'Mittel', 'Media', '中', '中'],
    ['Low (small file)', 'Baixa (arquivo pequeno)', 'Baja (archivo pequeño)', 'Faible (petit fichier)', 'Niedrig (kleine Datei)', 'Bassa (file piccolo)', '低（小さいファイル）', '低（文件较小）'],
    ['Keep voice pitch when changing speed', 'Manter o tom da voz ao mudar a velocidade', 'Mantener el tono de la voz al cambiar la velocidad', 'Conserver la hauteur de la voix lors du changement de vitesse', 'Stimmhöhe bei Tempoänderung beibehalten', 'Mantieni il tono della voce cambiando velocità', '速度変更時に声の高さを保つ', '变速时保持音调'],
    ['Cancel', 'Cancelar', 'Cancelar', 'Annuler', 'Abbrechen', 'Annulla', 'キャンセル', '取消'],
    ['Split', 'Dividir', 'Dividir', 'Diviser', 'Teilen', 'Dividi', '分割', '分割'],
    ['Delete', 'Excluir', 'Eliminar', 'Supprimer', 'Löschen', 'Elimina', '削除', '删除'],
    ['Add video', 'Adicionar vídeo', 'Añadir vídeo', 'Ajouter une vidéo', 'Video hinzufügen', 'Aggiungi video', '動画を追加', '添加视频'],
    ['Zoom', 'Zoom', 'Zoom', 'Zoom', 'Zoom', 'Zoom', 'ズーム', '缩放'],
    ['Volume', 'Volume', 'Volumen', 'Volume', 'Lautstärke', 'Volume', '音量', '音量'],
    ['Mute', 'Silenciar', 'Silenciar', 'Muet', 'Stummschalten', 'Disattiva audio', 'ミュート', '静音'],
    ['Fade in (s)', 'Fade in (s)', 'Fundido de entrada (s)', 'Fondu en entrée (s)', 'Einblenden (s)', 'Dissolvenza in entrata (s)', 'フェードイン（秒）', '淡入（秒）'],
    ['Fade out (s)', 'Fade out (s)', 'Fundido de salida (s)', 'Fondu en sortie (s)', 'Ausblenden (s)', 'Dissolvenza in uscita (s)', 'フェードアウト（秒）', '淡出（秒）'],
    ['Rotate 90°', 'Girar 90°', 'Girar 90°', 'Pivoter de 90°', '90° drehen', 'Ruota di 90°', '90°回転', '旋转 90°'],
    ['Flip horizontal', 'Espelhar na horizontal', 'Voltear horizontalmente', 'Retourner horizontalement', 'Horizontal spiegeln', 'Rifletti orizzontalmente', '左右反転', '水平翻转'],
    ['Flip vertical', 'Espelhar na vertical', 'Voltear verticalmente', 'Retourner verticalement', 'Vertikal spiegeln', 'Rifletti verticalmente', '上下反転', '垂直翻转'],
    ['Brightness', 'Brilho', 'Brillo', 'Luminosité', 'Helligkeit', 'Luminosità', '明るさ', '亮度'],
    ['Contrast', 'Contraste', 'Contraste', 'Contraste', 'Kontrast', 'Contrasto', 'コントラスト', '对比度'],
    ['Saturation', 'Saturação', 'Saturación', 'Saturation', 'Sättigung', 'Saturazione', '彩度', '饱和度'],
    ['Black & white', 'Preto e branco', 'Blanco y negro', 'Noir et blanc', 'Schwarzweiß', 'Bianco e nero', '白黒', '黑白'],
    ['Full frame', 'Quadro inteiro', 'Fotograma completo', 'Image entière', 'Ganzes Bild', 'Intero fotogramma', '全体', '整个画面'],
    ['Color', 'Cor', 'Color', 'Couleur', 'Farbe', 'Colore', '色', '颜色'],
    ['Export MP4', 'Exportar MP4', 'Exportar MP4', 'Exporter en MP4', 'MP4 exportieren', 'Esporta MP4', 'MP4を書き出す', '导出 MP4'],
    ['Crop', 'Recortar', 'Recortar', 'Recadrer', 'Zuschneiden', 'Ritaglia', 'トリミング', '裁剪'],
    ['Blur', 'Borrar', 'Desenfocar', 'Flouter', 'Weichzeichnen', 'Sfoca', 'ぼかし', '模糊'],
    ['Pixelate', 'Pixelar', 'Pixelar', 'Pixeliser', 'Verpixeln', 'Pixelizza', 'モザイク', '马赛克'],
    ['Stretch / squash', 'Esticar / achatar', 'Estirar / aplastar', 'Étirer / écraser', 'Strecken / stauchen', 'Allunga / schiaccia', '伸ばす／縮める', '拉伸 / 压缩'],
    ['Cover', 'Cobrir', 'Cubrir', 'Masquer', 'Abdecken', 'Copri', '塗りつぶし', '遮盖'],
    ['Strength', 'Intensidade', 'Intensidad', 'Intensité', 'Stärke', 'Intensità', '強さ', '强度'],
    ['Block size', 'Tamanho do bloco', 'Tamaño del bloque', 'Taille des blocs', 'Blockgröße', 'Dimensione del blocco', 'ブロックサイズ', '块大小'],
    ['Horizontal', 'Horizontal', 'Horizontal', 'Horizontal', 'Horizontal', 'Orizzontale', '水平', '水平'],
    ['Vertical', 'Vertical', 'Vertical', 'Vertical', 'Vertikal', 'Verticale', '垂直', '垂直'],
    ['Opacity', 'Opacidade', 'Opacidad', 'Opacité', 'Deckkraft', 'Opacità', '不透明度', '不透明度'],
    ['No valid video files found.', 'Nenhum arquivo de vídeo válido encontrado.', 'No se encontraron archivos de vídeo válidos.', 'Aucun fichier vidéo valide trouvé.', 'Keine gültigen Videodateien gefunden.', 'Nessun file video valido trovato.', '有効な動画ファイルが見つかりません。', '未找到有效的视频文件。'],
    ['Up to {n} videos at a time.', 'Até {n} vídeos por vez.', 'Hasta {n} vídeos a la vez.', 'Jusqu’à {n} vidéos à la fois.', 'Bis zu {n} Videos gleichzeitig.', 'Fino a {n} video alla volta.', '一度に最大{n}本の動画まで。', '一次最多 {n} 个视频。'],
    ['Could not read this video.', 'Não foi possível ler este vídeo.', 'No se pudo leer este vídeo.', 'Impossible de lire cette vidéo.', 'Dieses Video konnte nicht gelesen werden.', 'Impossibile leggere questo video.', 'この動画を読み込めません。', '无法读取此视频。'],
    ['No clip selected', 'Nenhum clipe selecionado', 'Ningún clip seleccionado', 'Aucun clip sélectionné', 'Kein Clip ausgewählt', 'Nessuna clip selezionata', 'クリップが選択されていません', '未选择片段'],
    ['Click a clip on the timeline to edit it.', 'Clique em um clipe na linha do tempo para editá-lo.', 'Haz clic en un clip de la línea de tiempo para editarlo.', 'Cliquez sur un clip de la timeline pour le modifier.', 'Klicken Sie auf einen Clip in der Timeline, um ihn zu bearbeiten.', 'Clicca su una clip nella timeline per modificarla.', 'タイムライン上のクリップをクリックして編集します。', '点击时间线上的片段进行编辑。'],
    ['Add an effect, then drag the box on the preview to choose the area.', 'Adicione um efeito e arraste a caixa na prévia para escolher a área.', 'Añade un efecto y arrastra el recuadro en la vista previa para elegir el área.', 'Ajoutez un effet, puis faites glisser le cadre sur l’aperçu pour choisir la zone.', 'Fügen Sie einen Effekt hinzu und ziehen Sie den Rahmen in der Vorschau, um den Bereich zu wählen.', 'Aggiungi un effetto, poi trascina il riquadro nell’anteprima per scegliere l’area.', 'エフェクトを追加し、プレビュー上の枠をドラッグして範囲を選びます。', '添加特效，然后在预览中拖动方框选择区域。'],
    ['Move the playhead inside a clip to split it.', 'Mova o cursor para dentro de um clipe para dividi-lo.', 'Mueve el cabezal dentro de un clip para dividirlo.', 'Placez la tête de lecture dans un clip pour le diviser.', 'Setzen Sie den Abspielkopf in einen Clip, um ihn zu teilen.', 'Sposta il cursore dentro una clip per dividerla.', '分割するにはクリップ内に再生ヘッドを移動してください。', '将播放头移到片段内即可分割。'],
    ['Preparing audio…', 'Preparando o áudio…', 'Preparando el audio…', 'Préparation de l’audio…', 'Audio wird vorbereitet…', 'Preparazione dell’audio…', '音声を準備中…', '正在准备音频…'],
    ['Rendering frame {i} of {n}', 'Renderizando quadro {i} de {n}', 'Renderizando fotograma {i} de {n}', 'Rendu de l’image {i} sur {n}', 'Bild {i} von {n} wird gerendert', 'Rendering del fotogramma {i} di {n}', 'フレーム {i}/{n} をレンダリング中', '正在渲染第 {i}/{n} 帧'],
    ['Encoding audio…', 'Codificando o áudio…', 'Codificando el audio…', 'Encodage de l’audio…', 'Audio wird kodiert…', 'Codifica dell’audio…', '音声をエンコード中…', '正在编码音频…'],
    ['Done', 'Concluído', 'Listo', 'Terminé', 'Fertig', 'Fatto', '完了', '完成'],
    ['Export failed: {msg}', 'Falha ao exportar: {msg}', 'Error al exportar: {msg}', 'Échec de l’export : {msg}', 'Export fehlgeschlagen: {msg}', 'Esportazione non riuscita: {msg}', '書き出しに失敗しました: {msg}', '导出失败：{msg}'],
    ['Video exported', 'Vídeo exportado', 'Vídeo exportado', 'Vidéo exportée', 'Video exportiert', 'Video esportato', '動画を書き出しました', '视频已导出'],
    ['Export cancelled', 'Exportação cancelada', 'Exportación cancelada', 'Export annulé', 'Export abgebrochen', 'Esportazione annullata', '書き出しをキャンセルしました', '已取消导出'],

    /* ── Video Editor: timeline tracks, overlays, text, transitions, keyframes, projects ── */
    ['Open a saved project', 'Abrir um projeto salvo', 'Abrir un proyecto guardado', 'Ouvrir un projet enregistré', 'Gespeichertes Projekt öffnen', 'Apri un progetto salvato', '保存したプロジェクトを開く', '打开已保存的项目'],
    ['Add overlay', 'Adicionar overlay', 'Añadir capa superpuesta', 'Ajouter une incrustation', 'Overlay hinzufügen', 'Aggiungi overlay', 'オーバーレイを追加', '添加叠加层'],
    ['Add audio', 'Adicionar áudio', 'Añadir audio', 'Ajouter de l’audio', 'Audio hinzufügen', 'Aggiungi audio', '音声を追加', '添加音频'],
    ['Record voice', 'Gravar voz', 'Grabar voz', 'Enregistrer la voix', 'Sprache aufnehmen', 'Registra la voce', 'ナレーションを録音', '录制语音'],
    ['Stop recording', 'Parar gravação', 'Detener grabación', 'Arrêter l’enregistrement', 'Aufnahme beenden', 'Interrompi registrazione', '録音を停止', '停止录制'],
    ['Add text', 'Adicionar texto', 'Añadir texto', 'Ajouter du texte', 'Text hinzufügen', 'Aggiungi testo', 'テキストを追加', '添加文字'],
    ['Import subtitles', 'Importar legendas', 'Importar subtítulos', 'Importer des sous-titres', 'Untertitel importieren', 'Importa sottotitoli', '字幕を読み込む', '导入字幕'],
    ['Projects', 'Projetos', 'Proyectos', 'Projets', 'Projekte', 'Progetti', 'プロジェクト', '项目'],
    ['Saved projects', 'Projetos salvos', 'Proyectos guardados', 'Projets enregistrés', 'Gespeicherte Projekte', 'Progetti salvati', '保存済みプロジェクト', '已保存的项目'],
    ['Projects are saved in this browser only.', 'Os projetos ficam salvos apenas neste navegador.', 'Los proyectos se guardan solo en este navegador.', 'Les projets sont enregistrés uniquement dans ce navigateur.', 'Projekte werden nur in diesem Browser gespeichert.', 'I progetti sono salvati solo in questo browser.', 'プロジェクトはこのブラウザにのみ保存されます。', '项目仅保存在此浏览器中。'],
    ['Save project', 'Salvar projeto', 'Guardar proyecto', 'Enregistrer le projet', 'Projekt speichern', 'Salva progetto', 'プロジェクトを保存', '保存项目'],
    ['Close', 'Fechar', 'Cerrar', 'Fermer', 'Schließen', 'Chiudi', '閉じる', '关闭'],
    ['Export', 'Exportar', 'Exportar', 'Exporter', 'Exportieren', 'Esporta', '書き出す', '导出'],
    ['Aspect ratio', 'Proporção', 'Relación de aspecto', 'Format d’image', 'Seitenverhältnis', 'Proporzioni', 'アスペクト比', '宽高比'],
    ['GIF (animated)', 'GIF (animado)', 'GIF (animado)', 'GIF (animé)', 'GIF (animiert)', 'GIF (animata)', 'GIF（アニメーション）', 'GIF（动画）'],
    ['Same as video', 'Igual ao vídeo', 'Igual que el vídeo', 'Comme la vidéo', 'Wie das Video', 'Come il video', '動画と同じ', '与视频相同'],
    ['16:9 (landscape)', '16:9 (horizontal)', '16:9 (horizontal)', '16:9 (paysage)', '16:9 (Querformat)', '16:9 (orizzontale)', '16:9（横）', '16:9（横向）'],
    ['9:16 (vertical)', '9:16 (vertical)', '9:16 (vertical)', '9:16 (vertical)', '9:16 (Hochformat)', '9:16 (verticale)', '9:16（縦）', '9:16（竖向）'],
    ['1:1 (square)', '1:1 (quadrado)', '1:1 (cuadrado)', '1:1 (carré)', '1:1 (quadratisch)', '1:1 (quadrato)', '1:1（正方形）', '1:1（方形）'],
    ['4:5 (portrait)', '4:5 (retrato)', '4:5 (retrato)', '4:5 (portrait)', '4:5 (Hochformat)', '4:5 (ritratto)', '4:5（ポートレート）', '4:5（竖版）'],
    ['Fit (black bars)', 'Ajustar (barras pretas)', 'Ajustar (barras negras)', 'Ajuster (bandes noires)', 'Einpassen (schwarze Balken)', 'Adatta (barre nere)', '全体表示（黒帯あり）', '适应（黑边）'],
    ['Fill (crop edges)', 'Preencher (corta as bordas)', 'Rellenar (recorta los bordes)', 'Remplir (rogne les bords)', 'Füllen (Ränder beschneiden)', 'Riempi (ritaglia i bordi)', '全面表示（端をカット）', '填充（裁掉边缘）'],
    ['Overlay', 'Overlay', 'Superposición', 'Incrustation', 'Overlay', 'Overlay', 'オーバーレイ', '叠加层'],
    ['Text', 'Texto', 'Texto', 'Texte', 'Text', 'Testo', 'テキスト', '文字'],
    ['Music & voice', 'Música e voz', 'Música y voz', 'Musique et voix', 'Musik & Sprache', 'Musica e voce', '音楽・ナレーション', '音乐与语音'],
    ['Overlay clip', 'Clipe de overlay', 'Clip superpuesto', 'Clip d’incrustation', 'Overlay-Clip', 'Clip overlay', 'オーバーレイクリップ', '叠加片段'],
    ['Placement', 'Posição', 'Posición', 'Placement', 'Platzierung', 'Posizionamento', '配置', '位置'],
    ['Position X', 'Posição X', 'Posición X', 'Position X', 'Position X', 'Posizione X', '位置 X', '位置 X'],
    ['Position Y', 'Posição Y', 'Posición Y', 'Position Y', 'Position Y', 'Posizione Y', '位置 Y', '位置 Y'],
    ['Size', 'Tamanho', 'Tamaño', 'Taille', 'Größe', 'Dimensione', 'サイズ', '大小'],
    ['Start (s)', 'Início (s)', 'Inicio (s)', 'Début (s)', 'Start (s)', 'Inizio (s)', '開始（秒）', '开始（秒）'],
    ['Duration (s)', 'Duração (s)', 'Duración (s)', 'Durée (s)', 'Dauer (s)', 'Durata (s)', '長さ（秒）', '时长（秒）'],
    ['Duration', 'Duração', 'Duración', 'Durée', 'Dauer', 'Durata', '長さ', '时长'],
    ['Seconds', 'Segundos', 'Segundos', 'Secondes', 'Sekunden', 'Secondi', '秒', '秒'],
    ['Freeze frame', 'Congelar quadro', 'Congelar fotograma', 'Image figée', 'Standbild', 'Fermo immagine', 'フリーズフレーム', '定格画面'],
    ['Reverse', 'Reverter', 'Invertir', 'Inverser', 'Rückwärts', 'Inverti', '逆再生', '倒放'],
    ['Speed ramp (ease in / out)', 'Rampa de velocidade (suave)', 'Rampa de velocidad (suave)', 'Rampe de vitesse (progressive)', 'Tempo-Rampe (weich)', 'Rampa di velocità (graduale)', 'スピードランプ（緩急）', '速度渐变（缓入缓出）'],
    ['Transition', 'Transição', 'Transición', 'Transition', 'Übergang', 'Transizione', 'トランジション', '转场'],
    ['Transition from the previous clip', 'Transição a partir do clipe anterior', 'Transición desde el clip anterior', 'Transition depuis le clip précédent', 'Übergang vom vorherigen Clip', 'Transizione dalla clip precedente', '前のクリップからのトランジション', '来自上一个片段的转场'],
    ['Crossfade', 'Fusão', 'Fundido cruzado', 'Fondu enchaîné', 'Überblendung', 'Dissolvenza incrociata', 'クロスフェード', '交叉淡化'],
    ['Dip to black', 'Fade para preto', 'Fundido a negro', 'Fondu au noir', 'Abblenden auf Schwarz', 'Dissolvenza al nero', '暗転', '渐隐到黑'],
    ['Slide left', 'Deslizar para a esquerda', 'Deslizar a la izquierda', 'Glisser à gauche', 'Nach links schieben', 'Scorri a sinistra', '左へスライド', '向左滑动'],
    ['Slide right', 'Deslizar para a direita', 'Deslizar a la derecha', 'Glisser à droite', 'Nach rechts schieben', 'Scorri a destra', '右へスライド', '向右滑动'],
    ['Wipe', 'Cortina', 'Cortinilla', 'Volet', 'Wischblende', 'Tendina', 'ワイプ', '擦除'],
    ['Transitions go between two clips.', 'As transições ficam entre dois clipes.', 'Las transiciones van entre dos clips.', 'Les transitions se placent entre deux clips.', 'Übergänge liegen zwischen zwei Clips.', 'Le transizioni vanno tra due clip.', 'トランジションは2つのクリップの間に入ります。', '转场位于两个片段之间。'],
    ['Detach audio to the music track', 'Separar o áudio para a trilha de música', 'Separar el audio a la pista de música', 'Détacher l’audio vers la piste musicale', 'Audio auf die Musikspur abtrennen', 'Separa l’audio sulla traccia musicale', '音声を音楽トラックに分離', '将音频分离到音乐轨道'],
    ['Look', 'Estilo', 'Estilo', 'Style', 'Look', 'Stile', 'ルック', '风格'],
    ['Vivid', 'Vívido', 'Vívido', 'Éclatant', 'Lebhaft', 'Vivace', 'ビビッド', '鲜艳'],
    ['Warm', 'Quente', 'Cálido', 'Chaud', 'Warm', 'Caldo', '暖色', '暖色'],
    ['Cool', 'Frio', 'Frío', 'Froid', 'Kühl', 'Freddo', '寒色', '冷色'],
    ['Vintage', 'Vintage', 'Vintage', 'Vintage', 'Vintage', 'Vintage', 'ヴィンテージ', '复古'],
    ['Noir', 'Noir', 'Noir', 'Noir', 'Noir', 'Noir', 'ノワール', '黑色电影'],
    ['Faded', 'Desbotado', 'Desvaído', 'Délavé', 'Verblasst', 'Sbiadito', 'フェード', '褪色'],
    ['Dramatic', 'Dramático', 'Dramático', 'Dramatique', 'Dramatisch', 'Drammatico', 'ドラマチック', '戏剧化'],
    ['Sepia', 'Sépia', 'Sepia', 'Sépia', 'Sepia', 'Seppia', 'セピア', '怀旧棕'],
    ['Hue', 'Matiz', 'Tono', 'Teinte', 'Farbton', 'Tonalità', '色相', '色相'],
    ['Chroma key', 'Chroma key', 'Croma', 'Incrustation chroma', 'Chroma-Key', 'Chroma key', 'クロマキー', '色度抠像'],
    ['Remove a background colour (green screen)', 'Remover uma cor de fundo (tela verde)', 'Quitar un color de fondo (pantalla verde)', 'Supprimer une couleur de fond (écran vert)', 'Hintergrundfarbe entfernen (Greenscreen)', 'Rimuovi un colore di sfondo (green screen)', '背景色を除去（グリーンスクリーン）', '去除背景色（绿幕）'],
    ['Key colour', 'Cor da chave', 'Color clave', 'Couleur de la clé', 'Schlüsselfarbe', 'Colore chiave', 'キーカラー', '抠像颜色'],
    ['Tolerance', 'Tolerância', 'Tolerancia', 'Tolérance', 'Toleranz', 'Tolleranza', '許容値', '容差'],
    ['Edge softness', 'Suavidade da borda', 'Suavidad del borde', 'Douceur des bords', 'Kantenweichheit', 'Morbidezza dei bordi', 'エッジのぼかし', '边缘柔和度'],
    ['Motion', 'Movimento', 'Movimiento', 'Mouvement', 'Bewegung', 'Movimento', 'モーション', '运动'],
    ['Rotation', 'Rotação', 'Rotación', 'Rotation', 'Drehung', 'Rotazione', '回転', '旋转'],
    ['Smooth motion', 'Movimento suave', 'Movimiento suave', 'Mouvement fluide', 'Weiche Bewegung', 'Movimento fluido', '滑らかな動き', '平滑运动'],
    ['Clear keyframes', 'Limpar keyframes', 'Borrar fotogramas clave', 'Effacer les images clés', 'Keyframes löschen', 'Cancella keyframe', 'キーフレームを消去', '清除关键帧'],
    ['Move the playhead, then press the diamond to animate a value over time.', 'Mova o cursor e clique no losango para animar um valor ao longo do tempo.', 'Mueve el cabezal y pulsa el rombo para animar un valor a lo largo del tiempo.', 'Déplacez la tête de lecture puis cliquez sur le losange pour animer une valeur dans le temps.', 'Setzen Sie den Abspielkopf und klicken Sie auf die Raute, um einen Wert über die Zeit zu animieren.', 'Sposta il cursore e premi il rombo per animare un valore nel tempo.', '再生ヘッドを動かし、◆を押すと値を時間に沿って動かせます。', '移动播放头，然后点击菱形即可让数值随时间变化。'],
    ['Audio clip', 'Clipe de áudio', 'Clip de audio', 'Clip audio', 'Audioclip', 'Clip audio', 'オーディオクリップ', '音频片段'],
    ['Timing', 'Tempo', 'Tiempo', 'Minutage', 'Timing', 'Tempistica', 'タイミング', '时间'],
    ['Speed ×', 'Velocidade ×', 'Velocidad ×', 'Vitesse ×', 'Tempo ×', 'Velocità ×', '速度 ×', '速度 ×'],
    ['Font', 'Fonte', 'Fuente', 'Police', 'Schriftart', 'Carattere', 'フォント', '字体'],
    ['Sans', 'Sem serifa', 'Sans serif', 'Sans serif', 'Serifenlos', 'Sans serif', 'ゴシック', '无衬线'],
    ['Serif', 'Serifada', 'Serif', 'Serif', 'Serif', 'Serif', '明朝', '衬线'],
    ['Monospace', 'Monoespaçada', 'Monoespaciada', 'Chasse fixe', 'Monospace', 'Monospazio', '等幅', '等宽'],
    ['Bold display', 'Título em negrito', 'Titular en negrita', 'Titre en gras', 'Fette Schlagzeile', 'Titolo in grassetto', '太字ディスプレイ', '粗体标题'],
    ['Handwriting', 'Manuscrita', 'Manuscrita', 'Manuscrite', 'Handschrift', 'Calligrafica', '手書き', '手写'],
    ['Bold', 'Negrito', 'Negrita', 'Gras', 'Fett', 'Grassetto', '太字', '粗体'],
    ['Italic', 'Itálico', 'Cursiva', 'Italique', 'Kursiv', 'Corsivo', '斜体', '斜体'],
    ['Alignment', 'Alinhamento', 'Alineación', 'Alignement', 'Ausrichtung', 'Allineamento', '配置', '对齐'],
    ['Left', 'Esquerda', 'Izquierda', 'Gauche', 'Links', 'Sinistra', '左', '左'],
    ['Center', 'Centro', 'Centro', 'Centre', 'Mitte', 'Centro', '中央', '居中'],
    ['Right', 'Direita', 'Derecha', 'Droite', 'Rechts', 'Destra', '右', '右'],
    ['Colors', 'Cores', 'Colores', 'Couleurs', 'Farben', 'Colori', 'カラー', '颜色'],
    ['Outline', 'Contorno', 'Contorno', 'Contour', 'Kontur', 'Contorno', '縁取り', '描边'],
    ['Outline width', 'Espessura do contorno', 'Grosor del contorno', 'Épaisseur du contour', 'Konturbreite', 'Spessore del contorno', '縁取りの太さ', '描边宽度'],
    ['Background box', 'Caixa de fundo', 'Cuadro de fondo', 'Boîte de fond', 'Hintergrundbox', 'Riquadro di sfondo', '背景ボックス', '背景框'],
    ['Box colour', 'Cor da caixa', 'Color del cuadro', 'Couleur de la boîte', 'Boxfarbe', 'Colore del riquadro', 'ボックスの色', '背景框颜色'],
    ['Box opacity', 'Opacidade da caixa', 'Opacidad del cuadro', 'Opacité de la boîte', 'Box-Deckkraft', 'Opacità del riquadro', 'ボックスの不透明度', '背景框不透明度'],
    ['Position & timing', 'Posição e tempo', 'Posición y tiempo', 'Position et minutage', 'Position & Timing', 'Posizione e tempistica', '位置とタイミング', '位置与时间'],
    ['Choose an audio file.', 'Escolha um arquivo de áudio.', 'Elige un archivo de audio.', 'Choisissez un fichier audio.', 'Wählen Sie eine Audiodatei.', 'Scegli un file audio.', '音声ファイルを選んでください。', '请选择音频文件。'],
    ['Could not read this file.', 'Não foi possível ler este arquivo.', 'No se pudo leer este archivo.', 'Impossible de lire ce fichier.', 'Diese Datei konnte nicht gelesen werden.', 'Impossibile leggere questo file.', 'このファイルを読み込めません。', '无法读取此文件。'],
    ['A freeze frame cannot be split.', 'Um quadro congelado não pode ser dividido.', 'Un fotograma congelado no se puede dividir.', 'Une image figée ne peut pas être divisée.', 'Ein Standbild kann nicht geteilt werden.', 'Un fermo immagine non può essere diviso.', 'フリーズフレームは分割できません。', '定格画面无法分割。'],
    ['Only video clips can be frozen.', 'Só é possível congelar clipes de vídeo.', 'Solo se pueden congelar clips de vídeo.', 'Seuls les clips vidéo peuvent être figés.', 'Nur Videoclips können eingefroren werden.', 'Si possono bloccare solo le clip video.', 'フリーズできるのは動画クリップのみです。', '只能定格视频片段。'],
    ['This clip is too short for a speed ramp.', 'Este clipe é curto demais para uma rampa de velocidade.', 'Este clip es demasiado corto para una rampa de velocidad.', 'Ce clip est trop court pour une rampe de vitesse.', 'Dieser Clip ist zu kurz für eine Tempo-Rampe.', 'Questa clip è troppo corta per una rampa di velocità.', 'このクリップはスピードランプには短すぎます。', '此片段太短，无法使用速度渐变。'],
    ['This clip has no audio to detach.', 'Este clipe não tem áudio para separar.', 'Este clip no tiene audio para separar.', 'Ce clip n’a pas d’audio à détacher.', 'Dieser Clip hat kein Audio zum Abtrennen.', 'Questa clip non ha audio da separare.', 'このクリップには分離できる音声がありません。', '此片段没有可分离的音频。'],
    ['No subtitles found in this file.', 'Nenhuma legenda encontrada neste arquivo.', 'No se encontraron subtítulos en este archivo.', 'Aucun sous-titre trouvé dans ce fichier.', 'Keine Untertitel in dieser Datei gefunden.', 'Nessun sottotitolo trovato in questo file.', 'このファイルに字幕が見つかりません。', '此文件中未找到字幕。'],
    ['Added {n} subtitles', '{n} legendas adicionadas', '{n} subtítulos añadidos', '{n} sous-titres ajoutés', '{n} Untertitel hinzugefügt', '{n} sottotitoli aggiunti', '字幕を{n}件追加しました', '已添加 {n} 条字幕'],
    ['Recording is not supported in this browser.', 'A gravação não é compatível com este navegador.', 'La grabación no es compatible con este navegador.', 'L’enregistrement n’est pas pris en charge par ce navigateur.', 'Aufnahme wird von diesem Browser nicht unterstützt.', 'La registrazione non è supportata da questo browser.', 'このブラウザは録音に対応していません。', '此浏览器不支持录音。'],
    ['Microphone access was denied.', 'O acesso ao microfone foi negado.', 'Se denegó el acceso al micrófono.', 'L’accès au micro a été refusé.', 'Der Mikrofonzugriff wurde verweigert.', 'L’accesso al microfono è stato negato.', 'マイクへのアクセスが拒否されました。', '麦克风访问被拒绝。'],
    ['Move the playhead inside the clip to set a keyframe.', 'Mova o cursor para dentro do clipe para criar um keyframe.', 'Mueve el cabezal dentro del clip para crear un fotograma clave.', 'Placez la tête de lecture dans le clip pour créer une image clé.', 'Setzen Sie den Abspielkopf in den Clip, um einen Keyframe zu setzen.', 'Sposta il cursore dentro la clip per creare un keyframe.', 'キーフレームを設定するには再生ヘッドをクリップ内に移動してください。', '将播放头移到片段内以设置关键帧。'],
    ['A GIF can be at most {n} frames. Shorten the video or lower the frame rate.', 'Um GIF pode ter no máximo {n} quadros. Encurte o vídeo ou reduza a taxa de quadros.', 'Un GIF puede tener como máximo {n} fotogramas. Acorta el vídeo o reduce los fotogramas por segundo.', 'Un GIF peut avoir au maximum {n} images. Raccourcissez la vidéo ou réduisez la fréquence d’images.', 'Ein GIF kann höchstens {n} Bilder haben. Kürzen Sie das Video oder senken Sie die Bildrate.', 'Una GIF può avere al massimo {n} fotogrammi. Accorcia il video o riduci il frame rate.', 'GIFは最大{n}フレームまでです。動画を短くするかフレームレートを下げてください。', 'GIF 最多 {n} 帧。请缩短视频或降低帧率。'],
    ['Add a video first.', 'Adicione um vídeo primeiro.', 'Añade un vídeo primero.', 'Ajoutez d’abord une vidéo.', 'Fügen Sie zuerst ein Video hinzu.', 'Aggiungi prima un video.', '先に動画を追加してください。', '请先添加视频。'],
    ['Project saved', 'Projeto salvo', 'Proyecto guardado', 'Projet enregistré', 'Projekt gespeichert', 'Progetto salvato', 'プロジェクトを保存しました', '项目已保存'],
    ['Project opened', 'Projeto aberto', 'Proyecto abierto', 'Projet ouvert', 'Projekt geöffnet', 'Progetto aperto', 'プロジェクトを開きました', '项目已打开'],
    ['Could not save: browser storage is full.', 'Não foi possível salvar: o armazenamento do navegador está cheio.', 'No se pudo guardar: el almacenamiento del navegador está lleno.', 'Enregistrement impossible : le stockage du navigateur est plein.', 'Speichern nicht möglich: Der Browserspeicher ist voll.', 'Impossibile salvare: l’archiviazione del browser è piena.', '保存できません：ブラウザの保存領域がいっぱいです。', '无法保存：浏览器存储空间已满。'],
    ['Could not open this project.', 'Não foi possível abrir este projeto.', 'No se pudo abrir este proyecto.', 'Impossible d’ouvrir ce projet.', 'Dieses Projekt konnte nicht geöffnet werden.', 'Impossibile aprire questo progetto.', 'このプロジェクトを開けません。', '无法打开此项目。'],
    ['No saved projects yet.', 'Nenhum projeto salvo ainda.', 'Aún no hay proyectos guardados.', 'Aucun projet enregistré pour le moment.', 'Noch keine gespeicherten Projekte.', 'Nessun progetto salvato.', '保存済みのプロジェクトはまだありません。', '暂无已保存的项目。'],
    ['Project name', 'Nome do projeto', 'Nombre del proyecto', 'Nom du projet', 'Projektname', 'Nome del progetto', 'プロジェクト名', '项目名称'],
    ['This removes the saved project from this browser.', 'Isto remove o projeto salvo deste navegador.', 'Esto elimina el proyecto guardado de este navegador.', 'Cela supprime le projet enregistré de ce navigateur.', 'Dadurch wird das gespeicherte Projekt aus diesem Browser entfernt.', 'Questo rimuove il progetto salvato da questo browser.', '保存したプロジェクトをこのブラウザから削除します。', '这将从此浏览器中删除已保存的项目。'],
    ['Delete this project?', 'Excluir este projeto?', '¿Eliminar este proyecto?', 'Supprimer ce projet ?', 'Dieses Projekt löschen?', 'Eliminare questo progetto?', 'このプロジェクトを削除しますか？', '删除此项目？'],
    ['The project that is open now will be replaced. Save it first if you want to keep it.', 'O projeto aberto agora será substituído. Salve-o antes se quiser mantê-lo.', 'El proyecto abierto ahora se reemplazará. Guárdalo antes si quieres conservarlo.', 'Le projet ouvert actuellement sera remplacé. Enregistrez-le d’abord si vous voulez le conserver.', 'Das aktuell geöffnete Projekt wird ersetzt. Speichern Sie es vorher, wenn Sie es behalten möchten.', 'Il progetto aperto verrà sostituito. Salvalo prima se vuoi conservarlo.', '現在開いているプロジェクトは置き換えられます。残したい場合は先に保存してください。', '当前打开的项目将被替换。如需保留，请先保存。'],
    ['Open this project?', 'Abrir este projeto?', '¿Abrir este proyecto?', 'Ouvrir ce projet ?', 'Dieses Projekt öffnen?', 'Aprire questo progetto?', 'このプロジェクトを開きますか？', '打开此项目？'],
  ];

  /* ── Language selection ── */
  const codes = LANGS.map(l => l[0]);
  const stored = () => { try { return localStorage.getItem('xpto-lang'); } catch { return null; } };
  const detect = () => {
    for (const l of navigator.languages || [navigator.language || 'en']) {
      const code = String(l).toLowerCase().split('-')[0];
      if (codes.includes(code)) return code;
    }
    return 'en';
  };
  const lang = codes.includes(stored()) ? stored() : detect();
  const col = codes.indexOf(lang);

  const dict = new Map();
  if (col > 0) ROWS.forEach(r => { if (r[col] && r[col] !== r[0]) dict.set(r[0], r[col]); });

  const X = window.X;
  X.lang = lang;
  X.langs = LANGS;
  X.t = (key, vars) => X.fill(dict.get(key) ?? key, vars);
  X.setLang = code => {
    try { localStorage.setItem('xpto-lang', code); } catch { /* storage unavailable */ }
    location.reload();
  };
  document.documentElement.lang = lang;

  /* ── DOM translation ── */
  const SKIP = 'script, style, textarea, pre, code, svg, [data-no-i18n], .output.has-value > span:first-child, #shortUrl, .token-v, .res-name, .img-name, .file-name, #fileName';
  const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  const written = new WeakMap();

  function textNode(node) {
    const raw = node.nodeValue;
    if (written.get(node) === raw) return;
    const trimmed = raw.trim();
    if (!trimmed) return;
    const tr = dict.get(trimmed);
    if (tr === undefined) return;
    if (node.parentElement && node.parentElement.closest(SKIP)) return;
    const next = raw.replace(trimmed, () => tr);
    written.set(node, next);
    node.nodeValue = next;
  }

  function attrs(el) {
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (v && dict.has(v.trim())) el.setAttribute(a, dict.get(v.trim()));
    }
  }

  function walk(root) {
    if (root.nodeType === 3) return textNode(root);
    if (root.nodeType !== 1 || root.closest('[data-no-i18n]')) return;
    attrs(root);
    root.querySelectorAll('[placeholder], [title], [aria-label], [alt]').forEach(attrs);
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) textNode(n);
  }

  function translateTitle() {
    const m = document.title.match(/^(.*) — XPTO Tools$/);
    if (m && dict.has(m[1])) document.title = `${dict.get(m[1])} — XPTO Tools`;
    else if (dict.has(document.title)) document.title = dict.get(document.title);
  }

  function langPicker() {
    const sel = document.createElement('select');
    sel.className = 'select select-sm';
    sel.id = 'lang-select';
    sel.setAttribute('aria-label', X.t('Language'));
    sel.title = X.t('Language');
    sel.style.cssText = 'width:auto; min-width:0';
    sel.innerHTML = LANGS.map(([c, name]) => `<option value="${c}" ${c === lang ? 'selected' : ''}>${name}</option>`).join('');
    sel.addEventListener('change', () => X.setLang(sel.value));
    return sel;
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (document.body.dataset.area === 'admin') return;       // the admin area stays in English
    const actions = document.querySelector('.nav-actions');
    if (actions) actions.prepend(langPicker());
    else if (document.querySelector('#theme')) document.querySelector('#theme').parentElement.prepend(langPicker());
    translateTitle();
    if (col > 0) {
      walk(document.body);
      new MutationObserver(muts => {
        for (const m of muts) {
          if (m.type === 'characterData') textNode(m.target);
          else m.addedNodes.forEach(walk);
        }
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  });
})();
