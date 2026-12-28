// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyWebPathRequest extends $dara.Model {
  /**
   * @remarks
   * The web path configuration information in JSON format. The JSON string contains the following fields:
   * 
   * - **webPathType**: the web path type.
   * - **webPath**: the web path.
   * 
   * @example
   * {
   *       "webPathType": "customize",
   *       "webPath": "/root/www****"
   * }
   */
  config?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The asset protected by web directory protection in JSON format. The JSON string contains the following fields:
   * 
   * - **target**: the protected asset.
   * - **targetType**: the asset type. Set the value to uuid.
   * - **flag**: the operation type.
   * 
   * @example
   * [{"target":"0186127a-d33e-4d0c-94fb-8f25f87bc69f","targetType":"uuid","flag":"add"}]
   */
  target?: string;
  /**
   * @remarks
   * The configuration type. Set the value to **web_path**.
   * 
   * @example
   * web_path
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      target: 'Target',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
      resourceDirectoryAccountId: 'number',
      target: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

