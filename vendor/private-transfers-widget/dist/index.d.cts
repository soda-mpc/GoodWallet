import * as react_jsx_runtime from 'react/jsx-runtime';
import { EIP1193Provider as EIP1193Provider$1, GoodWidgetConfig, GoodWidgetThemeOverrides } from '@goodwidget/core';
import { Address, PublicClient, WalletClient, EIP1193Provider, Hash, Hex } from 'viem';

/** A confidential (ERC-7984) token and the public ERC-20 it wraps. */
interface ConfidentialTokenPair {
    /** ERC-7984 wrapper. */
    confidential: Address;
    confidentialSymbol: string;
    confidentialDecimals: number;
    /** ERC-20 that `wrap` takes and `unwrap` pays out. */
    underlying: Address;
    underlyingSymbol: string;
    underlyingDecimals: number;
    /** Testnet mocks with an open `mint(address,uint256)`. Ignored unless the network is a testnet. */
    mintable?: boolean;
}
interface BubbleSettings {
    chainId: number;
    chainName: string;
    /** Mainnet tokens are real money: the widget never offers test minting on them. */
    testnet: boolean;
    /** Symbol of the gas token, for balances and error messages. */
    nativeSymbol: string;
    explorerUrl: string;
    /** Explorer name for "View transaction on …" links. */
    explorerName: string;
    /** Public RPC for reads (balances, receipts, logs). Signing always goes through the wallet. */
    readRpcUrl: string;
    /**
     * Base URL of the Bubble proxy (`/onboard`, `/encrypt-to-user`). The proxy sends no CORS headers, so a browser host
     * must forward these paths from its own origin and pass that path here.
     */
    proxyUrl: string;
    /**
     * The Bubble environment the AES user key belongs to: the real proxy host. Each environment derives a different key
     * for the same account, so keys are stored per environment.
     */
    keyEnvironment: string;
    tokens: ConfidentialTokenPair[];
}
/** Arbitrum Sepolia testnet: test USDC with an open mint. */
declare const ARBITRUM_SEPOLIA_BUBBLE: BubbleSettings;
/**
 * Celo mainnet (canary, 2026-12-07): G$ and USD₮ wrapped by the ConfidentialERC20WrapperFactory at
 * 0x282340315eEbd60EeB49afa09b46b4CD81989E44. `proxy.bubble.sodalabs.xyz` is the Bubble proxy that serves chain 42220.
 */
declare const CELO_BUBBLE: BubbleSettings;
/** Built-in networks by chain id. A host picks one with `chainId` and overrides only what differs (proxy path, RPC). */
declare const BUBBLE_PRESETS: Readonly<Record<number, BubbleSettings>>;
/** What a host passes for one network: a chain id (default Arbitrum Sepolia) plus any overrides. */
type BubbleNetworkInput = Partial<BubbleSettings>;
/**
 * Fills in one network from its preset. A chain without a preset needs every field. Test minting is dropped on
 * networks that are not testnets, whatever the input says.
 */
declare const resolveBubbleSettings: (input?: BubbleNetworkInput) => BubbleSettings;
/** One network or several (the widget then offers a network switch); duplicates by chain id keep the first. */
declare const resolveBubbleNetworks: (input?: BubbleNetworkInput | BubbleNetworkInput[]) => BubbleSettings[];

declare class BubbleProxyError extends Error {
    readonly status: number;
    constructor(message: string, status: number);
}
interface BubbleProxyClient {
    /** Registers `address` with an RSA public key; returns the two RSA-encrypted shares of the AES user key. */
    onboard(input: {
        rsaPublicKeySpki: Uint8Array;
        signature: Uint8Array;
        chainId: number;
        address: Address;
    }): Promise<Uint8Array>;
    /** Re-encrypts `handle` under `owner`'s AES user key (the owner must have rights on the handle). */
    encryptToUser(input: {
        handle: bigint;
        chainId: number;
        owner: Address;
    }): Promise<Uint8Array>;
}
declare const createBubbleProxyClient: (baseUrl: string, fetchImpl?: typeof fetch) => BubbleProxyClient;

