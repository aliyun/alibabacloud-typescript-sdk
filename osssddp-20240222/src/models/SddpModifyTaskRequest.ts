// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpModifyTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the OSS bucket.
   * 
   * This parameter is required.
   * 
   * @example
   * example-archive
   */
  bucketName?: string;
  /**
   * @remarks
   * The ID of the region where the OSS bucket resides. Specify this region when you call the operation.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  bucketRegionId?: string;
  /**
   * @remarks
   * The new scan concurrency. The value must be a positive integer. If this parameter is omitted, the existing configuration is used.
   * 
   * @example
   * 4
   */
  concurrency?: number;
  /**
   * @remarks
   * The ID of the identification task. The value must match the task in the specified region and bucket.
   * 
   * @example
   * 452801
   */
  id?: number;
  /**
   * @remarks
   * Specifies whether to scan based on the incremental window. Set this parameter to true if the periodic task only needs to check new or modified objects within the window. Set this parameter to false or leave it empty if you want to scan the configured scope in each cycle. The sampling rate and directory depth specified in UnStructIdentifyRange still apply.
   */
  incrementScan?: boolean;
  /**
   * @remarks
   * Specifies whether to start the first scan as soon as possible. Set this parameter to true if you enable the identification feature for the first time and want to obtain results as soon as possible. Set this parameter to false or leave it empty if you want the scan to start at the scheduled time.
   */
  instantlyScan?: boolean;
  /**
   * @remarks
   * The language of the localizable text in the response. Common values are zh_cn for Simplified Chinese and en_us for English.
   * 
   * @example
   * zh_cn
   */
  lang?: string;
  /**
   * @remarks
   * The periodic scheduling configuration. Pass a serialized JSON object string when you call the operation.
   * 
   * | Key | JSON type | Required | Description |
   * | --- | --- | --- | --- |
   * | `intervalType` | string | Yes | The scheduling cycle. Valid values: `EveryDay`, `EveryWeek`, and `EveryMonth`. |
   * | `runHour` | integer | Yes | The hour for the scheduled execution. Valid values: 0 to 23. |
   * | `runMinute` | integer | Yes | The minute for the scheduled execution. Valid values: 0 to 59. |
   * | `intervalDate` | string | Required for weekly or monthly schedules | The day within the cycle. Enter a numeric string, such as `"1"`. This parameter can be omitted for daily schedules. |
   * 
   * - EveryDay: Schedules the task at the specified time every day. This is suitable for buckets that are updated frequently. You can omit intervalDate.
   * - EveryWeek: Schedules the task on the selected days of the week. This is suitable for objects that are aggregated weekly. Valid values for intervalDate: 1 to 7, which correspond to Monday to Sunday.
   * - EveryMonth: Schedules the task on the selected days of the month. This is suitable for monthly archiving. Valid values for intervalDate: 1 to 28.
   * 
   * For example, schedule the task at 02:00 every Monday.
   * 
   * ```json
   * {
   *   "intervalType": "EveryWeek",
   *   "intervalDate": "1",
   *   "runHour": 2,
   *   "runMinute": 0
   * }
   * ```
   * 
   * This parameter is required.
   * 
   * @example
   * {"intervalType":"EveryDay","runHour":2,"runMinute":0}
   */
  scanPeriodConfig?: string;
  /**
   * @remarks
   * The scan scope. Pass a serialized JSON object string when you call the operation. For bucketList, specify only the bucket defined by BucketName.
   * 
   * | Key | JSON type | Required | Description |
   * | --- | --- | --- | --- |
   * | `type` | integer | Yes | `0`: Scans the entire bucket. This is suitable for unified identification by bucket. `1`: Selects objects based on include and exclude rules. This is suitable for limiting business directories or excluding archive directories. |
   * | `bucketList` | string[] | Yes | The list of bucket names to scan. |
   * | `include` | object | No | Optional when `type` is set to `1`. Retains only objects that meet the configured inclusion conditions. If omitted, no inclusion scope is specified. |
   * | `exclude` | object | No | Optional when `type` is set to `1`. Excludes objects that match any configured exclusion condition. If omitted, no objects are excluded. |
   * | `sampleRate` | integer | No | The denominator of the sampling rate. Valid values: `10`, `100`, `1000`, and `10000`, which correspond to sampling rates of 1/10, 1/100, 1/1000, and 1/10000. If omitted, a full scan is performed. |
   * | `depth` | integer | No | The maximum scan depth. Valid values: 1 to 10. The depth of root-level objects is 1, and the depth of `reports/a.pdf` is 2. If omitted, all levels are scanned. |
   * 
   * The include and exclude rules use the same filtering structure. The following three keys are optional strings. Separate multiple values with commas, such as `".pdf,.csv"`.
   * 
   * | Key | Matching method | Example |
   * | --- | --- | --- |
   * | `path` | Matches any directory level where the object resides. Use directory names or relative paths without leading or trailing slashes. | `"reports,finance/daily"` |
   * | `prefix` | Matches the file name prefix after the directory is removed. | `"invoice-,report-"` |
   * | `fileType` | Matches the file name suffix. Use a suffix with a period to restrict the file extension. | `".pdf,.csv"` |
   * 
   * For example, scan PDF and CSV files in the reports directory, exclude the reports/archive directory and its subdirectories, sample 1/100 of the files, and read up to the third level.
   * 
   * ```json
   * {
   *   "type": 1,
   *   "bucketList": [
   *     "example-archive"
   *   ],
   *   "include": {
   *     "path": "reports",
   *     "fileType": ".pdf,.csv"
   *   },
   *   "exclude": {
   *     "path": "reports/archive"
   *   },
   *   "sampleRate": 100,
   *   "depth": 3
   * }
   * ```
   * 
   * This parameter is required.
   * 
   * @example
   * {"type":0,"bucketList":["example-archive"]}
   */
  unStructIdentifyRange?: string;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      bucketRegionId: 'BucketRegionId',
      concurrency: 'Concurrency',
      id: 'Id',
      incrementScan: 'IncrementScan',
      instantlyScan: 'InstantlyScan',
      lang: 'Lang',
      scanPeriodConfig: 'ScanPeriodConfig',
      unStructIdentifyRange: 'UnStructIdentifyRange',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      bucketRegionId: 'string',
      concurrency: 'number',
      id: 'number',
      incrementScan: 'boolean',
      instantlyScan: 'boolean',
      lang: 'string',
      scanPeriodConfig: 'string',
      unStructIdentifyRange: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

