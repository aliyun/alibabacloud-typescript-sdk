// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWarningMachinesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the container cluster to query.
   * > You can call the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to obtain this parameter.
   * 
   * @example
   * c7e3c5b420a7947c2933303144688****
   */
  clusterId?: string;
  /**
   * @remarks
   * The container search field. Valid values:
   * 
   * - **CONTAINER_ID**: the container ID.
   * - **IMAGE**: the image name.
   * - **NAMESPACE**: the namespace.
   * - **NODE_NAME**: the node name.
   * - **POD_IP**: the pod IP address.
   * - **HOST_IP**: the host IP address.
   * - **INSTANCE_ID**: the instance ID.
   * 
   * @example
   * containerId
   */
  containerFieldName?: string;
  /**
   * @remarks
   * The value of the container search field.
   * 
   * @example
   * c8bb3ef0f5ccf45508f0fd1ffc200****
   */
  containerFieldValue?: string;
  /**
   * @remarks
   * The page number of the page to return. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The ID of the asset group to query.
   * > You can call the [DescribeAllGroups](https://help.aliyun.com/document_detail/130972.html) operation to obtain this parameter.
   * 
   * @example
   * 123
   */
  groupId?: number;
  /**
   * @remarks
   * Specifies whether risks exist. Valid values:
   * 
   * - **1**: Risks exist.
   * - **0**: No risks exist.
   * 
   * @example
   * 1
   */
  haveRisk?: number;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The name of the server on which the baseline check is performed.
   * 
   * @example
   * oracle-win-001****
   */
  machineName?: string;
  /**
   * @remarks
   * The number of server entries to return per page in a paging query. Default value: **10**, which indicates that 10 server entries are returned per page. Maximum value: 100.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The ID of the risk item.
   * 
   * > You can call the [DescribeCheckWarningSummary](~~DescribeCheckWarningSummary~~) operation to obtain the risk item ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 196
   */
  riskId?: number;
  /**
   * @remarks
   * The IP address of the access source.
   * 
   * @example
   * 1.2.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The ID of the baseline check policy.
   * 
   * @example
   * 16
   */
  strategyId?: number;
  /**
   * @remarks
   * The query type. Valid values:
   * 
   * - **containerId**: the container ID
   * - **uuid**: the asset ID
   * 
   * @example
   * uuid
   */
  targetType?: string;
  /**
   * @remarks
   * The IDs of the servers on which baseline checks are performed. Separate multiple IDs with commas (,).
   * 
   * @example
   * 9888955c-0076-49da-bd9c-34f5492b****
   */
  uuids?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      containerFieldName: 'ContainerFieldName',
      containerFieldValue: 'ContainerFieldValue',
      currentPage: 'CurrentPage',
      groupId: 'GroupId',
      haveRisk: 'HaveRisk',
      lang: 'Lang',
      machineName: 'MachineName',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      riskId: 'RiskId',
      sourceIp: 'SourceIp',
      strategyId: 'StrategyId',
      targetType: 'TargetType',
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
      haveRisk: 'number',
      lang: 'string',
      machineName: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      riskId: 'number',
      sourceIp: 'string',
      strategyId: 'number',
      targetType: 'string',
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

