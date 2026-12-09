// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MigrationJobSourceCluster extends $dara.Model {
  /**
   * @remarks
   * instanceId
   * 
   * @example
   * es-cn-1234567890abc****
   */
  instanceId?: string;
  /**
   * @remarks
   * type
   * 
   * @example
   * CloudInstance
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'instanceId',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MigrationJobStatusResult extends $dara.Model {
  /**
   * @remarks
   * code
   * 
   * @example
   * SOURCE_XPACK_CHECK
   */
  code?: string;
  /**
   * @remarks
   * success
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MigrationJobTargetCluster extends $dara.Model {
  /**
   * @remarks
   * type
   * 
   * @example
   * es-cn-2345678901bcd****
   */
  instanceId?: string;
  /**
   * @remarks
   * type
   * 
   * @example
   * CloudInstance
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'instanceId',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MigrationJob extends $dara.Model {
  /**
   * @remarks
   * currentState
   * 
   * @example
   * FINAL
   */
  currentState?: string;
  /**
   * @remarks
   * disableSourceClusterAuth
   */
  disableSourceClusterAuth?: boolean;
  /**
   * @remarks
   * disableTargetClusterAuth
   */
  disableTargetClusterAuth?: boolean;
  /**
   * @remarks
   * endTime
   * 
   * @example
   * 1767229200000
   */
  endTime?: number;
  /**
   * @remarks
   * migrationJobId
   * 
   * @example
   * mj-cn-1234567890abc****
   */
  migrationJobId?: string;
  /**
   * @remarks
   * phase
   * 
   * @example
   * FINISH
   */
  phase?: string;
  /**
   * @remarks
   * sourceCluster
   */
  sourceCluster?: MigrationJobSourceCluster;
  /**
   * @remarks
   * startTime
   * 
   * @example
   * 1767225600000
   */
  startTime?: number;
  /**
   * @remarks
   * statusResult
   */
  statusResult?: MigrationJobStatusResult[];
  /**
   * @remarks
   * targetCluster
   */
  targetCluster?: MigrationJobTargetCluster;
  /**
   * @remarks
   * updateTime
   * 
   * @example
   * 1767229200000
   */
  updateTime?: number;
  static names(): { [key: string]: string } {
    return {
      currentState: 'currentState',
      disableSourceClusterAuth: 'disableSourceClusterAuth',
      disableTargetClusterAuth: 'disableTargetClusterAuth',
      endTime: 'endTime',
      migrationJobId: 'migrationJobId',
      phase: 'phase',
      sourceCluster: 'sourceCluster',
      startTime: 'startTime',
      statusResult: 'statusResult',
      targetCluster: 'targetCluster',
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentState: 'string',
      disableSourceClusterAuth: 'boolean',
      disableTargetClusterAuth: 'boolean',
      endTime: 'number',
      migrationJobId: 'string',
      phase: 'string',
      sourceCluster: MigrationJobSourceCluster,
      startTime: 'number',
      statusResult: { 'type': 'array', 'itemType': MigrationJobStatusResult },
      targetCluster: MigrationJobTargetCluster,
      updateTime: 'number',
    };
  }

  validate() {
    if(this.sourceCluster && typeof (this.sourceCluster as any).validate === 'function') {
      (this.sourceCluster as any).validate();
    }
    if(Array.isArray(this.statusResult)) {
      $dara.Model.validateArray(this.statusResult);
    }
    if(this.targetCluster && typeof (this.targetCluster as any).validate === 'function') {
      (this.targetCluster as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

