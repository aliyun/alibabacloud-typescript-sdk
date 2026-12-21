import * as $dara from '@darabonba/typescript';
export declare class DescribeSQLCollectorPolicyResponseBody extends $dara.Model {
    /**
     * @remarks
     * The ID of the request.
     *
     * @example
     * 1AD222E9-E606-4A42-BF6D-8A4442913CEF
     */
    requestId?: string;
    /**
     * @remarks
     * The status of the SQL Explorer (SQL Audit) feature. Valid values:
     * * **Enable**: The feature is enabled.
     * * **Disabled**: The feature is disabled.
     *
     * @example
     * Enable
     */
    SQLCollectorStatus?: string;
    /**
     * @remarks
     * The reserved parameter.
     *
     * @example
     * 0
     */
    storagePeriod?: number;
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
