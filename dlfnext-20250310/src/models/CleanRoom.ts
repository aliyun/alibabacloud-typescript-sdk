// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CleanRoomCollaborator } from "./CleanRoomCollaborator";
import { CleanRoomOutputDestination } from "./CleanRoomOutputDestination";


export class CleanRoom extends $dara.Model {
  /**
   * @remarks
   * 该 Clean Room 允许使用的计算运行时类型列表，创建后不可修改，当前支持 MANAGED_SANDBOX。
   */
  allowedRuntimes?: string[];
  /**
   * @remarks
   * 当前调用方所属账号在该 Clean Room 中的参与方别名。
   * 
   * @example
   * partner_a
   */
  callerAlias?: string;
  /**
   * @remarks
   * 当前调用方是否拥有该 Clean Room 的分析运行权限（EXECUTE_CLEAN_ROOM_TASK），仅 GetCleanRoom 和 UpdateCleanRoom 返回。
   * 
   * @example
   * true
   */
  callerCanExecute?: boolean;
  /**
   * @remarks
   * 当前调用方是否拥有该 Clean Room 的管理权限（主账号或具备租户管理权限的调用方返回 true），仅 GetCleanRoom 和 UpdateCleanRoom 返回。
   * 
   * @example
   * true
   */
  callerCanManage?: boolean;
  /**
   * @remarks
   * 当前调用方所属账号在该 Clean Room 中的成员状态，取值：INVITED（待接受邀请）、JOINED（已加入）。
   * 
   * @example
   * JOINED
   */
  callerStatus?: string;
  /**
   * @remarks
   * Clean Room 唯一标识，由服务端生成，格式为 cr- 加 UUID。
   * 
   * @example
   * cr-123e4567-e89b-12d3-a456-426614174000
   */
  cleanRoomId?: string;
  /**
   * @remarks
   * Clean Room 名称，在创建者账号内唯一，创建后不可修改。
   * 
   * @example
   * partner_analytics_room
   */
  cleanRoomName?: string;
  /**
   * @remarks
   * Clean Room 内全部参与方信息（含创建者与被邀请方），仅 GetCleanRoom 和 UpdateCleanRoom 返回。
   */
  collaborators?: CleanRoomCollaborator[];
  /**
   * @remarks
   * Clean Room 备注信息，最长 256 个字符。
   * 
   * @example
   * 多方联合营销分析空间
   */
  comment?: string;
  /**
   * @remarks
   * Clean Room 创建时间，Unix 毫秒时间戳。
   * 
   * @example
   * 1735689600000
   */
  createdAt?: number;
  /**
   * @remarks
   * 创建该 Clean Room 的调用方主体 ARN。
   * 
   * @example
   * acs:ram::1234567890123456:root
   */
  createdBy?: string;
  /**
   * @remarks
   * 由空间创建者配置的分析结果输出目标列表，仅向已加入（JOINED）参与方在 GetCleanRoom 和 UpdateCleanRoom 中返回。
   */
  outputDestinations?: CleanRoomOutputDestination[];
  /**
   * @remarks
   * 创建该 Clean Room 的阿里云主体 ARN。
   * 
   * @example
   * acs:ram::1234567890123456:root
   */
  owner?: string;
  /**
   * @remarks
   * 创建该 Clean Room 的阿里云主账号 ID。
   * 
   * @example
   * 1234567890123456
   */
  ownerTenantId?: number;
  /**
   * @remarks
   * Clean Room 当前状态，取值：ACTIVE（正常运行）。
   * 
   * @example
   * ACTIVE
   */
  status?: string;
  /**
   * @remarks
   * Clean Room 最近一次更新时间，Unix 毫秒时间戳。
   * 
   * @example
   * 1735693200000
   */
  updatedAt?: number;
  /**
   * @remarks
   * 最近一次更新该 Clean Room 的调用方主体 ARN。
   * 
   * @example
   * acs:ram::1234567890123456:root
   */
  updatedBy?: string;
  static names(): { [key: string]: string } {
    return {
      allowedRuntimes: 'allowedRuntimes',
      callerAlias: 'callerAlias',
      callerCanExecute: 'callerCanExecute',
      callerCanManage: 'callerCanManage',
      callerStatus: 'callerStatus',
      cleanRoomId: 'cleanRoomId',
      cleanRoomName: 'cleanRoomName',
      collaborators: 'collaborators',
      comment: 'comment',
      createdAt: 'createdAt',
      createdBy: 'createdBy',
      outputDestinations: 'outputDestinations',
      owner: 'owner',
      ownerTenantId: 'ownerTenantId',
      status: 'status',
      updatedAt: 'updatedAt',
      updatedBy: 'updatedBy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowedRuntimes: { 'type': 'array', 'itemType': 'string' },
      callerAlias: 'string',
      callerCanExecute: 'boolean',
      callerCanManage: 'boolean',
      callerStatus: 'string',
      cleanRoomId: 'string',
      cleanRoomName: 'string',
      collaborators: { 'type': 'array', 'itemType': CleanRoomCollaborator },
      comment: 'string',
      createdAt: 'number',
      createdBy: 'string',
      outputDestinations: { 'type': 'array', 'itemType': CleanRoomOutputDestination },
      owner: 'string',
      ownerTenantId: 'number',
      status: 'string',
      updatedAt: 'number',
      updatedBy: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.allowedRuntimes)) {
      $dara.Model.validateArray(this.allowedRuntimes);
    }
    if(Array.isArray(this.collaborators)) {
      $dara.Model.validateArray(this.collaborators);
    }
    if(Array.isArray(this.outputDestinations)) {
      $dara.Model.validateArray(this.outputDestinations);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

