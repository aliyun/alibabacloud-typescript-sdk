// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetRunningJobsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The start time of the query. This time refers to the submission time of the job.
   * 
   * - The time range defined by the **from** and **to** request parameters is a closed interval, which means it includes both the start time and the end time. If the values of **from** and **to** are the same, the interval is invalid and the function returns an empty result.
   * - The value is a UNIX timestamp that represents the number of seconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * This parameter is required.
   * 
   * @example
   * 1683785928
   */
  from?: number;
  /**
   * @remarks
   * The list of job executors.
   */
  jobOwnerListShrink?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page. Default value: 10. Maximum value: 20.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The list of quota nicknames used by the jobs.
   */
  quotaNicknameListShrink?: string;
  /**
   * @remarks
   * The end time of the query. This time refers to the submission time of the job.
   * 
   * - The time range defined by the **from** and **to** request parameters is a closed interval, which means it includes both the start time and the end time. If the values of **from** and **to** are the same, the interval is invalid and the function returns an empty result.
   * - The value is a UNIX timestamp that represents the number of seconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * This parameter is required.
   * 
   * @example
   * 1683612946
   */
  to?: number;
  static names(): { [key: string]: string } {
    return {
      from: 'from',
      jobOwnerListShrink: 'jobOwnerList',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      quotaNicknameListShrink: 'quotaNicknameList',
      to: 'to',
    };
  }

  static types(): { [key: string]: any } {
    return {
      from: 'number',
      jobOwnerListShrink: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      quotaNicknameListShrink: 'string',
      to: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

