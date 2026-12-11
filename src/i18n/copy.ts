import { FREE_LIMITS } from '../config/site';
import type { IconName } from '../icons';
import type { Locale } from './locales';

export type FeatureId =
	| 'decks'
	| 'collections'
	| 'wishlist'
	| 'search'
	| 'shopping'
	| 'offline'
	| 'account'
	| 'profile'
	| 'showcase'
	| 'duels'
	| 'table'
	| 'odds'
	| 'lifePoints';
type Item = { id: FeatureId; icon: IconName; title: string; body: string };
type PlanLine = { text: string; included: boolean };

export type Copy = {
	meta: { title: string; description: string; ogImageAlt: string };
	a11y: {
		skipToContent: string;
		home: string;
		storeLinks: string;
		appStoreAlt: string;
		playStoreAlt: string;
		screenshotAlt: string;
		included: string;
		notIncluded: string;
		mainNav: string;
		footerNav: string;
	};
	nav: { features: string; plans: string; faq: string; guide: string; download: string };
	hero: { eyebrow: string; title: string; lead: string; note: string };
	trust: string[];
	/** Keywords for the scrolling ribbon under the hero. */
	ribbon: string[];
	problem: {
		eyebrow: string;
		title: string;
		body: string[];
		/** The "before" pile: where a missing-cards list usually lives. */
		scattered: {
			screenshot: string;
			sheetName: string;
			sheetRows: [string, string][];
			chatFrom: string;
			chatText: string;
			chatTime: string;
		};
		/** Screen-reader description of the before/after scene (scraps, then the app's deck screen). */
		label: string;
	};
	features: { eyebrow: string; title: string; items: Item[]; extras: Item[] };
	/** Alt text for the real app screens (cropped from the App Store screenshots). */
	screens: {
		deckDetail: string;
		cardDetail: string;
		collections: string;
		wishlist: string;
		search: string;
		qrShare: string;
		ydkeImport: string;
	};
	steps: { eyebrow: string; title: string; items: { title: string; body: string }[]; guideCta: string; guideLink: string };
	plans: {
		eyebrow: string;
		title: string;
		lead: string;
		free: { name: string; rarity: string; price: string; tagline: string; lines: PlanLine[] };
		premium: { name: string; rarity: string; price: string; tagline: string; seal: string; lines: PlanLine[] };
		note: string;
	};
	faq: { eyebrow: string; title: string; more: string; moreLink: string; items: { question: string; answer: string }[] };
	final: { title: string; body: string };
	footer: {
		product: string;
		legal: string;
		privacy: string;
		terms: string;
		support: string;
		contact: string;
		englishOnly: string;
		disclaimer: string;
		rights: string;
	};
	download: { title: string; body: string; redirecting: string };
	/** Landing page of the password-reset email when the link did not open the app. */
	resetPassword: {
		title: string;
		description: string;
		phoneBody: string;
		openApp: string;
		noApp: string;
		computerBody: string;
		missingBody: string;
		fallbackBody: string;
	};
	verifyEmail: {
		title: string;
		description: string;
		readyBody: string;
		confirm: string;
		notYou: string;
		confirming: string;
		confirmedTitle: string;
		confirmedBody: string;
		unusableTitle: string;
		unusableBody: string;
		failedTitle: string;
		failedBody: string;
		retry: string;
		noScript: string;
	};
	deckLink: {
		title: string;
		description: string;
		phoneBody: string;
		openApp: string;
		noApp: string;
		computerBody: string;
		missingBody: string;
		fallbackBody: string;
	};
	notFound: { title: string; body: string; back: string };
	guides: {
		/** `<title>` of the guides index (≤ 60 characters). */
		seoTitle: string;
		description: string;
		title: string;
		lead: string;
		/** Heading of the "other guides" list at the end of each guide. */
		more: string;
		read: string;
	};
};

const L = FREE_LIMITS;

