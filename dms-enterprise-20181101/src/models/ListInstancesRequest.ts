// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * The database type. For valid values, see [DbType parameter description](https://help.aliyun.com/document_detail/198106.html).
   * 
   * @example
   * MySQL
   */
  dbType?: string;
  /**
   * @remarks
   * The environment type. Valid values:
   * - **product**: production environment
   * - **dev**: development environment
   * - **pre**: pre-release environment
   * - **test**: test environment
   * - **sit**: SIT environment
   * - **uat**: UAT environment
   * - **pet**: stress testing environment
   * - **stag**: STAG environment
   * 
   * @example
   * product
   */
  envType?: string;
  /**
   * @remarks
   * The instance source. Valid values:
   * 
   * - **PUBLIC_OWN**: self-managed instance on the Internet
   * - **RDS**: ApsaraDB RDS instance
   * - **ECS_OWN**: self-managed instance on an ECS instance
   * - **VPC_IDC**: self-managed instance in a VPC-connected IDC
   * 
   * @example
   * RDS
   */
  instanceSource?: string;
  /**
   * @remarks
   * The instance status. Valid values:
   * - **NORMAL**: normal
   * - **DISABLE**: disabled
   * 
   * @example
   * NORMAL
   */
  instanceState?: string;
  /**
   * @remarks
   * The network type of the instance. Valid values:
   * - **CLASSIC**: classic network
   * - **VPC**: VPC
   * 
   * @example
   * VPC
   */
  netType?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. The value cannot exceed 100.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @remarks
   * The Alibaba Cloud account UID of the user who calls the API.
   * 
   * @example
   * 21400447956867****
   */
  realLoginUserUid?: string;
  /**
   * @remarks
   * The region ID of the instance.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The search keyword.
   * 
   * @example
   * test
   */
  searchKey?: string;
  /**
   * @remarks
   * Specifies whether to filter instances by security hosting status. Valid values:
   * 
   * - **true**: Only instances with security hosting enabled are returned.
   * - **false**: Only instances with security hosting disabled are returned.
   * - Not specified: Instances are not filtered by security hosting status.
   */
  sellTrust?: boolean;
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) operation to obtain the value of this parameter.
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      dbType: 'DbType',
      envType: 'EnvType',
      instanceSource: 'InstanceSource',
      instanceState: 'InstanceState',
      netType: 'NetType',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      realLoginUserUid: 'RealLoginUserUid',
      region: 'Region',
      searchKey: 'SearchKey',
      sellTrust: 'SellTrust',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbType: 'string',
      envType: 'string',
      instanceSource: 'string',
      instanceState: 'string',
      netType: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      realLoginUserUid: 'string',
      region: 'string',
      searchKey: 'string',
      sellTrust: 'boolean',
      tid: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

