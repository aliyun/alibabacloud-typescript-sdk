// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetSyncRefreshRegionRequest extends $dara.Model {
  /**
   * @remarks
   * The access type of the multi-cloud site. Valid values:
   * - **0**: No default site is set. You can select this option.
   * - **1**: The current site is already the default site.
   * 
   * @example
   * 0
   */
  defaultRegion?: number;
  /**
   * @remarks
   * The list of regions to synchronize for the current site.
   */
  regionIds?: string[];
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The cloud asset vendor. Valid values:
   * 
   * - **Tencent**: Tencent Cloud
   * - **HUAWEICLOUD**: Huawei Cloud
   * - **Azure**: Azure
   * - **AWS**: AWS
   * 
   * @example
   * Tencent
   */
  vendor?: string;
  static names(): { [key: string]: string } {
    return {
      defaultRegion: 'DefaultRegion',
      regionIds: 'RegionIds',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultRegion: 'number',
      regionIds: { 'type': 'array', 'itemType': 'string' },
      resourceDirectoryAccountId: 'number',
      vendor: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.regionIds)) {
      $dara.Model.validateArray(this.regionIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

