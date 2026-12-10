import * as $dara from '@darabonba/typescript';
export declare class ListOIDCProvidersRequest extends $dara.Model {
    /**
     * @remarks
     * The marker used to retrieve the remaining results when the response is truncated.
     *
     * @example
     * EXAMPLE
     */
    marker?: string;
    /**
     * @remarks
     * The maximum number of entries to return. If the number of entries exceeds this limit, the response is truncated and the `IsTruncated` parameter is set to `true`.
     *
     * Valid values: 1 to 100. Default value: 100.
     *
     * @example
     * 100
     */
    maxItems?: number;
    static names(): {
        [key: string]: string;
    };
    static types(): {
        [key: string]: any;
    };
    validate(): void;
    constructor(map?: {
        [key: string]: any;
    });
}
