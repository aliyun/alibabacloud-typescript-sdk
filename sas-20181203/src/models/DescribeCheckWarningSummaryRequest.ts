// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeCheckWarningSummaryRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the container cluster to query.
   * > You can call the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to query this parameter.
   * 
   * @example
   * c80dae73bd1be442699766b14ffd0****
   */
  clusterId?: string;
  /**
   * @remarks
   * The container field. Valid values:
   * 
   * - **clusterId**: cluster ID
   * - **image**: image name
   * - **imageId**: image ID
   * - **namespace**: namespace
   * 
   * @example
   * namespace
   */
  containerFieldName?: string;
  /**
   * @remarks
   * The value of the container field.
   * 
   * @example
   * c819391d2d520485fa3e81e2dc2ea****
   */
  containerFieldValue?: string;
  /**
   * @remarks
   * The page number for a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The ID of the server group to query.
   * > You can call the [DescribeAllGroups](~~DescribeAllGroups~~) operation to query the server group ID.
   * 
   * @example
   * 123
   */
  groupId?: number;
  /**
   * @remarks
   * The language of the request and response. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page in a paging query.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The name of the baseline check risk item.
   * 
   * @example
   * Redis
   */
  riskName?: string;
  /**
   * @remarks
   * The status of the baseline check. Valid values:
   * - **1**: Failed 
   * - **3**: Passed
   * 
   * @example
   * 1
   */
  riskStatus?: number;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 219.133.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The status of the check item. Valid values:
   * - **1**: Failed
   * - **2**: Verifying 
   * - **3**: Passed 
   * - **5**: Invalid 
   * - **6**: Ignored
   * 
   * @example
   * 1
   */
  status?: string;
  /**
   * @remarks
   * The ID of the baseline check policy.
   * 
   * @example
   * 1
   */
  strategyId?: number;
  /**
   * @remarks
   * The query type. Valid values:
   * - **uuid**: asset ID
   * 
   * @example
   * uuid
   */
  targetType?: string;
  /**
   * @remarks
   * The primary type of the baseline.
   * > You can call the [DescribeRiskType](~~DescribeRiskType~~) operation to query this parameter.
   * 
   * @example
   * database
   */
  typeName?: string;
  /**
   * @remarks
   * The UUID of the asset.
   * > You can call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to query this parameter.
   * 
   * @example
   * f03259d8-1e81-4fae-bcbb-275fb5****
   */
  uuids?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      containerFieldName: 'ContainerFieldName',
      containerFieldValue: 'ContainerFieldValue',
      currentPage: 'CurrentPage',
      groupId: 'GroupId',
      lang: 'Lang',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      riskName: 'RiskName',
      riskStatus: 'RiskStatus',
      sourceIp: 'SourceIp',
      status: 'Status',
      strategyId: 'StrategyId',
      targetType: 'TargetType',
      typeName: 'TypeName',
      uuids: 'Uuids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      containerFieldName: 'string',
      containerFieldValue: 'string',
      currentPage: 'number',
      groupId: 'number',
      lang: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      riskName: 'string',
      riskStatus: 'number',
      sourceIp: 'string',
      status: 'string',
      strategyId: 'number',
      targetType: 'string',
      typeName: 'string',
      uuids: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

