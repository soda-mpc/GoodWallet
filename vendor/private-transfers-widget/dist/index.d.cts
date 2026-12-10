import * as react_jsx_runtime from 'react/jsx-runtime';
import { EIP1193Provider, GoodWidgetConfig, GoodWidgetThemeOverrides } from '@goodwidget/core';
import { BubbleNetworkInput, BubbleSettings, ConfidentialTokenPair, TokenBalances } from './soda.cjs';
export { ARBITRUM_SEPOLIA_BUBBLE, BUBBLE_PRESETS, BubbleProxyClient, BubbleProxyError, CELO_BUBBLE, SodaClient, SodaClientOptions, StepReporter, UnshieldResult, UserKeyStore, buildConfidentialAmountInput, createBubbleProxyClient, createLocalUserKeyStore, decryptOutput, encryptUint256, resolveBubbleNetworks, resolveBubbleSettings } from './soda.cjs';
import 'viem';

interface PrivateTransfersWidgetProps {
    provider?: EIP1193Provider;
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

export { BubbleNetworkInput, BubbleSettings, ConfidentialTokenPair, type PrivateAction, type PrivateTransfersState, PrivateTransfersWidget, type PrivateTransfersWidgetProps, TokenBalances, usePrivateTransfers };
