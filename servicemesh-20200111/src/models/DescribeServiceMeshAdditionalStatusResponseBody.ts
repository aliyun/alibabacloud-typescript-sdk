// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeServiceMeshAdditionalStatusResponseBodyClusterStatusApiServerLoadBalancerStatus extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the SLB instance is locked. Valid values:
   * 
   * - `true`: The SLB instance is locked.
   * 
   * - `false`: The SLB instance is not locked.
   * 
   * @example
   * false
   */
  locked?: boolean;
  /**
   * @remarks
   * The billing method of the SLB instance. Valid values:
   * 
   * - `PrePay`: subscription
   * 
   * - `PayOnDemand`: pay-as-you-go
   * 
   * @example
   * PrePay
   */
  payType?: string;
  /**
   * @remarks
   * Indicates whether the SLB instance is reused. Valid values:
   * 
   * - `true`: The SLB instance is reused.
   * 
   * - `false`: The SLB instance is not reused.
   * 
   * @example
   * false
   */
  reused?: boolean;
  /**
   * @remarks
   * The status of the number of backend servers of the SLB instance. Valid values:
   * 
   * - `too_much`: The number of backend servers is greater than expected.
   * 
   * - `num_exact`: The number of backend servers is as expected.
   * 
   * - `too_little`: The number of backend servers is less than expected.
   * 
   * @example
   * num_exact
   */
  SLBBackEndServerNumStatus?: string;
  /**
   * @remarks
   * The status of the SLB instance. Valid values:
   * 
   * - `exist`: The SLB instance exists.
   * 
   * - `not_exist`: The SLB instance does not exist.
   * 
   * - `conflict`: A conflict is detected.
   * 
   * - `failed`: The check failed.
   * 
   * - `time_out`: The check timed out.
   * 
   * @example
   * exist
   */
  SLBExistStatus?: string;
  static names(): { [key: string]: string } {
    return {
      locked: 'Locked',
      payType: 'PayType',
      reused: 'Reused',
      SLBBackEndServerNumStatus: 'SLBBackEndServerNumStatus',
      SLBExistStatus: 'SLBExistStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      locked: 'boolean',
      payType: 'string',
      reused: 'boolean',
      SLBBackEndServerNumStatus: 'string',
      SLBExistStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshAdditionalStatusResponseBodyClusterStatusCanaryPilotLoadBalancerStatus extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the SLB instance has a financial lock. Valid values:
   * 
   * - `true`: The SLB instance has a financial lock.
   * 
   * - `false`: The SLB instance does not have a financial lock.
   * 
   * @example
   * false
   */
  locked?: boolean;
  /**
   * @remarks
   * The billing method of the SLB instance. Valid values:
   * 
   * - `PrePay`: subscription
   * 
   * - `PayOnDemand` (default): pay-as-you-go
   * 
   * @example
   * PayOnDemand
   */
  payType?: string;
  /**
   * @remarks
   * Indicates whether the SLB instance is reused. Valid values:
   * 
   * - `true`: The SLB instance is reused. A listener that is not for the service mesh is detected on the SLB instance.
   * 
   * - `false`: The SLB instance is not reused.
   * 
   * @example
   * false
   */
  reused?: boolean;
  /**
   * @remarks
   * The status of the number of backend servers of the SLB instance. Valid values:
   * 
   * - `num_exact`: The number is as expected.
   * 
   * - `too_much`: The number of backend servers is too large.
   * 
   * - `too_little`: The number of backend servers is too small.
   * 
   * @example
   * num_exact
   */
  SLBBackEndServerNumStatus?: string;
  /**
   * @remarks
   * Indicates whether the SLB instance exists. Valid values:
   * 
   * - `exist`: The SLB instance exists.
   * 
   * - `not_exist`: The SLB instance does not exist.
   * 
   * - `time_out`: A timeout occurred when obtaining the status.
   * 
   * - `failed`: The instance is invalid.
   * 
   * @example
   * exist
   */
  SLBExistStatus?: string;
  static names(): { [key: string]: string } {
    return {
      locked: 'Locked',
      payType: 'PayType',
      reused: 'Reused',
      SLBBackEndServerNumStatus: 'SLBBackEndServerNumStatus',
      SLBExistStatus: 'SLBExistStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      locked: 'boolean',
      payType: 'string',
      reused: 'boolean',
      SLBBackEndServerNumStatus: 'string',
      SLBExistStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshAdditionalStatusResponseBodyClusterStatusPilotLoadBalancerStatus extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the SLB instance is locked. Valid values:
   * 
   * - `true`: The SLB instance is locked.
   * 
   * - `false`: The SLB instance is not locked.
   * 
   * @example
   * false
   */
  locked?: boolean;
  /**
   * @remarks
   * The billing method of the SLB instance. Valid values:
   * 
   * - `PrePay`: subscription
   * 
   * - `PayOnDemand`: pay-as-you-go
   * 
   * @example
   * PayOnDemand
   */
  payType?: string;
  /**
   * @remarks
   * Indicates whether the SLB instance is reused. Valid values:
   * 
   * - `true`: The SLB instance is reused.
   * 
   * - `false`: The SLB instance is not reused.
   * 
   * @example
   * true
   */
  reused?: boolean;
  /**
   * @remarks
   * The status of the number of backend servers of the SLB instance. Valid values:
   * 
   * - `too_much`: The number of backend servers is greater than expected.
   * 
   * - `num_exact`: The number of backend servers is as expected.
   * 
   * - `too_little`: The number of backend servers is less than expected.
   * 
   * @example
   * num_exact
   */
  SLBBackEndServerNumStatus?: string;
  /**
   * @remarks
   * The status of the SLB instance. Valid values:
   * 
   * - `exist`: The SLB instance exists.
   * 
   * - `not_exist`: The SLB instance does not exist.
   * 
   * - `conflict`: A conflict is detected.
   * 
   * - `failed`: The check failed.
   * 
   * - `time_out`: The check timed out.
   * 
   * @example
   * exist
   */
  SLBExistStatus?: string;
  static names(): { [key: string]: string } {
    return {
      locked: 'Locked',
      payType: 'PayType',
      reused: 'Reused',
      SLBBackEndServerNumStatus: 'SLBBackEndServerNumStatus',
      SLBExistStatus: 'SLBExistStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      locked: 'boolean',
      payType: 'string',
      reused: 'boolean',
      SLBBackEndServerNumStatus: 'string',
      SLBExistStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshAdditionalStatusResponseBodyClusterStatus extends $dara.Model {
  /**
   * @remarks
   * The status of the access log project. Valid values:
   * 
   * - `exist`: The project exists.
   * 
   * - `not_exist`: The project does not exist.
   * 
   * - `failed`: The check failed.
   * 
   * - `time_out`: The check timed out.
   * 
   * @example
   * exist
   */
  accessLogProjectStatus?: string;
  /**
   * @remarks
   * The status of the elastic IP address (EIP) that is attached to the API Server. Valid values:
   * 
   * - `exist`: The EIP exists.
   * 
   * - `not_exist`: The EIP does not exist.
   * 
   * - `failed`: The check failed.
   * 
   * - `time_out`: The check timed out.
   * 
   * - `not_in_use`: The EIP is not attached to the API Server.
   * 
   * - `locked`: The EIP is locked.
   * 
   * @example
   * exist
   */
  apiServerEIPStatus?: string;
  /**
   * @remarks
   * The status of API Server load balancing.
   */
  apiServerLoadBalancerStatus?: DescribeServiceMeshAdditionalStatusResponseBodyClusterStatusApiServerLoadBalancerStatus;
  /**
   * @remarks
   * The status of the audit log project. Valid values:
   * 
   * - `exist`: The project exists.
   * 
   * - `not exist`: The project does not exist.
   * 
   * @example
   * exist
   */
  auditProjectStatus?: string;
  /**
   * @remarks
   * The status of the EIP for the canary release version of Pilot.
   * 
   * @example
   * exist
   */
  canaryPilotEIPStatus?: string;
  /**
   * @remarks
   * The status of Pilot load balancing for the canary release version.
   */
  canaryPilotLoadBalancerStatus?: DescribeServiceMeshAdditionalStatusResponseBodyClusterStatusCanaryPilotLoadBalancerStatus;
  /**
   * @remarks
   * The status of the control plane log project. Valid values:
   * 
   * - `exist`: The project exists.
   * 
   * - `not_exist`: The project does not exist.
   * 
   * - `failed`: The check failed.
   * 
   * - `time_out`: The check timed out.
   * 
   * @example
   * exist
   */
  controlPlaneProjectStatus?: string;
  /**
   * @remarks
   * The Logtail installation status of each data plane cluster.
   */
  logtailStatusRecord?: { [key: string]: any };
  /**
   * @remarks
   * The status of the EIP that is attached to Pilot. Valid values:
   * 
   * - `exist`: The EIP exists.
   * 
   * - `not_exist`: The EIP does not exist.
   * 
   * - `failed`: The check failed.
   * 
   * - `time_out`: The check timed out.
   * 
   * - `not_in_use`: The EIP is not attached to the API Server.
   * 
   * - `locked`: The EIP is locked.
   * 
   * @example
   * exist
   */
  pilotEIPStatus?: string;
  /**
   * @remarks
   * The status of Pilot load balancing.
   */
  pilotLoadBalancerStatus?: DescribeServiceMeshAdditionalStatusResponseBodyClusterStatusPilotLoadBalancerStatus;
  /**
   * @remarks
   * The status of the RAM OAuth application that is integrated with the service mesh topology. Valid values:
   * 
   * - `exist`: The application exists.
   * 
   * - `reused`: The application is reused.
   * 
   * - `not_exist`: The application does not exist.
   * 
   * - `failed`: The check failed.
   * 
   * - `time_out`: The check timed out.
   * 
   * @example
   * reused
   */
  RAMApplicationStatus?: string;
  /**
   * @remarks
   * The reuse status of the service mesh security group. Valid values:
   * 
   * - `reused`: The security group is reused.
   * 
   * - `not_reused`: The security group is not reused.
   * 
   * - `failed`: The check failed.
   * 
   * - `time_out`: The check timed out.
   * 
   * @example
   * reused
   */
  sgStatus?: string;
  static names(): { [key: string]: string } {
    return {
      accessLogProjectStatus: 'AccessLogProjectStatus',
      apiServerEIPStatus: 'ApiServerEIPStatus',
      apiServerLoadBalancerStatus: 'ApiServerLoadBalancerStatus',
      auditProjectStatus: 'AuditProjectStatus',
      canaryPilotEIPStatus: 'CanaryPilotEIPStatus',
      canaryPilotLoadBalancerStatus: 'CanaryPilotLoadBalancerStatus',
      controlPlaneProjectStatus: 'ControlPlaneProjectStatus',
      logtailStatusRecord: 'LogtailStatusRecord',
      pilotEIPStatus: 'PilotEIPStatus',
      pilotLoadBalancerStatus: 'PilotLoadBalancerStatus',
      RAMApplicationStatus: 'RAMApplicationStatus',
      sgStatus: 'SgStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessLogProjectStatus: 'string',
      apiServerEIPStatus: 'string',
      apiServerLoadBalancerStatus: DescribeServiceMeshAdditionalStatusResponseBodyClusterStatusApiServerLoadBalancerStatus,
      auditProjectStatus: 'string',
      canaryPilotEIPStatus: 'string',
      canaryPilotLoadBalancerStatus: DescribeServiceMeshAdditionalStatusResponseBodyClusterStatusCanaryPilotLoadBalancerStatus,
      controlPlaneProjectStatus: 'string',
      logtailStatusRecord: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      pilotEIPStatus: 'string',
      pilotLoadBalancerStatus: DescribeServiceMeshAdditionalStatusResponseBodyClusterStatusPilotLoadBalancerStatus,
      RAMApplicationStatus: 'string',
      sgStatus: 'string',
    };
  }

  validate() {
    if(this.apiServerLoadBalancerStatus && typeof (this.apiServerLoadBalancerStatus as any).validate === 'function') {
      (this.apiServerLoadBalancerStatus as any).validate();
    }
    if(this.canaryPilotLoadBalancerStatus && typeof (this.canaryPilotLoadBalancerStatus as any).validate === 'function') {
      (this.canaryPilotLoadBalancerStatus as any).validate();
    }
    if(this.logtailStatusRecord) {
      $dara.Model.validateMap(this.logtailStatusRecord);
    }
    if(this.pilotLoadBalancerStatus && typeof (this.pilotLoadBalancerStatus as any).validate === 'function') {
      (this.pilotLoadBalancerStatus as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshAdditionalStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status of the cluster.
   */
  clusterStatus?: DescribeServiceMeshAdditionalStatusResponseBodyClusterStatus;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 11fd0027-c27e-41bb-a565-75583054****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      clusterStatus: 'ClusterStatus',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterStatus: DescribeServiceMeshAdditionalStatusResponseBodyClusterStatus,
      requestId: 'string',
    };
  }

  validate() {
    if(this.clusterStatus && typeof (this.clusterStatus as any).validate === 'function') {
      (this.clusterStatus as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

