// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetRunningJobsRequest extends $dara.Model {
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
  jobOwnerList?: string[];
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
  quotaNicknameList?: string[];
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
      jobOwnerList: 'jobOwnerList',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      quotaNicknameList: 'quotaNicknameList',
      to: 'to',
    };
  }

  static types(): { [key: string]: any } {
    return {
      from: 'number',
      jobOwnerList: { 'type': 'array', 'itemType': 'string' },
      pageNumber: 'number',
      pageSize: 'number',
      quotaNicknameList: { 'type': 'array', 'itemType': 'string' },
      to: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.jobOwnerList)) {
      $dara.Model.validateArray(this.jobOwnerList);
    }
    if(Array.isArray(this.quotaNicknameList)) {
      $dara.Model.validateArray(this.quotaNicknameList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

