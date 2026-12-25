// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAddressIpVersionRequest extends $dara.Model {
  /**
   * @remarks
   * The target IP address version. A value of `Ipv4` indicates IPv4 single-stack. A value of `DualStack` indicates IPv4 and IPv6 dual-stack.
   * 
   * This parameter is required.
   * 
   * @example
   * DualStack
   */
  addressIpVersion?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the same value when you retry the same request. The token must be 1 to 64 characters in length and can contain only letters, digits, and hyphens (`-`).
   * 
   * @example
   * ettsdgfsdgdfg
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run. A value of `true` indicates that only the request parameters and business conditions are verified. If the verification passes, `DryRunOperation` is returned. If the verification fails, a corresponding error is returned. In both cases, the instance is not changed. A value of `false` is the default value, which indicates that the change is submitted after the verification passes.
   * 
   * @example
   * true
   */
  dryRun?: string;
  /**
   * @remarks
   * The ID of the ALB instance to be changed.
   * 
   * This parameter is required.
   * 
   * @example
   * alb-bp1b6c6b******
   */
  loadBalancerId?: string;
  static names(): { [key: string]: string } {
    return {
      addressIpVersion: 'AddressIpVersion',
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      loadBalancerId: 'LoadBalancerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addressIpVersion: 'string',
      clientToken: 'string',
      dryRun: 'string',
      loadBalancerId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

