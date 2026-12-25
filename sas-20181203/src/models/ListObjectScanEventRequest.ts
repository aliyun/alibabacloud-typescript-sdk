// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListObjectScanEventRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether AI detection is used. Valid values:
   * - true: yes
   * - false: no
   */
  aiDetect?: boolean;
  /**
   * @remarks
   * The type of batch operation. Valid values:
   * 
   * - **sha256**: same file content
   * 
   * - **eventName**: same alerting type
   * 
   * @example
   * sha256
   */
  batchType?: string;
  /**
   * @remarks
   * The name of the bucket.
   * 
   * @example
   * ltrbuck****
   */
  bucketName?: string;
  /**
   * @remarks
   * The page number of the current page in a paging query.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The deep analysis status of the file, subject to the Chinese report. Valid values: NONE (no accepted analysis), ANALYZING (analysis in progress), ANALYSIS_FAILED (analysis failed), EXPORTING (report generation in progress), EXPORT_FAILED (report generation failed), and READY (the report is ready). If this parameter is not specified, no filter is applied. To filter for reports analyzed by the agent, set this parameter to READY.
   * 
   * @example
   * READY
   */
  deepAnalyzeStatus?: string;
  /**
   * @remarks
   * The event ID.
   * 
   * @example
   * 8925****
   */
  eventId?: number;
  /**
   * @remarks
   * The name of the alert.
   * 
   * @example
   * WebShell
   */
  eventName?: string;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The MD5 hash value of the file.
   * 
   * @example
   * 0552c44e243abdea1729d4507bce****
   */
  md5?: string;
  /**
   * @remarks
   * The storage key of the file in the OSS bucket.
   * 
   * @example
   * 1/2022/06/23/15/41/16559701077444693a0c6-33b2-4cc2-a99f-9f38b8b8****
   */
  ossKey?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paging query.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * If the file is a subfile in a compressed package, **ParentEventId** indicates the event ID of the alert for the compressed package itself.
   * 
   * Procedure to obtain and query alert events for subfiles in a compressed package:
   * 
   * 1. Call this operation first and check the **HasSubEvent** response parameter. If the value is **true**, the corresponding **EventId** is the event ID of the alert for the compressed package itself.
   * 2. Call this operation again and pass the **EventId** value to **ParentEventId** to view the alert events for the subfiles in the compressed package.
   * 
   * @example
   * 1
   */
  parentEventId?: number;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The risk level. Valid values:
   * 
   * - **high**: high risk
   * 
   * - **medium**: medium risk
   * 
   * - **low**: low risk
   * 
   * @example
   * low
   */
  riskLevel?: string;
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
  /**
   * @remarks
   * The end time of the anomalous event. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1683862286000
   */
  timeEnd?: number;
  /**
   * @remarks
   * The start time of the anomalous event. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1683603086000
   */
  timeStart?: number;
  static names(): { [key: string]: string } {
    return {
      aiDetect: 'AiDetect',
      batchType: 'BatchType',
      bucketName: 'BucketName',
      currentPage: 'CurrentPage',
      deepAnalyzeStatus: 'DeepAnalyzeStatus',
      eventId: 'EventId',
      eventName: 'EventName',
      lang: 'Lang',
      md5: 'Md5',
      ossKey: 'OssKey',
      pageSize: 'PageSize',
      parentEventId: 'ParentEventId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      riskLevel: 'RiskLevel',
      source: 'Source',
      status: 'Status',
      timeEnd: 'TimeEnd',
      timeStart: 'TimeStart',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aiDetect: 'boolean',
      batchType: 'string',
      bucketName: 'string',
      currentPage: 'number',
      deepAnalyzeStatus: 'string',
      eventId: 'number',
      eventName: 'string',
      lang: 'string',
      md5: 'string',
      ossKey: 'string',
      pageSize: 'number',
      parentEventId: 'number',
      resourceDirectoryAccountId: 'number',
      riskLevel: 'string',
      source: 'string',
      status: 'number',
      timeEnd: 'number',
      timeStart: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

