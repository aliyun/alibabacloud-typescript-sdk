import * as $dara from '@darabonba/typescript';
export declare class DescribePGHbaConfigResponseBodyDefaultHbaItemsHbaItem extends $dara.Model {
    address?: string;
    database?: string;
    mask?: string;
    method?: string;
    option?: string;
    priorityId?: number;
    type?: string;
    user?: string;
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
export declare class DescribePGHbaConfigResponseBodyDefaultHbaItems extends $dara.Model {
    hbaItem?: DescribePGHbaConfigResponseBodyDefaultHbaItemsHbaItem[];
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
export declare class DescribePGHbaConfigResponseBodyRunningHbaItemsHbaItem extends $dara.Model {
    address?: string;
    database?: string;
    mask?: string;
    method?: string;
    option?: string;
    priorityId?: number;
    type?: string;
    user?: string;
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
export declare class DescribePGHbaConfigResponseBodyRunningHbaItems extends $dara.Model {
    hbaItem?: DescribePGHbaConfigResponseBodyRunningHbaItemsHbaItem[];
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
export declare class DescribePGHbaConfigResponseBody extends $dara.Model {
    /**
     * @remarks
     * The instance ID.
     *
     * @example
     * rm-bp1****
     */
    DBInstanceId?: string;
    defaultHbaItems?: DescribePGHbaConfigResponseBodyDefaultHbaItems;
    /**
     * @remarks
     * The time when the pg_hba.conf file was last modified.
     *
     * @example
     * 2021-11-25T06:00:40Z
     */
    hbaModifyTime?: string;
    /**
     * @remarks
     * The status of the last modification to the pg_hba.conf file. Valid values:
     *
     * - **success**: The modification succeeded.
     * - **setting**: The modification is in progress.
     * - **failed**: The modification failed.
     *
     * @example
     * success
     */
    lastModifyStatus?: string;
    /**
     * @remarks
     * The reason for the last modification status of the pg_hba.conf file.
     *
     * @example
     * The specified users (testuser) is not exist.
     */
    modifyStatusReason?: string;
    /**
     * @remarks
     * The request ID.
     *
     * @example
     * A147A124-A147-5CCF-9609-B73C028848DF
     */
    requestId?: string;
    runningHbaItems?: DescribePGHbaConfigResponseBodyRunningHbaItems;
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
