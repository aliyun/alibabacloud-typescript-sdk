import * as $dara from '@darabonba/typescript';
export declare class ModifyPGHbaConfigResponseBody extends $dara.Model {
    /**
     * @remarks
     * The request ID.
     *
     * @example
     * 458E0781-C46C-55F5-A0E5-1DD284B28A3F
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
