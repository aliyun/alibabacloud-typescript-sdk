// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpUpdateTaskStatusRequest extends $dara.Model {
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
   * The ID of the region where the OSS bucket resides. Select this region when you call this operation.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  bucketRegionId?: string;
  /**
   * @remarks
   * The ID of the recognition task. The value must match the task in the specified region and bucket.
   * 
   * @example
   * 452801
   */
  id?: number;
  /**
   * @remarks
   * The language of the localizable text in the response. Common values include zh_cn for Simplified Chinese and en_us for English.
   * 
   * @example
   * zh_cn
   */
  lang?: string;
  /**
   * @remarks
   * Sets the scheduling status of the periodic task. A value of `1` indicates that the task is enabled or resumed, and subsequent tasks are scheduled based on the original cycle. A value of `2` indicates that the task is paused to temporarily stop scanning. Pausing prevents subsequent periodic runs and stops subtasks that are still being created or running.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      bucketRegionId: 'BucketRegionId',
      id: 'Id',
      lang: 'Lang',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      bucketRegionId: 'string',
      id: 'number',
      lang: 'string',
      status: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

