// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Notification } from "./Notification";


export class CreateLocationDateClusteringTaskRequestDateOptions extends $dara.Model {
  /**
   * @remarks
   * The maximum allowed interval in days within a single spatiotemporal cluster. Valid values: 0 to 99999.
   * 
   * For example, a user has photos taken on March 4 to 5 and March 7, but no photos on March 6. If you assume that March 4 to 7 should belong to the same trip, set this field to 1. This allows a 1-day gap such as March 6 to be classified into the same spatiotemporal cluster.
   * 
   * Recommended values: 0 to 3.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  gapDays?: number;
  /**
   * @remarks
   * The maximum number of days contained in a single spatiotemporal cluster. Valid values: 1 to 99999. Clusters with more days than this value are not detected or stored.
   * 
   * For example, if a user takes photos in a place for more than 15 consecutive days, the place is likely a residence rather than a travel destination. If you do not want this period and location to be included in the spatiotemporal clusters, set this parameter to 15.
   * 
   * This parameter is required.
   * 
   * @example
   * 15
   */
  maxDays?: number;
  /**
   * @remarks
   * The minimum number of days contained in a single spatiotemporal cluster. Valid values: 1 to 99999. Clusters with fewer days than this value are not detected or stored.
   * 
   * For example, if you do not want the generated clusters to include one-day trips, set this parameter to 2.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  minDays?: number;
  static names(): { [key: string]: string } {
    return {
      gapDays: 'GapDays',
      maxDays: 'MaxDays',
      minDays: 'MinDays',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gapDays: 'number',
      maxDays: 'number',
      minDays: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateLocationDateClusteringTaskRequestLocationOptions extends $dara.Model {
  /**
   * @remarks
   * The list of administrative levels for clustering. Multiple values are supported.
   * 
   * For example, a user uploads photos taken in Hangzhou from March 3 to March 5 and photos taken in Jiaxing from March 6 to March 8. If this parameter is set to `["city", "province"]`, the generated spatiotemporal clusters include:
   * 
   * - March 3 to March 5, Hangzhou
   * - March 6 to March 8, Jiaxing
   * - March 3 to March 8, Zhejiang
   * 
   * This parameter is required.
   */
  locationDateClusterLevels?: string[];
  static names(): { [key: string]: string } {
    return {
      locationDateClusterLevels: 'LocationDateClusterLevels',
    };
  }

  static types(): { [key: string]: any } {
    return {
      locationDateClusterLevels: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.locationDateClusterLevels)) {
      $dara.Model.validateArray(this.locationDateClusterLevels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateLocationDateClusteringTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the dataset. For more information about how to obtain the dataset name, see [Create a dataset](https://help.aliyun.com/document_detail/478160.html).
   * 
   * This parameter is required.
   * 
   * @example
   * test-dataset
   */
  datasetName?: string;
  /**
   * @remarks
   * The date clustering settings.
   * >Notice: Adjusting these settings also affects existing spatiotemporal clusters in your dataset.
   * 
   * This parameter is required.
   */
  dateOptions?: CreateLocationDateClusteringTaskRequestDateOptions;
  /**
   * @remarks
   * The location clustering settings.
   * >Notice: Adjusting these settings also affects existing spatiotemporal clusters in your dataset.
   * 
   * This parameter is required.
   */
  locationOptions?: CreateLocationDateClusteringTaskRequestLocationOptions;
  /**
   * @remarks
   * The message notification configuration. For more information, see Notification. For more information about the format of asynchronous notification messages, see [Asynchronous notification message format](https://help.aliyun.com/document_detail/2743997.html).
   */
  notification?: Notification;
  /**
   * @remarks
   * The name of the project. For more information about how to obtain the project name, see [Create a project](https://help.aliyun.com/document_detail/478153.html).
   * 
   * This parameter is required.
   * 
   * @example
   * test-project
   */
  projectName?: string;
  /**
   * @remarks
   * The custom tags used to search for and filter asynchronous tasks.
   * 
   * @example
   * {
   *       "User": "Jane"
   * }
   */
  tags?: { [key: string]: any };
  /**
   * @remarks
   * The custom user information. This information is returned in asynchronous message notifications to help you associate and process message notifications in your system. The maximum length is 2,048 bytes.
   * 
   * @example
   * test-data
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      datasetName: 'DatasetName',
      dateOptions: 'DateOptions',
      locationOptions: 'LocationOptions',
      notification: 'Notification',
      projectName: 'ProjectName',
      tags: 'Tags',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      datasetName: 'string',
      dateOptions: CreateLocationDateClusteringTaskRequestDateOptions,
      locationOptions: CreateLocationDateClusteringTaskRequestLocationOptions,
      notification: Notification,
      projectName: 'string',
      tags: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      userData: 'string',
    };
  }

  validate() {
    if(this.dateOptions && typeof (this.dateOptions as any).validate === 'function') {
      (this.dateOptions as any).validate();
    }
    if(this.locationOptions && typeof (this.locationOptions as any).validate === 'function') {
      (this.locationOptions as any).validate();
    }
    if(this.notification && typeof (this.notification as any).validate === 'function') {
      (this.notification as any).validate();
    }
    if(this.tags) {
      $dara.Model.validateMap(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

