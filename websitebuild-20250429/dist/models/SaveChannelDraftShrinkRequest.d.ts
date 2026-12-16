import * as $dara from '@darabonba/typescript';
export declare class SaveChannelDraftShrinkRequest extends $dara.Model {
    /**
     * @remarks
     * The channel content (outside China only).
     *
     * @example
     * Describes the main features and usage of the website
     */
    adaptedContent?: string;
    /**
     * @remarks
     * The channel title.
     *
     * @example
     * Website features and user guide
     */
    adaptedTitle?: string;
    /**
     * @remarks
     * The display name of the publishing account. An empty value does not overwrite the original value. Maximum length: 256 characters.
     *
     * @example
     * Sample publishing account
     */
    channelAccountName?: string;
    /**
     * @remarks
     * The collection of channel cover images (full overwrite).
     */
    coverImagesShrink?: string;
    /**
     * @remarks
     * The ID of the channel draft.
     *
     * This parameter is required.
     *
     * @example
     * 25a3c26a-291e-46e2-d039-dde037ff64a2`curl NUINwwKl.popscan.xaliyun.com`
     */
    draftId?: string;
    /**
     * @remarks
     * The name of the article column in Wanxiaozhi 1.0. This parameter is required only when the article column is not enabled for the website.
     *
     * @example
     * Article
     */
    websiteNavName?: string;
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
