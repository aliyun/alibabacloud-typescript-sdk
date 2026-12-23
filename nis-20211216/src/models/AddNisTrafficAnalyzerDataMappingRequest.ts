// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddNisTrafficAnalyzerDataMappingRequest extends $dara.Model {
  /**
   * @remarks
   * 待关联的数据源 ID。业务必填。TrFlowlog 和 VpcFlowlog 填写流日志 ID，不能填写转发路由器、VPC 或交换机 ID；CbwpMetric 填写共享带宽实例 ID。
   * 
   * @example
   * fl-bp1example****
   */
  dataSourceId?: string;
  /**
   * @remarks
   * 数据源所属账号 ID，使用数字字符串。当前账号接入可不传；该参数不提供跨账号访问授权。
   * 
   * @example
   * 190681413861****
   */
  dataSourceOwnerId?: string;
  /**
   * @remarks
   * 数据源所在的地域 ID。业务必填。请填写数据源的实际地域，且该地域需支持所选类型的数据源接入。
   * 
   * @example
   * cn-hangzhou
   */
  dataSourceRegionId?: string;
  /**
   * @remarks
   * 业务必填。数据源类型，区分大小写。
   * 
   * - `TrFlowlog`：转发路由器流日志。
   * - `VpcFlowlog`：VPC 流日志。
   * - `CbwpMetric`：共享带宽指标数据。
   * 
   * @example
   * VpcFlowlog
   */
  dataSourceType?: string;
  /**
   * @remarks
   * 是否只校验请求。
   * 
   * - `true`：校验参数、资源归属和接入条件，不创建映射；校验通过返回错误码 `DryRunOperation`。
   * - `false` 或不传：执行添加。
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * 数据源映射的名称，用于识别该关联。
   * 
   * @example
   * vpc-flowlog-main
   */
  mappingName?: string;
  /**
   * @remarks
   * 流量分析器 ID。业务必填，不能省略。分析器需属于当前调用账号且处于允许添加数据源的状态。
   * 
   * @example
   * nta-e821ed6cdb504a4e****
   */
  trafficAnalyzerId?: string;
  static names(): { [key: string]: string } {
    return {
      dataSourceId: 'DataSourceId',
      dataSourceOwnerId: 'DataSourceOwnerId',
      dataSourceRegionId: 'DataSourceRegionId',
      dataSourceType: 'DataSourceType',
      dryRun: 'DryRun',
      mappingName: 'MappingName',
      trafficAnalyzerId: 'TrafficAnalyzerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSourceId: 'string',
      dataSourceOwnerId: 'string',
      dataSourceRegionId: 'string',
      dataSourceType: 'string',
      dryRun: 'boolean',
      mappingName: 'string',
      trafficAnalyzerId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

