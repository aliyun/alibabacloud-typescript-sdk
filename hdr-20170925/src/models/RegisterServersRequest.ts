// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RegisterServersRequest extends $dara.Model {
  /**
   * @remarks
   * Agent service port. Default is 9080.
   * 
   * @example
   * 9080
   */
  agentPort?: number;
  /**
   * @remarks
   * Server registration information
   * 
   * @example
   * "[{\"instanceId\":\"i-uf60ngpe9sseu5gsgu45\",\"privateIpAddress\":\"192.168.1.198\",\"osType\":\"linux\",\"osName\":\"CentOS  7.8 64位\",\"cpu\":2,\"memory\":4294967296,\"hostName\":\"hdr-test\"}]"
   */
  serverInstancesInfo?: string;
  /**
   * @remarks
   * Site pair ID
   * 
   * @example
   * s-000cm9ax8sgzwujrzdwt
   */
  sitePairId?: string;
  static names(): { [key: string]: string } {
    return {
      agentPort: 'AgentPort',
      serverInstancesInfo: 'ServerInstancesInfo',
      sitePairId: 'SitePairId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentPort: 'number',
      serverInstancesInfo: 'string',
      sitePairId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

