// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAgentlessScanTaskRequestTargets extends $dara.Model {
  /**
   * @remarks
   * The ID of the source ECS custom image to be remediated. The image must be located in the region specified by the RegionId parameter of the target.
   * 
   * @example
   * m-bp1example123456789
   */
  imageId?: string;
  /**
   * @remarks
   * The name of the source ECS custom image to be remediated.
   * 
   * @example
   * source-image
   */
  originImageName?: string;
  /**
   * @remarks
   * The name of the ECS image generated after the remediation is completed.
   * 
   * @example
   * patched-image-20260909
   */
  outputImageName?: string;
  /**
   * @remarks
   * The region ID of the source image to be remediated, such as cn-hangzhou.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The list of vulnerability identifiers to be remediated in this task. You must specify at least one vulnerability identifier, and the identifiers cannot be empty or duplicate.
   */
  vulnerabilityIds?: string[];
  static names(): { [key: string]: string } {
    return {
      imageId: 'ImageId',
      originImageName: 'OriginImageName',
      outputImageName: 'OutputImageName',
      regionId: 'RegionId',
      vulnerabilityIds: 'VulnerabilityIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageId: 'string',
      originImageName: 'string',
      outputImageName: 'string',
      regionId: 'string',
      vulnerabilityIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.vulnerabilityIds)) {
      $dara.Model.validateArray(this.vulnerabilityIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentlessScanTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The asset selection identifier.
   * 
   * @example
   * AGENTLESS_SCAN_ONCE_TASK_1720145******
   */
  assetSelectionType?: string;
  /**
   * @remarks
   * The retention period of the image, in days. This parameter takes effect only for host detection and does not take effect for user snapshot detection or custom image detection.
   * 
   * @example
   * 1
   */
  autoDeleteDays?: number;
  /**
   * @remarks
   * The idempotency key.
   * 
   * @example
   * 66a9c708-d4a4-4fe
   */
  clientToken?: string;
  /**
   * @remarks
   * The source of the API call, which is used to collect statistics on the number of scan tasks and the amount of scanned data by source. If this parameter is not specified, it is left empty.
   * 
   * @example
   * image-console
   */
  from?: string;
  /**
   * @remarks
   * The region ID. This parameter is usually automatically populated by the gateway.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * Specifies whether to enable the cost-saving mode. Valid values:
   * 
   * - **true**: Enables the cost-saving mode.
   * - **false**: Disables the cost-saving mode.
   * 
   * @example
   * true
   */
  releaseAfterScan?: boolean;
  /**
   * @remarks
   * The ID of the member accounts (Alibaba Cloud account) in the resource folder.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The region ID of the resource to be scanned, such as cn-hangzhou.
   * 
   * @example
   * cn-hangzhou
   */
  resourceRegionId?: string;
  /**
   * @remarks
   * Specifies whether to scan data cloud disks. Valid values:
   * 
   * - **true**: Scans data cloud disks.
   * - **false**: Does not scan data cloud disks.
   * 
   * @example
   * true
   */
  scanDataDisk?: boolean;
  /**
   * @remarks
   * The target type. Valid values:
   * 
   * - **1**: Host detection by using snapshots.
   * - **2**: Host detection by using images.
   * - **3**: User snapshot detection.
   * - **2**: Custom image detection.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  targetType?: number;
  /**
   * @remarks
   * The list of targets for image security remediation. Each target specifies the source image, the region, the name of the remediated image, and the identifiers of the vulnerabilities to be remediated.
   */
  targets?: CreateAgentlessScanTaskRequestTargets[];
  /**
   * @remarks
   * Specifies the UUIDs of the assets to be scanned.
   * 
   * > You can call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to obtain the UUID of the server.
   */
  uuidList?: string[];
  static names(): { [key: string]: string } {
    return {
      assetSelectionType: 'AssetSelectionType',
      autoDeleteDays: 'AutoDeleteDays',
      clientToken: 'ClientToken',
      from: 'From',
      regionId: 'RegionId',
      releaseAfterScan: 'ReleaseAfterScan',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      resourceRegionId: 'ResourceRegionId',
      scanDataDisk: 'ScanDataDisk',
      targetType: 'TargetType',
      targets: 'Targets',
      uuidList: 'UuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetSelectionType: 'string',
      autoDeleteDays: 'number',
      clientToken: 'string',
      from: 'string',
      regionId: 'string',
      releaseAfterScan: 'boolean',
      resourceDirectoryAccountId: 'number',
      resourceRegionId: 'string',
      scanDataDisk: 'boolean',
      targetType: 'number',
      targets: { 'type': 'array', 'itemType': CreateAgentlessScanTaskRequestTargets },
      uuidList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.targets)) {
      $dara.Model.validateArray(this.targets);
    }
    if(Array.isArray(this.uuidList)) {
      $dara.Model.validateArray(this.uuidList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

