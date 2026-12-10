"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// package.json
var version;
var init_package = __esm({
  "package.json"() {
    version = "0.1.0";
  }
});

// src/soda/config.ts
var import_chains, ARBITRUM_SEPOLIA_BUBBLE, CELO_BUBBLE, BUBBLE_PRESETS, definedEntries, resolveBubbleSettings, resolveBubbleNetworks;
var init_config = __esm({
  "src/soda/config.ts"() {
    "use strict";
    import_chains = require("viem/chains");
    ARBITRUM_SEPOLIA_BUBBLE = {
      chainId: import_chains.arbitrumSepolia.id,
      chainName: "Arbitrum Sepolia",
      testnet: true,
      nativeSymbol: "ETH",
      explorerUrl: "https://sepolia.arbiscan.io",
      explorerName: "Arbiscan",
      readRpcUrl: "https://sepolia-rollup.arbitrum.io/rpc",
      proxyUrl: "https://proxy.testnet.bubble.sodalabs.xyz",
      keyEnvironment: "proxy.testnet.bubble.sodalabs.xyz",
      tokens: [
        {
          confidential: "0x651dde8902e869abf8b75ee268ab8101134a2687",
          confidentialSymbol: "cTUSDC",
          confidentialDecimals: 18,
          underlying: "0x4ed6d719d16c157f90331dd438f70c9119056876",
          underlyingSymbol: "TUSDC",
          underlyingDecimals: 18,
          mintable: true
        }
      ]
    };
    CELO_BUBBLE = {
      chainId: import_chains.celo.id,
      chainName: "Celo",
      testnet: false,
      nativeSymbol: "CELO",
      explorerUrl: "https://celoscan.io",
      explorerName: "Celoscan",
      readRpcUrl: "https://forno.celo.org",
      proxyUrl: "https://proxy.bubble.sodalabs.xyz",
      keyEnvironment: "proxy.bubble.sodalabs.xyz",
      tokens: [
        {
          confidential: "0x9b58A8555F347E1815ad1Baebf7F7b45a27d9bc6",
          confidentialSymbol: "cG$",
          confidentialDecimals: 18,
          underlying: "0x62B8B11039FcfE5aB0C56E502b1C372A3d2a9c7A",
          underlyingSymbol: "G$",
          underlyingDecimals: 18
        },
        {
          confidential: "0x58B42c6eC5F51f36c2AA30551bB46f74Be347aCc",
          confidentialSymbol: "cUSDT",
          confidentialDecimals: 6,
          underlying: "0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e",
          underlyingSymbol: "USD\u20AE",
          underlyingDecimals: 6
        },
        {
          confidential: "0xFB14fa884aCfD53add158DE976c75cACD4e416aC",
          confidentialSymbol: "cUSDC",
          confidentialDecimals: 6,
          underlying: "0xcebA9300f2b948710d2653dD7B07f33A8B32118C",
          underlyingSymbol: "USDC",
          underlyingDecimals: 6
        },
        {
          confidential: "0xda7defC9c197FbB5F0AFa8f02D6d0d43C4D50879",
          confidentialSymbol: "cWETH",
          confidentialDecimals: 18,
          underlying: "0xD221812de1BD094f35587EE8E174B07B6167D9Af",
          underlyingSymbol: "WETH",
          underlyingDecimals: 18
        },
        {
          confidential: "0x0038DB9c57F73FBFD0b7d92C7F3C448561A5a37d",
          confidentialSymbol: "cWBTC",
          confidentialDecimals: 8,
          underlying: "0x8aC2901Dd8A1F17a1A4768A6bA4C3751e3995B2D",
          underlyingSymbol: "WBTC",
          underlyingDecimals: 8
        }
      ]
    };
    BUBBLE_PRESETS = {
      [ARBITRUM_SEPOLIA_BUBBLE.chainId]: ARBITRUM_SEPOLIA_BUBBLE,
      [CELO_BUBBLE.chainId]: CELO_BUBBLE
    };
    definedEntries = (input) => Object.fromEntries(Object.entries(input).filter(([, value]) => value !== void 0));
    resolveBubbleSettings = (input) => {
      const overrides = definedEntries(input ?? {});
      const chainId = overrides.chainId ?? ARBITRUM_SEPOLIA_BUBBLE.chainId;
      const preset = BUBBLE_PRESETS[chainId];
      const defaults = {
        testnet: false,
        nativeSymbol: "ETH",
        explorerUrl: "",
        explorerName: "the explorer"
      };
      const settings = { ...defaults, ...preset, ...overrides, chainId };
      const missing = ["chainName", "readRpcUrl", "proxyUrl", "keyEnvironment", "tokens"].filter(
        (key) => settings[key] === void 0
      );
      if (missing.length > 0) {
        throw new Error(`Bubble network ${chainId} has no preset; also pass ${missing.join(", ")}`);
      }
      return settings.testnet ? settings : { ...settings, tokens: settings.tokens.map((token) => ({ ...token, mintable: false })) };
    };
    resolveBubbleNetworks = (input) => {
      const inputs = Array.isArray(input) ? input : [input ?? {}];
      const networks = [];
      for (const entry of inputs.length > 0 ? inputs : [{}]) {
        const settings = resolveBubbleSettings(entry);
        if (!networks.some((network) => network.chainId === settings.chainId)) networks.push(settings);
      }
      return networks;
    };
  }
});

