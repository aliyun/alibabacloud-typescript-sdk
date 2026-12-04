import * as $dara from '@darabonba/typescript';
export declare class DescribeDBInstanceMonitorResponseBody extends $dara.Model {
    /**
     * @remarks
     * The data collection interval for monitoring. Unit: seconds.
     *
     * @example
     * 60
     */
    period?: string;
    /**
     * @remarks
     * The ID of the request.
     *
     * @example
     * 30829FD4-1A84-4C2A-A625-2EADECB95CA3
     */
    requestId?: string;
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
