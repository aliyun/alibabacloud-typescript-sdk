// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpDetectOssObjectResponseBodyResultSensitiveData extends $dara.Model {
  /**
   * @remarks
   * The data category of the hit entry.
   * 
   * @example
   * Email
   */
  category?: string;
  /**
   * @remarks
   * The number of times the rule is hit.
   * 
   * @example
   * 12
   */
  count?: number;
  /**
   * @remarks
   * The hit samples returned for the entry.
   */
  data?: string[];
  /**
   * @remarks
   * The description of the hit data category or rule.
   * 
   * @example
   * Email address
   */
  description?: string;
  /**
   * @remarks
   * The ID of the identification rule associated with the hit entry.
   * 
   * @example
   * 2601
   */
  id?: number;
  /**
   * @remarks
   * The sensitivity level of the hit entry.
   * 
   * @example
   * 2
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

export class SddpDetectOssObjectResponseBodyResult extends $dara.Model {
  /**
   * @remarks
   * The name of the OSS bucket.
   * 
   * @example
   * example-archive
   */
  bucketName?: string;
  /**
   * @remarks
   * The file format ID determined by the identification engine.
   * 
   * @example
   * 1
   */
  category?: number;
  /**
   * @remarks
   * The file category code. You can call SddpListFileCategories to obtain this code.
   * 
   * @example
   * 3
   */
  fileCategoryCode?: number;
  /**
   * @remarks
   * The MD5 digest of the object content.
   * 
   * @example
   * 57a449cbbe0cdd5ce7ef446aa96fbda1
   */
  fileMd5?: string;
  /**
   * @remarks
   * Specifies whether sensitive data is identified. A value of true indicates that sensitive data is identified.
   */
  isSensitive?: boolean;
  /**
   * @remarks
   * The MIME type of the object.
   * 
   * @example
   * application/pdf
   */
  mimeType?: string;
  /**
   * @remarks
   * The full name of the object, including the directory prefix. The object key is case-sensitive.
   * 
   * @example
   * reports/2026/summary.pdf
   */
  objectKey?: string;
  /**
   * @remarks
   * The risk level ID. ID `1` corresponds to `S0`, and IDs `2` to `11` correspond to `S1` to `S10` in sequence. A larger number indicates a higher risk level.
   * 
   * @example
   * 3
   */
  riskLevelId?: number;
  /**
   * @remarks
   * The number of identification rules hit by the object.
   * 
   * @example
   * 3
   */
  ruleCount?: number;
  /**
   * @remarks
   * The number of sensitive data entries hit in the object.
   * 
   * @example
   * 12
   */
  sensitiveCount?: number;
  /**
   * @remarks
   * The hit sensitive data entries, including the identification rules and hit information.
   */
  sensitiveData?: SddpDetectOssObjectResponseBodyResultSensitiveData[];
  /**
   * @remarks
   * The size of the object. Unit: bytes.
   * 
   * @example
   * 1048576
   */
  size?: number;
  /**
   * @remarks
   * The ID of the identification template used for OSS.
   * 
   * @example
   * 99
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
      sensitiveData: { 'type': 'array', 'itemType': SddpDetectOssObjectResponseBodyResultSensitiveData },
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

export class SddpDetectOssObjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The cause returned when the identification task fails.
   * 
   * @example
   * The file scan timed out. Please submit a new scan.
   */
  errorMessage?: string;
  /**
   * @remarks
   * The unique identifier of the request. You can use the ID to query call records.
   * 
   * @example
   * 7C1D2A98-8B6C-4213-9139-861EDF84EE39
   */
  requestId?: string;
  /**
   * @remarks
   * The single-file identification results. This parameter is returned only when State is SUCCESS.
   */
  result?: SddpDetectOssObjectResponseBodyResult;
  /**
   * @remarks
   * The result ID of the identification task. Pass this ID back as the ResultId request parameter when you query the results.
   * 
   * @example
   * 6ba7b811-9dad-41d1-80b4-00c04fd430c8
   */
  resultId?: string;
  /**
   * @remarks
   * The asynchronous status of the single-file identification task. This status determines whether to continue querying the results. Valid values:
   * - `PROCESSING`: The task is submitted or being processed. Retain the ResultId and continue to query the results by using the same region, bucket, and object name.
   * - `SUCCESS`: The identification task is complete. Read Result to obtain the hit data and risk level.
   * - `FAILED`: The identification task failed. Read ErrorMessage and check object access or file format, or resubmit the task based on the cause.
   * 
   * @example
   * PROCESSING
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
      result: SddpDetectOssObjectResponseBodyResult,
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

