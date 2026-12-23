// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomCollaborator extends $dara.Model {
  /**
   * @remarks
   * 参与方在 Clean Room 中的唯一别名，同时作为分析 SQL 中引用资产的数据库前缀（<参与方别名>.<资产别名>）。
   * 
   * @example
   * partner_a
   */
  alias?: string;
  /**
   * @remarks
   * 参与方记录创建时间，Unix 毫秒时间戳。
   * 
   * @example
   * 1735689600000
   */
  createdAt?: number;
  /**
   * @remarks
   * 邀请或添加该参与方的调用方主体 ARN。
   * 
   * @example
   * acs:ram::1234567890123456:root
   */
  createdBy?: string;
  /**
   * @remarks
   * 参与方角色，取值：CREATOR（创建者）、COLLABORATOR（协作方）。
   * 
   * @example
   * COLLABORATOR
   */
  role?: string;
  /**
   * @remarks
   * 参与方当前加入状态，取值：INVITED（已邀请待加入）、JOINED（已加入）。
   * 
   * @example
   * JOINED
   */
  status?: string;
  /**
   * @remarks
   * 参与方所属阿里云主账号 ID。
   * 
   * @example
   * 1234567890123456
   */
  tenantId?: number;
  /**
   * @remarks
   * 参与方状态最近一次更新时间，Unix 毫秒时间戳。
   * 
   * @example
   * 1735693200000
   */
  updatedAt?: number;
  /**
   * @remarks
   * 最近一次更新该参与方记录的调用方主体 ARN。
   * 
   * @example
   * acs:ram::9876543210987654:root
   */
  updatedBy?: string;
  static names(): { [key: string]: string } {
    return {
      alias: 'alias',
      createdAt: 'createdAt',
      createdBy: 'createdBy',
      role: 'role',
      status: 'status',
      tenantId: 'tenantId',
      updatedAt: 'updatedAt',
      updatedBy: 'updatedBy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      createdAt: 'number',
      createdBy: 'string',
      role: 'string',
      status: 'string',
      tenantId: 'number',
      updatedAt: 'number',
      updatedBy: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

