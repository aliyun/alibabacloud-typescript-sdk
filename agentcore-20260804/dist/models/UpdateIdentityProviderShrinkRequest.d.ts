import * as $dara from '@darabonba/typescript';
export declare class UpdateIdentityProviderShrinkRequest extends $dara.Model {
    /**
     * @remarks
     * Submit business parameters as described in this operation. The body parameters of public APIs are mapped to the backend wrapper by the gateway. Do not mix them with the backend direct connection body wrapper.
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
