// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListManagedAgentsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * 数字员工 ID，使用十进制字符串
   * 
   * @example
   * 123456
   */
  agentId?: string;
  /**
   * @remarks
   * 使用授权模式，SPECIFIED_USERS 为指定用户，ALL_USERS 为所有用户
   * 
   * @example
   * SPECIFIED_USERS
   */
  authMode?: string;
  /**
   * @remarks
   * 数字员工展示名，最长 100 字符
   * 
   * @example
   * 销售助理
   */
  displayName?: string;
  /**
   * @remarks
   * 图谱技术名。未绑定时为空
   * 
   * @example
   * sales_graph
   */
  graphName?: string;
  /**
   * @remarks
   * 数字员工是否启用
   * 
   * @example
   * true
   */
  isActive?: boolean;
  /**
   * @remarks
   * 租户内唯一的数字员工技术名
   * 
   * @example
   * sales_assistant
   */
  operatingObjectName?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'agentId',
      authMode: 'authMode',
      displayName: 'displayName',
      graphName: 'graphName',
      isActive: 'isActive',
      operatingObjectName: 'operatingObjectName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      authMode: 'string',
      displayName: 'string',
      graphName: 'string',
      isActive: 'boolean',
      operatingObjectName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListManagedAgentsResponseBody extends $dara.Model {
  /**
   * @remarks
   * 业务执行状态码，成功时为 200
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * 本页可管理的数字员工摘要，无结果时为空数组
   */
  items?: ListManagedAgentsResponseBodyItems[];
  /**
   * @remarks
   * 业务结果描述，失败时包含错误说明
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * 当前页码。请求从 1 开始，默认第 1 页
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * 每页条数，默认 20，最大 100
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * 本次请求的追踪标识
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  /**
   * @remarks
   * 授权范围和筛选条件内的总记录数
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      items: 'items',
      message: 'message',
      page: 'page',
      pageSize: 'pageSize',
      requestId: 'requestId',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      items: { 'type': 'array', 'itemType': ListManagedAgentsResponseBodyItems },
      message: 'string',
      page: 'number',
      pageSize: 'number',
      requestId: 'string',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

