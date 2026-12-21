// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSasAttachRecordsResponseBodyAccessList extends $dara.Model {
  /**
   * @remarks
   * The total number of accessed assets.
   * 
   * @example
   * 1001
   */
  allAttachNum?: number;
  /**
   * @remarks
   * The type of the accessed asset. Valid values:
   * - host: Host.
   * - sae: SAE application.
   * 
   * @example
   * host
   */
  assetType?: string;
  /**
   * @remarks
   * The region ID of the accessed asset.
   * 
   * @example
   * cn-hangzhou
   */
  attachRegionId?: string;
  /**
   * @remarks
   * The accessed state of the RASP probe. Valid values:
   * - 0: All accessed.
   * - 1: Partially accessed.
   * - 2: Access failed.
   * - 3: Accessing.
   * - 4: Not accessed.
   * 
   * @example
   * 0
   */
  attachState?: number;
  /**
   * @remarks
   * The RASP probe access switch. Valid values:
   * - ON: Enabled.
   * - OFF: Disabled.
   * 
   * @example
   * ON
   */
  attachSwitch?: string;
  /**
   * @remarks
   * The RASP probe installation message.
   * 
   * @example
   * null
   */
  installMsg?: string;
  /**
   * @remarks
   * The RASP probe installation status. Valid values:
   * - 0: Installation succeeded.
   * - 1: Installing.
   * - 2: Installation failed.
   * - 3: Installation timed out.
   * - 4: Uninstallation succeeded.
   * - 5: Uninstalling.
   * - 6: Uninstallation failed.
   * - 7: Uninstallation timed out.
   * 
   * @example
   * 0
   */
  installState?: number;
  /**
   * @remarks
   * The instance name.
   * 
   * @example
   * ecs-arm
   */
  instanceName?: string;
  /**
   * @remarks
   * The public IP address.
   * 
   * @example
   * 158.162.6.9
   */
  internetIp?: string;
  /**
   * @remarks
   * The private IP address.
   * 
   * @example
   * 120.0.0.1
   */
  intranetIp?: string;
  /**
   * @remarks
   * The number of successfully accessed assets.
   * 
   * @example
   * 998
   */
  successAttachNum?: number;
  /**
   * @remarks
   * The target ID.
   * 
   * @example
   * 1001
   */
  targetId?: string;
  /**
   * @remarks
   * The name of the vendor to which the asset belongs.
   * 
   * @example
   * ALIYUN
   */
  vendorName?: string;
  static names(): { [key: string]: string } {
    return {
      allAttachNum: 'AllAttachNum',
      assetType: 'AssetType',
      attachRegionId: 'AttachRegionId',
      attachState: 'AttachState',
      attachSwitch: 'AttachSwitch',
      installMsg: 'InstallMsg',
      installState: 'InstallState',
      instanceName: 'InstanceName',
      internetIp: 'InternetIp',
      intranetIp: 'IntranetIp',
      successAttachNum: 'SuccessAttachNum',
      targetId: 'TargetId',
      vendorName: 'VendorName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allAttachNum: 'number',
      assetType: 'string',
      attachRegionId: 'string',
      attachState: 'number',
      attachSwitch: 'string',
      installMsg: 'string',
      installState: 'number',
      instanceName: 'string',
      internetIp: 'string',
      intranetIp: 'string',
      successAttachNum: 'number',
      targetId: 'string',
      vendorName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSasAttachRecordsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of RASP probe access records, which can include host or SAE application access records.
   */
  accessList?: DescribeSasAttachRecordsResponseBodyAccessList[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * DF0B5683-6BD3-5FDC-AC67-774F8414DF0A
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of access records. When SAE records are involved, the filtering and merging rules for the list and count are not completely consistent. This value is not guaranteed to be equal to the total number of records counted according to the list rules.
   * 
   * @example
   * 50
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      accessList: 'AccessList',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessList: { 'type': 'array', 'itemType': DescribeSasAttachRecordsResponseBodyAccessList },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.accessList)) {
      $dara.Model.validateArray(this.accessList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

