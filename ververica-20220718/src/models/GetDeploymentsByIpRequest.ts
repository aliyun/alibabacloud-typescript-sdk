// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDeploymentsByIpRequest extends $dara.Model {
  /**
   * @remarks
   * The destination IP address, which is used to match the destination write address of the job.
   * 
   * @example
   * 10.100.2.200
   */
  dstIp?: string;
  /**
   * @remarks
   * The destination port, which is used together with dstIp.
   * 
   * @example
   * 9092
   */
  dstPort?: string;
  /**
   * @remarks
   * Specifies whether to ignore the job summary information in the response and return only the deployment job information to improve performance.
   * 
   * @example
   * false
   */
  ignoreJobSummary?: boolean;
  /**
   * @remarks
   * Specifies whether to ignore the resource configuration information to reduce the response size.
   * 
   * @example
   * false
   */
  ignoreResourceSetting?: boolean;
  /**
   * @remarks
   * The source IP address, which is used to match the input source address of the job.
   * 
   * @example
   * 192.168.1.100
   */
  srcIp?: string;
  /**
   * @remarks
   * The source port, which is used together with srcIp for an exact match of the connection.
   * 
   * @example
   * 54321
   */
  srcPort?: string;
  static names(): { [key: string]: string } {
    return {
      dstIp: 'dstIp',
      dstPort: 'dstPort',
      ignoreJobSummary: 'ignoreJobSummary',
      ignoreResourceSetting: 'ignoreResourceSetting',
      srcIp: 'srcIp',
      srcPort: 'srcPort',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dstIp: 'string',
      dstPort: 'string',
      ignoreJobSummary: 'boolean',
      ignoreResourceSetting: 'boolean',
      srcIp: 'string',
      srcPort: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

