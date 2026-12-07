// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeFileSystemsRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * Limits:
   * 
   * - Valid values of N: 1 to 20.
   * - Maximum length: 128 characters.
   * - Cannot start with `aliyun` or `acs:`.
   * - Cannot contain `http://` or `https://`.
   * 
   * @example
   * testKey
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * Limits:
   * 
   * - Valid values of N: 1 to 20.
   * - Maximum length: 128 characters.
   * - Cannot start with `aliyun` or `acs:`.
   * - Cannot contain `http://` or `https://`.
   * 
   * @example
   * testValue
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeFileSystemsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the file system.
   * - General-purpose NAS: 31a8e4****.
   * - Extreme NAS: must start with extreme-, for example, extreme-0015****.
   * - Cloud Paralleled File System (CPFS) (locally redundant edition): must start with cpfs-, for example, cpfs-125487****.
   * - CPFS SE (zone-redundant edition): must start with cpfsse-, for example, cpfsse-022c71b134****.
   * 
   * @example
   * 31a8e4****
   */
  fileSystemId?: string;
  /**
   * @remarks
   * The type of the file system.
   * 
   * Valid values:
   * 
   * - all (default): Queries all types.
   * - standard: General-purpose NAS.
   * - extreme: Extreme NAS.
   * - cpfs: Cloud Parallel File Storage (locally redundant edition).
   * - cpfsse: Cloud Parallel File Storage SE (zone-redundant edition).
   * 
   * > To query multiple types, separate them with commas.
   * 
   * @example
   * standard
   */
  fileSystemType?: string;
  /**
   * @remarks
   * The page number of the file system list.
   * 
   * Starting value (default): 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of file systems to return on each page for a paged query.
   * 
   * Valid values for paging: 1 to 100.
   * 
   * Default value: 10.
   * 
   * @example
   * 1
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * You can view the resource group ID in the [Resource Management console](https://resourcemanager.console.aliyun.com/resource-groups?).
   * 
   * @example
   * rg-acfmwavnfef****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The storage type. Currently, only the specifications of CPFS for Lingjun are supported for a filtered query. Other file system types are not supported. Valid values:
   * - bm_advance_400
   * - bm_advance_400_large
   * - bm_advance_new
   * - bm_advance_100
   * - cpfslight_100
   * - bm_p100_stepsize_300
   * - bm_p400_stepsize_1
   * - bm_p400_stepsize_300
   * 
   * You can specify multiple specifications at the same time. Separate multiple specifications with commas. Example: bm_advance_400,bm_advance_new.
   * 
   * @example
   * bm_advance_400
   */
  storageType?: string;
  /**
   * @remarks
   * The tags.
   */
  tag?: DescribeFileSystemsRequestTag[];
  /**
   * @remarks
   * The ID of the virtual private cloud (VPC).
   * 
   * The VPC must be the same as that of the Elastic Computing Service (ECS) server to which you want to mount the file system.
   * 
   * @example
   * vpc-bp1sevsgtqvk5gxbl****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      fileSystemId: 'FileSystemId',
      fileSystemType: 'FileSystemType',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      resourceGroupId: 'ResourceGroupId',
      storageType: 'StorageType',
      tag: 'Tag',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileSystemId: 'string',
      fileSystemType: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      resourceGroupId: 'string',
      storageType: 'string',
      tag: { 'type': 'array', 'itemType': DescribeFileSystemsRequestTag },
      vpcId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

