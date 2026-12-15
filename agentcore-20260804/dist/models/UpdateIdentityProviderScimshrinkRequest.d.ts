import * as $dara from '@darabonba/typescript';
export declare class UpdateIdentityProviderSCIMShrinkRequest extends $dara.Model {
    /**
     * @remarks
     * Specifies the business parameters submitted as described in this operation. The body parameters of public APIs are mapped to backend wrappers by the gateway. Do not mix them with direct backend body wrappers.
     *
     * This parameter is required.
     */
    bodyShrink?: string;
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
