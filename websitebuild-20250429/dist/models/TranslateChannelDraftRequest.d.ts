import * as $dara from '@darabonba/typescript';
export declare class TranslateChannelDraftRequest extends $dara.Model {
    /**
     * @remarks
     * The ID of the channel draft.
     *
     * This parameter is required.
     *
     * @example
     * draft-789
     */
    draftId?: string;
    /**
     * @remarks
     * The expected version of the website draft. Set this parameter to 0 for the first request, and use the most recently retrieved value for subsequent requests.
     *
     * @example
     * 1
     */
    expectedWebsiteDraftVersion?: number;
    /**
     * @remarks
     * The ID of the target website for the current website draft.
     *
     * @example
     * WS20261126000000000001
     */
    websiteId?: string;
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
