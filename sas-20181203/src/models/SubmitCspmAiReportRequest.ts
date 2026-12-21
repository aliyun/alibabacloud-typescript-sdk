// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitCspmAiReportRequest extends $dara.Model {
  /**
   * @remarks
   * The scope of check items. The value is a JSON array string. Each element contains the following fields: type (the level-1 category of the check item standard, which is the Type value returned by ListCheckStandard, such as AISPM, IDENTITY_PERMISSION, RISK, and COMPLIANCE) and standardIds (an array of level-2 category standard IDs, which are the Id values returned by ListCheckStandard). This parameter is required and must be a non-empty JSON array. Otherwise, the system returns InvalidParam.
   * 
   * @example
   * [{"type":"AISPM","standardIds":[1,2]},{"type":"COMPLIANCE","standardIds":[4,39]}]
   */
  checkScope?: string;
  /**
   * @remarks
   * The end time of the statistical scope for the report data. The value is a UNIX timestamp in milliseconds. This parameter is required and must be later than the value of StartTime. Otherwise, the system returns InvalidParam.
   * 
   * @example
   * 1779178400000
   */
  endTime?: number;
  /**
   * @remarks
   * The reserved parameter. The server in the current version does not consume this parameter. Specifying this parameter does not take effect.
   * 
   * @example
   * demo-idempotent-key
   */
  idempotentKey?: string;
  /**
   * @remarks
   * The rendering language of the report. The value is stored in the filter snapshot and passed to the rendering service during the PDF rendering phase. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The report generation mode. Currently, only **HISTORY_DATA** (generates a report based on historical check data) is supported. If you specify other values, the system returns InvalidParam. This parameter is required.
   * 
   * This parameter is required.
   * 
   * @example
   * HISTORY_DATA
   */
  mode?: string;
  /**
   * @remarks
   * The name of the report. This parameter is optional. If you do not specify this parameter or leave it empty, the server automatically generates a name in the cspm_report_<13-digit millisecond timestamp> format.
   * 
   * @example
   * CSPM AI intelligent report
   */
  reportName?: string;
  /**
   * @remarks
   * The start time of the statistical scope for the report data. The value is a UNIX timestamp in milliseconds. This parameter is required and must be earlier than the value of EndTime. Otherwise, the system returns InvalidParam. This parameter is used to filter historical check data within the specified time range.
   * 
   * @example
   * 1778573600000
   */
  startTime?: number;
  /**
   * @remarks
   * The reserved parameter. The server in the current version does not consume this parameter. Specifying this parameter does not take effect.
   * 
   * @example
   * demo-task-id
   */
  taskId?: string;
  /**
   * @remarks
   * The list of cloud vendors covered by the report. This parameter is required and cannot be an empty list. Otherwise, the system returns InvalidParam. Representative valid values:
   * - **ALIYUN**: Alibaba Cloud
   * - **TENCENT**: Tencent Cloud
   * - **HUAWEICLOUD**: Huawei Cloud
   * - **MICROSOFT**: Azure
   * - **AWS**: Amazon Web Services (AWS)
   * The backend does not perform closed enumeration validation on the values. Other vendor identifiers are subject to the actual support of the server.
   */
  vendors?: string[];
  static names(): { [key: string]: string } {
    return {
      checkScope: 'CheckScope',
      endTime: 'EndTime',
      idempotentKey: 'IdempotentKey',
      lang: 'Lang',
      mode: 'Mode',
      reportName: 'ReportName',
      startTime: 'StartTime',
      taskId: 'TaskId',
      vendors: 'Vendors',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkScope: 'string',
      endTime: 'number',
      idempotentKey: 'string',
      lang: 'string',
      mode: 'string',
      reportName: 'string',
      startTime: 'number',
      taskId: 'string',
      vendors: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.vendors)) {
      $dara.Model.validateArray(this.vendors);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

