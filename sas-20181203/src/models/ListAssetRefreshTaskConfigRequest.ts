// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAssetRefreshTaskConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The configuration type. Valid values:
   * - **0**: host refresh task
   * - **1**: cloud service refresh task
   * - **2**: AccessKey scheduled verification task
   * 
   * @example
   * 2
   */
  refreshConfigType?: number;
  /**
   * @remarks
   * The region of the Security Center instance.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The ID of the specified AccessKey record when querying the AccessKey scheduled verification task.
   * 
   * @example
   * 2295
   */
  targetId?: number;
  static names(): { [key: string]: string } {
    return {
      refreshConfigType: 'RefreshConfigType',
      regionId: 'RegionId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      targetId: 'TargetId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      refreshConfigType: 'number',
      regionId: 'string',
      resourceDirectoryAccountId: 'number',
      targetId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