/**
 * Where the AES user key lives between visits.
 *
 * Phase 1 keeps sodawallet's format: plain `localStorage`, keyed by Bubble environment and account
 * (`aesKey_<proxyHost>_<address>_chain_<chainId>`). In GoodWallet this sits on the same origin as the wallet session,
 * so it has the same exposure as that session; encrypting it or re-deriving it per login is a later change.
 */
interface UserKeyStore {
    get(address: string, chainId: number): string | null;
    set(address: string, chainId: number, aesKeyHex: string): void;
    remove(address: string, chainId: number): void;
}
declare const createLocalUserKeyStore: (environment: string) => UserKeyStore;

type StepReporter = (step: string) => void;
interface TokenBalances {
    /** Native gas balance (`settings.nativeSymbol`), in its smallest unit (18 decimals). */
    native: bigint;
    /** Public ERC-20 balance, in underlying units. */
    publicBalance: bigint;
    /** Decrypted private balance, in confidential units; `null` until the account is onboarded. */
    privateBalance: bigint | null;
}
interface UnshieldResult {
    hash: Hash;
    /** `success` paid the underlying; `failed` paid nothing (the balance did not cover it); `parked` awaits a claim. */
    status: 'success' | 'failed' | 'parked' | 'timeout';
    paidAmount: bigint | null;
}
interface SodaClientOptions {
    provider: EIP1193Provider;
    account: Address;
    settings: BubbleSettings;
    proxy: BubbleProxyClient;
    keyStore: UserKeyStore;
}
declare class SodaClient {
    #private;
    readonly account: Address;
    readonly settings: BubbleSettings;
    readonly publicClient: PublicClient;
    readonly walletClient: WalletClient;
    constructor({ provider, account, settings, proxy, keyStore }: SodaClientOptions);
    isOnboarded(): boolean;
    /**
     * Gets the account's AES user key from the Bubble proxy: the wallet signs a fresh RSA public key together with the
     * address (one `personal_sign`), the proxy returns the key as two RSA-encrypted shares, and the shares are combined
     * locally. The same account always gets the same key from the same proxy.
     */
    onboard(onStep?: StepReporter): Promise<void>;
    forgetKey(): void;
    decryptHandle(handle: bigint): Promise<bigint>;
    readBalances(token: ConfidentialTokenPair): Promise<TokenBalances>;
    /** Testnet only: mints the mock underlying token to the account. */
    mintTestTokens(token: ConfidentialTokenPair, amount: bigint, onStep?: StepReporter): Promise<Hash>;
    /** Moves public tokens into the private balance: `approve` when needed, then `wrap`. The amount stays public. */
    shield(token: ConfidentialTokenPair, amount: bigint, onStep?: StepReporter): Promise<Hash>;
    /**
     * ERC-7984 `confidentialTransfer` with an encrypted amount. A transfer the balance does not cover does not revert:
     * it moves zero. The sender may decrypt the moved amount, which tells the two apart.
     */
    sendPrivately(token: ConfidentialTokenPair, recipient: string, amount: bigint, onStep?: StepReporter): Promise<{
        hash: Hash;
        sentAmount: bigint;
    }>;
    /**
     * ERC-7984 `unwrap` with an encrypted amount, then waits for the MPC callback: `UnwrapFinalized` pays the underlying
     * (zero when the balance did not cover it), `UnwrapParked` holds the payout until it is claimed.
     */
    unshield(token: ConfidentialTokenPair, amount: bigint, onStep?: StepReporter): Promise<UnshieldResult>;
    explorerTxUrl(hash: Hash): string;
}

/**
 * Bubble MPC client-side cryptography, on WebCrypto only.
 *
 * Ported from `soda-sdk` (node-forge) as used by sodawallet:
 * - A ciphertext block is `AES-ECB(userKey, r) XOR plaintext`, sent with the random `r`. A 256-bit value is two such
 *   blocks: `[ct_high, r_high, ct_low, r_low]` (64 bytes).
 * - Onboarding uses a 2048-bit RSA-OAEP / SHA-256 key pair; the proxy returns the user key as two RSA-encrypted shares
 *   that XOR to the 16-byte AES user key.
 *
 * WebCrypto has no AES-ECB, but ECB of one block equals the first block of AES-CBC with a zero IV.
 */

