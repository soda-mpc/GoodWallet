declare const goodWidgetMetadata: {
    readonly packageName: "@goodwidget/private-transfers-widget";
    readonly packageVersion: string;
};
declare function register(tagName?: string): Promise<string>;

export { goodWidgetMetadata, register };
