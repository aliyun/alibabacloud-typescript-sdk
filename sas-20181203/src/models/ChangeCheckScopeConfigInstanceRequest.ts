// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChangeCheckScopeConfigInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The list of UUIDs of the cloud assets to add.
   */
  addAssetUuids?: string[];
  /**
   * @remarks
   * The ID of the scan scope configuration.
   * >You can call the [GetCheckScopeConfig](~~GetCheckScopeConfig~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 00cfa8161da093089e6804ba6a33****
   */
  configId?: string;
  /**
   * @remarks
   * The list of UUIDs of the cloud assets to delete.
   */
  deleteAssetUuids?: string[];
  /**
   * @remarks
   * The ID of the resource folder member accounts (Alibaba Cloud account).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The cross-page select-all key.
   * 
   * @example
   * b6d1a39a-f020-4782-af2c-c4b6522*****
   */
  selectionKey?: string;
  static names(): { [key: string]: string } {
    return {
      addAssetUuids: 'AddAssetUuids',
      configId: 'ConfigId',
      deleteAssetUuids: 'DeleteAssetUuids',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      selectionKey: 'SelectionKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addAssetUuids: { 'type': 'array', 'itemType': 'string' },
      configId: 'string',
      deleteAssetUuids: { 'type': 'array', 'itemType': 'string' },
      resourceDirectoryAccountId: 'number',
      selectionKey: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.addAssetUuids)) {
      $dara.Model.validateArray(this.addAssetUuids);
    }
    if(Array.isArray(this.deleteAssetUuids)) {
      $dara.Model.validateArray(this.deleteAssetUuids);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

