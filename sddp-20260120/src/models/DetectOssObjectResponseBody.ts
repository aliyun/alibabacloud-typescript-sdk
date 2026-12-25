// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DetectOssObjectResponseBodyResultSensitiveData extends $dara.Model {
  /**
   * @remarks
   * The category of the data matched by the rule. If no category name is returned, this field is an empty string.
   * 
   * @example
   * Device identifier
   */
  category?: string;
  /**
   * @remarks
   * The number of times the rule is matched in the object, which may be greater than the number of samples in the Data array.
   * 
   * @example
   * 100
   */
  count?: number;
  /**
   * @remarks
   * The list of samples matched by the rule, which may contain the original sensitive text. Avoid recording samples directly in logs.
   */
  data?: string[];
  /**
   * @remarks
   * The name of the matched detection rule.
   * 
   * @example
   * MAC address
   */
  description?: string;
  /**
   * @remarks
   * The ID of the matched detection rule.
   * 
   * @example
   * 2675
   */
  id?: number;
  /**
   * @remarks
   * The sensitivity level of the data matched by the rule. For the overall risk level of the object, see RiskLevelId.
   * 
   * @example
   * 0
   */
  sensitiveLevel?: number;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      count: 'Count',
      data: 'Data',
      description: 'Description',
      id: 'Id',
      sensitiveLevel: 'SensitiveLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      count: 'number',
      data: { 'type': 'array', 'itemType': 'string' },
      description: 'string',
      id: 'number',
      sensitiveLevel: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DetectOssObjectResponseBodyResult extends $dara.Model {
  /**
   * @remarks
   * The name of the bucket where the detected object is located.
   * 
   * @example
   * example-bucket
   */
  bucketName?: string;
  /**
   * @remarks
   * The ID of the file format determined by the detection engine.
   * 
   * @example
   * 800021
   */
  category?: number;
  /**
   * @remarks
   * The code of the category to which the file belongs.
   * 
   * @example
   * 2
   */
  fileCategoryCode?: number;
  /**
   * @remarks
   * The MD5 digest of the file content.
   * 
   * @example
   * b8910f32add4d36365979687032deaf2
   */
  fileMd5?: string;
  /**
   * @remarks
   * Indicates whether the object contains sensitive data. A value of true indicates that sensitive data is detected. A value of false indicates that no sensitive data is detected.
   */
  isSensitive?: boolean;
  /**
   * @remarks
   * The MIME type of the file.
   * 
   * @example
   * text/csv
   */
  mimeType?: string;
  /**
   * @remarks
   * The full name of the detected object, including the directory prefix.
   * 
   * @example
   * examples/devices.csv
   */
  objectKey?: string;
  /**
   * @remarks
   * The ID of the object risk level evaluated by the detection template.
   * 
   * @example
   * 3
   */
  riskLevelId?: number;
  /**
   * @remarks
   * The number of different detection rules matched by the object.
   * 
   * @example
   * 1
   */
  ruleCount?: number;
  /**
   * @remarks
   * The total number of sensitive data samples returned by all rule hits. For the actual number of hits for each rule, see the corresponding Count.
   * 
   * @example
   * 10
   */
  sensitiveCount?: number;
  /**
   * @remarks
   * The detection details of the rule hits, including the number of hits and samples.
   */
  sensitiveData?: DetectOssObjectResponseBodyResultSensitiveData[];
  /**
   * @remarks
   * The size of the object, in bytes.
   * 
   * @example
   * 5321
   */
  size?: number;
  /**
   * @remarks
   * The ID of the template actually used for this detection.
   * 
   * @example
   * 10
   */
  templateId?: number;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      category: 'Category',
      fileCategoryCode: 'FileCategoryCode',
      fileMd5: 'FileMd5',
      isSensitive: 'IsSensitive',
      mimeType: 'MimeType',
      objectKey: 'ObjectKey',
      riskLevelId: 'RiskLevelId',
      ruleCount: 'RuleCount',
      sensitiveCount: 'SensitiveCount',
      sensitiveData: 'SensitiveData',
      size: 'Size',
      templateId: 'TemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      category: 'number',
      fileCategoryCode: 'number',
      fileMd5: 'string',
      isSensitive: 'boolean',
      mimeType: 'string',
      objectKey: 'string',
      riskLevelId: 'number',
      ruleCount: 'number',
      sensitiveCount: 'number',
      sensitiveData: { 'type': 'array', 'itemType': DetectOssObjectResponseBodyResultSensitiveData },
      size: 'number',
      templateId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.sensitiveData)) {
      $dara.Model.validateArray(this.sensitiveData);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DetectOssObjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The reason for the detection failure. This parameter is returned when State is FAILED.
   * 
   * @example
   * The file scan timed out. Please submit a new scan.
   */
  errorMessage?: string;
  /**
   * @remarks
   * The unique identifier of the API request, which is used to troubleshoot request issues. A new request ID is generated for each call.
   * 
   * @example
   * 8D293EB5-36A9-4C53-A71F-CC78D749E3AD
   */
  requestId?: string;
  /**
   * @remarks
   * The detection result of a single OSS object. This parameter is returned only when State is SUCCESS.
   */
  result?: DetectOssObjectResponseBodyResult;
  /**
   * @remarks
   * The ID of the detection result. Multiple queries for the same task share this ID. Pass it as ResultId in the next call.
   * 
   * @example
   * 832bce4f-2bb5-40cb-9777-b4502ac955af
   */
  resultId?: string;
  /**
   * @remarks
   * The status of the task. PROCESSING indicates that the task is being processed and you can continue to query. SUCCESS indicates that the detection is successful and you can read Result. FAILED indicates that the detection failed and you can view ErrorMessage.
   * 
   * @example
   * SUCCESS
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      result: 'Result',
      resultId: 'ResultId',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorMessage: 'string',
      requestId: 'string',
      result: DetectOssObjectResponseBodyResult,
      resultId: 'string',
      state: 'string',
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

