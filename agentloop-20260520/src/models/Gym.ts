// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { GymAction } from "./GymAction";
import { GymAsset } from "./GymAsset";


export class GymAssets extends $dara.Model {
  /**
   * @remarks
   * The prompt snapshot entries.
   * 
   * @example
   * [{"assetId":"prompt-system","name":"system.md","targetId":"prompts/system.md","content":"请回答用户的问题。"}]
   */
  prompts?: GymAsset[];
  /**
   * @remarks
   * The skill snapshot entries.
   * 
   * @example
   * [{"name":"support","targetId":"skills/support/SKILL.md","version":"1.0.0"}]
   */
  skills?: GymAsset[];
  /**
   * @remarks
   * Specifies whether the snapshot or returned asset content is truncated.
   * 
   * @example
   * false
   */
  truncated?: boolean;
  static names(): { [key: string]: string } {
    return {
      prompts: 'prompts',
      skills: 'skills',
      truncated: 'truncated',
    };
  }

  static types(): { [key: string]: any } {
    return {
      prompts: { 'type': 'array', 'itemType': GymAsset },
      skills: { 'type': 'array', 'itemType': GymAsset },
      truncated: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.prompts)) {
      $dara.Model.validateArray(this.prompts);
    }
    if(Array.isArray(this.skills)) {
      $dara.Model.validateArray(this.skills);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class Gym extends $dara.Model {
  /**
   * @remarks
   * The list of recent gym action records in descending order of update time. This corresponds to InvokeGymAction. ListGyms omits the params and result fields of each action.
   * 
   * @example
   * [{"action":"smoke","status":"passed","triggerId":"smoke-001"}]
   */
  actions?: GymAction[];
  /**
   * @remarks
   * The gym assets. This field is returned only when includeAssets is set to true in GetGym. The prompt and skill bodies share a 1.5 MiB budget.
   * 
   * @example
   * {"prompts":[{"assetId":"prompt-system","name":"system.md","targetId":"prompts/system.md","content":"请回答用户的问题。"}],"skills":[],"truncated":false}
   */
  assets?: GymAssets;
  /**
   * @remarks
   * The type-specific extended configuration, merged by explicit subfields.
   * 
   * @example
   * {}
   */
  config?: { [key: string]: any };
  /**
   * @remarks
   * The time when the resource was created in ISO 8601 format. The original value is retained upon the first binding.
   * 
   * @example
   * 2026-11-30T08:45:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the gym, which can be up to 512 characters in length.
   * 
   * @example
   * Linux gym for the Q&A bot
   */
  description?: string;
  /**
   * @remarks
   * The desired O&M state. Valid values: active, draining, and disabled.
   * 
   * @example
   * active
   */
  desiredState?: string;
  /**
   * @remarks
   * The display name of the gym, which must be 1 to 128 characters in length.
   * 
   * @example
   * Q&A bot gym
   */
  displayName?: string;
  /**
   * @remarks
   * The gym ID, which is an immutable canonical lowercase UUIDv4 after creation.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440001
   */
  gymId?: string;
  /**
   * @remarks
   * The health diagnostic code. This value is an empty string when the gym is healthy and ready.
   * 
   * @example
   * missing_python
   */
  healthCode?: string;
  /**
   * @remarks
   * The time of the last heartbeat in ISO 8601 format. This field is omitted if the gym has not been registered for the first time.
   * 
   * @example
   * 2026-11-30T08:45:00Z
   */
  lastSeenAt?: string;
  /**
   * @remarks
   * The maximum number of parallel items per run reported by the client gym.yaml file. This parameter is read-only. The value is 0 if the gym is not registered.
   * 
   * @example
   * 4
   */
  maxConcurrency?: number;
  /**
   * @remarks
   * The occupancy status. Valid values: idle, busy, and needs_restore.
   * 
   * @example
   * idle
   */
  occupancy?: string;
  /**
   * @remarks
   * The identifier of the entity that currently occupies the gym, such as a run ID. This value is an empty string when the gym is idle.
   * 
   * @example
   * run_9c314b73e1af55a0
   */
  occupiedBy?: string;
  /**
   * @remarks
   * The read-only runtime and observation information interpreted by the gym type, such as the client version, resource metrics, and in-flight execution progress reported by local_gym. Unreported fields are omitted.
   * 
   * @example
   * {"clientVersion":"0.4.0","protocolVersion":"v1","keyEnrolled":true}
   */
  runtimeInfo?: { [key: string]: any };
  /**
   * @remarks
   * The running status. Valid values: pending, online, degraded, and offline. If the gym is online but fails self-checks, the status converges to degraded.
   * 
   * @example
   * online
   */
  status?: string;
  /**
   * @remarks
   * The type of the gym. This parameter is immutable after creation. The current valid value is local_gym.
   * 
   * @example
   * local_gym
   */
  type?: string;
  /**
   * @remarks
   * The time when the resource was last updated in ISO 8601 format.
   * 
   * @example
   * 2026-11-30T08:45:00Z
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      actions: 'actions',
      assets: 'assets',
      config: 'config',
      createTime: 'createTime',
      description: 'description',
      desiredState: 'desiredState',
      displayName: 'displayName',
      gymId: 'gymId',
      healthCode: 'healthCode',
      lastSeenAt: 'lastSeenAt',
      maxConcurrency: 'maxConcurrency',
      occupancy: 'occupancy',
      occupiedBy: 'occupiedBy',
      runtimeInfo: 'runtimeInfo',
      status: 'status',
      type: 'type',
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actions: { 'type': 'array', 'itemType': GymAction },
      assets: GymAssets,
      config: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      createTime: 'string',
      description: 'string',
      desiredState: 'string',
      displayName: 'string',
      gymId: 'string',
      healthCode: 'string',
      lastSeenAt: 'string',
      maxConcurrency: 'number',
      occupancy: 'string',
      occupiedBy: 'string',
      runtimeInfo: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      status: 'string',
      type: 'string',
      updateTime: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.actions)) {
      $dara.Model.validateArray(this.actions);
    }
    if(this.assets && typeof (this.assets as any).validate === 'function') {
      (this.assets as any).validate();
    }
    if(this.config) {
      $dara.Model.validateMap(this.config);
    }
    if(this.runtimeInfo) {
      $dara.Model.validateMap(this.runtimeInfo);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

