// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAiGenerationWithSuperResolutionJobRequest extends $dara.Model {
  /**
   * @remarks
   * The upper limit of the creation time, inclusive. Specify the time in the ISO 8601 standard with a time zone. The value cannot be earlier than StartTime.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-12-17T08:00:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1. The pagination offset, which is calculated by using the formula (PageNumber - 1) × PageSize, cannot exceed 2147483647.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of tasks to return on each page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The lower limit of the creation time, inclusive. Specify the time in the ISO 8601 standard with a time zone.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-12-17T00:00:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * Filters tasks by status. You can specify up to four statuses. If you omit this parameter or pass an empty array, tasks of all statuses are queried.
   */
  statuses?: string[];
  /**
   * @remarks
   * The ID of the team that defines the query scope. Only teams under the current account are supported. If you omit this parameter, the default team is used.
   * 
   * @example
   * 1234567890123456_default
   */
  teamId?: string;
  /**
   * @remarks
   * The language for error messages when a request fails. Valid values: zh-CN (Simplified Chinese) and en-US (English). Default value: zh-CN. The ErrorMessage for a failed task is always in English.
   * 
   * @example
   * zh-CN
   */
  yikeLang?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      startTime: 'StartTime',
      statuses: 'Statuses',
      teamId: 'TeamId',
      yikeLang: 'YikeLang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      startTime: 'string',
      statuses: { 'type': 'array', 'itemType': 'string' },
      teamId: 'string',
      yikeLang: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.statuses)) {
      $dara.Model.validateArray(this.statuses);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

