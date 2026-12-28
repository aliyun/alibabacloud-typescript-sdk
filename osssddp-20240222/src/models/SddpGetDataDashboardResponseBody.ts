// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpGetDataDashboardResponseBodyContent extends $dara.Model {
  /**
   * @remarks
   * The JSON string of the dashboard item. After parsing, use the ItemKey of the same record to select the following structures.
   * 
   * | ItemKey | Parsed structure and fields |
   * | --- | --- |
   * | `assetCount` | object. The root key is oss. oss.totalCount and oss.sensitiveCount represent the number of objects. oss.riskCountList is an array of risk levels containing id, name, and count. oss.tagCountList is an array of model tags containing id and count. |
   * | `assetTopRule` | array. The id of each element is the rule ID, name is the rule name, and count is the number of hits. |
   * | `assetTopSensitiveRule` | array. The elements are the same as assetTopRule, but the scope is sensitive rules. |
   * | `assetTopFileCategory` | array. The id of each element is the file category code, name is the category name, and count is the number of objects in the category. |
   * | `assetCountTrend` | array. The date of each element is the UNIX timestamp in milliseconds corresponding to 00:00:00 UTC+8 on the current day. value.totalCount and value.sensitiveCount are the number of objects and the number of sensitive objects, respectively. |
   * | `usageStatistics` | object. The root key available is a boolean. If it is true, the dates and usage for the current month and the previous full month are also returned. `current` and `previous` contain the number of text recognition bytes textDetectSize, the number of AI text calls aiTextUsed, and the number of AI image calls aiImageUsed. |
   * 
   * **assetCount**
   * ```json
   * {
   *   "oss": {
   *     "totalCount": 30,
   *     "sensitiveCount": 8,
   *     "riskCountList": [
   *       {
   *         "id": 3,
   *         "name": "S2",
   *         "count": 8
   *       }
   *     ],
   *     "tagCountList": [
   *       {
   *         "id": 101,
   *         "count": 8
   *       }
   *     ]
   *   }
   * }
   * ```
   * 
   * **assetTopRule and assetTopSensitiveRule**
   * ```json
   * [
   *   {
   *     "id": 2601,
   *     "name": "Email address",
   *     "count": 42
   *   }
   * ]
   * ```
   * 
   * **assetTopFileCategory**
   * ```json
   * [
   *   {
   *     "id": 3,
   *     "name": "PDF",
   *     "count": 12
   *   }
   * ]
   * ```
   * 
   * **assetCountTrend**
   * ```json
   * [
   *   {
   *     "date": 1797523200000,
   *     "value": {
   *       "totalCount": 30,
   *       "sensitiveCount": 8
   *     }
   *   }
   * ]
   * ```
   * 
   * **usageStatistics**
   * 
   * | Key | JSON type | Description |
   * | --- | --- | --- |
   * | `available` | boolean | Specifies whether usage data is obtained. If the value is false, only this flag is returned. You can query again later. |
   * | `currentStartDate` and `currentEndDate` | string | The first day of the current month and the day of the query. |
   * | `previousStartDate` and `previousEndDate` | string | The first and last dates of the previous full calendar month. |
   * | `current` and `previous` | object | The cumulative usage of the current month and the usage of the previous full month. |
   * | `current.textDetectSize` and `previous.textDetectSize` | integer | The amount of data for text recognition, in bytes. |
   * | `current.aiTextUsed` and `previous.aiTextUsed` | integer | The AI text recognition usage, in API calls. |
   * | `current.aiImageUsed` and `previous.aiImageUsed` | integer | The AI image recognition usage, in API calls. |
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
   * {"oss":{"totalCount":30,"sensitiveCount":8,"riskCountList":[{"id":3,"name":"S2","count":8}],"tagCountList":[{"id":101,"count":8}]}}
   */
  content?: string;
  /**
   * @remarks
   * The identifier of the dashboard data item. Select the parsing method for Content based on this field.
   * - `assetCount`: Displays the total number of objects, the number of sensitive objects, risk distribution, and tag distribution.
   * - `assetTopRule`: Displays the most frequently matched recognition rules.
   * - `assetTopSensitiveRule`: Displays the most frequently matched sensitive rules.
   * - `assetTopFileCategory`: Displays the file categories with the most objects.
   * - `assetCountTrend`: Displays the trends of the total number of objects and the number of sensitive objects.
   * - `usageStatistics`: Compares the cumulative recognition usage of the current month with that of the previous full calendar month.
   * 
   * @example
   * assetCount
   */
  itemKey?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      itemKey: 'ItemKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      itemKey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpGetDataDashboardResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of dashboard data items. Each item is identified by ItemKey, and Content contains the corresponding JSON string.
   */
  content?: SddpGetDataDashboardResponseBodyContent[];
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
   * The status of the asynchronous query. Processing indicates that the query is in progress. Completed indicates that the results are ready.
   * 
   * @example
   * Completed
   */
  syncStatus?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      requestId: 'RequestId',
      syncStatus: 'SyncStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: { 'type': 'array', 'itemType': SddpGetDataDashboardResponseBodyContent },
      requestId: 'string',
      syncStatus: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.content)) {
      $dara.Model.validateArray(this.content);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

