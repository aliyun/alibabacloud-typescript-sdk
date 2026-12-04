// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListManagedAgentsRequest extends $dara.Model {
  /**
   * @remarks
   * 平台应用 Token（控制台签发）。传入后将以 opsUserId 或 opsUserCode 指定的用户身份执行
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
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
   * 启用状态筛选。true 查询启用记录，false 查询停用记录，缺省查询两种状态
   * 
   * @example
   * true
   */
  isActive?: boolean;
  /**
   * @remarks
   * 用于匹配数字员工技术名或展示名的关键词，不区分大小写
   * 
   * @example
   * 销售
   */
  keyword?: string;
  /**
   * @remarks
   * 代理用户标识值，与应用凭证配置的标识对应（winnexo_uid、source_uid 或用户属性编码）；与 opsUserId 任选其一传递，同时传递时以 opsUserId 为准
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * 代理用户标识值，与应用凭证配置的标识对应（winnexo_uid、source_uid 或用户属性编码）；与 opsUserCode 任选其一传递，同时传递时以 opsUserId 为准
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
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
   * 租户ID，公共参数，缺省时使用调用方默认租户
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      graphName: 'graphName',
      isActive: 'isActive',
      keyword: 'keyword',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      page: 'page',
      pageSize: 'pageSize',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      graphName: 'string',
      isActive: 'boolean',
      keyword: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      page: 'number',
      pageSize: 'number',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

