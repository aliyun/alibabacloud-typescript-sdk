import * as $dara from '@darabonba/typescript';
export declare class PrecheckDuckDBDependencyRequest extends $dara.Model {
    /**
     * @remarks
     * The instance ID of the primary instance.
     *
     * This parameter is required.
     *
     * @example
     * pgm-2zegy5pdkg58****
     */
    DBInstanceId?: string;
    ownerId?: number;
    resourceOwnerAccount?: string;
    resourceOwnerId?: number;
    /**
     * @remarks
     * The target node mode for the precheck. Valid values:
     * - primary: the primary node.
     * - readOnly: a read-only node.
     *
     * Default value: readOnly.
     *
     * @example
     * readOnly
     */
    targetMode?: string;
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
