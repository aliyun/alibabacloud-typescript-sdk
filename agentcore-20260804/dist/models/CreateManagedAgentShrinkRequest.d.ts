import * as $dara from '@darabonba/typescript';
export declare class CreateManagedAgentShrinkRequest extends $dara.Model {
    /**
     * @remarks
     * The request body.
     */
    bodyShrink?: string;
    /**
     * @remarks
     * The reserved query parameter. The backend currently does not provide idempotency guarantees such as deduplication based on this identifier or restoring the original submission result.
     *
     * @example
     * client-token-1
     */
    clientToken?: string;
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
