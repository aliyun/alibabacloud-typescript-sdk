// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateStorageBundleRequest extends $dara.Model {
  /**
   * @remarks
   * The region where the gateway cluster resides. You can call the DescribeRegions operation to obtain valid region IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shanghai
   */
  backendBucketRegionId?: string;
  /**
   * @remarks
   * The description of the gateway cluster. The description can be up to 128 characters in length.
   * 
   * @example
   * For testing
   */
  description?: string;
  /**
   * @remarks
   * The name of the gateway cluster. The name must be 1 to 60 characters in length, and can contain letters, Chinese characters, digits, periods (.), underscores (_), and hyphens (-). It must start with a letter or a Chinese character.
   * 
   * This parameter is required.
   * 
   * @example
   * alex-123***
   */
  name?: string;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      backendBucketRegionId: 'BackendBucketRegionId',
      description: 'Description',
      name: 'Name',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backendBucketRegionId: 'string',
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

