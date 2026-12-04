import * as $dara from '@darabonba/typescript';
export declare class ConfirmNotifyShrinkRequest extends $dara.Model {
    /**
     * @remarks
     * The Alibaba Cloud account ID of the user who confirms the notification. You can also specify **0** to indicate that the notification is automatically confirmed by the system.
     *
     * This parameter is required.
     *
     * @example
     * 0
     */
    confirmor?: number;
    /**
     * @remarks
     * The list of notification IDs.
     *
     * This parameter is required.
     *
     * **if can be null:**
     * false
     */
    notifyIdListShrink?: string;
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
