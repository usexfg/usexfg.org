/*  deXFG Galaxy — chain registry + live stats
    Static identity fields only; numbers come from live public APIs
    (DefiLlama TVL, CoinGecko supply/price) and degrade to "—" quietly.
    Nothing here is invented: an unknown id yields an em dash, not a guess.
*/
(function () {
  'use strict';

  /* id: [coinGeckoId, defiLlamaChainName, nativeSymbol, networkType, blurb] */
  var REGISTRY = {
    btc:        ['bitcoin', 'Bitcoin', 'BTC', 'Proof-of-work reserve', 'Bitcoin is the original sound-money network. A fixed 21M cap and proof-of-work settlement, with transparent UTXO rails and deep liquidity.'],
    eth:        ['ethereum', 'Ethereum', 'ETH', 'Proof-of-stake settlement', 'Ethereum is the base smart-contract settlement layer. Proof-of-stake, EVM execution, and the deepest on-chain liquidity of any network.'],
    sol:        ['solana', 'Solana', 'SOL', 'High-throughput L1', 'Solana is a high-throughput L1 with parallel execution and fast finality. Low fees and a large DeFi ecosystem.'],
    bnb:        ['binancecoin', 'Binance', 'BNB', 'EVM L1', 'BNB Chain is the EVM side of the cross-chain order flow. EVM settlement and a large active trading ecosystem.'],
    monero:     ['monero', null, 'XMR', 'CryptoNote; Ring Signatures', 'Monero is a privacy-first CryptoNote chain. Ring signatures, stealth addresses, and RingCT hide sender, receiver, and amount by default.'],
    doge:       ['dogecoin', null, 'DOGE', 'Proof-of-work UTXO', 'Dogecoin is a proof-of-work UTXO chain. Merge-mined, inflationary, and one of the longest-lived networks in the set.'],
    avax:       ['avalanche-2', 'Avalanche', 'AVAX', 'Subnet L1', 'Avalanche is a subnet-based L1. Fast finality and native subnets for custom chains.'],
    bch:        ['bitcoin-cash', null, 'BCH', 'Proof-of-work UTXO', 'Bitcoin Cash is a proof-of-work UTXO fork of Bitcoin. Larger blocks and lower fees than BTC.'],
    matic:      ['matic-network', 'Polygon', 'POL', 'Ethereum L2 / Sidechain', 'Polygon is an Ethereum sidechain/L2. Its native gas token is now POL (renamed from MATIC).'],
    ltc:        ['litecoin', null, 'LTC', 'Proof-of-work UTXO', 'Litecoin is a proof-of-work UTXO chain. Scrypt mining, fast blocks, and long operational history.'],
    dash:       ['dash', 'Dash', 'DASH', 'Proof-of-work; Optional Privacy', 'Dash is a proof-of-work chain with an optional PrivateSend coin-mixing feature.'],
    zec:        ['zcash', null, 'ZEC', 'Proof-of-work; Shielded Pool', 'Zcash is a proof-of-work chain with a shielded pool. zk-SNARKs enable fully encrypted transactions.'],
    arb:        ['arbitrum', 'Arbitrum', 'ETH', 'Ethereum L2 (Optimistic)', 'Arbitrum is an optimistic rollup. ETH for gas and deep DEX liquidity.'],
    base:       ['base', 'Base', 'ETH', 'Ethereum L2 (OP Stack)', 'Base is an OP-stack L2. EVM, low fees, and growing liquidity.'],
    cro:        ['cronos', 'Cronos', 'CRO', 'EVM L1', 'Cronos is an EVM-compatible L1. CRO gas and a trading-focused ecosystem.'],
    kmd:        ['komodo', 'Komodo', 'KMD', 'Proof-of-work Multichain', 'Komodo is a proof-of-work multichain platform. Atomic-swap heritage in its design.'],
    dcr:        ['decred', null, 'DCR', 'Proof-of-work / Proof-of-stake Hybrid', 'Decred is a PoW/PoS hybrid. Treasury-governed and on-chain governance.'],
    gleec:      [null, null, 'GLEEC', 'EVM Ecosystem', 'GLEEC is a small-cap EVM ecosystem network. Listed for cross-chain settlement.'],
    robinhood:  [null, null, '—', 'Listed Network', 'Robinhood is a custodial-adjacent listing route. No native gas asset.'],
    bob:        [null, 'BOB', 'ETH', 'Ethereum L2 (ZK Rollup)', 'BOB is a ZK rollup on Ethereum. Secured by Bitcoin, with EVM contracts and ETH gas.'],
    unichain:   [null, 'Unichain', 'ETH', 'Ethereum L2 (OP Stack)', 'Unichain is Uniswap’s OP-stack L2. Swap-native liquidity and ETH gas.'],
    plasma:     [null, 'Plasma', '—', 'Stablecoin-focused L1', 'Plasma is a stablecoin-focused L1. Built around payments and stable transfers.'],
    pls:        ['pulsechain', null, 'PLS', 'Proof-of-stake L1', 'PulseChain is a proof-of-stake L1 fork of Ethereum. Lower fees and its own token PLS.'],
    monad:      ['monad', 'Monad', 'MON', 'Parallel EVM L1', 'Monad is a parallel-execution EVM L1. High throughput with EVM compatibility.'],
    linea:      ['linea', 'Linea', 'ETH', 'Ethereum L2 (zkEVM)', 'Linea is Consensys’ zkEVM L2. Validity-proof settlement and ETH gas.'],
    zksync:     ['zksync', 'zkSync Era', 'ETH', 'Ethereum L2 (zkEVM)', 'zkSync Era is a zkEVM L2. Validity proofs and ETH gas.'],
    hyperevm:   ['hyperliquid', 'HyperEVM', 'HYPE', 'EVM over L1', 'HyperEVM is Hyperliquid’s EVM surface. Order-flow-native trading.'],
    ink:        [null, 'Ink', 'INK', 'Ethereum L2', 'Ink is a Kraken-built L2. ETH gas and EVM compatibility.'],
    rootstock:  ['rootstock', 'Rootstock', 'RBTC', 'Bitcoin L2', 'Rootstock is a Bitcoin-anchored L2. RBTC is pegged 1:1 to BTC.'],
    gnosis:     ['gnosis', 'Gnosis', 'xDAI', 'Ethereum Sidechain', 'Gnosis is a stablecoin-native sidechain. xDAI gas and deep DEX history.'],
    flare:      ['flare', 'Flare', 'FLR', 'Data L1', 'Flare is a data-optimised L1. FAssets enable non-smart-contract swap routes.'],
    kaia:       ['kaia', 'Kaia', 'KAIA', 'L1', 'Kaia is a Korea-rooted L1. Grafted EVM with fast finality.'],
    scroll:     ['scroll', 'Scroll', 'ETH', 'Ethereum L2 (zkEVM)', 'Scroll is a zkEVM L2. ETH gas and native scroll-ENS tooling.'],
    abstract:   [null, 'Abstract', 'ABSTRACT', 'Ethereum L2', 'Abstract is a consumer-focused OP-stack L2. EVM and ETH gas.'],
    plume:      ['plume', 'Plume', 'PLUME', 'Ethereum L2 (RWA)', 'Plume is an RWA-focused L2. Tokenised-asset swap routes.'],
    soneium:    [null, 'Soneium', 'ETH', 'Ethereum L2 (OP Stack)', 'Soneium is a Sony/Startale OP-stack L2. ETH gas and EVM.'],
    doma:       [null, 'Doma', 'ETH', 'Domain-focused EVM', 'Doma is a domain-focused EVM network. ETH gas and wallet-tier entry.'],
    beam:       ['beam', 'Beam', 'BEAM', 'Gaming L1', 'Beam is a gaming L1. MERIT-aligned economy.'],
    moonriver:  ['moonriver', null, 'MOVR', 'EVM L2 on Base', 'Moonriver’s MOVR now runs on Base as an ERC-20. No longer a Kusama parachain.'],
    peaq:       ['peaq', 'peaq', 'PEAQ', 'DePIN L1', 'peaq is a DePIN L1. Built for the machine economy.'],
    sei:        ['sei', 'Sei', 'SEI', 'Parallel L1', 'Sei is a parallelised L1. Native order-matching design.'],
    ton:        ['the-open-network', 'TON', 'GRAM', 'L1', 'TON is a Telegram-rooted L1. Fast finality and sharded architecture. Native gas/coin: GRAM.'],
    /* The Fuego Reserve is the facilitator, not a supported listing — so it is
       excluded from the live stats and chain lists (its figures are the reserve's own). */
    fuego:     [null, 'Fuego Reserve', 'XFG', 'CryptoNote; Private Reserve', 'Sound Money Banking & Private Purchasing Power Chain']
  };
  /* Statuses mirror the compiled daemon catalog + offer-relay gates:
     /Users/aejt/xfgo/src/SwapDaemon/SwapPairCatalog.h (XFG_SWAP_PAIR_CATALOG)
     and /Users/aejt/xfgo/src/CryptoNoteCore/SwapOfferRelay.h (isExecutablePair).
     Supported in v11 = dedicated client registered + admitted to new offers.
     Adapter only     = generic EVM adapter code, no per-chain config/HTLC registry yet.
     Client incomplete= client class exists but is blocked from new offers/swaps.
     Not supported    = staged stub, no client registered (TON is one of these). */
  var STATUS_BY_ID = {
    /* dedicated clients, executable (16) */
    sol: 'Supported in v11', eth: 'Supported in v11', arb: 'Supported in v11',
    base: 'Supported in v11', bnb: 'Supported in v11', matic: 'Supported in v11',
    gleec: 'Supported in v11', robinhood: 'Supported in v11', avax: 'Supported in v11',
    cro: 'Supported in v11', bob: 'Supported in v11', unichain: 'Supported in v11',
    plasma: 'Supported in v11', pls: 'Supported in v11', monad: 'Supported in v11',
    /* generic EVM adapter, needs runtime config + HTLC registry (17) */
    linea: 'Adapter only', zksync: 'Adapter only', hyperevm: 'Adapter only',
    ink: 'Adapter only', rootstock: 'Adapter only', gnosis: 'Adapter only',
    flare: 'Adapter only', kaia: 'Adapter only', scroll: 'Adapter only',
    abstract: 'Adapter only', plume: 'Adapter only', soneium: 'Adapter only',
    doma: 'Adapter only', beam: 'Adapter only', moonriver: 'Adapter only',
    peaq: 'Adapter only', sei: 'Adapter only',
    /* UTXO/CryptoNote clients written but blocked from new swaps (9) */
    btc: 'Client incomplete', ltc: 'Client incomplete', bch: 'Client incomplete',
    doge: 'Client incomplete', dash: 'Client incomplete', zec: 'Client incomplete',
    dcr: 'Client incomplete', kmd: 'Client incomplete', monero: 'Client incomplete',
    /* staged, no client (4 — only TON listed on the site) */
    ton: 'Not supported',
    /* reserve / facilitator, not a swap pair */
    fuego: 'Mothership'
  };
  function statusFor(id) {
    return Object.prototype.hasOwnProperty.call(STATUS_BY_ID, id) ? STATUS_BY_ID[id] : 'Not supported';
  }
  var CACHE_KEY = 'dexfg-stats-v1';
  var TTL_MS = 7 * 24 * 60 * 60 * 1000;

  /* Swapping XFG OUT to a network is private-to-private only where the swap
     leg is shielded end to end. Monero (ring signatures + PTLC) is the privacy
     network. The Fuego Reserve leg itself is shielded (XFG ring signatures /
     MuSig2 PTLC), so swapping out of the reserve is private. Everything else is
     a public leg: transparent UTXO/EVM rails, or shielded pools whose swaps run
     through an unshielded pool (e.g. Zcash). */
  var PRIVATE_TO_PRIVATE = { monero: true, fuego: true };
  function isPrivateToPrivate(id) {
    var v = Object.prototype.hasOwnProperty.call(PRIVATE_TO_PRIVATE, id) ? PRIVATE_TO_PRIVATE[id] : false;
    return !!v;
  }
  function swapPrivacy(id) {
    return isPrivateToPrivate(id) ? 'Private' : 'Public';
  }

  function fmtUsd(n) {
    if (n == null || !isFinite(n)) return '—';
    if (n >= 1e9) return '$' + (n / 1e9).toFixed(2) + 'B';
    if (n >= 1e6) return '$' + (n / 1e6).toFixed(1) + 'M';
    if (n >= 1e3) return '$' + (n / 1e3).toFixed(1) + 'K';
    return '$' + n.toFixed(2);
  }
  function fmtCount(n) {
    if (n === '∞' || n === Infinity) return '∞';
    if (n == null || !isFinite(n)) return '—';
    if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B';
    if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
    if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
    return String(Math.round(n));
  }

  var cache = null;
  try { cache = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null'); } catch (e) { cache = null; }
  if (cache && Date.now() - cache.ts > TTL_MS) cache = null;

  var inflight = null;

  function fetchStats(onDone) {
    if (cache) { onDone(cache.data); return; }
    if (inflight) { inflight.push(onDone); return; }
    inflight = [onDone];

    var geckoIds = [], llamaNames = {};
    Object.keys(REGISTRY).forEach(function (id) {
      var r = REGISTRY[id];
      if (r[0]) geckoIds.push(r[0]);
      if (r[1]) llamaNames[r[1].toLowerCase()] = id;
    });

    var result = {};
    var remaining = 2;

    function done() {
      if (--remaining > 0) return;
      var data = result;
      /* Networks whose native coin is ETH report the Ethereum supply figures
         (Arbitrum/Base/Unichain/Linea/zkSync/Scroll/Soneium/Ink/Abstract/Doma…). */
      var eth = data['eth'];
      if (eth) {
        Object.keys(REGISTRY).forEach(function (id) {
          if (id === 'eth' || REGISTRY[id][2] !== 'ETH') return;
          data[id] = data[id] || {};
          data[id].price = eth.price;
          data[id].circulating = eth.circulating;
          data[id].total = eth.total;
          data[id].max = eth.max;
        });
      }
      cache = { ts: Date.now(), data: data };
      try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(cache)); } catch (e) {}
      var cbs = inflight; inflight = null;
      cbs.forEach(function (cb) { cb(data); });
    }

    /* Chain TVL — DefiLlama */
    fetch('https://api.llama.fi/chains').then(function (r) { return r.json(); }).then(function (list) {
      list.forEach(function (c) {
        var id = llamaNames[String(c.name).toLowerCase()];
        if (id && c.tvl != null) { result[id] = result[id] || {}; result[id].tvl = c.tvl; }
      });
    }).catch(function () {}).then(done);

    /* Supply + price — CoinGecko */
    fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=' + geckoIds.join(',') + '&per_page=250').then(function (r) { return r.json(); }).then(function (list) {
      var byGecko = {};
      Object.keys(REGISTRY).forEach(function (id) { if (REGISTRY[id][0]) byGecko[REGISTRY[id][0]] = id; });
      list.forEach(function (c) {
        var id = byGecko[c.id];
        if (!id) return;
        result[id] = result[id] || {};
        result[id].price = c.current_price;
        result[id].circulating = c.circulating_supply;
        result[id].total = c.total_supply;
        result[id].max = c.max_supply;
      });
    }).catch(function () {}).then(done);
  }

  window.DEXXFG_CHAINS = {
    get: function (id) {
      var r = REGISTRY[id];
      if (!r) return null;
      return { name: r[0] ? id : id, symbol: r[2], type: r[3], blurb: r[4], status: statusFor(id) };
    },
    info: function (id) { return REGISTRY[id]; },
    stats: fetchStats,
    fmtUsd: fmtUsd,
    fmtCount: fmtCount,
    isPrivateToPrivate: isPrivateToPrivate,
    swapPrivacy: swapPrivacy
  };
})();
