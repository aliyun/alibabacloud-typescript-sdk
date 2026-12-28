// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpGetBucketStatisticsResponseBodyRuleList extends $dara.Model {
  /**
   * @remarks
   * The total number of hits of the rule across all recognized objects in the bucket.
   * 
   * @example
   * 42
   */
  count?: number;
  /**
   * @remarks
   * The ID of the recognition rule.
   * 
   * @example
   * 2601
   */
  id?: number;
  /**
   * @remarks
   * The name of the recognition rule.
   * 
   * @example
   * Email address
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      id: 'number',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpGetBucketStatisticsResponseBodyStatModelTagStat extends $dara.Model {
  /**
   * @remarks
   * The number of distinct objects that hit the tag.
   * 
   * @example
   * 8
   */
  count?: number;
  /**
   * @remarks
   * The ID of the model tag.
   * 
   * @example
   * 101
   */
  id?: number;
  /**
   * @remarks
   * The name of the model tag. Available only when the name is included in the response.
   * 
   * @example
   * Sensitive data
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      id: 'number',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpGetBucketStatisticsResponseBodyStatSensitiveIdentifyStat extends $dara.Model {
  /**
   * @remarks
   * The number of recognized objects included in the statistics.
   * 
   * @example
   * 30
   */
  identifiedCount?: number;
  /**
   * @remarks
   * The number of objects that hit at least one piece of sensitive data.
   * 
   * @example
   * 8
   */
  sensitiveCount?: number;
  /**
   * @remarks
   * The total number of objects included in the recognition result statistics.
   * 
   * @example
   * 30
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      identifiedCount: 'IdentifiedCount',
      sensitiveCount: 'SensitiveCount',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      identifiedCount: 'number',
      sensitiveCount: 'number',
      total: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpGetBucketStatisticsResponseBodyStat extends $dara.Model {
  /**
   * @remarks
   * The tag statistics of objects by model label. A single object can hit multiple labels.
   */
  modelTagStat?: SddpGetBucketStatisticsResponseBodyStatModelTagStat[];
  /**
   * @remarks
   * The number of recognized objects and sensitive objects in the bucket.
   */
  sensitiveIdentifyStat?: SddpGetBucketStatisticsResponseBodyStatSensitiveIdentifyStat;
  static names(): { [key: string]: string } {
    return {
      modelTagStat: 'ModelTagStat',
      sensitiveIdentifyStat: 'SensitiveIdentifyStat',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modelTagStat: { 'type': 'array', 'itemType': SddpGetBucketStatisticsResponseBodyStatModelTagStat },
      sensitiveIdentifyStat: SddpGetBucketStatisticsResponseBodyStatSensitiveIdentifyStat,
    };
  }

  validate() {
    if(Array.isArray(this.modelTagStat)) {
      $dara.Model.validateArray(this.modelTagStat);
    }
    if(this.sensitiveIdentifyStat && typeof (this.sensitiveIdentifyStat as any).validate === 'function') {
      (this.sensitiveIdentifyStat as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpGetBucketStatisticsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the request, which can be used to query call records.
   * 
   * @example
   * 7C1D2A98-8B6C-4213-9139-861EDF84EE39
   */
  requestId?: string;
  /**
   * @remarks
   * The top five recognition rules sorted in descending order of the total number of hits.
   */
  ruleList?: SddpGetBucketStatisticsResponseBodyRuleList[];
  /**
   * @remarks
   * The number of objects in the bucket, counted by model tags and sensitive data recognition results.
   */
  stat?: SddpGetBucketStatisticsResponseBodyStat;
  /**
   * @remarks
   * The status of the asynchronous query. Processing indicates that the query is in progress, and Completed indicates that the results are ready.
   * 
   * @example
   * Completed
   */
  syncStatus?: string;
  /**
   * @remarks
   * The OSS recognition usage of the bucket, returned as a JSON object string. You can use it to compare the cumulative usage of the current month with that of the previous full calendar month.
   * 
   * | Key | JSON type | Description |
   * | --- | --- | --- |
   * | `available` | boolean | Specifies whether the usage data is obtained. If the value is false, only this flag is returned. You can query the data later. |
   * | `currentStartDate` and `currentEndDate` | string | The first day of the current month and the day of the query. |
   * | `previousStartDate` and `previousEndDate` | string | The first and last days of the previous full calendar month. |
   * | `current` and `previous` | object | The cumulative usage of the current month and the usage of the previous full month. |
   * | `current.textDetectSize` and `previous.textDetectSize` | integer | The amount of data for text recognition, in bytes. |
   * | `current.aiTextUsed` and `previous.aiTextUsed` | integer | The AI text recognition usage, in the number of calls. |
   * | `current.aiImageUsed` and `previous.aiImageUsed` | integer | The AI image recognition usage, in the number of calls. |
   * 
   * The four date fields use the `YYYY-MM-DD` format in UTC+8. The following example shows the response when available is true.
   * 
   * ```json
   * {
   *   "available": true,
   *   "currentStartDate": "2026-12-01",
   *   "currentEndDate": "2026-12-18",
   *   "previousStartDate": "2026-11-01",
   *   "previousEndDate": "2026-11-30",
   *   "current": {
   *     "textDetectSize": 1048576,
   *     "aiTextUsed": 12,
   *     "aiImageUsed": 3
   *   },
   *   "previous": {
   *     "textDetectSize": 2097152,
   *     "aiTextUsed": 28,
   *     "aiImageUsed": 7
   *   }
   * }
   * ```
   * 
   * @example
   * {"available":true,"currentStartDate":"2026-12-01","currentEndDate":"2026-12-18","previousStartDate":"2026-11-01","previousEndDate":"2026-11-30","current":{"textDetectSize":1048576,"aiTextUsed":12,"aiImageUsed":3},"previous":{"textDetectSize":2097152,"aiTextUsed":28,"aiImageUsed":7}}
   */
  usageStatistics?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      ruleList: 'RuleList',
      stat: 'Stat',
      syncStatus: 'SyncStatus',
      usageStatistics: 'UsageStatistics',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      ruleList: { 'type': 'array', 'itemType': SddpGetBucketStatisticsResponseBodyRuleList },
      stat: SddpGetBucketStatisticsResponseBodyStat,
      syncStatus: 'string',
      usageStatistics: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.ruleList)) {
      $dara.Model.validateArray(this.ruleList);
    }
    if(this.stat && typeof (this.stat as any).validate === 'function') {
      (this.stat as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

