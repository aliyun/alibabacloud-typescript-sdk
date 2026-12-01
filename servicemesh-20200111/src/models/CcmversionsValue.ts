// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CCMVersionsValue extends $dara.Model {
  /**
   * @remarks
   * The cause of the query failure. Valid values:
   * 
   * - `time_out`: Timeout.
   * 
   * - `failed`: Failure.
   * 
   * - `Empty string`: Normal.
   * 
   * @example
   * time_out
   */
  queryState?: string;
  /**
   * @remarks
   * The CCM version.
   * 
   * @example
   * v2.0.1
   */
  version?: string;
  /**
   * @remarks
   * Indicates whether graceful shutdown of CLB is supported.
   * 
   * @example
   * true
   */
  SLBGracefulDrainSupported?: boolean;
  /**
   * @remarks
   * The data plane cluster instance ID.
   * 
   * @example
   * cfbb81b9b51a44b299349xxxxxxxxxxxx
   */
  clusterId?: string;
  /**
   * @remarks
   * The additional information when the query fails. This parameter is empty when the query succeeds.
   * 
   * @example
   * timeout error
   */
  message?: string;
  /**
   * @remarks
   * Indicates whether graceful shutdown of CLB is supported.
   * 
   * @deprecated
   */
  SLBGracefulDrainSupport?: boolean;
  static names(): { [key: string]: string } {
    return {
      queryState: 'QueryState',
      version: 'Version',
      SLBGracefulDrainSupported: 'SLBGracefulDrainSupported',
      clusterId: 'ClusterId',
      message: 'Message',
      SLBGracefulDrainSupport: 'SLBGracefulDrainSupport',
    };
  }

  static types(): { [key: string]: any } {
    return {
      queryState: 'string',
      version: 'string',
      SLBGracefulDrainSupported: 'boolean',
      clusterId: 'string',
      message: 'string',
      SLBGracefulDrainSupport: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

