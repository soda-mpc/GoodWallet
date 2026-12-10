import {
  version
} from "./chunk-DLJGUPMD.js";
import {
  SodaClient,
  createBubbleProxyClient,
  createLocalUserKeyStore,
  resolveBubbleNetworks
} from "./chunk-FVXUUMVR.js";

// src/usePrivateTransfers.ts
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useWallet } from "@goodwidget/core";
import { formatUnits, parseUnits } from "viem";
var TEST_MINT_AMOUNT = "100";
var formatAmount = (value, decimals, maxFraction = 4) => {
  if (value === null || value === void 0) return "\u2014";
  const [whole, fraction = ""] = formatUnits(value, decimals).split(".");
  const trimmed = fraction.slice(0, maxFraction).replace(/0+$/, "");
  return trimmed ? `${whole}.${trimmed}` : whole;
};
var errorMessage = (error, settings) => {
  const message = error instanceof Error ? error.message : String(error);
  if (/user rejected|denied|rejected the request|did not approve/i.test(message)) return "You rejected the request in your wallet.";
  if (/insufficient funds/i.test(message)) return `Not enough ${settings.nativeSymbol} on ${settings.chainName} to pay for gas.`;
  return message.split("\n")[0] ?? message;
};
function usePrivateTransfers(networks) {
  const { address, chainId, isConnected, provider, connect, switchChain } = useWallet();
  const [pickedChainId, setPickedChainId] = useState(null);
  const walletNetwork = networks.find((network) => network.chainId === chainId);
  const settings = walletNetwork ?? networks.find((network) => network.chainId === pickedChainId) ?? networks[0];
  const [tokenIndexByChain, setTokenIndexByChain] = useState({});
  const tokenIndex = Math.min(tokenIndexByChain[settings.chainId] ?? 0, settings.tokens.length - 1);
  const token = settings.tokens[tokenIndex];
  const onRightChain = chainId === settings.chainId;
  const client = useMemo(() => {
    if (!provider || !address) return null;
    return new SodaClient({
      provider,
      account: address,
      settings,
      proxy: createBubbleProxyClient(settings.proxyUrl),
      keyStore: createLocalUserKeyStore(settings.keyEnvironment)
    });
  }, [provider, address, settings]);
  const [onboarded, setOnboarded] = useState(false);
  const [balances, setBalances] = useState(null);
  const [balancesError, setBalancesError] = useState(null);
  const [loadingBalances, setLoadingBalances] = useState(false);
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState(null);
  const [outcome, setOutcome] = useState(null);
  const [error, setError] = useState(null);
  const refreshId = useRef(0);
  const refresh = useCallback(async () => {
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
  useEffect(() => {
    setOnboarded(client?.isOnboarded() ?? false);
    setBalances(null);
    setOutcome(null);
    setError(null);
    void refresh();
  }, [client, refresh]);
  const run = useCallback(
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
  const onboard = useCallback(
    () => run(async (soda) => {
      await soda.onboard(setStep);
      setOnboarded(true);
      return { kind: "success", message: "Your private balance is ready." };
    }),
    [run]
  );
  const canMint = settings.testnet && Boolean(token.mintable);
  const mint = useCallback(
    () => run(async (soda) => {
      if (!canMint) throw new Error(`${token.underlyingSymbol} is a real token and cannot be minted.`);
      const hash = await soda.mintTestTokens(token, parseUnits(TEST_MINT_AMOUNT, token.underlyingDecimals), setStep);
      return {
        kind: "success",
        message: `Minted ${TEST_MINT_AMOUNT} ${token.underlyingSymbol}.`,
        txUrl: soda.explorerTxUrl(hash)
      };
    }),
    [run, token, canMint]
  );
  const submit = useCallback(
    (action, amountText, recipient) => run(async (soda) => {
      const trimmed = amountText.trim();
      if (!/^\d*\.?\d+$/.test(trimmed)) throw new Error("Enter an amount, for example 10 or 2.5.");
      if (action === "shield") {
        const amount2 = parseUnits(trimmed, token.underlyingDecimals);
        const hash = await soda.shield(token, amount2, setStep);
        return {
          kind: "success",
          message: `Shielded ${trimmed} ${token.underlyingSymbol} into your private balance.`,
          txUrl: soda.explorerTxUrl(hash)
        };
      }
      const amount = parseUnits(trimmed, token.confidentialDecimals);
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
  const assets = useMemo(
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
  const selectAsset = useCallback(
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

// src/PrivateTransfersWidget.tsx
import { useMemo as useMemo2 } from "react";
import { GoodWidgetProvider } from "@goodwidget/core";
import { WidgetVersion, YStack as YStack2 } from "@goodwidget/ui";

// src/PrivateTransfersView.tsx
import { useState as useState2 } from "react";
import {
  Alert,
  Anchor,
  Badge,
  BadgeText,
  Button,
  ButtonText,
  Card,
  Heading,
  Input,
  Separator,
  Spinner,
  Text,
  WidgetTabs,
  XStack,
  YStack
} from "@goodwidget/ui";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
var ACTION_TABS = [
  { id: "shield", label: "Shield" },
  { id: "send", label: "Send privately" },
  { id: "unshield", label: "Unshield" }
];
var shortAddress = (address) => `${address.slice(0, 6)}\u2026${address.slice(-4)}`;
function BalanceRow({ label, value, symbol }) {
  return /* @__PURE__ */ jsxs(XStack, { justifyContent: "space-between", alignItems: "center", children: [
    /* @__PURE__ */ jsx(Text, { secondary: true, children: label }),
    /* @__PURE__ */ jsxs(Text, { children: [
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
  return /* @__PURE__ */ jsx(XStack, { gap: "$2", alignItems: "center", flexWrap: "wrap", "aria-label": label, children: options.map((option) => /* @__PURE__ */ jsx(
    Button,
    {
      size: "sm",
      variant: option.key === selected ? void 0 : "outline",
      disabled,
      "aria-pressed": option.key === selected,
      onPress: () => onSelect(option.key),
      children: /* @__PURE__ */ jsx(ButtonText, { children: option.text })
    },
    option.key
  )) });
}
function BalancesCard({ state }) {
  const { settings, token, balances, onboarded, loadingBalances, balancesError, busy, canMint } = state;
  return /* @__PURE__ */ jsxs(Card, { padding: "$4", gap: "$3", children: [
    /* @__PURE__ */ jsxs(YStack, { gap: "$1", children: [
      /* @__PURE__ */ jsx(Text, { variant: "caption", children: "Private balance" }),
      /* @__PURE__ */ jsxs(Heading, { level: 3, children: [
        onboarded ? formatAmount(balances?.privateBalance, token.confidentialDecimals) : "Hidden",
        " ",
        token.confidentialSymbol
      ] }),
      /* @__PURE__ */ jsx(Text, { secondary: true, children: "Only you can see this amount. On chain it is an encrypted handle." })
    ] }),
    /* @__PURE__ */ jsx(Separator, {}),
    /* @__PURE__ */ jsx(
      BalanceRow,
      {
        label: "Public balance",
        value: formatAmount(balances?.publicBalance, token.underlyingDecimals),
        symbol: token.underlyingSymbol
      }
    ),
    /* @__PURE__ */ jsx(BalanceRow, { label: "Gas", value: formatAmount(balances?.native, 18, 5), symbol: settings.nativeSymbol }),
    balancesError && /* @__PURE__ */ jsx(Alert, { type: "error", message: balancesError }),
    /* @__PURE__ */ jsxs(XStack, { gap: "$2", flexWrap: "wrap", children: [
      /* @__PURE__ */ jsx(Button, { variant: "outline", size: "sm", disabled: loadingBalances || busy, onPress: () => void state.refresh(), children: /* @__PURE__ */ jsx(ButtonText, { children: loadingBalances ? "Refreshing\u2026" : "Refresh" }) }),
      canMint && /* @__PURE__ */ jsx(Button, { variant: "outline", size: "sm", disabled: busy, onPress: () => void state.mint(), children: /* @__PURE__ */ jsxs(ButtonText, { children: [
        "Mint 100 test ",
        token.underlyingSymbol
      ] }) })
    ] })
  ] });
}
function ActionForm({ state }) {
  const { token, busy } = state;
  const [action, setAction] = useState2("shield");
  const [amount, setAmount] = useState2("");
  const [recipient, setRecipient] = useState2("");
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
  return /* @__PURE__ */ jsxs(Card, { padding: "$3", gap: "$3", children: [
    /* @__PURE__ */ jsx(
      WidgetTabs,
      {
        withConnectionStatus: false,
        tabs: ACTION_TABS,
        activeTab: action,
        onTabChange: (id) => setAction(id),
        isTabDisabled: () => busy
      }
    ),
    /* @__PURE__ */ jsxs(YStack, { gap: "$3", paddingHorizontal: "$2", children: [
      /* @__PURE__ */ jsx(Text, { secondary: true, children: help[action] }),
      action === "send" && /* @__PURE__ */ jsx(
        Input,
        {
          id: "private-transfers-recipient",
          label: "Recipient address",
          placeholder: "0x\u2026",
          value: recipient,
          onChangeText: setRecipient,
          autoCapitalize: "none"
        }
      ),
      /* @__PURE__ */ jsx(
        Input,
        {
          id: "private-transfers-amount",
          label: `Amount (${action === "shield" ? token.underlyingSymbol : token.confidentialSymbol})`,
          placeholder: "0.0",
          inputMode: "decimal",
          value: amount,
          onChangeText: setAmount
        }
      ),
      /* @__PURE__ */ jsx(Button, { fullWidth: true, disabled: busy, onPress: () => void state.submit(action, amount, recipient), children: /* @__PURE__ */ jsx(ButtonText, { children: submitLabel[action] }) })
    ] })
  ] });
}
function StatusArea({ state }) {
  const { busy, step, outcome, error, settings } = state;
  if (busy) {
    return /* @__PURE__ */ jsx(Card, { padding: "$3", children: /* @__PURE__ */ jsxs(XStack, { gap: "$3", alignItems: "center", children: [
      /* @__PURE__ */ jsx(Spinner, { size: "sm" }),
      /* @__PURE__ */ jsx(Text, { children: step ?? "Working\u2026" })
    ] }) });
  }
  if (error) return /* @__PURE__ */ jsx(Alert, { type: "error", title: "That did not work", message: error });
  if (outcome) {
    return /* @__PURE__ */ jsxs(YStack, { gap: "$2", children: [
      /* @__PURE__ */ jsx(Alert, { type: outcome.kind === "success" ? "success" : "warning", message: outcome.message }),
      outcome.txUrl && /* @__PURE__ */ jsx(Anchor, { href: outcome.txUrl, children: /* @__PURE__ */ jsxs(Text, { children: [
        "View transaction on ",
        settings.explorerName
      ] }) })
    ] });
  }
  return null;
}
function PrivateTransfersView({ state }) {
  const { networks, assets, selectedAssetKey, settings, address, isConnected, onRightChain, onboarded, busy } = state;
  return /* @__PURE__ */ jsxs(YStack, { gap: "$3", width: "100%", children: [
    /* @__PURE__ */ jsxs(XStack, { justifyContent: "space-between", alignItems: "center", gap: "$2", children: [
      /* @__PURE__ */ jsx(Heading, { level: 5, children: "Private transfers" }),
      /* @__PURE__ */ jsx(Badge, { type: "info", children: /* @__PURE__ */ jsx(BadgeText, { children: settings.chainName }) })
    ] }),
    /* @__PURE__ */ jsx(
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
    address && /* @__PURE__ */ jsxs(Text, { variant: "caption", children: [
      "Account ",
      shortAddress(address)
    ] }),
    !isConnected ? /* @__PURE__ */ jsxs(Card, { padding: "$4", gap: "$3", children: [
      /* @__PURE__ */ jsx(Text, { children: "Connect a wallet to use private transfers." }),
      /* @__PURE__ */ jsx(Button, { fullWidth: true, onPress: () => void state.connect(), children: /* @__PURE__ */ jsx(ButtonText, { children: "Connect wallet" }) })
    ] }) : !onRightChain ? /* @__PURE__ */ jsxs(Card, { padding: "$4", gap: "$3", children: [
      /* @__PURE__ */ jsxs(Text, { children: [
        "Your wallet is on another network. These private balances live on ",
        settings.chainName,
        "."
      ] }),
      /* @__PURE__ */ jsx(Button, { fullWidth: true, onPress: () => void state.switchToChain(), children: /* @__PURE__ */ jsxs(ButtonText, { children: [
        "Switch to ",
        settings.chainName
      ] }) })
    ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      !onboarded && /* @__PURE__ */ jsxs(Card, { padding: "$4", gap: "$3", children: [
        /* @__PURE__ */ jsx(Heading, { level: 5, children: "Set up your private balance" }),
        /* @__PURE__ */ jsx(Text, { secondary: true, children: "Your wallet signs one message. Bubble, Soda Labs' MPC network, returns an encryption key that only this account can rebuild. It is stored in this browser." }),
        /* @__PURE__ */ jsx(Button, { fullWidth: true, disabled: busy, onPress: () => void state.onboard(), children: /* @__PURE__ */ jsx(ButtonText, { children: "Set up private balance" }) })
      ] }),
      /* @__PURE__ */ jsx(BalancesCard, { state }),
      onboarded && /* @__PURE__ */ jsx(ActionForm, { state })
    ] }),
    /* @__PURE__ */ jsx(StatusArea, { state })
  ] });
}

// src/PrivateTransfersWidget.tsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function PrivateTransfersInner({ networks }) {
  const state = usePrivateTransfers(networks);
  return /* @__PURE__ */ jsx2(PrivateTransfersView, { state });
}
function PrivateTransfersWidget({
  provider,
  config,
  themeOverrides,
  defaultTheme = "dark",
  bubble
}) {
  const bubbleKey = JSON.stringify(bubble ?? {});
  const networks = useMemo2(() => resolveBubbleNetworks(bubble), [bubbleKey]);
  return /* @__PURE__ */ jsx2(GoodWidgetProvider, { provider, config, themeOverrides, defaultTheme, children: /* @__PURE__ */ jsxs2(YStack2, { padding: "$4", width: "100%", children: [
    /* @__PURE__ */ jsx2(PrivateTransfersInner, { networks }),
    /* @__PURE__ */ jsx2(WidgetVersion, { name: "Private Transfers", version })
  ] }) });
}

export {
  usePrivateTransfers,
  PrivateTransfersWidget
};
//# sourceMappingURL=chunk-GEAHYOOZ.js.map