// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { NodeSnapshot } from "./NodeSnapshot";
import { UnschedulableNodeDetail } from "./UnschedulableNodeDetail";
import { ResourceDiagnosisDetail } from "./ResourceDiagnosisDetail";


export class GetQuotaWorkloadDiagnosisResponseBodyDiagnosisResourceDiagnosis extends $dara.Model {
  ancestorQuotaLimit?: ResourceDiagnosisDetail;
  queueStrategyLimit?: ResourceDiagnosisDetail;
  selfQuotaLimit?: ResourceDiagnosisDetail;
  userLimit?: ResourceDiagnosisDetail;
  static names(): { [key: string]: string } {
    return {
      ancestorQuotaLimit: 'AncestorQuotaLimit',
      queueStrategyLimit: 'QueueStrategyLimit',
      selfQuotaLimit: 'SelfQuotaLimit',
      userLimit: 'UserLimit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ancestorQuotaLimit: ResourceDiagnosisDetail,
      queueStrategyLimit: ResourceDiagnosisDetail,
      selfQuotaLimit: ResourceDiagnosisDetail,
      userLimit: ResourceDiagnosisDetail,
    };
  }

  validate() {
    if(this.ancestorQuotaLimit && typeof (this.ancestorQuotaLimit as any).validate === 'function') {
      (this.ancestorQuotaLimit as any).validate();
    }
    if(this.queueStrategyLimit && typeof (this.queueStrategyLimit as any).validate === 'function') {
      (this.queueStrategyLimit as any).validate();
    }
    if(this.selfQuotaLimit && typeof (this.selfQuotaLimit as any).validate === 'function') {
      (this.selfQuotaLimit as any).validate();
    }
    if(this.userLimit && typeof (this.userLimit as any).validate === 'function') {
      (this.userLimit as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetQuotaWorkloadDiagnosisResponseBodyDiagnosisSchedulingDiagnosis extends $dara.Model {
  availableNodeNames?: string[];
  /**
   * @example
   * 1
   */
  schedulableNum?: number;
  /**
   * @example
   * 5
   */
  taskNum?: number;
  totalNodes?: NodeSnapshot[];
  unschedulableNodes?: UnschedulableNodeDetail[];
  static names(): { [key: string]: string } {
    return {
      availableNodeNames: 'AvailableNodeNames',
      schedulableNum: 'SchedulableNum',
      taskNum: 'TaskNum',
      totalNodes: 'TotalNodes',
      unschedulableNodes: 'UnschedulableNodes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availableNodeNames: { 'type': 'array', 'itemType': 'string' },
      schedulableNum: 'number',
      taskNum: 'number',
      totalNodes: { 'type': 'array', 'itemType': NodeSnapshot },
      unschedulableNodes: { 'type': 'array', 'itemType': UnschedulableNodeDetail },
    };
  }

  validate() {
    if(Array.isArray(this.availableNodeNames)) {
      $dara.Model.validateArray(this.availableNodeNames);
    }
    if(Array.isArray(this.totalNodes)) {
      $dara.Model.validateArray(this.totalNodes);
    }
    if(Array.isArray(this.unschedulableNodes)) {
      $dara.Model.validateArray(this.unschedulableNodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetQuotaWorkloadDiagnosisResponseBodyDiagnosis extends $dara.Model {
  /**
   * @remarks
   * The resource diagnostic information.
   */
  resourceDiagnosis?: GetQuotaWorkloadDiagnosisResponseBodyDiagnosisResourceDiagnosis;
  schedulingDiagnosis?: GetQuotaWorkloadDiagnosisResponseBodyDiagnosisSchedulingDiagnosis;
  /**
   * @remarks
   * The workload ID.
   * 
   * @example
   * dlc123434555
   */
  workloadId?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDiagnosis: 'ResourceDiagnosis',
      schedulingDiagnosis: 'SchedulingDiagnosis',
      workloadId: 'WorkloadId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDiagnosis: GetQuotaWorkloadDiagnosisResponseBodyDiagnosisResourceDiagnosis,
      schedulingDiagnosis: GetQuotaWorkloadDiagnosisResponseBodyDiagnosisSchedulingDiagnosis,
      workloadId: 'string',
    };
  }

  validate() {
    if(this.resourceDiagnosis && typeof (this.resourceDiagnosis as any).validate === 'function') {
      (this.resourceDiagnosis as any).validate();
    }
    if(this.schedulingDiagnosis && typeof (this.schedulingDiagnosis as any).validate === 'function') {
      (this.schedulingDiagnosis as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetQuotaWorkloadDiagnosisResponseBodySchedulingDiagnosis extends $dara.Model {
  /**
   * @remarks
   * The names of available nodes.
   */
  availableNodeNames?: string[];
  /**
   * @remarks
   * The number of schedulable instances.
   * 
   * @example
   * 1
   */
  schedulableNum?: number;
  /**
   * @remarks
   * The number of instances.
   * 
   * @example
   * 2
   */
  taskNum?: number;
  /**
   * @remarks
   * The information about all nodes.
   */
  totalNodes?: NodeSnapshot[];
  /**
   * @remarks
   * The information about unschedulable nodes.
   */
  unschedulableNodes?: UnschedulableNodeDetail[];
  static names(): { [key: string]: string } {
    return {
      availableNodeNames: 'AvailableNodeNames',
      schedulableNum: 'SchedulableNum',
      taskNum: 'TaskNum',
      totalNodes: 'TotalNodes',
      unschedulableNodes: 'UnschedulableNodes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      availableNodeNames: { 'type': 'array', 'itemType': 'string' },
      schedulableNum: 'number',
      taskNum: 'number',
      totalNodes: { 'type': 'array', 'itemType': NodeSnapshot },
      unschedulableNodes: { 'type': 'array', 'itemType': UnschedulableNodeDetail },
    };
  }

  validate() {
    if(Array.isArray(this.availableNodeNames)) {
      $dara.Model.validateArray(this.availableNodeNames);
    }
    if(Array.isArray(this.totalNodes)) {
      $dara.Model.validateArray(this.totalNodes);
    }
    if(Array.isArray(this.unschedulableNodes)) {
      $dara.Model.validateArray(this.unschedulableNodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetQuotaWorkloadDiagnosisResponseBody extends $dara.Model {
  /**
   * @remarks
   * The diagnostic information.
   */
  diagnosis?: GetQuotaWorkloadDiagnosisResponseBodyDiagnosis;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 18D5A1C6-14B8-545E-8408-0A7DDB4C6B5E
   */
  requestId?: string;
  /**
   * @remarks
   * The scheduling diagnostic information.
   */
  schedulingDiagnosis?: GetQuotaWorkloadDiagnosisResponseBodySchedulingDiagnosis;
  static names(): { [key: string]: string } {
    return {
      diagnosis: 'Diagnosis',
      requestId: 'RequestId',
      schedulingDiagnosis: 'SchedulingDiagnosis',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diagnosis: GetQuotaWorkloadDiagnosisResponseBodyDiagnosis,
      requestId: 'string',
      schedulingDiagnosis: GetQuotaWorkloadDiagnosisResponseBodySchedulingDiagnosis,
    };
  }

  validate() {
    if(this.diagnosis && typeof (this.diagnosis as any).validate === 'function') {
      (this.diagnosis as any).validate();
    }
    if(this.schedulingDiagnosis && typeof (this.schedulingDiagnosis as any).validate === 'function') {
      (this.schedulingDiagnosis as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

