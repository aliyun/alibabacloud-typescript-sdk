// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RefreshContainerAssetsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the Asset Type of the container to refresh. Valid values:
   * - **IMAGE**: container image.
   * - **CONTAINER**: container.
   * 
   * This parameter is required.
   * 
   * @example
   * IMAGE
   */
  assetType?: string;
  /**
   * @remarks
   * The ID of the member accounts (Alibaba Cloud account) in the resource directory folder.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      assetType: 'AssetType',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetType: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

