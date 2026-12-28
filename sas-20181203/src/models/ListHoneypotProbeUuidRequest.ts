// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListHoneypotProbeUuidRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the control node. You can call the [ListHoneypotNode](~~ListHoneypotNode~~) operation to obtain this value.
   * 
   * @example
   * a882e590-b87b-45a6-87b9-d0a3e5a0****
   */
  controlNodeId?: string;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The type of the probe. Valid values:
   * 
   * - **host_probe**: host probe
   * 
   * - **vpc_black_hole_probe**: VPC blackhole probe
   * 
   * This parameter is required. If it is not specified, the service returns InvalidParam (HTTP 400).
   * 
   * @example
   * host_probe
   */
  probeType?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The member accounts are Alibaba Cloud accounts. You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      controlNodeId: 'ControlNodeId',
      lang: 'Lang',
      probeType: 'ProbeType',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      controlNodeId: 'string',
      lang: 'string',
      probeType: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

