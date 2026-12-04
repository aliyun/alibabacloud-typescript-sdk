import * as $dara from '@darabonba/typescript';
export declare class DescribeDeductionStatisticRequestPeriods extends $dara.Model {
    /**
     * @remarks
     * The base time. The format is YYYY-MM-DD.
     *
     * @example
     * 2024-01-01
     */
    baseTime?: string;
    /**
     * @remarks
     * The unit of the time period. For more information, see the PeriodUnit enum.
     *
     * @example
     * Year
     */
    periodUnit?: string;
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
export declare class DescribeDeductionStatisticRequest extends $dara.Model {
    /**
     * @remarks
     * The end time of the query. The value is a UNIX timestamp in milliseconds.
     *
     * @example
     * 1749176040000
     */
    endTime?: number;
    /**
     * @remarks
     * The list of instance IDs. The value is a JSON array.
     */
    instanceIds?: string[];
    /**
     * @remarks
     * The list of time periods. The value is a JSON array, and each element is a PeriodParam object.
     *
     * **if can be null:**
     * true
     */
    periods?: DescribeDeductionStatisticRequestPeriods[];
    /**
     * @remarks
     * The list of resource types. The value is a JSON array.
     */
    resourceTypes?: string[];
    /**
     * @remarks
     * The start time of the query. The value is a UNIX timestamp in milliseconds.
     *
     * @example
     * 1774022400000
     */
    startTime?: number;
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
