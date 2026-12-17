// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListVideoSuperResolutionJobRequest extends $dara.Model {
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1. Do not set this parameter to null. The pagination offset, which is calculated by using the formula (PageNumber - 1) × PageSize, cannot exceed 2147483647.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of jobs to return on each page. Valid values: 1 to 100. Default value: 20. Do not set this parameter to null.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The status of the jobs to query. Valid values: CREATED, EXECUTING, FINISHED, and FAILED. You can specify only one status at a time. The value is case-insensitive and leading or trailing spaces are ignored. If this parameter is omitted or an empty string is passed, jobs in all statuses are queried. The value can be up to 32 characters in length and cannot contain control characters.
   * 
   * @example
   * FINISHED
   */
  status?: string;
  /**
   * @remarks
   * The ID of the team to which the query scope belongs. Only teams under the current account are supported. If this parameter is omitted, the default team is used.
   * 
   * @example
   * 1234567890123456_default
   */
  teamId?: string;
  /**
   * @remarks
   * The optional language for displaying error messages, such as zh-CN and en-US. This parameter only affects the displayed text and does not change the error code or job status.
   * 
   * @example
   * zh-CN
   */
  yikeLang?: string;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      status: 'Status',
      teamId: 'TeamId',
      yikeLang: 'YikeLang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      status: 'string',
      teamId: 'string',
      yikeLang: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

