import * as $dara from '@darabonba/typescript';
export declare class AppAiStaff extends $dara.Model {
    /**
     * @remarks
     * The staff ID.
     *
     * @example
     * 370196
     */
    staffId?: string;
    /**
     * @remarks
     * The staff name.
     *
     * @example
     * Website customer service assistant
     */
    staffName?: string;
    /**
     * @remarks
     * The staff type.
     *
     * @example
     * SALE_ASSISTANT
     */
    staffType?: string;
    /**
     * @remarks
     * Valid values: unknown, init, testing, and online.
     *
     * @example
     * online
     */
    status?: string;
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
