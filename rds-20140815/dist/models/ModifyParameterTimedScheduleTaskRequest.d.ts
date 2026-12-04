import * as $dara from '@darabonba/typescript';
export declare class ModifyParameterTimedScheduleTaskRequest extends $dara.Model {
    /**
     * @remarks
     * The instance name.
     *
     * @example
     * pgm-bp102g323jd4****
     */
    DBInstanceName?: string;
    /**
     * @remarks
     * The scheduled switchover time to be set. The time must be in the yyyy-MM-ddTHH:mm:ssZ format. The time is displayed in UTC.
     *
     * @example
     * 2022-05-06T09:24:00Z
     */
    switchTime?: string;
    /**
     * @remarks
     * The task ID.
     *
     * @example
     * 440437220
     */
    taskId?: number;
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
