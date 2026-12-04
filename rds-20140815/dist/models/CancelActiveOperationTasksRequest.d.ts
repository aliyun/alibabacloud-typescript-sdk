import * as $dara from '@darabonba/typescript';
export declare class CancelActiveOperationTasksRequest extends $dara.Model {
    /**
     * @remarks
     * The IDs of the tasks to be canceled in batches. Separate multiple IDs with commas (,). We recommend that you specify up to 25 IDs at a time.
     *
     * This parameter is required.
     *
     * @example
     * 188****,188****,188****
     */
    ids?: string;
    ownerAccount?: string;
    ownerId?: number;
    resourceOwnerAccount?: string;
    resourceOwnerId?: number;
    securityToken?: string;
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
