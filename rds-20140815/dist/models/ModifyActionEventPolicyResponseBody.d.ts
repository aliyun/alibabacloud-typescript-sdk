import * as $dara from '@darabonba/typescript';
export declare class ModifyActionEventPolicyResponseBody extends $dara.Model {
    /**
     * @remarks
     * Indicates whether the event history feature is enabled.
     *
     * @example
     * True
     */
    enableEventLog?: string;
    /**
     * @remarks
     * The ID of the region where the event history feature is enabled or disabled.
     *
     * @example
     * cn-hangzhou
     */
    regionId?: string;
    /**
     * @remarks
     * The request ID.
     *
     * @example
     * BAC0952C-0EB3-4DE7-A567-B83269BFE43F
     */
    requestId?: string;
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
