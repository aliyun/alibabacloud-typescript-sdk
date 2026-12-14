import * as $dara from '@darabonba/typescript';
export declare class DeleteWorkspaceRequest extends $dara.Model {
    /**
     * @remarks
     * The region ID of the workspace.
     *
     * @example
     * cn-hangzhou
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