// src/soda/crypto.ts
var import_viem, BLOCK_SIZE, RSA_CIPHERTEXT_SIZE, subtle, toBuffer, randomBytes, xorBytes, bytesToBigInt, bigIntToBytes, hexToKeyBytes, bytesToBase64, base64ToBytes, aesEncryptBlock, encryptBlock, decryptBlock, encryptUint256, decryptOutput, IT_UINT256_PARAMETERS, buildConfidentialAmountInput, generateOnboardingKeyPair, reconstructUserKey;
var init_crypto = __esm({
  "src/soda/crypto.ts"() {
    "use strict";
    import_viem = require("viem");
    BLOCK_SIZE = 16;
    RSA_CIPHERTEXT_SIZE = 256;
    subtle = () => {
      const subtleCrypto = globalThis.crypto?.subtle;
      if (!subtleCrypto) throw new Error("WebCrypto is not available in this environment");
      return subtleCrypto;
    };
    toBuffer = (bytes) => bytes.slice().buffer;
    randomBytes = (length) => {
      const bytes = new Uint8Array(length);
      globalThis.crypto.getRandomValues(bytes);
      return bytes;
    };
    xorBytes = (left, right) => {
      if (left.length !== right.length) throw new RangeError("XOR operands differ in length");
      return left.map((byte, index) => byte ^ right[index]);
    };
    bytesToBigInt = (bytes) => bytes.reduce((value, byte) => value << 8n | BigInt(byte), 0n);
    bigIntToBytes = (value, length) => {
      if (value < 0n || value >= 1n << BigInt(length * 8)) throw new RangeError(`Value does not fit in ${length} bytes`);
      const bytes = new Uint8Array(length);
      let rest = value;
      for (let index = length - 1; index >= 0; index--) {
        bytes[index] = Number(rest & 0xffn);
        rest >>= 8n;
      }
      return bytes;
    };
    hexToKeyBytes = (aesKeyHex) => {
      const clean = aesKeyHex.startsWith("0x") ? aesKeyHex.slice(2) : aesKeyHex;
      if (!/^[0-9a-fA-F]{32}$/.test(clean)) throw new TypeError("The AES user key must be 16 bytes of hex");
      return Uint8Array.from(clean.match(/../g) ?? [], (pair) => parseInt(pair, 16));
    };
    bytesToBase64 = (bytes) => {
      let binary = "";
      for (const byte of bytes) binary += String.fromCharCode(byte);
      return btoa(binary);
    };
    base64ToBytes = (base64) => Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
    aesEncryptBlock = async (key, block) => {
      if (key.length !== BLOCK_SIZE) throw new RangeError("The AES key must be 128 bits");
      if (block.length !== BLOCK_SIZE) throw new RangeError("The AES block must be 128 bits");
      const cryptoKey = await subtle().importKey("raw", toBuffer(key), { name: "AES-CBC" }, false, ["encrypt"]);
      const output = await subtle().encrypt({ name: "AES-CBC", iv: new Uint8Array(BLOCK_SIZE) }, cryptoKey, toBuffer(block));
      return new Uint8Array(output).slice(0, BLOCK_SIZE);
    };
    encryptBlock = async (key, plaintext) => {
      if (plaintext.length > BLOCK_SIZE) throw new RangeError("The plaintext must be 128 bits or smaller");
      const padded = new Uint8Array(BLOCK_SIZE);
      padded.set(plaintext, BLOCK_SIZE - plaintext.length);
      const r = randomBytes(BLOCK_SIZE);
      return { ciphertext: xorBytes(await aesEncryptBlock(key, r), padded), r };
    };
    decryptBlock = async (key, r, ciphertext) => xorBytes(await aesEncryptBlock(key, r), ciphertext);
    encryptUint256 = async (value, key) => {
      const plaintext = bigIntToBytes(value, 32);
      const high = await encryptBlock(key, plaintext.slice(0, BLOCK_SIZE));
      const low = await encryptBlock(key, plaintext.slice(BLOCK_SIZE));
      const packed = new Uint8Array(64);
      packed.set(high.ciphertext, 0);
      packed.set(high.r, 16);
      packed.set(low.ciphertext, 32);
      packed.set(low.r, 48);
      return { ciphertextHigh: bytesToBigInt(packed.slice(0, 32)), ciphertextLow: bytesToBigInt(packed.slice(32)) };
    };
    decryptOutput = async (output, key) => {
      if (output.length === 32) {
        return bytesToBigInt(await decryptBlock(key, output.slice(16, 32), output.slice(0, 16)));
      }
      if (output.length === 64) {
        const high = await decryptBlock(key, output.slice(16, 32), output.slice(0, 16));
        const low = await decryptBlock(key, output.slice(48, 64), output.slice(32, 48));
        const joined = new Uint8Array(32);
        joined.set(high, 0);
        joined.set(low, 16);
        return bytesToBigInt(joined);
      }
      throw new RangeError(`Unexpected encrypted output length ${output.length}; expected 32 or 64 bytes`);
    };
    IT_UINT256_PARAMETERS = [
      {
        type: "tuple",
        components: [
          { name: "userAddress", type: "address" },
          {
            name: "ciphertext",
            type: "tuple",
            components: [
              { name: "ciphertextHigh", type: "uint256" },
              { name: "ciphertextLow", type: "uint256" }
            ]
          }
        ]
      }
    ];
    buildConfidentialAmountInput = async ({
      value,
      owner,
      aesKey
    }) => {
      const ciphertext = await encryptUint256(value, aesKey);
      const data = (0, import_viem.encodeAbiParameters)(IT_UINT256_PARAMETERS, [{ userAddress: owner, ciphertext }]);
      return { amount: (0, import_viem.keccak256)(data), data };
    };
    generateOnboardingKeyPair = async () => {
      const keyPair = await subtle().generateKey(
        { name: "RSA-OAEP", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" },
        false,
        ["encrypt", "decrypt"]
      );
      const publicKeySpki = new Uint8Array(await subtle().exportKey("spki", keyPair.publicKey));
      return { publicKeySpki, privateKey: keyPair.privateKey };
    };
    reconstructUserKey = async (privateKey, rsaCiphertexts) => {
      if (rsaCiphertexts.length !== RSA_CIPHERTEXT_SIZE * 2) {
        throw new RangeError(`Expected two ${RSA_CIPHERTEXT_SIZE}-byte key shares, got ${rsaCiphertexts.length} bytes`);
      }
      const decryptShare = async (share) => new Uint8Array(await subtle().decrypt({ name: "RSA-OAEP" }, privateKey, toBuffer(share)));
      const share0 = await decryptShare(rsaCiphertexts.slice(0, RSA_CIPHERTEXT_SIZE));
      const share1 = await decryptShare(rsaCiphertexts.slice(RSA_CIPHERTEXT_SIZE));
      const key = xorBytes(share0, share1);
      if (key.length !== BLOCK_SIZE) throw new RangeError(`The reconstructed user key is ${key.length} bytes, not 16`);
      return key;
    };
  }
});

// src/soda/proxy.ts
var RETRY_DELAY_MS, DECRYPT_ATTEMPTS, sleep, isPendingHandleError, BubbleProxyError, createBubbleProxyClient;
var init_proxy = __esm({
  "src/soda/proxy.ts"() {
    "use strict";
    init_crypto();
    RETRY_DELAY_MS = 3e3;
    DECRYPT_ATTEMPTS = 10;
    sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    isPendingHandleError = (message) => {
      const text = message.toLowerCase();
      return text.includes("pending") || text.includes("unknown handle") || text.includes("temporarily unavailable");
    };
    BubbleProxyError = class extends Error {
      constructor(message, status) {
        super(message);
        this.status = status;
        this.name = "BubbleProxyError";
      }
    };
    createBubbleProxyClient = (baseUrl, fetchImpl = fetch) => {
      const root = baseUrl.replace(/\/+$/, "");
      const post = async (path, body) => {
        const response = await fetchImpl(`${root}${path}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        });
        if (!response.ok) {
          const text = await response.text().catch(() => "");
          throw new BubbleProxyError(text || `Bubble proxy answered ${response.status}`, response.status);
        }
        return await response.json();
      };
      return {
        async onboard({ rsaPublicKeySpki, signature, chainId, address }) {
          const result = await post("/onboard", {
            rsa_public_key: bytesToBase64(rsaPublicKeySpki),
            user_signature: bytesToBase64(signature),
            chain_id: chainId,
            address
          });
          return base64ToBytes(result.rsa_ciphertexts);
        },
        async encryptToUser({ handle, chainId, owner }) {
          const body = { handle: bytesToBase64(bigIntToBytes(handle, 32)), chain_id: chainId, owner };
          let lastError;
          for (let attempt = 0; attempt < DECRYPT_ATTEMPTS; attempt++) {
            try {
              const result = await post("/encrypt-to-user", body);
              const output = result.output ?? result.outputs?.[0];
              if (!output) throw new BubbleProxyError("The Bubble proxy returned no output", 502);
              return base64ToBytes(output);
            } catch (error) {
              lastError = error;
              const message = error instanceof Error ? error.message : String(error);
              if (!isPendingHandleError(message) || attempt === DECRYPT_ATTEMPTS - 1) throw error;
              await sleep(RETRY_DELAY_MS);
            }
          }
          throw lastError;
        }
      };
    };
  }
});

// src/soda/keyStore.ts
var storageKey, safeStorage, createLocalUserKeyStore;
var init_keyStore = __esm({
  "src/soda/keyStore.ts"() {
    "use strict";
    storageKey = (environment, address, chainId) => `aesKey_${environment}_${address.toLowerCase()}_chain_${chainId}`;
    safeStorage = () => {
      try {
        return typeof localStorage === "undefined" ? null : localStorage;
      } catch {
        return null;
      }
    };
    createLocalUserKeyStore = (environment) => {
      const memory = /* @__PURE__ */ new Map();
      return {
        get(address, chainId) {
          const key = storageKey(environment, address, chainId);
          try {
            return safeStorage()?.getItem(key) ?? memory.get(key) ?? null;
          } catch {
            return memory.get(key) ?? null;
          }
        },
        set(address, chainId, aesKeyHex) {
          const key = storageKey(environment, address, chainId);
          memory.set(key, aesKeyHex);
          try {
            safeStorage()?.setItem(key, aesKeyHex);
          } catch {
          }
        },
        remove(address, chainId) {
          const key = storageKey(environment, address, chainId);
          memory.delete(key);
          try {
            safeStorage()?.removeItem(key);
          } catch {
          }
        }
      };
    };
  }
});

// src/soda/abi.ts
var import_viem2, CONFIDENTIAL_TOKEN_ABI, ERC20_ABI;
var init_abi = __esm({
  "src/soda/abi.ts"() {
    "use strict";
    import_viem2 = require("viem");
    CONFIDENTIAL_TOKEN_ABI = (0, import_viem2.parseAbi)([
      "function confidentialBalanceOf(address account) view returns (bytes32)",
      "function wrap(address to, uint256 amount) returns (bytes32)",
      "function confidentialTransfer(address to, bytes32 amount, bytes data) returns (bytes32)",
      "function unwrap(address from, address to, bytes32 amount, bytes data) returns (bytes32)",
      "function claimUnwrapped(bytes32 unwrapRequestId)",
      "function underlying() view returns (address)",
      "function rate() pure returns (uint256)",
      "event ConfidentialTransfer(address indexed from, address indexed to, bytes32 indexed amount)",
      "event UnwrapRequested(address indexed receiver, bytes32 indexed unwrapRequestId, bytes32 amount)",
      "event UnwrapFinalized(address indexed receiver, bytes32 indexed unwrapRequestId, bytes32 encryptedAmount, uint256 cleartextAmount)",
      "event UnwrapParked(address indexed receiver, bytes32 indexed unwrapRequestId, address indexed holder, uint256 amount)"
    ]);
    ERC20_ABI = (0, import_viem2.parseAbi)([
      "function balanceOf(address account) view returns (uint256)",
      "function allowance(address owner, address spender) view returns (uint256)",
      "function approve(address spender, uint256 amount) returns (bool)",
      "function mint(address to, uint256 amount)"
    ]);
  }
});

// src/soda/client.ts
var import_viem3, UNWRAP_SETTLEMENT_TIMEOUT_MS, UNWRAP_POLL_INTERVAL_MS, FALLBACK_GAS, ZERO_HANDLE, sleep2, SodaClient;
var init_client = __esm({
  "src/soda/client.ts"() {
    "use strict";
    import_viem3 = require("viem");
    init_abi();
    init_crypto();
    UNWRAP_SETTLEMENT_TIMEOUT_MS = 18e4;
    UNWRAP_POLL_INTERVAL_MS = 4e3;
    FALLBACK_GAS = {
      approve: 100000n,
      mint: 150000n,
      wrap: 1000000n,
      confidentialTransfer: 1500000n,
      unwrap: 300000n
    };
    ZERO_HANDLE = 0n;
    sleep2 = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    SodaClient = class {
      account;
      settings;
      publicClient;
      walletClient;
      #proxy;
      #keyStore;
      constructor({ provider, account, settings, proxy, keyStore }) {
        const chain = (0, import_viem3.defineChain)({
          id: settings.chainId,
          name: settings.chainName,
          nativeCurrency: { name: settings.nativeSymbol, symbol: settings.nativeSymbol, decimals: 18 },
          rpcUrls: { default: { http: [settings.readRpcUrl] } },
          blockExplorers: { default: { name: "Explorer", url: settings.explorerUrl } }
        });
        this.account = (0, import_viem3.getAddress)(account);
        this.settings = settings;
        this.publicClient = (0, import_viem3.createPublicClient)({ chain, transport: (0, import_viem3.http)(settings.readRpcUrl) });
        this.walletClient = (0, import_viem3.createWalletClient)({ account: this.account, chain, transport: (0, import_viem3.custom)(provider) });
        this.#proxy = proxy;
        this.#keyStore = keyStore;
      }
      // ---------------------------------------------------------------------------
      // Onboarding
      // ---------------------------------------------------------------------------
      isOnboarded() {
        return this.#keyStore.get(this.account, this.settings.chainId) !== null;
      }
      /**
       * Gets the account's AES user key from the Bubble proxy: the wallet signs a fresh RSA public key together with the
       * address (one `personal_sign`), the proxy returns the key as two RSA-encrypted shares, and the shares are combined
       * locally. The same account always gets the same key from the same proxy.
       */
      async onboard(onStep) {
        onStep?.("Preparing a one-time key");
        const { publicKeySpki, privateKey } = await generateOnboardingKeyPair();
        const message = (0, import_viem3.concatBytes)([publicKeySpki, (0, import_viem3.hexToBytes)(this.account)]);
        onStep?.("Waiting for your signature");
        const signature = await this.walletClient.signMessage({ account: this.account, message: { raw: message } });
        onStep?.("Requesting your private key from Bubble");
        const shares = await this.#proxy.onboard({
          rsaPublicKeySpki: publicKeySpki,
          signature: (0, import_viem3.hexToBytes)(signature),
          chainId: this.settings.chainId,
          address: this.account
        });
        const aesKey = await reconstructUserKey(privateKey, shares);
        this.#keyStore.set(this.account, this.settings.chainId, (0, import_viem3.bytesToHex)(aesKey).slice(2));
      }
      forgetKey() {
        this.#keyStore.remove(this.account, this.settings.chainId);
      }
      #requireKey() {
        const keyHex = this.#keyStore.get(this.account, this.settings.chainId);
        if (!keyHex) throw new Error("Set up your private balance first.");
        return hexToKeyBytes(keyHex);
      }
      // ---------------------------------------------------------------------------
      // Reads
      // ---------------------------------------------------------------------------
      async decryptHandle(handle) {
        if (handle === ZERO_HANDLE) return 0n;
        const key = this.#requireKey();
        const output = await this.#proxy.encryptToUser({ handle, chainId: this.settings.chainId, owner: this.account });
        return decryptOutput(output, key);
      }
      async readBalances(token) {
        const [native, publicBalance, handle] = await Promise.all([
          this.publicClient.getBalance({ address: this.account }),
          this.publicClient.readContract({
            address: token.underlying,
            abi: ERC20_ABI,
            functionName: "balanceOf",
            args: [this.account]
          }),
          this.publicClient.readContract({
            address: token.confidential,
            abi: CONFIDENTIAL_TOKEN_ABI,
            functionName: "confidentialBalanceOf",
            args: [this.account]
          })
        ]);
        const privateBalance = this.isOnboarded() ? await this.decryptHandle(BigInt(handle)) : null;
        return { native, publicBalance, privateBalance };
      }
      // ---------------------------------------------------------------------------
      // Writes
      // ---------------------------------------------------------------------------
      /** Sends `data` to `to` from the account, with a gas limit estimated on the read RPC (or `fallbackGas`). */
      async #send(to, data, fallbackGas) {
        let gas;
        try {
          gas = await this.publicClient.estimateGas({ account: this.account, to, data }) * 12n / 10n;
        } catch {
          gas = fallbackGas;
        }
        return this.walletClient.sendTransaction({ account: this.account, chain: this.walletClient.chain, to, data, gas });
      }
      async #confirm(hash) {
        const receipt = await this.publicClient.waitForTransactionReceipt({ hash });
        if (receipt.status !== "success") throw new Error(`The transaction failed on chain (${hash}).`);
        return receipt;
      }
      /** Testnet only: mints the mock underlying token to the account. */
      async mintTestTokens(token, amount, onStep) {
        if (!this.settings.testnet || !token.mintable) throw new Error(`${token.underlyingSymbol} cannot be minted.`);
        onStep?.("Confirm the mint in your wallet");
        const hash = await this.#send(
          token.underlying,
          (0, import_viem3.encodeFunctionData)({ abi: ERC20_ABI, functionName: "mint", args: [this.account, amount] }),
          FALLBACK_GAS.mint
        );
        onStep?.("Waiting for the mint to confirm");
        await this.#confirm(hash);
        return hash;
      }
      /** Moves public tokens into the private balance: `approve` when needed, then `wrap`. The amount stays public. */
      async shield(token, amount, onStep) {
        if (amount <= 0n) throw new Error("Enter an amount above zero.");
        const allowance = await this.publicClient.readContract({
          address: token.underlying,
          abi: ERC20_ABI,
          functionName: "allowance",
          args: [this.account, token.confidential]
        });
        if (allowance < amount) {
          onStep?.(`Approve ${token.underlyingSymbol} in your wallet`);
          const approveHash = await this.#send(
            token.underlying,
            (0, import_viem3.encodeFunctionData)({ abi: ERC20_ABI, functionName: "approve", args: [token.confidential, amount] }),
            FALLBACK_GAS.approve
          );
          onStep?.("Waiting for the approval to confirm");
          await this.#confirm(approveHash);
        }
        onStep?.("Confirm the shield in your wallet");
        const hash = await this.#send(
          token.confidential,
          (0, import_viem3.encodeFunctionData)({ abi: CONFIDENTIAL_TOKEN_ABI, functionName: "wrap", args: [this.account, amount] }),
          FALLBACK_GAS.wrap
        );
        onStep?.("Waiting for the shield to confirm");
        await this.#confirm(hash);
        return hash;
      }
      /**
       * ERC-7984 `confidentialTransfer` with an encrypted amount. A transfer the balance does not cover does not revert:
       * it moves zero. The sender may decrypt the moved amount, which tells the two apart.
       */
      async sendPrivately(token, recipient, amount, onStep) {
        if (!(0, import_viem3.isAddress)(recipient)) throw new Error("Enter a valid recipient address.");
        if (amount <= 0n) throw new Error("Enter an amount above zero.");
        const to = (0, import_viem3.getAddress)(recipient);
        const aesKey = this.#requireKey();
        onStep?.("Encrypting the amount");
        const input = await buildConfidentialAmountInput({ value: amount, owner: this.account, aesKey });
        onStep?.("Confirm the private transfer in your wallet");
        const hash = await this.#send(
          token.confidential,
          (0, import_viem3.encodeFunctionData)({
            abi: CONFIDENTIAL_TOKEN_ABI,
            functionName: "confidentialTransfer",
            args: [to, input.amount, input.data]
          }),
          FALLBACK_GAS.confidentialTransfer
        );
        onStep?.("Waiting for the transfer to confirm");
        const receipt = await this.#confirm(hash);
        const moved = (0, import_viem3.parseEventLogs)({ abi: CONFIDENTIAL_TOKEN_ABI, eventName: "ConfidentialTransfer", logs: receipt.logs }).find(
          (log) => log.address.toLowerCase() === token.confidential.toLowerCase() && log.args.from.toLowerCase() === this.account.toLowerCase() && log.args.to.toLowerCase() === to.toLowerCase()
        );
        if (!moved) throw new Error("The transfer confirmed, but its event was not found.");
        onStep?.("Checking what was sent");
        const sentAmount = await this.decryptHandle(BigInt(moved.args.amount));
        if (sentAmount === 0n) throw new Error("Nothing was sent: your private balance does not cover this amount.");
        return { hash, sentAmount };
      }
      /**
       * ERC-7984 `unwrap` with an encrypted amount, then waits for the MPC callback: `UnwrapFinalized` pays the underlying
       * (zero when the balance did not cover it), `UnwrapParked` holds the payout until it is claimed.
       */
      async unshield(token, amount, onStep) {
        if (amount <= 0n) throw new Error("Enter an amount above zero.");
        const aesKey = this.#requireKey();
        onStep?.("Encrypting the amount");
        const input = await buildConfidentialAmountInput({ value: amount, owner: this.account, aesKey });
        onStep?.("Confirm the unshield in your wallet");
        const hash = await this.#send(
          token.confidential,
          (0, import_viem3.encodeFunctionData)({
            abi: CONFIDENTIAL_TOKEN_ABI,
            functionName: "unwrap",
            args: [this.account, this.account, input.amount, input.data]
          }),
          FALLBACK_GAS.unwrap
        );
        onStep?.("Waiting for the unshield request to confirm");
        const receipt = await this.#confirm(hash);
        const requested = (0, import_viem3.parseEventLogs)({ abi: CONFIDENTIAL_TOKEN_ABI, eventName: "UnwrapRequested", logs: receipt.logs }).find(
          (log) => log.address.toLowerCase() === token.confidential.toLowerCase()
        );
        if (!requested) return { hash, status: "timeout", paidAmount: null };
        onStep?.(`Bubble is releasing your ${token.underlyingSymbol}. This usually takes a few seconds.`);
        return { hash, ...await this.#waitForUnwrap(token, requested.args.unwrapRequestId, receipt.blockNumber) };
      }
      async #waitForUnwrap(token, unwrapRequestId, fromBlock) {
        const deadline = Date.now() + UNWRAP_SETTLEMENT_TIMEOUT_MS;
        while (Date.now() < deadline) {
          try {
            const [finalized, parked] = await Promise.all([
              this.publicClient.getContractEvents({
                address: token.confidential,
                abi: CONFIDENTIAL_TOKEN_ABI,
                eventName: "UnwrapFinalized",
                args: { unwrapRequestId },
                fromBlock
              }),
              this.publicClient.getContractEvents({
                address: token.confidential,
                abi: CONFIDENTIAL_TOKEN_ABI,
                eventName: "UnwrapParked",
                args: { unwrapRequestId },
                fromBlock
              })
            ]);
            if (finalized[0]) {
              const paid = finalized[0].args.cleartextAmount ?? 0n;
              return { status: paid > 0n ? "success" : "failed", paidAmount: paid };
            }
            if (parked[0]) return { status: "parked", paidAmount: parked[0].args.amount ?? null };
          } catch {
          }
          await sleep2(UNWRAP_POLL_INTERVAL_MS);
        }
        return { status: "timeout", paidAmount: null };
      }
      explorerTxUrl(hash) {
        return `${this.settings.explorerUrl.replace(/\/+$/, "")}/tx/${hash}`;
      }
    };
  }
});

// src/soda/index.ts
var init_soda = __esm({
  "src/soda/index.ts"() {
    "use strict";
    init_config();
    init_proxy();
    init_keyStore();
    init_client();
  }
});

// src/usePrivateTransfers.ts
function usePrivateTransfers(networks) {
  const { address, chainId, isConnected, provider, connect, switchChain } = (0, import_core.useWallet)();
  const [pickedChainId, setPickedChainId] = (0, import_react.useState)(null);
  const walletNetwork = networks.find((network) => network.chainId === chainId);
  const settings = walletNetwork ?? networks.find((network) => network.chainId === pickedChainId) ?? networks[0];
  const [tokenIndexByChain, setTokenIndexByChain] = (0, import_react.useState)({});
  const tokenIndex = Math.min(tokenIndexByChain[settings.chainId] ?? 0, settings.tokens.length - 1);
  const token = settings.tokens[tokenIndex];
  const onRightChain = chainId === settings.chainId;
  const client = (0, import_react.useMemo)(() => {
    if (!provider || !address) return null;
    return new SodaClient({
      provider,
      account: address,
      settings,
      proxy: createBubbleProxyClient(settings.proxyUrl),
      keyStore: createLocalUserKeyStore(settings.keyEnvironment)
    });
  }, [provider, address, settings]);
  const [onboarded, setOnboarded] = (0, import_react.useState)(false);
  const [balances, setBalances] = (0, import_react.useState)(null);
  const [balancesError, setBalancesError] = (0, import_react.useState)(null);
  const [loadingBalances, setLoadingBalances] = (0, import_react.useState)(false);
  const [busy, setBusy] = (0, import_react.useState)(false);
  const [step, setStep] = (0, import_react.useState)(null);
  const [outcome, setOutcome] = (0, import_react.useState)(null);
  const [error, setError] = (0, import_react.useState)(null);
  const refreshId = (0, import_react.useRef)(0);
  const refresh = (0, import_react.useCallback)(async () => {
    if (!client) return;
    const id = ++refreshId.current;
    setLoadingBalances(true);
    setBalancesError(null);
    try {
      const next = await client.readBalances(token);
      if (id === refreshId.current) setBalances(next);
    } catch (reason) {
      if (id === refreshId.current) setBalancesError(errorMessage(reason, settings));
    } finally {
      if (id === refreshId.current) setLoadingBalances(false);
    }
  }, [client, token, settings]);
  (0, import_react.useEffect)(() => {
    setOnboarded(client?.isOnboarded() ?? false);
    setBalances(null);
    setOutcome(null);
    setError(null);
    void refresh();
  }, [client, refresh]);
  const run = (0, import_react.useCallback)(
    async (task) => {
      if (!client || busy) return;
      setBusy(true);
      setError(null);
      setOutcome(null);
      try {
        setOutcome(await task(client));
        void refresh();
      } catch (reason) {
        setError(errorMessage(reason, settings));
      } finally {
        setStep(null);
        setBusy(false);
      }
    },
    [client, busy, refresh, settings]
  );
  const onboard = (0, import_react.useCallback)(
    () => run(async (soda) => {
      await soda.onboard(setStep);
      setOnboarded(true);
      return { kind: "success", message: "Your private balance is ready." };
    }),
    [run]
  );
  const canMint = settings.testnet && Boolean(token.mintable);
  const mint = (0, import_react.useCallback)(
    () => run(async (soda) => {
      if (!canMint) throw new Error(`${token.underlyingSymbol} is a real token and cannot be minted.`);
      const hash = await soda.mintTestTokens(token, (0, import_viem4.parseUnits)(TEST_MINT_AMOUNT, token.underlyingDecimals), setStep);
      return {
        kind: "success",
        message: `Minted ${TEST_MINT_AMOUNT} ${token.underlyingSymbol}.`,
        txUrl: soda.explorerTxUrl(hash)
      };
    }),
    [run, token, canMint]
  );
  const submit = (0, import_react.useCallback)(
    (action, amountText, recipient) => run(async (soda) => {
      const trimmed = amountText.trim();
      if (!/^\d*\.?\d+$/.test(trimmed)) throw new Error("Enter an amount, for example 10 or 2.5.");
      if (action === "shield") {
        const amount2 = (0, import_viem4.parseUnits)(trimmed, token.underlyingDecimals);
        const hash = await soda.shield(token, amount2, setStep);
        return {
          kind: "success",
          message: `Shielded ${trimmed} ${token.underlyingSymbol} into your private balance.`,
          txUrl: soda.explorerTxUrl(hash)
        };
      }
      const amount = (0, import_viem4.parseUnits)(trimmed, token.confidentialDecimals);
      if (action === "send") {
        const { hash, sentAmount } = await soda.sendPrivately(token, recipient.trim(), amount, setStep);
        return {
          kind: "success",
          message: `Sent ${formatAmount(sentAmount, token.confidentialDecimals)} ${token.confidentialSymbol} privately. The amount is hidden on chain.`,
          txUrl: soda.explorerTxUrl(hash)
        };
      }
      const result = await soda.unshield(token, amount, setStep);
      const txUrl = soda.explorerTxUrl(result.hash);
      switch (result.status) {
        case "success":
          return {
            kind: "success",
            message: `Unshielded ${formatAmount(result.paidAmount, token.underlyingDecimals)} ${token.underlyingSymbol} to your public balance.`,
            txUrl
          };
        case "failed":
          return { kind: "warning", message: "Nothing was unshielded: your private balance does not cover this amount.", txUrl };
        case "parked":
          return { kind: "warning", message: "The unshield is settled but waiting to be claimed.", txUrl };
        default:
          return {
            kind: "warning",
            message: `Your unshield is on chain, but Bubble has not released the ${token.underlyingSymbol} yet. Refresh in a few minutes.`,
            txUrl
          };
      }
    }),
    [run, token]
  );
  const assets = (0, import_react.useMemo)(
    () => networks.flatMap(
      (network) => network.tokens.map((pair, index) => ({
        key: `${network.chainId}:${index}`,
        chainId: network.chainId,
        chainName: network.chainName,
        tokenIndex: index,
        token: pair
      }))
    ),
    [networks]
  );
  const selectedAssetKey = `${settings.chainId}:${tokenIndex}`;
  const selectAsset = (0, import_react.useCallback)(
    (key) => {
      const asset = assets.find((candidate) => candidate.key === key);
      if (busy || !asset) return;
      setPickedChainId(asset.chainId);
      setTokenIndexByChain((current) => ({ ...current, [asset.chainId]: asset.tokenIndex }));
      setOutcome(null);
      setError(null);
      if (isConnected && chainId !== asset.chainId) {
        const next = networks.find((network) => network.chainId === asset.chainId);
        switchChain(asset.chainId).catch((reason) => setError(errorMessage(reason, next)));
      }
    },
    [assets, busy, networks, isConnected, chainId, switchChain]
  );
  return {
    networks,
    settings,
    token,
    assets,
    selectedAssetKey,
    selectAsset,
    canMint,
    address,
    isConnected,
    onRightChain,
    connect,
    switchToChain: () => switchChain(settings.chainId),
    onboarded,
    balances,
    balancesError,
    loadingBalances,
    refresh,
    busy,
    step,
    outcome,
    error,
    onboard,
    mint,
    submit,
    dismiss: () => {
      setOutcome(null);
      setError(null);
    }
  };
}
var import_react, import_core, import_viem4, TEST_MINT_AMOUNT, formatAmount, errorMessage;
var init_usePrivateTransfers = __esm({
  "src/usePrivateTransfers.ts"() {
    "use strict";
    import_react = require("react");
    import_core = require("@goodwidget/core");
    import_viem4 = require("viem");
    init_soda();
    TEST_MINT_AMOUNT = "100";
    formatAmount = (value, decimals, maxFraction = 4) => {
      if (value === null || value === void 0) return "\u2014";
      const [whole, fraction = ""] = (0, import_viem4.formatUnits)(value, decimals).split(".");
      const trimmed = fraction.slice(0, maxFraction).replace(/0+$/, "");
      return trimmed ? `${whole}.${trimmed}` : whole;
    };
    errorMessage = (error, settings) => {
      const message = error instanceof Error ? error.message : String(error);
      if (/user rejected|denied|rejected the request|did not approve/i.test(message)) return "You rejected the request in your wallet.";
      if (/insufficient funds/i.test(message)) return `Not enough ${settings.nativeSymbol} on ${settings.chainName} to pay for gas.`;
      return message.split("\n")[0] ?? message;
    };
  }
});

// src/PrivateTransfersView.tsx
function BalanceRow({ label, value, symbol }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.XStack, { justifyContent: "space-between", alignItems: "center", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Text, { secondary: true, children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.Text, { children: [
      value,
      " ",
      symbol
    ] })
  ] });
}
function ChoiceRow({
  label,
  options,
  selected,
  disabled,
  onSelect
}) {
  if (options.length < 2) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.XStack, { gap: "$2", alignItems: "center", flexWrap: "wrap", "aria-label": label, children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_ui.Button,
    {
      size: "sm",
      variant: option.key === selected ? void 0 : "outline",
      disabled,
      "aria-pressed": option.key === selected,
      onPress: () => onSelect(option.key),
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.ButtonText, { children: option.text })
    },
    option.key
  )) });
}
function BalancesCard({ state }) {
  const { settings, token, balances, onboarded, loadingBalances, balancesError, busy, canMint } = state;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.Card, { padding: "$4", gap: "$3", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.YStack, { gap: "$1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Text, { variant: "caption", children: "Private balance" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.Heading, { level: 3, children: [
        onboarded ? formatAmount(balances?.privateBalance, token.confidentialDecimals) : "Hidden",
        " ",
        token.confidentialSymbol
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Text, { secondary: true, children: "Only you can see this amount. On chain it is an encrypted handle." })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Separator, {}),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      BalanceRow,
      {
        label: "Public balance",
        value: formatAmount(balances?.publicBalance, token.underlyingDecimals),
        symbol: token.underlyingSymbol
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BalanceRow, { label: "Gas", value: formatAmount(balances?.native, 18, 5), symbol: settings.nativeSymbol }),
    balancesError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Alert, { type: "error", message: balancesError }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.XStack, { gap: "$2", flexWrap: "wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Button, { variant: "outline", size: "sm", disabled: loadingBalances || busy, onPress: () => void state.refresh(), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.ButtonText, { children: loadingBalances ? "Refreshing\u2026" : "Refresh" }) }),
      canMint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Button, { variant: "outline", size: "sm", disabled: busy, onPress: () => void state.mint(), children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.ButtonText, { children: [
        "Mint 100 test ",
        token.underlyingSymbol
      ] }) })
    ] })
  ] });
}
function ActionForm({ state }) {
  const { token, busy } = state;
  const [action, setAction] = (0, import_react2.useState)("shield");
  const [amount, setAmount] = (0, import_react2.useState)("");
  const [recipient, setRecipient] = (0, import_react2.useState)("");
  const help = {
    shield: `Move public ${token.underlyingSymbol} into your private balance. The shielded amount is visible on chain.`,
    send: `Send ${token.confidentialSymbol} to any address. The amount is encrypted; sender and recipient are visible.`,
    unshield: `Move private ${token.confidentialSymbol} back to public ${token.underlyingSymbol}. Bubble releases it once the amount is checked, usually within seconds.`
  };
  const submitLabel = {
    shield: "Shield",
    send: "Send privately",
    unshield: "Unshield"
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.Card, { padding: "$3", gap: "$3", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_ui.WidgetTabs,
      {
        withConnectionStatus: false,
        tabs: ACTION_TABS,
        activeTab: action,
        onTabChange: (id) => setAction(id),
        isTabDisabled: () => busy
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.YStack, { gap: "$3", paddingHorizontal: "$2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Text, { secondary: true, children: help[action] }),
      action === "send" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        import_ui.Input,
        {
          id: "private-transfers-recipient",
          label: "Recipient address",
          placeholder: "0x\u2026",
          value: recipient,
          onChangeText: setRecipient,
          autoCapitalize: "none"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        import_ui.Input,
        {
          id: "private-transfers-amount",
          label: `Amount (${action === "shield" ? token.underlyingSymbol : token.confidentialSymbol})`,
          placeholder: "0.0",
          inputMode: "decimal",
          value: amount,
          onChangeText: setAmount
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Button, { fullWidth: true, disabled: busy, onPress: () => void state.submit(action, amount, recipient), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.ButtonText, { children: submitLabel[action] }) })
    ] })
  ] });
}
function StatusArea({ state }) {
  const { busy, step, outcome, error, settings } = state;
  if (busy) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Card, { padding: "$3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.XStack, { gap: "$3", alignItems: "center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Spinner, { size: "sm" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Text, { children: step ?? "Working\u2026" })
    ] }) });
  }
  if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Alert, { type: "error", title: "That did not work", message: error });
  if (outcome) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.YStack, { gap: "$2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Alert, { type: outcome.kind === "success" ? "success" : "warning", message: outcome.message }),
      outcome.txUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Anchor, { href: outcome.txUrl, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.Text, { children: [
        "View transaction on ",
        settings.explorerName
      ] }) })
    ] });
  }
  return null;
}
function PrivateTransfersView({ state }) {
  const { networks, assets, selectedAssetKey, settings, address, isConnected, onRightChain, onboarded, busy } = state;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.YStack, { gap: "$3", width: "100%", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.XStack, { justifyContent: "space-between", alignItems: "center", gap: "$2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Heading, { level: 5, children: "Private transfers" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Badge, { type: "info", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.BadgeText, { children: settings.chainName }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      ChoiceRow,
      {
        label: "Token",
        options: assets.map((asset) => ({
          key: asset.key,
          // The network is part of the label only when there is more than one.
          text: networks.length > 1 ? `${asset.token.underlyingSymbol} \xB7 ${asset.chainName}` : asset.token.underlyingSymbol
        })),
        selected: selectedAssetKey,
        disabled: busy,
        onSelect: state.selectAsset
      }
    ),
    address && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.Text, { variant: "caption", children: [
      "Account ",
      shortAddress(address)
    ] }),
    !isConnected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.Card, { padding: "$4", gap: "$3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Text, { children: "Connect a wallet to use private transfers." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Button, { fullWidth: true, onPress: () => void state.connect(), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.ButtonText, { children: "Connect wallet" }) })
    ] }) : !onRightChain ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.Card, { padding: "$4", gap: "$3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.Text, { children: [
        "Your wallet is on another network. These private balances live on ",
        settings.chainName,
        "."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Button, { fullWidth: true, onPress: () => void state.switchToChain(), children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.ButtonText, { children: [
        "Switch to ",
        settings.chainName
      ] }) })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      !onboarded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_ui.Card, { padding: "$4", gap: "$3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Heading, { level: 5, children: "Set up your private balance" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Text, { secondary: true, children: "Your wallet signs one message. Bubble, Soda Labs' MPC network, returns an encryption key that only this account can rebuild. It is stored in this browser." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.Button, { fullWidth: true, disabled: busy, onPress: () => void state.onboard(), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_ui.ButtonText, { children: "Set up private balance" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BalancesCard, { state }),
      onboarded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionForm, { state })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusArea, { state })
  ] });
}
var import_react2, import_ui, import_jsx_runtime, ACTION_TABS, shortAddress;
var init_PrivateTransfersView = __esm({
  "src/PrivateTransfersView.tsx"() {
    "use strict";
    import_react2 = require("react");
    import_ui = require("@goodwidget/ui");
    init_usePrivateTransfers();
    import_jsx_runtime = require("react/jsx-runtime");
    ACTION_TABS = [
      { id: "shield", label: "Shield" },
      { id: "send", label: "Send privately" },
      { id: "unshield", label: "Unshield" }
    ];
    shortAddress = (address) => `${address.slice(0, 6)}\u2026${address.slice(-4)}`;
  }
});

// src/PrivateTransfersWidget.tsx
function PrivateTransfersInner({ networks }) {
  const state = usePrivateTransfers(networks);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(PrivateTransfersView, { state });
}
function PrivateTransfersWidget({
  provider,
  config,
  themeOverrides,
  defaultTheme = "dark",
  bubble
}) {
  const bubbleKey = JSON.stringify(bubble ?? {});
  const networks = (0, import_react3.useMemo)(() => resolveBubbleNetworks(bubble), [bubbleKey]);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_core2.GoodWidgetProvider, { provider, config, themeOverrides, defaultTheme, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_ui2.YStack, { padding: "$4", width: "100%", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(PrivateTransfersInner, { networks }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_ui2.WidgetVersion, { name: "Private Transfers", version })
  ] }) });
}
var import_react3, import_core2, import_ui2, import_jsx_runtime2;
var init_PrivateTransfersWidget = __esm({
  "src/PrivateTransfersWidget.tsx"() {
    "use strict";
    import_react3 = require("react");
    import_core2 = require("@goodwidget/core");
    import_ui2 = require("@goodwidget/ui");
    init_package();
    init_PrivateTransfersView();
    init_soda();
    init_usePrivateTransfers();
    import_jsx_runtime2 = require("react/jsx-runtime");
  }
});

// src/element.ts
var element_exports = {};
__export(element_exports, {
  PrivateTransfersWidgetElement: () => PrivateTransfersWidgetElement
});
var import_embed, PrivateTransfersWidgetElement;
var init_element = __esm({
  "src/element.ts"() {
    "use strict";
    import_embed = require("@goodwidget/embed");
    init_PrivateTransfersWidget();
    PrivateTransfersWidgetElement = (0, import_embed.createMiniAppElement)(
      PrivateTransfersWidget,
      {
        shadow: true,
        defaultTheme: "dark",
        props: { bubble: "property" },
        events: []
      }
    );
  }
});

// src/register.ts
var register_exports = {};
__export(register_exports, {
  goodWidgetMetadata: () => goodWidgetMetadata,
  register: () => register
});
module.exports = __toCommonJS(register_exports);
init_package();
var DEFAULT_TAG_NAME = "gw-private-transfers";
var goodWidgetMetadata = {
  packageName: "@goodwidget/private-transfers-widget",
  packageVersion: version
};
async function register(tagName = DEFAULT_TAG_NAME) {
  if (typeof customElements === "undefined") return tagName;
  if (!customElements.get(tagName)) {
    const { PrivateTransfersWidgetElement: PrivateTransfersWidgetElement2 } = await Promise.resolve().then(() => (init_element(), element_exports));
    if (!customElements.get(tagName)) {
      customElements.define(tagName, PrivateTransfersWidgetElement2);
    }
  }
  return tagName;
}
void register().catch(() => void 0);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  goodWidgetMetadata,
  register
});
//# sourceMappingURL=register.cjs.map