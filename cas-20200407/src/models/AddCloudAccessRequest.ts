// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddCloudAccessRequest extends $dara.Model {
  /**
   * @remarks
   * The cloud service provider. Currently, only Tencent Cloud (**Tencent**) is supported. Note: This parameter is required. If it is not specified, the API returns a MissingParameter (400) error.
   * 
   * @example
   * Tencent
   */
  cloudName?: string;
  /**
   * @remarks
   * The secret ID for accessing the cloud resource set. Note: This parameter is required. If it is not specified, the API returns a MissingParameter (400) error.
   * 
   * @example
   * xcxx
   */
  secretId?: string;
  /**
   * @remarks
   * The access key secret. Valid values:
   * 
   * 1. If AkType is set to primary:
   * - **Tencent**: The SecretAccessKey of the primary account.
   * 
   * 2. If AkType is set to sub:
   * - **Tencent**: The SecretAccessKey of the sub-account.
   * 
   * Note: This parameter is required. If it is not specified, the API returns a MissingParameter (400) error.
   * 
   * @example
   * xxx
   */
  secretKey?: string;
  static names(): { [key: string]: string } {
    return {
      cloudName: 'CloudName',
      secretId: 'SecretId',
      secretKey: 'SecretKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloudName: 'string',
      secretId: 'string',
      secretKey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

