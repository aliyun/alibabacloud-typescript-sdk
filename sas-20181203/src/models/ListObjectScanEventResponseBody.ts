// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListObjectScanEventResponseBodyDataDetails extends $dara.Model {
  /**
   * @remarks
   * The name of the detail item.
   * 
   * @example
   * DownloadUrl
   */
  name?: string;
  /**
   * @remarks
   * The display name of the alert event.
   * 
   * @example
   * DownloadUrl
   */
  nameDisplay?: string;
  /**
   * @remarks
   * The type of the detail information.
   * 
   * @example
   * html
   */
  type?: string;
  /**
   * @remarks
   * The value of the detail item.
   * 
   * @example
   * http://gcx.cn-hangzhou.aliyuncs.com/****
   */
  value?: string;
  /**
   * @remarks
   * The displayed value of the detail item.
   * 
   * @example
   * http://gcx.cn-hangzhou.aliyuncs.com/****
   */
  valueDisplay?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      nameDisplay: 'NameDisplay',
      type: 'Type',
      value: 'Value',
      valueDisplay: 'ValueDisplay',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      nameDisplay: 'string',
      type: 'string',
      value: 'string',
      valueDisplay: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListObjectScanEventResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Specifies whether AI detection is used. Valid values:
   * - true: yes
   * - false: no
   */
  aiDetect?: boolean;
  /**
   * @remarks
   * The name of the bucket.
   * 
   * @example
   * hz-new01****
   */
  bucketName?: string;
  /**
   * @remarks
   * The deep analysis status of the file, subject to the Chinese report. Valid values: NONE (no accepted analysis), ANALYZING (analysis in progress), ANALYSIS_FAILED (analysis failed), EXPORTING (report generation in progress), EXPORT_FAILED (report generation failed), and READY (the report is ready).
   * 
   * @example
   * READY
   */
  deepAnalyzeStatus?: string;
  /**
   * @remarks
   * The detailed information about the check items.
   */
  details?: ListObjectScanEventResponseBodyDataDetails[];
  /**
   * @remarks
   * Specifies whether cloud sandbox detection is supported. Valid values:
   * 
   * - **true**: supported.
   * - **false**: not supported.
   * 
   * @example
   * true
   */
  displaySandboxResult?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * connect timed out
   */
  errorMsg?: string;
  /**
   * @remarks
   * The event ID.
   * 
   * @example
   * 911273
   */
  eventId?: number;
  /**
   * @remarks
   * The name of the alert item.
   * 
   * @example
   * WebShell
   */
  eventName?: string;
  /**
   * @remarks
   * The file path.
   * 
   * @example
   * /usr/local****
   */
  filePath?: string;
  /**
   * @remarks
   * The timestamp of the first occurrence.
   * 
   * @example
   * 1694576692000
   */
  firstTime?: number;
  /**
   * @remarks
   * Specifies whether alert events exist for subfiles in the compressed package. Valid values:
   * - **true**: yes. You can view the corresponding **EventId** value, call this operation again, and pass the **EventId** value to **ParentEventId** to view the alert events for the subfiles in the compressed package.
   * - **false**: no.
   * 
   * @example
   * true
   */
  hasSubEvent?: boolean;
  /**
   * @remarks
   * The timestamp of the latest discovery.
   * 
   * @example
   * 1694576692000
   */
  lastTime?: number;
  /**
   * @remarks
   * The information about the matched whitelist rule.
   * 
   * @example
   * <strong></strong>&nbsp&nbspmd5&nbsp&nbsp contains &nbsp&nbsp23&nbsp&nbsp
   */
  matchedWhiteListRuleI18nStr?: string;
  /**
   * @remarks
   * The MD5 hash value of the file.
   * 
   * @example
   * 5b394b54ca632fe51c4ab4a6dbaf****
   */
  md5?: string;
  /**
   * @remarks
   * The alert handling result.
   * 
   * @example
   * fail
   */
  operateResult?: string;
  /**
   * @remarks
   * The storage key of the file in the OSS bucket.
   * 
   * @example
   * 1/2023/07/21/10/18/16899059356518bcf6c64-a04e-492d-a421-4ae8b888****
   */
  ossKey?: string;
  /**
   * @remarks
   * The remark.
   * 
   * @example
   * test
   */
  remark?: string;
  /**
   * @remarks
   * The risk level of the detected alert. Valid values:
   * 
   * - **high**: high risk.
   * - **medium**: medium risk.
   * - **low**: low risk.
   * 
   * @example
   * medium
   */
  riskLevel?: string;
  /**
   * @remarks
   * The SHA-1 hash value of the file.
   * 
   * @example
   * 3c01bdbb26f358bab27f267924aa2c9a03fc****
   */
  sha1?: string;
  /**
   * @remarks
   * The SHA-256 hash value of the file.
   * 
   * @example
   * 3a6fed5fc11392b3ee9f81caf017b48640d7458766a8eb0382899a605b41****
   */
  sha256?: string;
  /**
   * @remarks
   * The data source. Valid values:
   * - **API**: API detection
   * - **OSS**: OSS detection
   * 
   * @example
   * OSS
   */
  source?: string;
  /**
   * @remarks
   * The status of the event. Valid values:
   * 
   * - 0: unhandled 
   * - 1: manually handled
   * - 2: whitelisted
   * - 3: ignored
   * - 4: access denied
   * 
   * @example
   * 0
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      aiDetect: 'AiDetect',
      bucketName: 'BucketName',
      deepAnalyzeStatus: 'DeepAnalyzeStatus',
      details: 'Details',
      displaySandboxResult: 'DisplaySandboxResult',
      errorMsg: 'ErrorMsg',
      eventId: 'EventId',
      eventName: 'EventName',
      filePath: 'FilePath',
      firstTime: 'FirstTime',
      hasSubEvent: 'HasSubEvent',
      lastTime: 'LastTime',
      matchedWhiteListRuleI18nStr: 'MatchedWhiteListRuleI18nStr',
      md5: 'Md5',
      operateResult: 'OperateResult',
      ossKey: 'OssKey',
      remark: 'Remark',
      riskLevel: 'RiskLevel',
      sha1: 'Sha1',
      sha256: 'Sha256',
      source: 'Source',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aiDetect: 'boolean',
      bucketName: 'string',
      deepAnalyzeStatus: 'string',
      details: { 'type': 'array', 'itemType': ListObjectScanEventResponseBodyDataDetails },
      displaySandboxResult: 'string',
      errorMsg: 'string',
      eventId: 'number',
      eventName: 'string',
      filePath: 'string',
      firstTime: 'number',
      hasSubEvent: 'boolean',
      lastTime: 'number',
      matchedWhiteListRuleI18nStr: 'string',
      md5: 'string',
      operateResult: 'string',
      ossKey: 'string',
      remark: 'string',
      riskLevel: 'string',
      sha1: 'string',
      sha256: 'string',
      source: 'string',
      status: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.details)) {
      $dara.Model.validateArray(this.details);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListObjectScanEventResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The page number of the current page in a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of entries returned per page in a paging query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 253
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListObjectScanEventResponseBody extends $dara.Model {
  /**
   * @remarks
   * The data details.
   */
  data?: ListObjectScanEventResponseBodyData[];
  /**
   * @remarks
   * The page information for a paging query.
   */
  pageInfo?: ListObjectScanEventResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request. The ID is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot and locate issues.
   * 
   * @example
   * 7BC55C8F-226E-5AF5-9A2C-2EC43864****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListObjectScanEventResponseBodyData },
      pageInfo: ListObjectScanEventResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

