import * as $dara from '@darabonba/typescript';
export declare class CreateDistributionShrinkRequest extends $dara.Model {
    /**
     * @remarks
     * The article ID.
     *
     * This parameter is required.
     *
     * @example
     * 28733
     */
    articleId?: string;
    /**
     * @remarks
     * The list of selected channels.
     *
     * This parameter is required.
     */
    channelsShrink?: string;
    /**
     * @remarks
     * The target website ID for the current official website distribution. This does not change the ownership of the main draft, session, or plan.
     *
     * @example
     * WS123456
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
