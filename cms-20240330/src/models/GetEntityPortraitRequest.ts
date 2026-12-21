// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetEntityPortraitRequest extends $dara.Model {
  /**
   * @remarks
   * The comma-separated IDs of cognitive dimensions. If you do not specify this parameter, all dimensions are returned. Valid values: user_input (user input and user-provided facts, serving as the foundation for other dimensions), infrastructure (infrastructure and runtime foundation), compute (computing power supply and elasticity), workload (applications and workloads), delivery (CI/CD and changes), dependency (external dependencies), security (security, identity, and compliance), resilience (resilience, backup and recovery), and observability (observability overwrite and diagnostics capabilities). acs.ack.cluster and k8s.cluster currently use the same set of dimensions.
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

