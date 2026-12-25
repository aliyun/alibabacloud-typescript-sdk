import * as $dara from '@darabonba/typescript';
export declare class RetryChannelPublishRequest extends $dara.Model {
    /**
     * @remarks
     * The channel draft ID.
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
     * The ID of the target website corresponding to this website draft.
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
