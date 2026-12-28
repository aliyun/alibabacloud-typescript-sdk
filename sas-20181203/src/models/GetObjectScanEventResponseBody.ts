// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetObjectScanEventResponseBodyDataDeepAnalyzeInfo extends $dara.Model {
  /**
   * @remarks
   * The time when the engine reports the analysis result, in the format of a UNIX timestamp in milliseconds. If the engine does not provide the time, the server receiving time is used.
   * 
   * @example
   * 1796646482017
   */
  analyzedAt?: number;
  /**
   * @remarks
   * The AI conclusion of the deep file analysis.
   * 
   * @example
   * The sample can pull and execute subsequent scripts by using PowerShell, which may cause external code to run on the terminal
   */
  conclusion?: string;
  /**
   * @remarks
   * The duration of the deep file analysis, in milliseconds.
   * 
   * @example
   * 100657
   */
  durationMs?: number;
  /**
   * @remarks
   * The temporary access URL of the deep analysis report for the current language. You can call this operation again to obtain a new URL after the link expires.
   * 
   * @example
   * https://example.com/report.html
   */
  reportUrl?: string;
  /**
   * @remarks
   * The analysis and report status for the current language. ANALYZING indicates that the analysis is in progress, ANALYSIS_FAILED indicates that the analysis failed, EXPORTING indicates that the report is being generated, EXPORT_FAILED indicates that the report generation failed, and READY indicates that the report is generated.
   * 
   * @example
   * READY
   */
  status?: string;
  /**
   * @remarks
   * The handling suggestions for the deep file analysis. For English requests, English suggestions are prioritized. If no translation is available, the original text is returned. This field is empty if the engine does not provide suggestions.
   * 
   * @example
   * Check the script execution records and the corresponding external network access on the terminal
   */
  suggestion?: string;
  static names(): { [key: string]: string } {
    return {
      analyzedAt: 'AnalyzedAt',
      conclusion: 'Conclusion',
      durationMs: 'DurationMs',
      reportUrl: 'ReportUrl',
      status: 'Status',
      suggestion: 'Suggestion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzedAt: 'number',
      conclusion: 'string',
      durationMs: 'number',
      reportUrl: 'string',
      status: 'string',
      suggestion: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetObjectScanEventResponseBodyDataDetails extends $dara.Model {
  /**
   * @remarks
   * The type of the detail item.
   * 
   * @example
   * html
   */
  infoType?: string;
  /**
   * @remarks
   * The name of the detail item.
   * 
   * @example
   * DownloadUrl。
   */
  name?: string;
  /**
   * @remarks
   * The display name of the detail item.
   * 
   * @example
   * DownloadUrl。
   */
  nameDisplay?: string;
  /**
   * @remarks
   * The type of the detail item.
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
   * http://****
   */
  value?: string;
  /**
   * @remarks
   * The displayed value of the detail item.
   * 
   * @example
   * http://****
   */
  valueDisplay?: string;
  static names(): { [key: string]: string } {
    return {
      infoType: 'InfoType',
      name: 'Name',
      nameDisplay: 'NameDisplay',
      type: 'Type',
      value: 'Value',
      valueDisplay: 'ValueDisplay',
    };
  }

  static types(): { [key: string]: any } {
    return {
      infoType: 'string',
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

export class GetObjectScanEventResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The deep file analysis information. This field may be empty if no analysis records exist or the query fails.
   */
  deepAnalyzeInfo?: GetObjectScanEventResponseBodyDataDeepAnalyzeInfo;
  /**
   * @remarks
   * The deep file analysis status, based on the Chinese report. NONE indicates that no analysis is accepted, ANALYZING indicates that the analysis is in progress, ANALYSIS_FAILED indicates that the analysis failed, EXPORTING indicates that the report is being generated, EXPORT_FAILED indicates that the report generation failed, and READY indicates that the report is ready.
   * 
   * @example
   * READY
   */
  deepAnalyzeStatus?: string;
  /**
   * @remarks
   * The details.
   */
  details?: GetObjectScanEventResponseBodyDataDetails[];
  /**
   * @remarks
   * The name of the alert metric.
   * 
   * @example
   * WebShell
   */
  eventName?: string;
  /**
   * @remarks
   * The file name.
   * 
   * @example
   * sca_2023****
   */
  fileName?: string;
  /**
   * @remarks
   * The MD5 hash of the file.
   * 
   * @example
   * 0552c44e243abdea1729d4507bce****
   */
  md5?: string;
  static names(): { [key: string]: string } {
    return {
      deepAnalyzeInfo: 'DeepAnalyzeInfo',
      deepAnalyzeStatus: 'DeepAnalyzeStatus',
      details: 'Details',
      eventName: 'EventName',
      fileName: 'FileName',
      md5: 'Md5',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deepAnalyzeInfo: GetObjectScanEventResponseBodyDataDeepAnalyzeInfo,
      deepAnalyzeStatus: 'string',
      details: { 'type': 'array', 'itemType': GetObjectScanEventResponseBodyDataDetails },
      eventName: 'string',
      fileName: 'string',
      md5: 'string',
    };
  }

  validate() {
    if(this.deepAnalyzeInfo && typeof (this.deepAnalyzeInfo as any).validate === 'function') {
      (this.deepAnalyzeInfo as any).validate();
    }
    if(Array.isArray(this.details)) {
      $dara.Model.validateArray(this.details);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetObjectScanEventResponseBody extends $dara.Model {
  /**
   * @remarks
   * The data details.
   */
  data?: GetObjectScanEventResponseBodyData;
  /**
   * @remarks
   * The ID of the request, which is generated by Alibaba Cloud to uniquely identify the request and can be used for troubleshooting.
   * 
   * @example
   * 30CBF632-109F-596F-97F2-451C8B2A****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetObjectScanEventResponseBodyData,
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