const ptBR: Copy = {
	meta: {
		title: 'YGO Tracker: organize sua coleção de Yu-Gi-Oh!',
		description:
			'Organize sua coleção de Yu-Gi-Oh! em português: veja o que falta em cada deck, quanto custa fechar e monte a lista de compras. Grátis no iPhone e Android.',
		ogImageAlt: 'YGO Tracker: organize sua coleção de Yu-Gi-Oh!',
	},
	a11y: {
		skipToContent: 'Pular para o conteúdo',
		home: 'YGO Tracker, página inicial',
		storeLinks: 'Baixar o app',
		appStoreAlt: 'Baixar na App Store',
		playStoreAlt: 'Disponível no Google Play',
		screenshotAlt:
			'Tela inicial do YGO Tracker no iPhone: coleção total, decks ativos, cartas faltando, estimativa do que falta gastar e a lista de decks com o progresso de cada um.',
		included: 'Incluído',
		notIncluded: 'Não incluído',
		mainNav: 'Seções da página',
		footerNav: 'Links do rodapé',
	},
	nav: { features: 'Recursos', plans: 'Planos', faq: 'Dúvidas', guide: 'Guias', download: 'Baixar' },
	hero: {
		eyebrow: 'Para quem coleciona cartas físicas',
		title: 'Saiba o que falta para fechar cada deck de Yu-Gi-Oh!',
		lead: 'Anote as cartas que você tem, veja o que falta e quanto custa terminar cada deck. Tudo no celular, até sem internet.',
		note: 'Grátis para iPhone e Android',
	},
	trust: ['Grátis para começar', 'Pagamento único, sem assinatura', 'Funciona offline', 'Busca em português e inglês'],
	ribbon: [
		'Decks com progresso',
		'Coleções por set',
		'Lista de desejos',
		'Busca PT e EN',
		'Link e QR Code',
		'Funciona offline',
		'Lista de compras',
		'Perfil de duelista',
		'Placar de duelos',
		'Pagamento único',
	],
	problem: {
		eyebrow: 'O problema',
		title: 'Sua lista de cartas está espalhada por aí',
		body: [
			'Um print na galeria, uma planilha que você não abre desde março, uma mensagem que mandou pra si mesmo e nunca mais achou.',
			'O YGO Tracker junta tudo num lugar só. Você cadastra seus decks físicos, marca o que já tem, e o app faz a conta do que ainda falta comprar.',
		],
		scattered: {
			screenshot: 'IMG_0412.PNG',
			sheetName: 'deck_final_v3.xlsx',
			sheetRows: [
				['Blue-Eyes', '2 ou 3?'],
				['Ash Blossom', 'tenho 1'],
				['Called by…', '???'],
			],
			chatFrom: 'Eu',
			chatText: 'lembrar: faltam 2 Ash Blossom pro deck',
			chatTime: 'mar 14',
		},
		label:
			'Antes: um print, uma planilha e uma mensagem com cartas soltas. Depois: a tela de um deck no YGO Tracker, com as cópias que você tem de cada carta e quanto falta gastar.',
	},
	features: {
		eyebrow: 'Recursos',
		title: 'Tudo para organizar sua coleção de Yu-Gi-Oh!',
		items: [
			{
				id: 'decks',
				icon: 'layers-outline',
				title: 'Decks com progresso',
				body: 'Diga quantas cópias o deck pede e quantas já estão na sua pasta. O app mostra o quanto o deck está completo e quanto custa, em média, o que falta. Deck principal, Extra e Side ficam separados.',
			},
			{
				id: 'collections',
				icon: 'cube-outline',
				title: 'Coleções por set',
				body: 'Importe um set inteiro e vá marcando carta por carta conforme elas chegam. Bateu o olho, já sabe quanto falta pra completar. Quando quiser mostrar o progresso, compartilhe a coleção, ou uma página do fichário, como imagem.',
			},
			{
				id: 'wishlist',
				icon: 'heart-outline',
				title: 'Lista de desejos com preço de referência',
				body: 'As cartas que você está caçando ficam numa lista à parte, com quantidade e preço. Chegou a hora de montar? Copie a carta pra um deck.',
			},
			{
				id: 'search',
				icon: 'search-outline',
				title: 'Cartas em português, busca nos dois idiomas',
				body: 'Com o app em português, o nome e o texto das cartas aparecem em português. Na busca, digite o nome em qualquer um dos dois idiomas: o app acha a carta e mostra a arte, o que ajuda quando você aprendeu o nome traduzido e a loja lista tudo em inglês.',
			},
			{
				id: 'shopping',
				icon: 'clipboard-outline',
				title: 'Na hora de comprar',
				body: 'Exporte a lista de compras e chegue no balcão sabendo o que pedir. Pra passar um deck pra alguém, mande um link ou mostre um QR Code. Pra receber, abra o link, escaneie o código ou cole uma URL YDKe, e confira as cartas antes de salvar na sua conta.',
			},
		],
		extras: [
			{
				id: 'offline',
				icon: 'cloud-offline-outline',
				title: 'Sem internet também vai',
				body: 'Criar deck, marcar carta e ajustar quantidade funcionam offline. Na fila do torneio ou no canto da loja sem sinal. Quando a conexão volta, sincroniza sozinho.',
			},
			{
				id: 'account',
				icon: 'person-circle-outline',
				title: 'Seus dados, na sua conta',
				body: 'Trocou de celular? Faça login e está tudo lá. Se um dia quiser sair, você apaga a conta e tudo que tem nela direto no app.',
			},
			{
				id: 'profile',
				icon: 'people-outline',
				title: 'Perfil de duelista',
				body: 'Escolha seu nome de usuário e mostre suas insígnias e seu placar de duelos. O perfil fica privado até você decidir publicar. Na aba Buscar, ache outros duelistas pelo nome de usuário. Viu algo ofensivo? Denuncie. Não quer ver alguém? Bloqueie, sem que a pessoa seja avisada.',
			},
			{
				id: 'showcase',
				icon: 'albums-outline',
				title: 'Decks e coleções públicos',
				body: 'Com o perfil público, escolha quais decks e coleções aparecem nele. Quem visita vê as cartas e pode copiar o deck ou a coleção pra própria conta. Preço nunca aparece, e tornar privado tira do ar na hora.',
			},
			{
				id: 'duels',
				icon: 'trophy-outline',
				title: 'Duelos com histórico',
				body: 'Na mesma mesa, um duelista mostra um QR Code e o outro lê pelo contador de Pontos de Vida. No fim, um envia o resultado e o outro confirma: só então o duelo entra no histórico dos dois e conta no placar de vitórias e derrotas.',
			},
			{
				id: 'table',
				icon: 'dice-outline',
				title: 'Mesa para testar a mão',
				body: 'Compre a mão inicial do seu deck e veja o que daria pra fazer com ela. Você mesmo move as cartas pelo campo: invoca, manda pro Cemitério, busca no deck, tira do Extra Deck. O app não joga por você e não lê efeito de carta, só segura as cartas no lugar. Errou? Desfaça. Quer outra mão? Reinicie.',
			},
			{
				id: 'odds',
				icon: 'stats-chart-outline',
				title: 'Chance de abrir bem',
				body: 'Escolha as cartas que começam o combo e veja a chance exata de tê-las na mão inicial, indo primeiro ou segundo. Dá pra combinar até três grupos, como uma carta inicial e uma que estende a jogada.',
			},
			{
				id: 'lifePoints',
				icon: 'calculator-outline',
				title: 'Contador de Pontos de Vida',
				body: 'Vai duelar com cartas físicas? Deixe o celular na horizontal entre os dois: cada duelista lê o próprio total de frente, a partir de 8000, e uma calculadora soma, tira ou corta pela metade. Tem também um dado e uma moeda na tela, pra decidir quem começa ou resolver um efeito. Funciona sem internet.',
			},
		],
	},
	screens: {
		deckDetail:
			'Tela de um deck no YGO Tracker: progresso, cartas possuídas, quanto falta gastar e a grade de cartas com as cópias que você tem de cada uma.',
		cardDetail: 'Detalhe de uma carta: arte, edição e raridade, cópias necessárias e possuídas, e se ela vai no Deck principal ou no Side.',
		collections: 'Tela de coleções: total de sets e cartas possuídas, e cada set com código, ano e porcentagem completa.',
		wishlist: 'Lista de desejos: cartas que você quer comprar, com tipo, quantidade, preço de referência e o total estimado.',
		search: 'Busca de cartas pelo nome em português, com tipo, ataque e defesa de cada resultado e o selo de carta banida.',
		qrShare: 'QR Code de um deck, pronto para outro jogador escanear no YGO Tracker.',
		ydkeImport: 'Tela de importar deck por URL YDKe, com nome do deck e o campo para colar a URL.',
	},
	steps: {
		eyebrow: 'Como funciona',
		title: 'Como fechar um deck de Yu-Gi-Oh! em três passos',
		items: [
			{ title: 'Monte o deck', body: 'Busque as cartas e diga quantas cópias de cada uma o deck pede.' },
			{ title: 'Marque o que já tem', body: 'Abriu um pacote ou trocou uma carta? Atualize a pasta em poucos toques.' },
			{ title: 'Leve a lista pra loja', body: 'Copie o que falta, com a estimativa de custo, e compre só o necessário.' },
		],
		guideCta: 'Quer o passo a passo completo, das pastas à lista de compras?',
		guideLink: 'Leia o guia para organizar sua coleção',
	},
	plans: {
		eyebrow: 'Planos',
		title: 'Comece grátis. Libere tudo com um pagamento só.',
		lead: 'O plano gratuito cobre os dois primeiros decks. Quando eles deixarem de dar conta, o Acesso Vitalício tira os limites de vez.',
		free: {
			name: 'Gratuito',
			rarity: 'Comum',
			price: 'R$ 0',
			tagline: 'Pra montar os primeiros decks',
			lines: [
				{ text: `${L.activeDecks} decks ativos`, included: true },
				{ text: `Até ${L.wishlistItems} itens na lista de desejos`, included: true },
				{ text: `Até ${L.collections} coleções`, included: true },
				{ text: 'Busca em português e inglês', included: true },
				{ text: 'Exportar a lista de compras', included: true },
				{ text: 'Exportar coleções, decks e lista de desejos em CSV', included: true },
				{ text: 'Compartilhar uma coleção como imagem', included: true },
				{ text: 'Importar decks por link, QR Code ou URL YDKe', included: true },
				{ text: 'Compartilhar decks por link, QR Code e URL YDKe', included: false },
			],
		},
		premium: {
			name: 'Acesso Vitalício',
			rarity: 'Ultra Rara',
			price: 'Pagamento único',
			tagline: 'Pra quem já passou dos dois primeiros decks',
			seal: 'Sem assinatura',
			lines: [
				{ text: 'Decks ativos ilimitados', included: true },
				{ text: 'Lista de desejos ilimitada', included: true },
				{ text: 'Coleções ilimitadas', included: true },
				{ text: 'Busca em português e inglês', included: true },
				{ text: 'Exportar a lista de compras', included: true },
				{ text: 'Exportar coleções, decks e lista de desejos em CSV', included: true },
				{ text: 'Compartilhar uma coleção como imagem', included: true },
				{ text: 'Importar decks por link, QR Code ou URL YDKe', included: true },
				{ text: 'Compartilhar decks por link, QR Code e URL YDKe', included: true },
			],
		},
		note: 'O preço aparece no app, na moeda da loja do seu país. A compra fica na sua conta da App Store ou do Google Play.',
	},
	faq: {
		eyebrow: 'Dúvidas',
		title: 'Perguntas frequentes',
		more: 'Não achou o que procurava?',
		moreLink: 'Veja a página de suporte (em inglês)',
		items: [
			{
				question: 'O YGO Tracker é gratuito?',
				answer: `Sim. Você baixa e usa de graça com ${L.activeDecks} decks ativos, até ${L.wishlistItems} itens na lista de desejos e até ${L.collections} coleções. Pra tirar esses limites, o Acesso Vitalício é um pagamento único, sem assinatura.`,
			},
			{
				question: 'Como saber quais cartas faltam no meu deck?',
				answer:
					'Cadastre o deck com quantas cópias de cada carta ele pede e marque quantas você já tem. O YGO Tracker mostra o que falta, a porcentagem concluída e quanto custa, em média, terminar o deck, e exporta a lista de compras.',
			},
			{
				question: 'Dá para buscar cartas pelo nome em português?',
				answer:
					'Dá. A busca entende o nome em português e em inglês e mostra a arte da carta. E com o app em português, o nome e o texto das cartas aparecem em português, quando a carta tem tradução; as outras ficam em inglês.',
			},
			{
				question: 'Os preços são valores de mercado?',
				answer:
					'Não. Os valores são os que você mesmo anota pra cada carta, e o app usa isso pra estimar quanto falta gastar. Ele não consulta lojas nem acompanha o mercado.',
			},
			{
				question: 'O app funciona sem internet?',
				answer:
					'Funciona. Dá pra criar e editar decks, marcar cartas e ajustar quantidades offline, e tudo sincroniza quando a conexão volta. A busca de cartas precisa de internet, porque consulta uma base de dados externa, e a busca de duelistas e o envio do resultado de um duelo também.',
			},
			{
				question: 'Troquei de celular. Perco meus decks?',
				answer: 'Não. Decks, coleções e lista de desejos ficam na sua conta, não no aparelho. Entre com o mesmo login e está tudo lá.',
			},
			{
				question: 'O app escaneia cartas pela câmera?',
				answer:
					'Não. A câmera serve pra ler o QR Code de um deck que alguém compartilhou com você ou de um duelo pareado. Pra adicionar cartas, você usa a busca, em português ou em inglês.',
			},
			{
				question: 'Outras pessoas veem minha coleção?',
				answer:
					'Só o que você publicar. O perfil nasce privado; com ele público, outros duelistas veem seu nome de usuário, nome de duelista, insígnias e placar, e só os decks e coleções que você marcar como públicos, sem preços. Seu e-mail nunca aparece.',
			},
			{
				question: 'É um app oficial da Konami?',
				answer:
					'Não. É um app feito por fã, sem vínculo, patrocínio ou endosso da Konami. Os dados das cartas vêm da API pública do YGOPRODeck.',
			},
			{
				question: 'Como apago minha conta?',
				answer:
					'No app, em Configurações, Conta, Excluir conta. A exclusão é imediata e remove seus decks, coleções, lista de desejos e seu perfil. Um duelo confirmado continua no histórico do oponente, sem o seu nome. A compra do Acesso Vitalício continua na sua conta da loja e pode ser restaurada numa conta nova.',
			},
		],
	},
	final: {
		title: 'Feche o próximo deck sem comprar carta repetida',
		body: 'Baixe grátis e cadastre o primeiro deck hoje.',
	},
	footer: {
		product: 'Produto',
		legal: 'Legal',
		privacy: 'Privacidade',
		terms: 'Termos de uso',
		support: 'Suporte',
		contact: 'Contato',
		englishOnly: 'Páginas em inglês',
		disclaimer:
			'App feito por fã, sem vínculo com a Konami: não é patrocinado nem endossado por ela. Nomes, artes e marcas das cartas pertencem aos seus respectivos donos. Os dados das cartas vêm da API pública do YGOPRODeck.',
		rights: 'Todos os direitos reservados.',
	},
	download: {
		title: 'Baixar o YGO Tracker',
		body: 'Escolha a loja do seu celular.',
		redirecting: 'Abrindo a loja do seu celular…',
	},
	resetPassword: {
		title: 'Redefinir sua senha',
		description: 'Abra o link de redefinição de senha no app YGO Tracker.',
		phoneBody: 'Toque no botão para escolher uma nova senha no app.',
		openApp: 'Abrir no app',
		noApp: 'Ainda não tem o app? Baixe na loja do seu celular e abra o link do e-mail de novo.',
		computerBody: 'A senha é trocada no app. Abra este e-mail no celular em que o YGO Tracker está instalado e toque no botão de lá.',
		missingBody: 'Este link está incompleto. Peça um novo no app, na tela de entrar, em "Esqueceu a senha?".',
		fallbackBody: 'Abra este e-mail no celular em que o YGO Tracker está instalado. Se o link expirou, peça um novo no app.',
	},
	verifyEmail: {
		title: 'Confirme seu e-mail',
		description: 'Confirme o e-mail da sua conta do YGO Tracker.',
		readyBody: 'Toque no botão para confirmar o e-mail da sua conta. Depois é só voltar ao app.',
		confirm: 'Confirmar meu e-mail',
		notYou: 'Não criou uma conta no YGO Tracker? Feche esta página.',
		confirming: 'Confirmando seu e-mail…',
		confirmedTitle: 'E-mail confirmado',
		confirmedBody: 'Pode voltar ao app. Perfil, decks e coleções públicos, duelos pareados e denúncias já estão liberados.',
		unusableTitle: 'Este link não pode mais ser usado',
		unusableBody:
			'Ele expirou ou já foi usado. Se você já confirmou, é só voltar ao app. Se não, peça um novo e-mail no app, em Configurações, Conta.',
		failedTitle: 'Não deu para confirmar agora',
		failedBody: 'Verifique sua conexão e tente de novo.',
		retry: 'Tentar de novo',
		noScript: 'Esta página precisa de JavaScript para confirmar seu e-mail.',
	},
	deckLink: {
		title: 'Deck compartilhado',
		description: 'Abra este deck no app YGO Tracker para revisar as cartas e salvar na sua conta.',
		phoneBody: 'Toque no botão para abrir o deck no app. Você confere as cartas antes de salvar.',
		openApp: 'Abrir no app',
		noApp: 'Ainda não tem o app? Baixe na loja do seu celular e abra o link de novo.',
		computerBody: 'Decks são importados no app. Abra este link no celular em que o YGO Tracker está instalado.',
		missingBody: 'Este link está incompleto. Peça para a pessoa compartilhar o deck de novo.',
		fallbackBody: 'Abra este link no celular em que o YGO Tracker está instalado.',
	},
	notFound: {
		title: 'Página não encontrada',
		body: 'Essa carta não está no deck. O endereço pode ter mudado ou nunca ter existido.',
		back: 'Voltar para o início',
	},
	guides: {
		seoTitle: 'Guias de Yu-Gi-Oh! para colecionadores | YGO Tracker',
		description:
			'Guias práticos para quem coleciona cartas físicas de Yu-Gi-Oh!: organizar a coleção, montar a planilha, calcular o custo de um deck e achar a carta pelo nome em português ou inglês.',
		title: 'Guias para colecionadores de Yu-Gi-Oh!',
		lead: 'Passo a passo para organizar suas cartas físicas, saber o que falta em cada deck e gastar só com o que precisa.',
		more: 'Outros guias',
		read: 'Ler o guia',
	},
};

