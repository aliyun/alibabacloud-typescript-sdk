import * as $dara from '@darabonba/typescript';
export declare class GetAppInstanceRequest extends $dara.Model {
    /**
     * @remarks
     * The business ID.
     *
     * @example
     * WS20250801152639000005
     */
    bizId?: string;
    /**
     * @remarks
     * Optional. Default value: false. If you explicitly set this parameter to true, you must specify BizId. Only the owner of the native instance can apply for a passwordless logon entry to the console.
     */
    includeInstanceLoginUrl?: boolean;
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
