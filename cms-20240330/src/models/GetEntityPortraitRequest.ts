// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetEntityPortraitRequest extends $dara.Model {
  /**
   * @remarks
   * The comma-separated cognitive dimension identifiers. If you do not specify this parameter, all dimensions are returned. Valid values:
   * - user_input: User input. Facts provided by the user, which serve as the foundation for other dimensions.
   * - infrastructure: Infrastructure and runtime foundation.
   * - compute: Computing power supply and elasticity.
   * - workload: Applications and workloads.
   * - delivery: CI/CD and changes.
   * - dependency: External dependencies.
   * - security: Security, identity, and compliance.
   * - resilience: Resilience, backup and recovery.
   * - observability: Observability overwrite and diagnostics capabilities.
   * acs.ack.cluster and k8s.cluster currently use the same set of dimensions.
   * 
   * @example
   * infrastructure,workload
   */
  dims?: string;
  static names(): { [key: string]: string } {
    return {
      dims: 'dims',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dims: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

