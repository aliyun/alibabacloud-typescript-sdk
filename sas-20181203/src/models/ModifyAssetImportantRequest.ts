// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyAssetImportantRequest extends $dara.Model {
  /**
   * @remarks
   * The importance level. Valid values:
   * 
   * - **0**: Test.
   * - **1**: Normal.
   * - **2**: Important.
   * 
   * @example
   * 0
   */
  importantCode?: number;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The list of server UUIDs. Separate multiple UUIDs with commas (,).
   * > You can call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to obtain this parameter.
   * 
   * @example
   * 076a446d-df7d-424c-bdc5-bb5dc7f1****
   */
  uuidList?: string;
  static names(): { [key: string]: string } {
    return {
      importantCode: 'ImportantCode',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uuidList: 'UuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      importantCode: 'number',
      resourceDirectoryAccountId: 'number',
      uuidList: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

