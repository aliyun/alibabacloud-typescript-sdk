import * as $dara from '@darabonba/typescript';
export declare class DisableDBClusterCTableRequest extends $dara.Model {
    /**
     * @remarks
     * The ID of the database cluster.
     *
     * This parameter is required.
     *
     * @example
     * pc-xxx
     */
    DBClusterId?: string;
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
