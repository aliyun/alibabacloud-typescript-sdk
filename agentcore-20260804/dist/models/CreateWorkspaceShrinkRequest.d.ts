import * as $dara from '@darabonba/typescript';
export declare class CreateWorkspaceShrinkRequest extends $dara.Model {
    /**
     * @remarks
     * The request body for creating a workspace.
     */
    bodyShrink?: string;
    /**
     * @remarks
     * The client idempotency token.
     *
     * @example
     * workspace-create-20260805-001
     */
    clientToken?: string;
    /**
     * @remarks
     * The region ID of the workspace.
     *
     * @example
     * cn-hangzhou
     */
    regionId?: string;
    /**
     * @remarks
     * Specifies the resource group to which the workspace belongs when you create the workspace. If this parameter is not specified, the default resource group of the account is used.
     *
     * @example
     * rg-acfm1234567890
     */
    resourceGroupId?: string;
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
