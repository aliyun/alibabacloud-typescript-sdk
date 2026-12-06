import * as $dara from '@darabonba/typescript';
export declare class PublishAppInstanceRequest extends $dara.Model {
    /**
     * @remarks
     * The artifact digest confirmed by the customer.
     *
     * @example
     * sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
     */
    artifactDigest?: string;
    /**
     * @remarks
     * The business ID.
     *
     * @example
     * WD20250821161210000001
     */
    bizId?: string;
    /**
     * @remarks
     * The candidate ID confirmed by the customer.
     *
     * @example
     * cand-123e4567-e89b-42d3-a456-426614174000
     */
    candidateId?: string;
    /**
     * @remarks
     * The deployment channel.
     *
     * @example
     * PC
     */
    deployChannel?: string;
    /**
     * @remarks
     * The publish description.
     *
     * @example
     * CREATE_BY_NLB.nlb-jcvs5sm9l8um84zbfa
     */
    description?: string;
    /**
     * @remarks
     * The extension parameters for audit material revision.
     *
     * @example
     * {}
     */
    ext?: string;
    /**
     * @remarks
     * The idempotency key for confirmation.
     *
     * @example
     * 123e4567-e89b-42d3-a456-426614174000
     */
    idempotencyKey?: string;
    /**
     * @remarks
     * The logical version number.
     *
     * @example
     * 111
     */
    logicalNumber?: number;
    /**
     * @remarks
     * The AppID of the target mini program.
     *
     * @example
     * wx0000000000000000
     */
    platformAppid?: string;
    /**
     * @remarks
     * The plugin declaration hash confirmed by the customer.
     *
     * @example
     * sha256:cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
     */
    pluginDeclarationHash?: string;
    /**
     * @remarks
     * The privacy draft ID confirmed by the customer.
     *
     * @example
     * draft-123e4567-e89b-42d3-a456-426614174000
     */
    privacyDraftId?: string;
    /**
     * @remarks
     * The privacy statement revision confirmed by the customer.
     *
     * @example
     * sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
     */
    privacyRevision?: string;
    /**
     * @remarks
     * The publish number.
     *
     * @example
     * 123
     */
    publishNumber?: string;
    /**
     * @remarks
     * The ID of the target publish order to confirm or cancel. It must be consistent when provided together with an action suffix.
     *
     * @example
     * 10000001
     */
    publishOrderId?: number;
    /**
     * @remarks
     * The upload sequence confirmed by the customer.
     *
     * @example
     * 1
     */
    uploadSequence?: number;
    /**
     * @remarks
     * The action.
     *
     * @example
     * BUILD
     */
    weappAction?: string;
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
