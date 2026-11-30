// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListVideoAutoFlipJobResponseBodyJobsResult extends $dara.Model {
  /**
   * @remarks
   * 产物视频的新媒资 ID；作为产物持久标识保存。
   * 
   * This parameter is required.
   */
  mediaId?: string;
  /**
   * @remarks
   * 产物播放/下载签名 URL，每次查询从媒资服务获取。不要持久化；媒资不可用或地址查询失败时为 null，可稍后重查或通过 MediaId 查询。
   */
  mediaUrl?: string;
  static names(): { [key: string]: string } {
    return {
      mediaId: 'MediaId',
      mediaUrl: 'MediaUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mediaId: 'string',
      mediaUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListVideoAutoFlipJobResponseBodyJobs extends $dara.Model {
  /**
   * @remarks
   * 当前任务步骤。
   * 
   * This parameter is required.
   */
  currentStep?: string;
  /**
   * @remarks
   * 仅 FAILED 时有值，可向用户展示，语言由本次查询的 YikeLang 决定。
   */
  displayErrorMessage?: string;
  /**
   * @remarks
   * 仅 FAILED 时有值，为任务错误码；不是请求级错误映射的根 ErrorCode。
   */
  errorCode?: string;
  /**
   * @remarks
   * 仅 FAILED 时有值，任务失败的英文公共描述。
   */
  errorMessage?: string;
  /**
   * @remarks
   * 创建时间，ISO-8601 UTC 字符串。
   * 
   * This parameter is required.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-11-10T09:45:35.068+00:00
   */
  gmtCreateTime?: string;
  /**
   * @remarks
   * 最近修改时间，ISO-8601 UTC 字符串。
   * 
   * This parameter is required.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-11-10T09:47:50.819+00:00
   */
  gmtModifiedTime?: string;
  /**
   * @remarks
   * 任务业务 ID，由提交接口返回。
   * 
   * This parameter is required.
   * 
   * @example
   * vaf_4e1aa349c07c417fa307a8d0792ea6ee
   */
  jobId?: string;
  /**
   * @remarks
   * 提交任务时的源视频媒资 ID。
   * 
   * This parameter is required.
   */
  mediaId?: string;
  /**
   * @remarks
   * 输出视频高度（像素），必填正整数；无默认值。不限于竖屏或 9:16 比例。
   * 
   * This parameter is required.
   */
  outputHeight?: number;
  /**
   * @remarks
   * 输出视频宽度（像素），必填正整数；无默认值。比例和实际处理能力由下游决定。
   * 
   * This parameter is required.
   */
  outputWidth?: number;
  /**
   * @remarks
   * 仅 Status=FINISHED 时有值，其余为 null。
   */
  result?: ListVideoAutoFlipJobResponseBodyJobsResult;
  /**
   * @remarks
   * 仅 FAILED 时有值，true 表示临时性错误；需要重做时换新的 ClientToken 提交，同 token 不复活任务。
   */
  retryable?: boolean;
  /**
   * @remarks
   * 业务任务状态。FINISHED 为成功，FAILED 为失败；查询成功不代表任务已成功。
   * 
   * This parameter is required.
   */
  status?: string;
  /**
   * @remarks
   * 提交时保存的自定义 JSON 字符串，未传为 null。
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      currentStep: 'CurrentStep',
      displayErrorMessage: 'DisplayErrorMessage',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      gmtCreateTime: 'GmtCreateTime',
      gmtModifiedTime: 'GmtModifiedTime',
      jobId: 'JobId',
      mediaId: 'MediaId',
      outputHeight: 'OutputHeight',
      outputWidth: 'OutputWidth',
      result: 'Result',
      retryable: 'Retryable',
      status: 'Status',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentStep: 'string',
      displayErrorMessage: 'string',
      errorCode: 'string',
      errorMessage: 'string',
      gmtCreateTime: 'string',
      gmtModifiedTime: 'string',
      jobId: 'string',
      mediaId: 'string',
      outputHeight: 'number',
      outputWidth: 'number',
      result: ListVideoAutoFlipJobResponseBodyJobsResult,
      retryable: 'boolean',
      status: 'string',
      userData: 'string',
    };
  }

  validate() {
    if(this.result && typeof (this.result as any).validate === 'function') {
      (this.result as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListVideoAutoFlipJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * 当前页任务，按创建时间倒序；无数据返回空数组。
   * 
   * This parameter is required.
   */
  jobs?: ListVideoAutoFlipJobResponseBodyJobs[];
  /**
   * @remarks
   * 本次查询页码。
   * 
   * This parameter is required.
   */
  pageNumber?: number;
  /**
   * @remarks
   * 本次查询每页数量。
   * 
   * This parameter is required.
   */
  pageSize?: number;
  /**
   * @remarks
   * 本次请求 ID，由平台生成并由后端回填。
   * 
   * This parameter is required.
   */
  requestId?: string;
  /**
   * @remarks
   * 成功响应固定为 true
   * 
   * This parameter is required.
   */
  success?: boolean;
  /**
   * @remarks
   * 匹配条件的任务总数。
   * 
   * This parameter is required.
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      jobs: 'Jobs',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobs: { 'type': 'array', 'itemType': ListVideoAutoFlipJobResponseBodyJobs },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.jobs)) {
      $dara.Model.validateArray(this.jobs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

