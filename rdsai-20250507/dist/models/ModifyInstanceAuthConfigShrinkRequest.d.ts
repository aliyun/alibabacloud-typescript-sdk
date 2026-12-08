import * as $dara from '@darabonba/typescript';
export declare class ModifyInstanceAuthConfigShrinkRequest extends $dara.Model {
    /**
     * @remarks
     * A reserved parameter.
     *
     * @example
     * ra-branch-123456789012abcd
     */
    branchName?: string;
    /**
     * @remarks
     * The list of authentication configurations.
     */
    configListShrink?: string;
    /**
     * @remarks
     * The instance ID of the AI application.
     *
     * @example
     * ra-supabase-8moov5lxba****
     */
    instanceName?: string;
    /**
     * @remarks
     * The region ID.
     *
     * @example
     * cn-beijing
     */
    regionId?: string;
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
