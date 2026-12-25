// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateExpressSyncRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the bucket. Take note of the following items:
   * 
   * - A synchronization group can be associated with only one OSS bucket. All changes made to the data in the bucket are synchronized to the local client.
   * 
   * - If you have not created any shares connected to the OSS bucket, create a share between the file gateway and the OSS bucket first.
   * 
   * This parameter is required.
   * 
   * @example
   * sgw-test***
   */
  bucketName?: string;
  /**
   * @remarks
   * The subdirectory of the bucket. If you want to synchronize data changes in a specific subdirectory of the bucket, specify the subdirectory.
   * 
   * @example
   * test***
   */
  bucketPrefix?: string;
  /**
   * @remarks
   * The region where the OSS bucket resides.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  bucketRegion?: string;
  /**
   * @remarks
   * The description of the express synchronization group. The description can be up to 255 characters in length.
   * 
   * @example
   * Synchronization group test
   */
  description?: string;
  /**
   * @remarks
   * The name of the express synchronization group. The name must be 1 to 128 characters in length, and can contain letters, Chinese characters, digits, periods (.), underscores (_), and hyphens (-). It must start with a letter or a Chinese character.
   * 
   * This parameter is required.
   * 
   * @example
   * alex-tb***
   */
  name?: string;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      bucketPrefix: 'BucketPrefix',
      bucketRegion: 'BucketRegion',
      description: 'Description',
      name: 'Name',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      bucketPrefix: 'string',
      bucketRegion: 'string',
      description: 'string',
      name: 'string',
      securityToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

