// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChangeAssetRefreshTaskConfigRequestAssetRefreshConfigs extends $dara.Model {
  /**
   * @remarks
   * The configuration type. Valid values:
   * - **0**: Host refresh task
   * - **1**: Cloud service refresh task
   * - **2**: Scheduled AccessKey (AK) verification task
   * 
   * @example
   * 2
   */
  refreshConfigType?: number;
  /**
   * @remarks
   * The synchronization cycle. Valid values:
   * 
   *  - **60**: 60 minutes
   *  - **180**: 3 hours
   *  - **360**: 6 hours
   *  - **720**: 12 hours
   *  - **1440**: 1 day
   *  - **10080**: 7 days
   * 
   * @example
   * 360
   */
  schedulePeriod?: number;
  /**
   * @remarks
   * The enabling status of the configuration. Valid values:
   *  - **1**: Enabled
   * - **0**: Disabled
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The ID of the specified AccessKey (AK) record when a scheduled AK verification task is configured.
   * 
   * @example
   * 2308
   */
  targetId?: number;
  /**
   * @remarks
   * The cloud asset vendor. Valid values:
   * 
   * - **3**: Tencent Cloud
   * - **4**: Huawei Cloud
   * - **7**: Amazon Web Services
   * 
   * @example
   * 3
   */
  vendor?: number;
  static names(): { [key: string]: string } {
    return {
      refreshConfigType: 'RefreshConfigType',
      schedulePeriod: 'SchedulePeriod',
      status: 'Status',
      targetId: 'TargetId',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      refreshConfigType: 'number',
      schedulePeriod: 'number',
      status: 'number',
      targetId: 'number',
      vendor: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChangeAssetRefreshTaskConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The list of asset refresh configurations.
   */
  assetRefreshConfigs?: ChangeAssetRefreshTaskConfigRequestAssetRefreshConfigs[];
  /**
   * @remarks
   * The region ID of the Security Center instance.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The member accounts are Alibaba Cloud accounts.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      assetRefreshConfigs: 'AssetRefreshConfigs',
      regionId: 'RegionId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetRefreshConfigs: { 'type': 'array', 'itemType': ChangeAssetRefreshTaskConfigRequestAssetRefreshConfigs },
      regionId: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.assetRefreshConfigs)) {
      $dara.Model.validateArray(this.assetRefreshConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