const en: Copy = {
	meta: {
		title: 'YGO Tracker: Yu-Gi-Oh! collection and deck tracker',
		description:
			'Track your physical Yu-Gi-Oh! cards, see which cards each deck is missing and what it costs to finish, and build a shopping list. Free on iPhone and Android.',
		ogImageAlt: 'YGO Tracker: organize your Yu-Gi-Oh! collection',
	},
	a11y: {
		skipToContent: 'Skip to content',
		home: 'YGO Tracker home',
		storeLinks: 'Download the app',
		appStoreAlt: 'Download on the App Store',
		playStoreAlt: 'Get it on Google Play',
		screenshotAlt:
			"YGO Tracker home screen on iPhone: total collection, active decks, missing cards, estimated cost left and the deck list with each deck's progress.",
		included: 'Included',
		notIncluded: 'Not included',
		mainNav: 'Page sections',
		footerNav: 'Footer links',
	},
	nav: { features: 'Features', plans: 'Pricing', faq: 'FAQ', guide: 'Guides', download: 'Download' },
	hero: {
		eyebrow: 'For people who collect physical cards',
		title: 'Know exactly what is missing from every Yu-Gi-Oh! deck',
		lead: 'Track the cards you own, see what is missing and what it costs to finish each deck. All on your phone, even offline.',
		note: 'Free on iPhone and Android',
	},
	trust: ['Free to start', 'One-time payment, no subscription', 'Works offline', 'Search in English or Portuguese'],
	ribbon: [
		'Decks with progress',
		'Set collections',
		'Wishlist',
		'Search in EN and PT',
		'Links and QR codes',
		'Works offline',
		'Shopping list',
		'Duelist profile',
		'Duel scoreboard',
		'One-time payment',
	],
	problem: {
		eyebrow: 'The problem',
		title: 'Your missing-cards list is scattered everywhere',
		body: [
			'A screenshot in the camera roll, a spreadsheet you have not opened since March, a note you messaged to yourself and never found again.',
			'YGO Tracker puts it all in one place. Add your physical decks, tick off what you own, and let the app do the math on what is still left to buy.',
		],
		scattered: {
			screenshot: 'IMG_0412.PNG',
			sheetName: 'deck_final_v3.xlsx',
			sheetRows: [
				['Blue-Eyes', '2 or 3?'],
				['Ash Blossom', 'have 1'],
				['Called by…', '???'],
			],
			chatFrom: 'Me',
			chatText: 'remember: need 2 more Ash Blossom',
			chatTime: 'Mar 14',
		},
		label:
			'Before: a screenshot, a spreadsheet and a message with loose cards. After: a deck screen in YGO Tracker, showing how many copies of each card you own and what is left to spend.',
	},
	features: {
		eyebrow: 'Features',
		title: 'Everything to organize your Yu-Gi-Oh! collection',
		items: [
			{
				id: 'decks',
				icon: 'layers-outline',
				title: 'Decks with progress',
				body: 'Say how many copies the deck calls for and how many are already in your binder. The app shows how close the deck is and roughly what the rest will cost. Main, Extra and Side stay separate.',
			},
			{
				id: 'collections',
				icon: 'cube-outline',
				title: 'Set collections',
				body: 'Import a whole set and tick cards off as they come in. One look and you know how far you are from completing it. Want to show your progress? Share the collection, or a binder page, as an image.',
			},
			{
				id: 'wishlist',
				icon: 'heart-outline',
				title: 'Wishlist with reference prices',
				body: 'The cards you are hunting live in their own list, with quantity and price. Ready to build? Copy a card into a deck.',
			},
			{
				id: 'search',
				icon: 'search-outline',
				title: 'Cards in your language, search in both',
				body: "Card names and text follow the app's language, English or Portuguese. In search, type the name in either language: the app finds the card and shows the art, which helps when you learned one name and the shop lists the other.",
			},
			{
				id: 'shopping',
				icon: 'clipboard-outline',
				title: 'When you go shopping',
				body: 'Export your shopping list and walk up to the counter knowing exactly what to ask for. Want to hand a deck to a friend? Send a link or show a QR code. To get theirs, open the link, scan the code or paste a YDKe URL, then check the cards before you save it to your account.',
			},
		],
		extras: [
			{
				id: 'offline',
				icon: 'cloud-offline-outline',
				title: 'Works with no signal',
				body: 'Creating decks, ticking cards and adjusting quantities all work offline. In line at the tournament or in the corner of the shop with no bars. It syncs on its own once you are back.',
			},
			{
				id: 'account',
				icon: 'person-circle-outline',
				title: 'Your data, your account',
				body: 'New phone? Sign in and it is all there. If you ever want out, you can delete your account and everything in it from inside the app.',
			},
			{
				id: 'profile',
				icon: 'people-outline',
				title: 'Duelist profile',
				body: "Pick your username and show your badges and your duel scoreboard. Your profile stays private until you choose to publish it. In the Search tab, find other duelists by username. Seen something offensive? Report it. Don't want to see someone? Block them; they are not told.",
			},
			{
				id: 'showcase',
				icon: 'albums-outline',
				title: 'Public decks and collections',
				body: 'With a public profile, choose which decks and collections show on it. Visitors see the cards and can copy the deck or collection to their own account. Prices never show, and making one private takes it down at once.',
			},
			{
				id: 'duels',
				icon: 'trophy-outline',
				title: 'Duels with a history',
				body: 'At the same table, one duelist shows a QR code and the other reads it from the Life Point counter. At the end, one sends the result and the other confirms it: only then does the duel go into both histories and count on the win and loss scoreboard.',
			},
			{
				id: 'table',
				icon: 'dice-outline',
				title: 'A table to test your hand',
				body: 'Draw an opening hand from your deck and see what you could do with it. You move the cards across the field yourself: summon, send to the Graveyard, search the deck, bring out an Extra Deck monster. The app does not play for you or read card effects; it just holds the cards in place. Misplayed? Undo. Want another hand? Restart.',
			},
			{
				id: 'odds',
				icon: 'stats-chart-outline',
				title: 'Odds of a good opening',
				body: 'Pick the cards that start your combo and see the exact chance of drawing them in your opening hand, going first or second. Combine up to three groups, such as a starter and an extender.',
			},
			{
				id: 'lifePoints',
				icon: 'calculator-outline',
				title: 'Life Point Counter',
				body: 'Dueling with physical cards? Lay your phone sideways between you: each duelist reads their own total facing them, from 8000, and a calculator adds, subtracts or halves. There is also a die and a coin on screen, to decide who goes first or resolve an effect. It works offline.',
			},
		],
	},
	screens: {
		deckDetail: 'A deck screen in YGO Tracker: progress, cards owned, cost left and the card grid with how many copies of each you have.',
		cardDetail:
			'Card detail: artwork, printing and rarity, copies needed and owned, and whether it goes in the Main Deck or the Side Deck.',
		collections: 'Collections screen: total sets and cards owned, and each set with its code, year and percentage complete.',
		wishlist: 'Wishlist: cards you want to buy, with type, quantity, reference price and the estimated total.',
		search: "Card search by name, with each result's type, attack and defense and a banned-card badge.",
		qrShare: 'A deck QR code, ready for another player to scan in YGO Tracker.',
		ydkeImport: 'Import a deck from a YDKe URL: deck name and a field to paste the URL.',
	},
	steps: {
		eyebrow: 'How it works',
		title: 'Finish a Yu-Gi-Oh! deck in three steps',
		items: [
			{ title: 'Build the deck', body: 'Search for the cards and set how many copies of each the deck needs.' },
			{ title: 'Tick what you own', body: 'Opened a pack or traded a card? Update your binder with a few taps.' },
			{ title: 'Take the list to the shop', body: 'Copy what is missing, with the cost estimate, and buy only what you need.' },
		],
		guideCta: 'Want the full walkthrough, from binders to the shopping list?',
		guideLink: 'Read the guide to organizing your collection',
	},
	plans: {
		eyebrow: 'Pricing',
		title: 'Start free. Unlock everything with a single payment.',
		lead: 'The free plan covers your first two decks. When two decks stop being enough, Lifetime Access lifts every limit for good.',
		free: {
			name: 'Free',
			rarity: 'Common',
			price: '$0',
			tagline: 'For your first decks',
			lines: [
				{ text: `${L.activeDecks} active decks`, included: true },
				{ text: `Up to ${L.wishlistItems} wishlist items`, included: true },
				{ text: `Up to ${L.collections} collections`, included: true },
				{ text: 'Search in English or Portuguese', included: true },
				{ text: 'Export your shopping list', included: true },
				{ text: 'Export collections, decks and wishlist to CSV', included: true },
				{ text: 'Share a collection as an image', included: true },
				{ text: 'Import decks by link, QR code or YDKe URL', included: true },
				{ text: 'Share decks by link, QR code and YDKe URL', included: false },
			],
		},
		premium: {
			name: 'Lifetime Access',
			rarity: 'Ultra Rare',
			price: 'One-time payment',
			tagline: 'For when two decks are not enough',
			seal: 'No subscription',
			lines: [
				{ text: 'Unlimited active decks', included: true },
				{ text: 'Unlimited wishlist', included: true },
				{ text: 'Unlimited collections', included: true },
				{ text: 'Search in English or Portuguese', included: true },
				{ text: 'Export your shopping list', included: true },
				{ text: 'Export collections, decks and wishlist to CSV', included: true },
				{ text: 'Share a collection as an image', included: true },
				{ text: 'Import decks by link, QR code or YDKe URL', included: true },
				{ text: 'Share decks by link, QR code and YDKe URL', included: true },
			],
		},
		note: 'The price is shown in the app, in your local store currency. The purchase belongs to your App Store or Google Play account.',
	},
	faq: {
		eyebrow: 'FAQ',
		title: 'Frequently asked questions',
		more: 'Did not find your answer?',
		moreLink: 'Visit the support page',
		items: [
			{
				question: 'Is YGO Tracker free?',
				answer: `Yes. You can download and use it for free with ${L.activeDecks} active decks, up to ${L.wishlistItems} wishlist items and up to ${L.collections} collections. To lift those limits, Lifetime Access is a one-time payment with no subscription.`,
			},
			{
				question: 'How do I know which cards my deck is missing?',
				answer:
					'Add the deck with how many copies of each card it needs and tick how many you already own. YGO Tracker shows what is missing, how complete the deck is and roughly what it costs to finish, and exports a shopping list.',
			},
			{
				question: 'Can I search cards by their Portuguese names?',
				answer:
					'Yes. Search understands both English and Portuguese card names and shows the card art, which helps if you play with Portuguese cards and buy from shops that list them in English. With the app in Portuguese, card names and text show in Portuguese wherever the card has a translation.',
			},
			{
				question: 'Are the prices real market values?',
				answer:
					'No. The values are the ones you enter for each card, and the app uses them to estimate what is left to spend. It does not check shop prices or track the market.',
			},
			{
				question: 'Does the app work without internet?',
				answer:
					'Yes. You can create and edit decks, tick cards and adjust quantities offline, and everything syncs once you are back online. Card search needs a connection because it queries an external database, and so do finding duelists and sending a duel result.',
			},
			{
				question: 'I got a new phone. Do I lose my decks?',
				answer:
					'No. Decks, collections and wishlist live on your account, not on the device. Sign in with the same login and everything comes back.',
			},
			{
				question: 'Does the app scan cards with the camera?',
				answer:
					'No. The camera reads the QR code of a deck someone shared with you or of a paired duel. To add cards, you use search, in English or Portuguese.',
			},
			{
				question: 'Can other people see my collection?',
				answer:
					'Only what you publish. Your profile starts private; once it is public, other duelists see your username, duelist name, badges and scoreboard, and only the decks and collections you mark as public, with no prices. Your email never shows.',
			},
			{
				question: 'Is this an official Konami app?',
				answer:
					'No. It is a fan-made app with no affiliation, sponsorship or endorsement from Konami. Card data comes from the public YGOPRODeck API.',
			},
			{
				question: 'How do I delete my account?',
				answer:
					"In the app, go to Settings, Account, Delete account. Deletion is immediate and removes your decks, collections, wishlist and profile. A confirmed duel stays in your opponent's history, without your name. Lifetime Access stays with your store account and can be restored on a new account.",
			},
		],
	},
	final: {
		title: 'Finish your next deck without buying doubles',
		body: 'Download it for free and add your first deck today.',
	},
	footer: {
		product: 'Product',
		legal: 'Legal',
		privacy: 'Privacy',
		terms: 'Terms of use',
		support: 'Support',
		contact: 'Contact',
		englishOnly: '',
		disclaimer:
			'Fan-made app with no ties to Konami: not sponsored or endorsed by them. Card names, artwork and trademarks belong to their respective owners. Card data comes from the public YGOPRODeck API.',
		rights: 'All rights reserved.',
	},
	download: {
		title: 'Download YGO Tracker',
		body: 'Pick the store for your phone.',
		redirecting: 'Opening the store for your phone…',
	},
	resetPassword: {
		title: 'Reset your password',
		description: 'Open your password reset link in the YGO Tracker app.',
		phoneBody: 'Tap the button to choose a new password in the app.',
		openApp: 'Open in the app',
		noApp: "Don't have the app yet? Get it from your phone's store, then open the link in the email again.",
		computerBody:
			'Your password is changed in the app. Open this email on the phone where YGO Tracker is installed and tap the button there.',
		missingBody: 'This link is incomplete. Ask for a new one in the app, on the sign-in screen, under "Forgot password?".',
		fallbackBody: 'Open this email on the phone where YGO Tracker is installed. If the link has expired, ask for a new one in the app.',
	},
	verifyEmail: {
		title: 'Confirm your email',
		description: 'Confirm the email of your YGO Tracker account.',
		readyBody: 'Tap the button to confirm the email of your account. Then just go back to the app.',
		confirm: 'Confirm my email',
		notYou: "Didn't create a YGO Tracker account? Close this page.",
		confirming: 'Confirming your email…',
		confirmedTitle: 'Email confirmed',
		confirmedBody: 'You can go back to the app. Your profile, public decks and collections, paired duels and reports are unlocked.',
		unusableTitle: 'This link can no longer be used',
		unusableBody:
			'It expired or was already used. If you already confirmed, just go back to the app. If not, ask for a new email in the app, under Settings, Account.',
		failedTitle: "Couldn't confirm right now",
		failedBody: 'Check your connection and try again.',
		retry: 'Try again',
		noScript: 'This page needs JavaScript to confirm your email.',
	},
	deckLink: {
		title: 'Shared deck',
		description: 'Open this deck in the YGO Tracker app to check the cards and save it to your account.',
		phoneBody: 'Tap the button to open the deck in the app. You check the cards before saving.',
		openApp: 'Open in the app',
		noApp: "Don't have the app yet? Get it from your phone's store, then open the link again.",
		computerBody: 'Decks are imported in the app. Open this link on the phone where YGO Tracker is installed.',
		missingBody: 'This link is incomplete. Ask the person to share the deck again.',
		fallbackBody: 'Open this link on the phone where YGO Tracker is installed.',
	},
	notFound: {
		title: 'Page not found',
		body: 'That card is not in the deck. The address may have changed or never existed.',
		back: 'Back to the home page',
	},
	guides: {
		seoTitle: 'Yu-Gi-Oh! guides for collectors | YGO Tracker',
		description:
			'Practical guides for physical Yu-Gi-Oh! card collectors: organizing a collection, building a spreadsheet, working out what a deck costs and finding cards by their English or Portuguese name.',
		title: 'Guides for Yu-Gi-Oh! collectors',
		lead: 'Step-by-step help to organize your physical cards, know what each deck is missing and spend only on what you need.',
		more: 'More guides',
		read: 'Read the guide',
	},
};

export const COPY: Record<Locale, Copy> = { 'pt-br': ptBR, en };
