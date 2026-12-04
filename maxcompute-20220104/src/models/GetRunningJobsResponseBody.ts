// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetRunningJobsResponseBodyDataRunningJobInfoList extends $dara.Model {
  /**
   * @remarks
   * The CU snapshot ratio of the job.
   * 
   * @example
   * 0.45
   */
  cuSnapshot?: number;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * 2023050206371544gomgtp3ljcr4
   */
  instanceId?: string;
  /**
   * @remarks
   * The account that submitted the job.
   * 
   * @example
   * ALIYUN$xxx@test.aliyunid.com
   */
  jobOwner?: string;
  /**
   * @remarks
   * The memory snapshot ratio of the job.
   * 
   * @example
   * 0.45
   */
  memorySnapshot?: number;
  /**
   * @remarks
   * The job progress.
   * 
   * @example
   * 0
   */
  progress?: number;
  /**
   * @remarks
   * The MaxCompute project name.
   * 
   * @example
   * project_20221021123044_981b
   */
  project?: string;
  /**
   * @remarks
   * The quota nickname used by the job.
   * 
   * @example
   * my_quota
   */
  quotaNickname?: string;
  /**
   * @remarks
   * The start time of the job.
   * The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1689746864
   */
  runningAtTime?: number;
  /**
   * @remarks
   * The submission time of the job.
   * The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1689746864
   */
  submittedAtTime?: number;
  static names(): { [key: string]: string } {
    return {
      cuSnapshot: 'cuSnapshot',
      instanceId: 'instanceId',
      jobOwner: 'jobOwner',
      memorySnapshot: 'memorySnapshot',
      progress: 'progress',
      project: 'project',
      quotaNickname: 'quotaNickname',
      runningAtTime: 'runningAtTime',
      submittedAtTime: 'submittedAtTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cuSnapshot: 'number',
      instanceId: 'string',
      jobOwner: 'string',
      memorySnapshot: 'number',
      progress: 'number',
      project: 'string',
      quotaNickname: 'string',
      runningAtTime: 'number',
      submittedAtTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetRunningJobsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 2
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The list of running jobs.
   */
  runningJobInfoList?: GetRunningJobsResponseBodyDataRunningJobInfoList[];
  /**
   * @remarks
   * The total number of returned entries.
   * 
   * @example
   * 64
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      runningJobInfoList: 'runningJobInfoList',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      runningJobInfoList: { 'type': 'array', 'itemType': GetRunningJobsResponseBodyDataRunningJobInfoList },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.runningJobInfoList)) {
      $dara.Model.validateArray(this.runningJobInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetRunningJobsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: GetRunningJobsResponseBodyData;
  /**
   * @remarks
   * The business error code or a null value.
   * - If success is false, a business error code is returned.
   *  
   * - If success is true, a null value is returned.
   * 
   * @example
   * success
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * 0A3B1FD2006A24C8D8BE65CDAC028298
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code. If the value is not empty and is not 200, the request failed.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0bc3b4ab16684833172127321e2c25
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetRunningJobsResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