/** Encrypts a uint256 as two blocks; returns the two 256-bit words `ciphertextHigh`, `ciphertextLow`. */
declare const encryptUint256: (value: bigint, key: Uint8Array) => Promise<{
    ciphertextHigh: bigint;
    ciphertextLow: bigint;
}>;
/** Decrypts what the proxy returns for a handle: 32 bytes (`ct, r`) or 64 bytes (`ct1, r1, ct2, r2`). */
declare const decryptOutput: (output: Uint8Array, key: Uint8Array) => Promise<bigint>;
/**
 * The encrypted amount for the ERC-7984 `(bytes32 amount, bytes data)` overloads (`confidentialTransfer`, `unwrap`):
 * `data = abi.encode(itUint256)` and `amount = keccak256(data)`. `owner` must be the account that sends the call.
 */
declare const buildConfidentialAmountInput: ({ value, owner, aesKey, }: {
    value: bigint;
    owner: Address;
    aesKey: Uint8Array;
}) => Promise<{
    amount: Hex;
    data: Hex;
}>;

interface PrivateTransfersWidgetProps {
    provider?: EIP1193Provider$1;
    config?: GoodWidgetConfig;
    themeOverrides?: GoodWidgetThemeOverrides;
    defaultTheme?: 'light' | 'dark';
    /**
     * Bubble network settings: one network, or a list (the widget then offers a network switch). Each entry picks a
     * built-in preset by `chainId` (Arbitrum Sepolia when omitted, or Celo `42220`) and overrides what differs, such as
     * `proxyUrl` and `readRpcUrl`.
     */
    bubble?: BubbleNetworkInput | BubbleNetworkInput[];
}
/** Shield, send privately and unshield ERC-7984 tokens through Soda Labs' Bubble MPC network. */
declare function PrivateTransfersWidget({ provider, config, themeOverrides, defaultTheme, bubble, }: PrivateTransfersWidgetProps): react_jsx_runtime.JSX.Element;

type PrivateAction = 'shield' | 'send' | 'unshield';
interface ActionOutcome {
    kind: 'success' | 'warning';
    message: string;
    txUrl?: string;
}
/**
 * State of the widget for one or more Bubble networks. The user picks a token; its network becomes the wallet's chain.
 * The selected network follows the wallet's chain when the wallet is on one of them; otherwise it is the network of the
 * picked token, or the first.
 */
declare function usePrivateTransfers(networks: BubbleSettings[]): {
    networks: BubbleSettings[];
    settings: BubbleSettings;
    token: ConfidentialTokenPair;
    assets: {
        key: string;
        chainId: number;
        chainName: string;
        tokenIndex: number;
        token: ConfidentialTokenPair;
    }[];
    selectedAssetKey: string;
    selectAsset: (key: string) => void;
    canMint: boolean;
    address: string | null;
    isConnected: boolean;
    onRightChain: boolean;
    connect: () => Promise<void>;
    switchToChain: () => Promise<void>;
    onboarded: boolean;
    balances: TokenBalances | null;
    balancesError: string | null;
    loadingBalances: boolean;
    refresh: () => Promise<void>;
    busy: boolean;
    step: string | null;
    outcome: ActionOutcome | null;
    error: string | null;
    onboard: () => Promise<void>;
    mint: () => Promise<void>;
    submit: (action: PrivateAction, amountText: string, recipient: string) => Promise<void>;
    dismiss: () => void;
};
type PrivateTransfersState = ReturnType<typeof usePrivateTransfers>;

export { ARBITRUM_SEPOLIA_BUBBLE, BUBBLE_PRESETS, type BubbleNetworkInput, type BubbleProxyClient, BubbleProxyError, type BubbleSettings, CELO_BUBBLE, type ConfidentialTokenPair, type PrivateAction, type PrivateTransfersState, PrivateTransfersWidget, type PrivateTransfersWidgetProps, SodaClient, type SodaClientOptions, type StepReporter, type TokenBalances, type UnshieldResult, type UserKeyStore, buildConfidentialAmountInput, createBubbleProxyClient, createLocalUserKeyStore, decryptOutput, encryptUint256, resolveBubbleNetworks, resolveBubbleSettings, usePrivateTransfers };
